"use client";

import { useCallback } from "react";
import type { Language, TeachingLanguage } from "@/types";
import { translate, type TranslationKey } from "./i18n";
import { useStoredString, writeStored } from "./local-store";

const LANGUAGE_KEY = "edusphere.demo.language";

/**
 * The student's chosen language.
 *
 * `uiLang` is what the person picked: English, Telugu or Hindi. `lang` is the language the
 * *content* of most screens exists in (English or Telugu). Hindi has interface strings for the
 * portal shell and the dashboard, but the curriculum data is only authored in English and
 * Telugu, so for content `lang` stays "en" when Hindi is chosen. Screens that have Hindi
 * strings read `uiLang`; the rest keep working unchanged.
 */
export function useLanguage() {
  const stored = useStoredString(LANGUAGE_KEY);
  const uiLang: TeachingLanguage = stored === "te" || stored === "hi" ? stored : "en";
  const lang: Language = uiLang === "te" ? "te" : "en";

  const t = useCallback(
    (key: TranslationKey) => translate(uiLang, key),
    [uiLang],
  );

  const setLang = useCallback((next: TeachingLanguage) => {
    writeStored(LANGUAGE_KEY, next);
  }, []);

  return { lang, uiLang, setLang, t };
}
