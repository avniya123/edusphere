"use client";

import { Narrator, type SpeakHandle } from "@/lib/tutor-narration";
import type { TeachingLanguage } from "@/types";

/** One thing to say. `lang: "mixed"` is Telugu with English words in it: each run is spoken by the matching voice. */
export interface SpeechUnit {
  text: string;
  lang: TeachingLanguage | "mixed";
  /** Free tag the caller uses to know where it is (for example the page index). */
  tag?: number;
}

const wordLang = (w: string): TeachingLanguage | null =>
  /[ఀ-౿]/.test(w) ? "te" : /[ऀ-ॿ]/.test(w) ? "hi" : /[A-Za-z]/.test(w) ? "en" : null;

/** Splits mixed text into runs of one script so each run can be read by a voice that can pronounce it. */
export function splitRuns(text: string): { text: string; lang: TeachingLanguage }[] {
  const runs: { text: string; lang: TeachingLanguage }[] = [];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const l = wordLang(word) ?? runs[runs.length - 1]?.lang ?? "en"; // digits and marks stay with the run before
    const last = runs[runs.length - 1];
    if (last && last.lang === l) last.text += ` ${word}`;
    else runs.push({ text: word, lang: l });
  }
  return runs;
}

/** Sentences small enough to speak (and to highlight) one at a time. */
export function splitSentences(text: string, max = 230): string[] {
  const out: string[] = [];
  for (const raw of text.replace(/\s+/g, " ").split(/(?<=[.!?।])\s+/)) {
    let s = raw.trim();
    while (s.length > max) {
      const cut = Math.max(s.lastIndexOf(", ", max), s.lastIndexOf("; ", max), s.lastIndexOf(" ", max));
      const at = cut > 40 ? cut + 1 : max;
      out.push(s.slice(0, at).trim());
      s = s.slice(at).trim();
    }
    if (s.length > 1) out.push(s);
  }
  return out;
}

/**
 * Speaks a list of units one after another at a chosen speed. Uses the installed voice for each
 * language, then the local neural voice, then a reading-pace timer (so highlighting still moves
 * when the device has no voice for that language).
 */
export class ReadAlong {
  private narrators = new Map<TeachingLanguage, Narrator>();
  private handle: SpeakHandle | null = null;
  private token = 0;

  constructor(private rate: number) {}

  private async narrator(lang: TeachingLanguage): Promise<Narrator> {
    let n = this.narrators.get(lang);
    if (!n) {
      n = new Narrator(lang, this.rate);
      await n.init();
      this.narrators.set(lang, n);
    }
    return n;
  }

  /** Whether each language is read by a real voice (false = only a timed caption). */
  async voices(langs: TeachingLanguage[]): Promise<Partial<Record<TeachingLanguage, boolean>>> {
    const result: Partial<Record<TeachingLanguage, boolean>> = {};
    for (const l of langs) result[l] = (await this.narrator(l)).backend !== "captions";
    return result;
  }

  async play(units: SpeechUnit[], from: number, hooks: { onUnit: (i: number) => void; onDone: () => void }): Promise<void> {
    this.stop();
    const mine = ++this.token;
    for (let i = from; i < units.length; i++) {
      if (mine !== this.token) return;
      hooks.onUnit(i);
      const u = units[i];
      const runs = u.lang === "mixed" ? splitRuns(u.text) : [{ text: u.text, lang: u.lang }];
      for (const run of runs) {
        if (mine !== this.token) return;
        const n = await this.narrator(run.lang);
        if (mine !== this.token) return;
        this.handle = n.speak(run.text);
        if ((await this.handle.done) === "cancelled" || mine !== this.token) return;
      }
    }
    if (mine === this.token) hooks.onDone();
  }

  stop(): void {
    this.token++;
    this.handle?.cancel();
    this.handle = null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }
}
