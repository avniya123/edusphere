"use client";

import type { TeachingLanguage } from "@/types";
import type { TeacherGender } from "@/types/rag";

const MALE_HINTS = [
  "prabhat",
  "madhur",
  "mohan",
  "ravi",
  "hemant",
  "rishi",
  "shruti-m",
  "guy",
  "andrew",
  "brian",
  "ryan",
  "christopher",
  "daniel",
  "george",
  "david",
  "mark",
  "aaron",
  "male",
];

const FEMALE_HINTS = [
  "neerja",
  "swara",
  "shruti",
  "kalpana",
  "priya",
  "aria",
  "jenny",
  "ava",
  "emma",
  "sonia",
  "libby",
  "samantha",
  "victoria",
  "karen",
  "zira",
  "female",
];

export interface VoiceAvailabilityResult {
  available: boolean;
  voice?: SpeechSynthesisVoice;
  unavailableMessage?: string;
}

/**
 * Checks whether a native-language SpeechSynthesisVoice is installed for the
 * selected teaching language. Never silently falls back to an English voice for
 * Telugu or Hindi script so students never hear broken pronunciation.
 */
export function checkNativeVoiceAvailability(
  voices: SpeechSynthesisVoice[],
  lang: TeachingLanguage,
  gender: TeacherGender = "female",
): VoiceAvailabilityResult {
  if (typeof window !== "undefined" && !("speechSynthesis" in window)) {
    return {
      available: false,
      unavailableMessage:
        lang === "te"
          ? "ఈ బ్రౌజర్‌లో వాయిస్ ప్లేబ్యాక్ అందుబాటులో లేదు — వచన వివరణను చదువుతూ నేర్చుకోండి."
          : lang === "hi"
            ? "इस ब्राउज़र में आवाज़ उपलब्ध नहीं है — पाठ पढ़कर सीखें।"
            : "Voice playback is not supported in this browser.",
    };
  }

  if (voices.length === 0) {
    // Voices list may still be populating asynchronously on first render; report native BCP47 status cleanly
    return {
      available: false,
      unavailableMessage:
        lang === "te"
          ? "ఈ పరికరంలో తెలుగు వాయిస్ ప్యాక్ ఇంకా లోడ్ కాలేదు లేదా అందుబాటులో లేదు. తెలుగు పాఠాన్ని చదివి నేర్చుకోండి."
          : lang === "hi"
            ? "इस डिवाइस पर हिन्दी आवाज़ उपलब्ध नहीं है। हिन्दी पाठ पढ़कर सीखें।"
            : "No speech synthesis voices found on this device yet.",
    };
  }

  const targetHints = gender === "male" ? MALE_HINTS : FEMALE_HINTS;
  const oppositeHints = gender === "male" ? FEMALE_HINTS : MALE_HINTS;

  const nativeMatches = voices.filter((v) => {
    const vLang = v.lang.toLowerCase();
    const name = v.name.toLowerCase();
    if (lang === "te") return vLang.startsWith("te") || name.includes("telugu");
    if (lang === "hi") return vLang.startsWith("hi") || name.includes("hindi");
    return vLang.startsWith("en");
  });

  if (nativeMatches.length === 0) {
    return {
      available: false,
      unavailableMessage:
        lang === "te"
          ? "మీ పరికరంలో సహజ తెలుగు వాయిస్ అందుబాటులో లేదు. తప్పు ఉచ్చారణకు బదులుగా, స్పష్టమైన తెలుగు వచనాన్ని ఇక్కడ చదవవచ్చు."
          : lang === "hi"
            ? "इस डिवाइस पर हिन्दी आवाज़ उपलब्ध नहीं है। कृपया नीचे दिए गए हिन्दी पाठ और चित्रों से सीखें।"
            : "No English voice was found on this device.",
    };
  }

  const scored = nativeMatches.map((v) => {
    const name = v.name.toLowerCase();
    const vLang = v.lang.toLowerCase();
    let score = 0;
    if (lang === "en") {
      if (vLang === "en-in") score += 45;
      else if (vLang.startsWith("en-gb")) score += 30;
      else score += 20;
    } else {
      score += 60;
    }
    if (name.includes("natural")) score += 55;
    if (name.includes("neural")) score += 50;
    if (name.includes("online")) score += 40;
    if (name.includes("google")) score += 35;
    if (name.includes("apple") || name.includes("samantha") || name.includes("daniel")) score += 25;
    if (name.includes("espeak") || name.includes("desktop")) score -= 20;
    if (targetHints.some((h) => name.includes(h))) score += 45;
    if (oppositeHints.some((h) => name.includes(h))) score -= 40;
    return { voice: v, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return {
    available: true,
    voice: scored[0]?.voice,
  };
}

/**
 * Ranks available SpeechSynthesisVoices for native language + teacher tone.
 * Returns undefined if no matching native voice exists for Telugu/Hindi.
 */
export function pickHumanVoice(
  voices: SpeechSynthesisVoice[],
  lang: TeachingLanguage,
  gender: TeacherGender,
): SpeechSynthesisVoice | undefined {
  return checkNativeVoiceAvailability(voices, lang, gender).voice;
}

/**
 * Converts chemical formulas, math symbols, and punctuation into natural
 * spoken phrases in English, Telugu, or Hindi so the AI teacher sounds warm and clear.
 */
export function humanizeSpokenScript(
  raw: string,
  lang: TeachingLanguage = "en",
): string {
  if (lang === "te") {
    return raw
      .replace(/→|⇒/g, " వస్తుంది ")
      .replace(/=/g, " సమానం ")
      .replace(/×/g, " గుణకారం ")
      .replace(/÷/g, " భాగహారం ")
      .replace(/\|/g, ", మరియు ")
      .replace(/\s+/g, " ")
      .trim();
  }

  if (lang === "hi") {
    return raw
      .replace(/→|⇒/g, " बनता है ")
      .replace(/=/g, " बराबर ")
      .replace(/×/g, " गुणा ")
      .replace(/÷/g, " भाग ")
      .replace(/\|/g, ", और ")
      .replace(/\s+/g, " ")
      .trim();
  }

  return raw
    .replace(/6CO₂\s*\+\s*6H₂O/gi, "six molecules of carbon dioxide plus six molecules of water")
    .replace(/C₆H₁₂O₆/gi, "glucose")
    .replace(/CO₂/gi, "carbon dioxide")
    .replace(/H₂O/gi, "water")
    .replace(/O₂/gi, "fresh oxygen")
    .replace(/NaCl/g, "sodium chloride")
    .replace(/Na⁺/g, "sodium ion")
    .replace(/Cl⁻/g, "chloride ion")
    .replace(/pH\s*1\.5\s*[-–]\s*2/gi, "pH one point five to two")
    .replace(/→|⇒/g, " gives ")
    .replace(/↔/g, " attracts ")
    .replace(/⇄/g, " repels ")
    .replace(/↑/g, " released upward")
    .replace(/↓/g, " falling down")
    .replace(/cm²/g, " square centimeters")
    .replace(/m²/g, " square meters")
    .replace(/°C/g, " degrees Celsius")
    .replace(/°/g, " degrees")
    .replace(/(\d+)\s*×\s*(\d+)\s*=\s*(\d+)/g, "$1 multiplied by $2 gives us $3")
    .replace(/×/g, " times ")
    .replace(/÷/g, " divided by ")
    .replace(/−/g, " minus ")
    .replace(/=/g, " equals ")
    .replace(/\|/g, ", and ")
    .replace(/l\s*=\s*(\d+)\s*cm/gi, "length equals $1 centimeters")
    .replace(/b\s*=\s*(\d+)\s*cm/gi, "breadth equals $1 centimeters")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Detects which visual scene/beat index (0..3) a spoken phrase corresponds to across
 * English, Telugu, and Hindi narration so diagrams light up in real time.
 */
export function detectPhraseCue(phrase: string): number {
  const p = phrase.toLowerCase();

  if (
    p.includes("mouth") ||
    p.includes("teeth") ||
    p.includes("saliva") ||
    p.includes("welcome") ||
    p.includes("hello") ||
    p.includes("నమస్కారం") ||
    p.includes("పరిచయం") ||
    p.includes("నోరు") ||
    p.includes("సూర్య") ||
    p.includes("नमस्ते") ||
    p.includes("परिचय") ||
    p.includes("first")
  ) {
    return 0;
  }

  if (
    p.includes("stomach") ||
    p.includes("esophagus") ||
    p.includes("acid") ||
    p.includes("length") ||
    p.includes("ones") ||
    p.includes("evaporat") ||
    p.includes("కడుపు") ||
    p.includes("ఆవిరి") ||
    p.includes("బాష్పీభవనం") ||
    p.includes("పొడవు") ||
    p.includes("అడ్డుగీత") ||
    p.includes("मात्रा") ||
    p.includes("वाष्प") ||
    p.includes("second")
  ) {
    return 1;
  }

  if (
    p.includes("small intestine") ||
    p.includes("villi") ||
    p.includes("absorb") ||
    p.includes("height") ||
    p.includes("breadth") ||
    p.includes("tens") ||
    p.includes("condens") ||
    p.includes("cloud") ||
    p.includes("చిన్న ప్రేగు") ||
    p.includes("మేఘ") ||
    p.includes("వెడల్పు") ||
    p.includes("बादल") ||
    p.includes("example") ||
    p.includes("ఉదాహరణ") ||
    p.includes("third")
  ) {
    return 2;
  }

  if (
    p.includes("large intestine") ||
    p.includes("bloodstream") ||
    p.includes("area") ||
    p.includes("perimeter") ||
    p.includes("rain") ||
    p.includes("precipitat") ||
    p.includes("recap") ||
    p.includes("summary") ||
    p.includes("వర్ష") ||
    p.includes("విస్తీర్ణం") ||
    p.includes("చుట్టుకొలత") ||
    p.includes("సారాంశం") ||
    p.includes("बारिश") ||
    p.includes("निष्कर्ष") ||
    p.includes("finally")
  ) {
    return 3;
  }
  return 0;
}

/** Splits text into natural conversational phrases across English, Telugu, and Hindi punctuation. */
export function splitSpokenPhrases(
  text: string,
  lang: TeachingLanguage = "en",
): string[] {
  const cleaned = humanizeSpokenScript(text, lang);
  const parts = cleaned
    .split(/(?<=[.!?।])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (parts.length > 0) return parts;
  return cleaned ? [cleaned] : [];
}

export interface SpeakQueueOptions {
  text: string;
  lang: TeachingLanguage;
  gender: TeacherGender;
  rate: number;
  voices: SpeechSynthesisVoice[];
  onPhraseStart?: (index: number, total: number, phrase: string, cueBeat: number) => void;
  onWordBoundary?: (charIndex: number, wordLength: number) => void;
  onComplete?: () => void;
  onError?: () => void;
  onVoiceUnavailable?: (message: string) => void;
}

/**
 * Speaks text phrase-by-phrase using high-fidelity Indian Neural TTS (te-IN-Shruti, hi-IN-Swara, en-IN-Neerja),
 * with graceful, zero-latency fallback to browser SpeechSynthesis.
 * Refuses to impersonate Telugu/Hindi using a mismatched English voice.
 */
export function speakHumanizedQueue(options: SpeakQueueOptions): () => void {
  let cancelled = false;
  let activeAudio: HTMLAudioElement | null = null;
  let browserCancel: (() => void) | null = null;

  const fallbackToBrowserSpeech = () => {
    if (cancelled) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      options.onVoiceUnavailable?.(
        options.lang === "te"
          ? "ఈ పరికరంలో వాయిస్ ప్లేబ్యాక్ అందుబాటులో లేదు."
          : options.lang === "hi"
            ? "इस डिवाइस पर आवाज़ उपलब्ध नहीं है।"
            : "Voice playback is unavailable in this browser.",
      );
      options.onError?.();
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const available = options.voices.length > 0 ? options.voices : synth.getVoices();
    const availability = checkNativeVoiceAvailability(available, options.lang, options.gender);

    if (!availability.available || !availability.voice) {
      options.onVoiceUnavailable?.(
        availability.unavailableMessage ??
          "Native language voice is not installed on this device.",
      );
      options.onError?.();
      return;
    }

    const phrases = splitSpokenPhrases(options.text, options.lang);
    if (phrases.length === 0) {
      options.onComplete?.();
      return;
    }

    const chosenVoice = availability.voice;
    const basePitch = options.gender === "male" ? 0.95 : 1.04;
    let pauseTimer: number | undefined;

    const speakNext = (idx: number) => {
      if (cancelled) return;
      if (idx >= phrases.length) {
        options.onComplete?.();
        return;
      }

      const phrase = phrases[idx];
      const utterance = new SpeechSynthesisUtterance(phrase);
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang;

      const isQuestion = phrase.endsWith("?");
      const isExclaim = phrase.endsWith("!");
      utterance.rate = Math.min(1.25, Math.max(0.75, options.rate * (isExclaim ? 1.02 : 0.96)));
      utterance.pitch = isQuestion ? Math.min(1.16, basePitch + 0.05) : basePitch;

      utterance.onstart = () => {
        if (!cancelled) {
          const cueBeat = detectPhraseCue(phrase);
          options.onPhraseStart?.(idx, phrases.length, phrase, cueBeat);
        }
      };

      utterance.onboundary = (event) => {
        if (!cancelled && (event.name === "word" || !event.name)) {
          options.onWordBoundary?.(event.charIndex, event.charLength || 5);
        }
      };

      utterance.onend = () => {
        if (cancelled) return;
        pauseTimer = window.setTimeout(() => speakNext(idx + 1), 170);
      };

      utterance.onerror = () => {
        if (!cancelled) options.onError?.();
      };

      synth.speak(utterance);
    };

    browserCancel = () => {
      if (pauseTimer !== undefined) window.clearTimeout(pauseTimer);
      synth.cancel();
    };

    speakNext(0);
  };

  // 1. Try high-fidelity Indian Neural TTS first
  if (typeof window !== "undefined") {
    fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: options.text,
        lang: options.lang,
        gender: options.gender,
        rate: options.rate,
      }),
      signal: AbortSignal.timeout(3000),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("TTS endpoint error");
        const data = await res.json();
        if (data.fallback || !data.audioUrl) throw new Error("Fallback requested");

        if (cancelled) return;

        const audio = new Audio(data.audioUrl);
        activeAudio = audio;
        audio.playbackRate = options.rate;

        audio.onplay = () => {
          if (!cancelled) {
            options.onPhraseStart?.(0, 1, options.text, 0);
          }
        };

        audio.onended = () => {
          if (!cancelled) {
            options.onComplete?.();
          }
        };

        audio.onerror = () => {
          if (!cancelled) fallbackToBrowserSpeech();
        };

        await audio.play();
      })
      .catch(() => {
        if (!cancelled) fallbackToBrowserSpeech();
      });
  } else {
    fallbackToBrowserSpeech();
  }

  return () => {
    cancelled = true;
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
      activeAudio = null;
    }
    if (browserCancel) {
      browserCancel();
    }
  };
}
