"use client";

import { useState } from "react";
import { Check, Download, Loader2, RotateCw } from "lucide-react";
import { saveLesson, useSavedLessons, type LessonFailure, type LessonTarget } from "@/lib/lesson-downloads";
import type { TeachingLanguage } from "@/types";

const T = {
  download: { en: "Download", te: "డౌన్‌లోడ్", hi: "डाउनलोड" },
  preparing: { en: "Preparing…", te: "సిద్ధం చేస్తున్నాం…", hi: "तैयार हो रहा है…" },
  saved: { en: "Saved", te: "సేవ్ అయ్యింది", hi: "सहेजा गया" },
  retry: { en: "Retry", te: "మళ్ళీ", hi: "फिर से" },
  hint: {
    en: "Save the tutor's explanation of this topic to use without internet",
    te: "ఇంటర్నెట్ లేకుండా వాడుకోవడానికి ఈ అంశంపై ట్యూటర్ వివరణను సేవ్ చేయండి",
    hi: "बिना इंटरनेट के उपयोग के लिए इस विषय की ट्यूटर समझाइश सहेजें",
  },
  ai: {
    en: "The AI tutor isn't running, so this lesson can't be prepared yet.",
    te: "AI ట్యూటర్ పనిచేయడం లేదు, కాబట్టి ఈ పాఠం ఇంకా సిద్ధం కాలేదు.",
    hi: "AI ट्यूटर चालू नहीं है, इसलिए यह पाठ अभी तैयार नहीं हो सका।",
  },
  net: { en: "Couldn't reach the server. Check your connection.", te: "సర్వర్‌ను చేరుకోలేకపోయాం. మీ కనెక్షన్ చూడండి.", hi: "सर्वर तक नहीं पहुँच सके। अपना कनेक्शन जाँचें।" },
  other: { en: "Couldn't save this lesson.", te: "ఈ పాఠాన్ని సేవ్ చేయలేకపోయాం.", hi: "यह पाठ सहेजा नहीं जा सका।" },
} as const;

/** The small "Download" button beside a topic's Continue button: saves the tutor's lesson for offline use. */
export function LessonDownloadButton({ target, ui }: { target: LessonTarget; ui: TeachingLanguage }) {
  const saved = useSavedLessons();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<LessonFailure | null>(null);
  const isSaved = !!saved?.some((s) => s.topicId === target.topicId && s.lang === target.lang);

  const run = async () => {
    if (busy || isSaved) return;
    setBusy(true);
    setError(null);
    setError(await saveLesson(target));
    setBusy(false);
  };

  const message = error === "ai-offline" ? T.ai[ui] : error === "network" ? T.net[ui] : error ? T.other[ui] : null;
  const label = busy ? T.preparing[ui] : isSaved ? T.saved[ui] : error ? T.retry[ui] : T.download[ui];

  return (
    <button
      type="button"
      onClick={() => void run()}
      disabled={busy}
      aria-busy={busy}
      title={message ?? T.hint[ui]}
      aria-label={`${label}: ${target.title}`}
      className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-2xl border px-3 text-xs font-bold transition ${
        isSaved
          ? "border-[#bfe5cf] bg-[#e8f8ef] text-[#0b7a43]"
          : error
            ? "border-[#f3c3c3] bg-[#fff1f1] text-[#b4232f]"
            : "border-line bg-white text-primary hover:border-primary/40"
      } disabled:opacity-80`}
    >
      {busy ? (
        <Loader2 className="size-4 animate-spin" aria-hidden />
      ) : isSaved ? (
        <Check className="size-4" aria-hidden />
      ) : error ? (
        <RotateCw className="size-4" aria-hidden />
      ) : (
        <Download className="size-4" aria-hidden />
      )}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
