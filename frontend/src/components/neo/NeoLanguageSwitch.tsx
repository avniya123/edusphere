"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Languages } from "lucide-react";
import type { TeachingLanguage } from "@/types";

const OPTIONS: { value: TeachingLanguage; label: string; name: string }[] = [
  { value: "en", label: "EN", name: "English" },
  { value: "te", label: "తె", name: "తెలుగు" },
  { value: "hi", label: "हि", name: "हिन्दी" },
];

/**
 * Language picker: one button showing the current language; clicking it opens a dropdown with
 * English, Telugu and Hindi. Closes on outside click, Escape, or choosing a language.
 */
export function NeoLanguageSwitch({
  value,
  onChange,
  label,
}: {
  value: TeachingLanguage;
  onChange: (next: TeachingLanguage) => void;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = OPTIONS.find((o) => o.value === value) ?? OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${current.name}`}
        className="neo-raised-sm inline-flex min-h-12 items-center gap-1.5 !rounded-full px-3 text-sm font-extrabold text-neo-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neo-sky-ink"
      >
        <Languages className="size-4 text-[#2563eb]" aria-hidden />
        <span lang={current.value}>{current.label}</span>
        <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>

      {open && (
        <ul role="listbox" aria-label={label} className="neo-raised absolute right-0 z-30 mt-3 w-44 p-2">
          {OPTIONS.map((o) => {
            const active = o.value === value;
            return (
              <li key={o.value} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  lang={o.value}
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-xl px-3 text-left text-sm font-bold transition-colors ${
                    active ? "bg-[#2563eb] text-white" : "text-neo-ink hover:shadow-(--neo-shadow-inset-sm)"
                  }`}
                >
                  {o.name}
                  {active && <Check className="size-4" aria-hidden />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
