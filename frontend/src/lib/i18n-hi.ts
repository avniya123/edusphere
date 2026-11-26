import type { TranslationKey } from "./i18n";

/**
 * Hindi (हिन्दी) interface strings for the student portal shell.
 *
 * Deliberately partial: any key not listed falls back to English in `translate()`, so a page
 * that has not been translated yet shows English instead of a blank or a raw key. Add keys
 * here as screens are translated.
 */
export const hi: Partial<Record<TranslationKey, string>> = {
  "app.name": "एडुस्फीयर",
  "app.tagline": "पाठ्यपुस्तकें, वीडियो, प्रयोगशालाएँ और पत्रिकाएँ — सब एक ही जगह",

  "nav.home": "होम",
  "nav.downloads": "डाउनलोड",
  "nav.mySubjects": "मेरे विषय",
  "nav.myLessons": "मेरे पाठ",
  "nav.practice": "अभ्यास",
  "nav.activities": "गतिविधियाँ",
  "nav.myProgress": "मेरी प्रगति",
  "nav.settings": "सेटिंग्स",

  "header.signOut": "साइन आउट",
  "header.notifications": "सूचनाएँ",
  "header.openMenu": "मेनू खोलें",
  "header.closeMenu": "मेनू बंद करें",
  "header.language": "भाषा",
  "header.noNotifications": "सब कुछ देख लिया गया है।",
};
