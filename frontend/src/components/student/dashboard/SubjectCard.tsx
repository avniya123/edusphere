import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getSubjectDefaultLanguage } from "@/lib/language-intelligence";
import { loc, tr } from "@/lib/student-ui-strings";
import type { TeachingLanguage, ToneKey } from "@/types";
import type { SyllabusSubject } from "@/types/rag";
import { SymbolGlyph, subjectSymbols } from "./subjectSymbols";

/** Per-tone look: pastel gradient card, glyph colour, and progress-bar colour. */
const LOOK: Record<ToneKey, { card: string; glyph: string; bar: string }> = {
  indigo: { card: "from-[#e2d9ff] to-[#f3eeff]", glyph: "text-[#6d4fd8]", bar: "from-[#a78bfa] to-[#7c3aed]" },
  teal: { card: "from-[#cdf3e0] to-[#eefaf4]", glyph: "text-[#0f8a5f]", bar: "from-[#4ade80] to-[#16a34a]" },
  amber: { card: "from-[#ffeeb8] to-[#fff9e3]", glyph: "text-[#b7791f]", bar: "from-[#fbbf24] to-[#f59e0b]" },
  rose: { card: "from-[#ffd5da] to-[#fff0f2]", glyph: "text-[#e11d48]", bar: "from-[#fb7185] to-[#f43f5e]" },
  sky: { card: "from-[#c9e3ff] to-[#eaf4ff]", glyph: "text-[#2563eb]", bar: "from-[#60a5fa] to-[#2563eb]" },
};

/**
 * A subject as a pastel gradient card: a glossy white circle with the subject's own symbol, the
 * name and chapter count, a chevron, and the student's progress bar below. One link to the book list.
 */
export function SubjectCard({
  subject,
  percent,
  uiLang,
}: {
  subject: SyllabusSubject;
  percent: number;
  uiLang: TeachingLanguage;
}) {
  const { lead } = subjectSymbols(subject);
  const look = LOOK[subject.tone] ?? LOOK.sky;
  // A Telugu or Hindi textbook keeps its native title.
  const native = getSubjectDefaultLanguage(subject);
  const title = native === "en" ? loc(subject.name, uiLang) : loc(subject.name, native);
  const pct = Math.max(0, Math.min(100, Math.round(percent)));

  return (
    <Link
      href={`/student/syllabus?subject=${subject.id}`}
      className={`group block rounded-3xl border border-white/80 bg-linear-to-br p-4 shadow-(--neo-shadow) transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neo-sky-ink sm:p-5 ${look.card}`}
    >
      <div className="flex items-center gap-4">
        <span
          className={`grid size-16 shrink-0 place-items-center rounded-full bg-white shadow-[0_6px_14px_rgb(79_100_180/0.2),inset_0_-3px_6px_rgb(79_100_180/0.08)] ${look.glyph}`}
        >
          <SymbolGlyph symbol={lead} className={typeof lead === "string" ? "text-3xl" : "size-8"} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-lg font-extrabold leading-snug text-neo-ink" lang={native === "en" ? undefined : native}>
            {title}
          </h3>
          <p className="text-sm font-semibold text-neo-ink-soft">{tr("chapters", uiLang, { n: subject.lessons.length })}</p>
        </div>
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-neo-ink shadow-(--neo-shadow-sm) transition-transform group-hover:translate-x-0.5"
        >
          <ChevronRight className="size-5" />
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div
          role="progressbar"
          aria-label={`${title} ${pct}%`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          className="h-3.5 flex-1 rounded-full bg-white/80 p-0.5 shadow-(--neo-shadow-inset-sm)"
        >
          <div
            className={`h-full rounded-full bg-linear-to-r transition-[width] duration-700 ${look.bar}`}
            style={{ width: `${pct}%`, minWidth: pct > 0 ? "0.5rem" : 0 }}
          />
        </div>
        <span className="w-10 text-right text-sm font-extrabold text-neo-ink">{pct}%</span>
      </div>
    </Link>
  );
}
