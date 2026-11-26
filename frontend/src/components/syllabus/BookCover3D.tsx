"use client";

import { useState } from "react";
import { BookOpen } from "lucide-react";
import { getSubjectDefaultLanguage } from "@/lib/language-intelligence";
import type { TeachingLanguage, ToneKey } from "@/types";
import type { SyllabusSubject } from "@/types/rag";

const TONE_BG: Record<ToneKey, string> = {
  indigo: "from-indigo-600 to-purple-800",
  teal: "from-emerald-600 to-teal-800",
  amber: "from-amber-500 to-orange-700",
  rose: "from-rose-500 to-pink-800",
  sky: "from-sky-500 to-blue-800",
};

/**
 * A textbook shown as a tall, portrait book. On hover or keyboard focus the front cover swings
 * open on its spine (a CSS 3D rotation) to reveal the pages inside. The whole book is one link.
 */
export function BookCover3D({
  subject,
  classGrade,
  title,
  caption,
  onOpen,
  lang,
}: {
  subject: SyllabusSubject;
  classGrade: number;
  title: string;
  caption: string;
  onOpen: () => void;
  lang: TeachingLanguage;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  // The scanned first page of these books is a two-page spread (back cover + front cover).
  const [spread, setSpread] = useState(false);
  const cover = subject.textbookCoverImage || `/textbooks/class-${classGrade}/${subject.id}/page-001.webp`;
  const native = getSubjectDefaultLanguage(subject);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="book3d group mx-auto block w-full max-w-[13.5rem] cursor-pointer rounded-xl focus-visible:outline-3 focus-visible:outline-offset-8 focus-visible:outline-neo-sky-ink"
    >
      <div className="book3d-stage">
        <div className="book3d-book">
          {/* the pages inside, seen when the cover opens */}
          <div className="book3d-pages" aria-hidden>
            <span className="book3d-pages-label">
              <BookOpen className="size-7" />
            </span>
          </div>

          {/* the front cover, hinged on its left edge */}
          <div className="book3d-cover">
            {!imageFailed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={cover}
                alt={`${title} - Class ${classGrade}`}
                loading="lazy"
                draggable={false}
                onError={() => setImageFailed(true)}
                onLoad={(e) => setSpread(e.currentTarget.naturalWidth > e.currentTarget.naturalHeight * 1.1)}
                // A spread is drawn twice as wide and pulled left so only its right half, the front cover, shows.
                className={spread ? "h-full max-w-none object-cover object-right" : "size-full object-cover"}
                style={spread ? { width: "200%", marginLeft: "-100%" } : undefined}
              />
            ) : (
              <div className={`flex size-full flex-col items-center justify-center gap-3 bg-linear-to-br p-5 text-center text-white ${TONE_BG[subject.tone] ?? TONE_BG.indigo}`}>
                <BookOpen className="size-12 opacity-90" aria-hidden />
                <p className="text-xl font-extrabold leading-tight" lang={native === "en" ? undefined : native}>
                  {title}
                </p>
                <p className="text-xs font-bold opacity-80">Class {classGrade}</p>
              </div>
            )}
            <span className="book3d-spine" aria-hidden />
            <span className="book3d-gloss" aria-hidden />
          </div>
        </div>
      </div>

      <div className="mt-5 text-center">
        <span className="block text-lg font-extrabold leading-snug text-neo-ink" lang={native === "en" ? undefined : native}>
          {title}
        </span>
        <span className="mt-0.5 block text-sm font-semibold text-neo-ink-soft" lang={lang}>
          {caption}
        </span>
      </div>
    </button>
  );
}
