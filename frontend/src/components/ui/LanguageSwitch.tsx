"use client";

import { useLanguage } from "@/lib/language";
import type { Language } from "@/types";

const options: { value: Language; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "te", label: "తెలుగు" },
];

export function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t("header.language")}
      className="inline-flex rounded-full bg-background p-1 shadow-(--neo-shadow-inset-sm)"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => setLang(o.value)}
          aria-pressed={lang === o.value}
          className={`min-w-10 rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
            lang === o.value
              ? "bg-linear-to-br from-[#3b82f6] to-[#2563eb] text-white shadow-[0_4px_10px_rgb(37_99_235/0.35)]"
              : "text-muted hover:text-foreground"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
