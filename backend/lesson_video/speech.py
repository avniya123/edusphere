"""Local text-to-speech for the lesson videos (no cloud service).

Meta's MMS-TTS (VITS) voices for English, Telugu and Hindi run on the local GPU/CPU. They are fetched
once from Hugging Face into the normal cache (like `ollama pull`) and then work fully offline.

The voices cannot say digits or symbols, so numbers and signs are spelled out first ("3 x 4 = 12" ->
"three times four equals twelve"). Text that mixes scripts is split into runs and each run is read by
the voice of its own script.
"""

from __future__ import annotations

import hashlib
import re
import sys
import unicodedata
from pathlib import Path

import numpy as np

SAMPLE_RATE = 16000
SPEAKING_RATE = 0.95  # a little slower than the model default: these are children
MODELS = {"en": "facebook/mms-tts-eng", "te": "facebook/mms-tts-tel", "hi": "facebook/mms-tts-hin"}

_voices: dict[str, tuple] = {}


def _log(msg: str) -> None:
    print(msg, file=sys.stderr, flush=True)


# --------------------------------------------------------------------------- numbers and symbols

_HI_UNDER_100 = (
    "शून्य एक दो तीन चार पाँच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस "
    "इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस "
    "सैंतीस अड़तीस उनतालीस चालीस इकतालीस बयालीस तैंतालीस चौवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास "
    "इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ "
    "उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उन्यासी अस्सी इक्यासी बयासी "
    "तिरासी चौरासी पचासी छियासी सत्तासी अट्ठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पंचानवे छियानवे "
    "सत्तानवे अट्ठानवे निन्यानवे"
).split()


def _hi_int(n: int) -> str:
    if n < 100:
        return _HI_UNDER_100[n]
    parts: list[str] = []
    for unit, word in ((10_000_000, "करोड़"), (100_000, "लाख"), (1000, "हज़ार"), (100, "सौ")):
        q, n = divmod(n, unit)
        if q:
            parts.append(f"{_hi_int(q)} {word}")
    if n:
        parts.append(_HI_UNDER_100[n])
    return " ".join(parts)


def _num_words(text: str, lang: str) -> str:
    from num2words import num2words

    def one(m: re.Match[str]) -> str:
        raw = m.group(0).replace(",", "")
        whole, _, frac = raw.partition(".")
        try:
            if lang == "hi":
                out = _hi_int(int(whole))
                if frac:
                    out += " दशमलव " + " ".join(_HI_UNDER_100[int(d)] for d in frac)
                return f" {out} "
            return f" {num2words(float(raw) if frac else int(raw), lang=lang)} "
        except Exception:  # noqa: BLE001 - a number we cannot spell is dropped rather than failing the video
            return " "

    return re.sub(r"\d[\d,]*(?:\.\d+)?", one, text)


_SYMBOLS = {
    "en": {"+": " plus ", "×": " times ", "x": " times ", "÷": " divided by ", "=": " equals ", "%": " percent ", "/": " by ", "<": " is less than ", ">": " is greater than ", "°": " degrees "},
    "te": {"+": " ప్లస్ ", "×": " ఇంటూ ", "x": " ఇంటూ ", "÷": " డివైడెడ్ బై ", "=": " సమానం ", "%": " శాతం ", "/": " బై ", "<": " కంటే చిన్నది ", ">": " కంటే పెద్దది ", "°": " డిగ్రీలు "},
    "hi": {"+": " जमा ", "×": " गुणा ", "x": " गुणा ", "÷": " भाग ", "=": " बराबर ", "%": " प्रतिशत ", "/": " बटा ", "<": " से छोटा ", ">": " से बड़ा ", "°": " डिग्री "},
}
_MINUS = {"en": " minus ", "te": " మైనస్ ", "hi": " घटा "}


def normalize(text: str, lang: str) -> str:
    """Text the voice can pronounce: numbers and signs in words, no emoji, one script per language."""
    text = unicodedata.normalize("NFC", text)
    text = text.replace("​", "").replace("‌", "").replace("‍", "")
    sym = _SYMBOLS.get(lang, _SYMBOLS["en"])
    # a dash between numbers is a minus sign, anywhere else it is a pause
    text = re.sub(r"(?<=\d)\s*[−–-]\s*(?=\d)", _MINUS.get(lang, _MINUS["en"]), text)
    text = re.sub(r"(?<=\d)\s*x\s*(?=\d)", sym["x"], text)
    for ch in ("+", "×", "÷", "=", "%", "/", "<", ">", "°"):
        text = text.replace(ch, sym[ch])
    text = _num_words(text, lang)
    # keep letters, marks and basic punctuation; drop emoji and other symbols
    text = "".join(c for c in text if unicodedata.category(c)[0] in "LMZ" or c in ".,!?;:'\"-()" )
    if lang == "hi":
        text = text.replace("़", "")  # the voice has no nukta letters
    return re.sub(r"\s+", " ", text).strip()


def split_sentences(text: str, limit: int = 200) -> list[str]:
    """Sentences small enough to caption and to synthesise one at a time."""
    out: list[str] = []
    for raw in re.split(r"(?<=[.!?।])\s+", re.sub(r"\s+", " ", text).strip()):
        s = raw.strip()
        while len(s) > limit:
            cut = max(s.rfind(", ", 0, limit), s.rfind("; ", 0, limit), s.rfind(" ", 0, limit))
            cut = cut + 1 if cut > 40 else limit
            out.append(s[:cut].strip())
            s = s[cut:].strip()
        if len(s) > 1:
            out.append(s)
    return out


# --------------------------------------------------------------------------- script runs

def _script_of(ch: str) -> str | None:
    cp = ord(ch)
    if 0x0C00 <= cp <= 0x0C7F:
        return "te"
    if 0x0900 <= cp <= 0x097F:
        return "hi"
    if ch.isalpha():
        return "en"
    return None


def script_runs(text: str, default: str) -> list[tuple[str, str]]:
    """[(lang, text)] with one script per run; digits and punctuation stay with the run before."""
    runs: list[tuple[str, str]] = []
    for word in text.split():
        scripts = {s for c in word if (s := _script_of(c))}
        lang = next(iter(scripts)) if len(scripts) == 1 else (default if not scripts else sorted(scripts)[0])
        if runs and runs[-1][0] == lang:
            runs[-1] = (lang, runs[-1][1] + " " + word)
        else:
            runs.append((lang, word))
    return runs


# --------------------------------------------------------------------------- synthesis

def _load(lang: str):
    if lang in _voices:
        return _voices[lang]
    import torch
    from transformers import AutoTokenizer, VitsModel

    name = MODELS[lang]
    try:
        tok = AutoTokenizer.from_pretrained(name, local_files_only=True)
        model = VitsModel.from_pretrained(name, local_files_only=True)
    except Exception:  # noqa: BLE001 - first run on this PC: fetch the voice once
        _log(f"[speech] downloading the {lang} voice ({name}) once; it works offline afterwards")
        tok = AutoTokenizer.from_pretrained(name)
        model = VitsModel.from_pretrained(name)
    device = "cuda" if torch.cuda.is_available() else "cpu"
    model = model.to(device).eval()
    model.speaking_rate = SPEAKING_RATE
    _voices[lang] = (tok, model, device)
    return _voices[lang]


def _synth_run(text: str, lang: str) -> np.ndarray:
    import torch

    tok, model, device = _load(lang)
    clean = normalize(text, lang)
    if not clean:
        return np.zeros(0, dtype=np.float32)
    inputs = tok(clean.lower() if lang == "en" else clean, return_tensors="pt").to(device)
    if inputs["input_ids"].shape[1] == 0:
        return np.zeros(0, dtype=np.float32)
    # VITS is stochastic; a fixed seed per sentence makes a re-render sound identical
    torch.manual_seed(int(hashlib.sha1(clean.encode("utf-8")).hexdigest()[:8], 16))
    with torch.no_grad():
        wave = model(**inputs).waveform[0].float().cpu().numpy()
    return wave.astype(np.float32)


def _tidy(wave: np.ndarray) -> np.ndarray:
    """Trim silence at the edges, even out loudness and fade the ends so clips join without clicks."""
    if wave.size == 0:
        return wave
    loud = np.abs(wave) > 0.012
    if loud.any():
        idx = np.flatnonzero(loud)
        wave = wave[max(0, idx[0] - 800) : idx[-1] + 1200]
    rms = float(np.sqrt(np.mean(wave**2))) or 1.0
    wave = wave * (0.10 / rms)  # about -20 dBFS
    peak = float(np.abs(wave).max())
    if peak > 0.9:
        wave = wave * (0.9 / peak)
    fade = min(160, wave.size // 4)
    if fade:
        ramp = np.linspace(0, 1, fade, dtype=np.float32)
        wave[:fade] *= ramp
        wave[-fade:] *= ramp[::-1]
    return wave


def speak(text: str, lang: str, cache_dir: Path) -> np.ndarray:
    """One sentence as 16 kHz float audio (cached on disk by text, so re-renders are instant)."""
    key = hashlib.sha1(f"{MODELS[lang]}|{SPEAKING_RATE}|{lang}|{text}".encode("utf-8")).hexdigest()
    cached = cache_dir / f"{key}.npy"
    if cached.exists():
        return np.load(cached)
    parts: list[np.ndarray] = []
    for run_lang, run_text in script_runs(text, lang):
        wave = _synth_run(run_text, run_lang)
        if wave.size:
            parts.append(_tidy(wave))
            parts.append(np.zeros(int(0.12 * SAMPLE_RATE), dtype=np.float32))
    audio = np.concatenate(parts[:-1]) if parts else np.zeros(int(0.6 * SAMPLE_RATE), dtype=np.float32)
    cache_dir.mkdir(parents=True, exist_ok=True)
    np.save(cached, audio)
    return audio
