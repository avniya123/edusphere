"use client";

import type { TeachingLanguage } from "@/types";

/**
 * Narration backends for the tutor, tried in order:
 *   1. "browser": an installed OS voice via speechSynthesis (fully offline).
 *   2. "server":  /api/tts -> GPU service neural voice. Clips are cached on disk by text
 *                 hash, so a lesson narrated once keeps working offline.
 *   3. "captions": no voice for this language on this device. The player still runs
 *                 on a reading-pace timer with large captions, so nothing breaks.
 */
export type NarrationBackend = "browser" | "server" | "captions";

export interface SpeakHandle {
  done: Promise<"ended" | "cancelled">;
  cancel: () => void;
}

const BCP47: Record<TeachingLanguage, string[]> = {
  en: ["en-IN", "en-GB", "en-US", "en"],
  hi: ["hi-IN", "hi"],
  te: ["te-IN", "te"],
};

export function loadVoices(timeoutMs = 1500): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return Promise.resolve([]);
  const now = window.speechSynthesis.getVoices();
  if (now.length > 0) return Promise.resolve(now);
  return new Promise((resolve) => {
    const finish = () => {
      window.speechSynthesis.removeEventListener("voiceschanged", finish);
      resolve(window.speechSynthesis.getVoices());
    };
    window.speechSynthesis.addEventListener("voiceschanged", finish);
    setTimeout(finish, timeoutMs);
  });
}

export function pickVoice(voices: SpeechSynthesisVoice[], lang: TeachingLanguage): SpeechSynthesisVoice | null {
  for (const tag of BCP47[lang]) {
    const exact = voices.filter((v) => v.lang.toLowerCase() === tag.toLowerCase());
    const pool = exact.length ? exact : voices.filter((v) => v.lang.toLowerCase().startsWith(tag.toLowerCase()));
    if (pool.length) {
      // Prefer local (offline) and "Natural"/neural voices.
      return (
        pool.find((v) => v.localService && /natural|neural/i.test(v.name)) ??
        pool.find((v) => v.localService) ??
        pool[0]
      );
    }
  }
  return null;
}

/** Reading-pace estimate used for the captions-only clock (Indic scripts read slower per char). */
export function estimateSpeechMs(text: string, lang: TeachingLanguage, rate = 1): number {
  const charsPerSec = lang === "en" ? 14 : 10;
  return Math.max(1800, (text.length / charsPerSec / rate) * 1000);
}

function timerHandle(ms: number): SpeakHandle {
  let cancel = () => {};
  const done = new Promise<"ended" | "cancelled">((resolve) => {
    const id = setTimeout(() => resolve("ended"), ms);
    cancel = () => {
      clearTimeout(id);
      resolve("cancelled");
    };
  });
  return { done, cancel };
}

function speakBrowser(text: string, voice: SpeechSynthesisVoice, rate: number): SpeakHandle {
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = rate;
  u.pitch = 1.05;
  let settled = false;
  let cancel = () => {};
  const done = new Promise<"ended" | "cancelled">((resolve) => {
    const finish = (r: "ended" | "cancelled") => {
      if (settled) return;
      settled = true;
      clearInterval(keepAlive);
      resolve(r);
    };
    u.onend = () => finish("ended");
    u.onerror = (e) => finish(e.error === "interrupted" || e.error === "canceled" ? "cancelled" : "ended");
    // Chrome silently stops utterances longer than ~15 s unless nudged.
    const keepAlive = setInterval(() => {
      if (synth.speaking && !synth.paused) {
        synth.pause();
        synth.resume();
      }
    }, 10_000);
    cancel = () => {
      finish("cancelled");
      synth.cancel();
    };
  });
  synth.speak(u);
  return { done, cancel };
}

async function fetchServerAudio(text: string, lang: TeachingLanguage, rate: number): Promise<string | null> {
  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, lang, gender: "female", rate }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { audioUrl?: string };
    return typeof data.audioUrl === "string" ? data.audioUrl : null;
  } catch {
    return null;
  }
}

function speakAudio(url: string, rate: number): SpeakHandle {
  const audio = new Audio(url);
  audio.playbackRate = rate;
  let cancel = () => {};
  const done = new Promise<"ended" | "cancelled">((resolve) => {
    audio.onended = () => resolve("ended");
    audio.onerror = () => resolve("ended");
    cancel = () => {
      audio.pause();
      resolve("cancelled");
    };
  });
  void audio.play().catch(() => undefined);
  return { done, cancel };
}

export class Narrator {
  private voice: SpeechSynthesisVoice | null = null;
  backend: NarrationBackend = "captions";

  constructor(
    readonly lang: TeachingLanguage,
    private rate = 0.92,
  ) {}

  /** Chooses the best backend available on this device for `lang`. */
  async init(): Promise<NarrationBackend> {
    this.voice = pickVoice(await loadVoices(), this.lang);
    if (this.voice) {
      this.backend = "browser";
      return this.backend;
    }
    const probe = await fetchServerAudio(this.lang === "te" ? "నమస్తే" : this.lang === "hi" ? "नमस्ते" : "Hello", this.lang, 1);
    this.backend = probe ? "server" : "captions";
    return this.backend;
  }

  speak(text: string): SpeakHandle {
    if (this.backend === "browser" && this.voice) return speakBrowser(text, this.voice, this.rate);
    if (this.backend === "server") {
      let inner: SpeakHandle | null = null;
      let cancelled = false;
      const done = fetchServerAudio(text, this.lang, this.rate).then((url) => {
        if (cancelled) return "cancelled" as const;
        inner = url ? speakAudio(url, this.rate) : timerHandle(estimateSpeechMs(text, this.lang, this.rate));
        return inner.done;
      });
      return {
        done,
        cancel: () => {
          cancelled = true;
          inner?.cancel();
        },
      };
    }
    return timerHandle(estimateSpeechMs(text, this.lang, this.rate));
  }

  stopAll(): void {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }
}
