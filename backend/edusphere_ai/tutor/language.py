"""Script-level language detection and purity checks for English, Hindi and Telugu.

Telugu (U+0C00–U+0C7F) and Devanagari (U+0900–U+097F) have their own Unicode blocks, so
detection is a character census rather than a statistical model: fast, deterministic, offline.
"""

from __future__ import annotations

import re
import unicodedata
from dataclasses import dataclass

SUPPORTED_LANGS = ("en", "hi", "te")

LANG_NAMES = {
    "en": "English",
    "hi": "Hindi (हिन्दी, Devanagari script)",
    "te": "Telugu (తెలుగు, Telugu script)",
}


@dataclass(frozen=True)
class ScriptCensus:
    telugu: int
    devanagari: int
    latin: int
    private_use: int
    letters: int

    def ratio(self, lang: str) -> float:
        if self.letters == 0:
            return 0.0
        count = {"te": self.telugu, "hi": self.devanagari, "en": self.latin}[lang]
        return count / self.letters


def census(text: str) -> ScriptCensus:
    te = hi = la = pua = letters = 0
    for ch in text:
        cp = ord(ch)
        if 0x0C00 <= cp <= 0x0C7F:
            te += 1
            letters += 1
        elif 0x0900 <= cp <= 0x097F or 0xA8E0 <= cp <= 0xA8FF:
            hi += 1
            letters += 1
        elif ("a" <= ch <= "z") or ("A" <= ch <= "Z"):
            la += 1
            letters += 1
        elif 0xE000 <= cp <= 0xF8FF:
            # Legacy non-Unicode Indic fonts in old PDFs extract into the Private Use Area.
            pua += 1
            letters += 1
        elif ch.isalpha():
            letters += 1
    return ScriptCensus(te, hi, la, pua, letters)


def detect_language(text: str, default: str = "en") -> str:
    c = census(text)
    if c.letters == 0:
        return default
    # Any meaningful presence of an Indic script wins: questions often mix in English terms.
    if c.telugu >= max(3, c.devanagari) and c.telugu / c.letters >= 0.25:
        return "te"
    if c.devanagari >= 3 and c.devanagari / c.letters >= 0.25:
        return "hi"
    return "en" if c.latin else default


def normalize_lang(lang: str | None) -> str | None:
    if not lang:
        return None
    key = lang.strip().lower()[:2]
    return key if key in SUPPORTED_LANGS else None


def is_pure(text: str, lang: str, threshold: float | None = None) -> bool:
    """True when ``text`` is written predominantly in ``lang``'s script.

    English technical terms inside a Telugu/Hindi answer (e.g. "numerator") are tolerated
    up to the threshold, matching how SCERT textbooks themselves are written.
    """
    c = census(text)
    if c.letters < 8:
        return True
    if lang == "en":
        return c.ratio("en") >= (threshold or 0.9)
    return c.ratio(lang) >= (threshold or 0.7)


_EN_COMMON = frozenset(
    "the a an and or of to in on at is are was were be it this that these those with for from by as "
    "we you they he she his her their our your i me my can will do does did not no yes how what why "
    "which who when where there here have has had one two three four five all some many more each "
    "let us make take look find write read draw see use about into so if then than up out".split()
)
_TOKEN = re.compile(r"[A-Za-z]+")


def looks_like_english(text: str) -> bool:
    """True when Latin-script text reads as English.

    Hindi books typeset in KrutiDev and similar fonts extract as ASCII gibberish
    ("?kksM+s ij lokj gks xbZA") that passes a script census; real English prose is
    ~40% function words, KrutiDev output is near 0%.
    """
    tokens = [t.lower() for t in _TOKEN.findall(text)]
    if len(tokens) < 12:
        return True  # too short to judge (labels, numbers); other checks decide
    common = sum(1 for t in tokens if t in _EN_COMMON)
    return common / len(tokens) >= 0.12


# "dddddddd" worksheet filler (letters only: "10000000" is a number) and "______" / "......" leaders.
_RUN = re.compile(r"(?:([^\W\d_])\1{5,}|([_.\-=*~•·])\2{3,})")
_BOILERPLATE = re.compile(
    r"free\s+distribution\s+by\s+(?:t\.?\s?s\.?\s*government|govt\.?\s+of\s+t\.?\s?s\.?)(?:\s+20\d\d-\d\d)?",
    re.IGNORECASE,
)
# The diagonal "SCERT TELANGANA" watermark extracts as the phrase or as scrambled capital fragments
# ("NGANA GAN RT TELAN L E SCE S LAN SCERT ANGA").
_WATERMARK = re.compile(r"\bSCERT\s+TELANGANA\b")
_WATERMARK_FRAGMENTS = re.compile(r"(?:\b[SCERTLANG]{1,6}\b\s*){3,}")


def scrub_page_furniture(text: str) -> str:
    """Removes running heads, watermarks and filler runs that would otherwise be embedded as content."""
    for pattern in (_BOILERPLATE, _WATERMARK, _WATERMARK_FRAGMENTS, _RUN):
        text = pattern.sub(" ", text)
    return re.sub(r"[ \t]{2,}", " ", text).strip()


def is_low_information(text: str) -> bool:
    """True for chunks that carry no teachable content: number tables, filler runs, page furniture.

    These matter for retrieval quality: an embedding of "dddddd ... 87 Free Distribution by T.S.
    Government" sits close to *every* short question, so it outranks the real answer and defeats
    the not-found threshold ("What is my friend's phone number?" scored 0.535 against one).
    """
    stripped = _RUN.sub(" ", _BOILERPLATE.sub(" ", text))
    tokens = stripped.split()
    words = [t for t in tokens if sum(1 for ch in t if unicodedata.category(ch)[0] in "LM") >= 3]
    if len(words) < 8:
        return True
    non_space = [ch for ch in stripped if not ch.isspace()]
    digits = sum(1 for ch in non_space if ch.isdigit())
    return bool(non_space) and digits / len(non_space) > 0.35


def is_readable_extraction(text: str) -> bool:
    """Rejects mojibake from PDFs that use legacy (non-Unicode) Telugu/Hindi fonts."""
    c = census(text)
    if c.letters < 40:
        return False
    if c.private_use / c.letters > 0.05:
        return False
    if text.count("�") > 3:
        return False
    known = c.telugu + c.devanagari + c.latin
    if known / c.letters < 0.85:
        return False
    if c.latin / c.letters > 0.6 and not looks_like_english(text):
        return False
    return True
