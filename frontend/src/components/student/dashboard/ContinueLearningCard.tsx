import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TutorAvatar } from "@/components/tutor/TutorAvatar";
import { getSubjectDefaultLanguage } from "@/lib/language-intelligence";
import { loc, tr } from "@/lib/student-ui-strings";
import type { TeachingLanguage } from "@/types";
import type { SyllabusLesson, SyllabusSubject, SyllabusTopic } from "@/types/rag";

export interface ContinueEntry {
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
}

/**
 * Resume banner: a vivid blue-to-purple card with soft clouds and sparkles. It shows where the
 * student stopped, how far through the chapter they are (green bar), and a yellow Continue button.
 */
export function ContinueLearningCard({
  entry,
  percent,
  uiLang,
  large,
}: {
  entry: ContinueEntry;
  percent: number;
  uiLang: TeachingLanguage;
  large: boolean;
}) {
  const pct = Math.max(0, Math.min(100, Math.round(percent)));
  // A Telugu or Hindi book keeps its native title, like its cover does.
  const native = getSubjectDefaultLanguage(entry.subject);
  const subjectName = native === "en" ? loc(entry.subject.name, uiLang) : loc(entry.subject.name, native);
  const chapter = loc(entry.lesson.title, uiLang);
  const topic = loc(entry.topic.title, uiLang);

  return (
    <section
      aria-label={tr("continueLearning", uiLang)}
      className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#3b82f6] via-[#5b7cf6] to-[#8b5cf6] p-5 text-white shadow-[0_16px_36px_rgb(79_100_220/0.35)] sm:p-7"
    >
      <span aria-hidden className="pointer-events-none absolute -bottom-10 left-10 h-24 w-56 rounded-full bg-white/25 blur-xl" />
      <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-40 w-64 rounded-full bg-white/20 blur-2xl" />
      <span aria-hidden className="pointer-events-none absolute right-1/3 top-4 text-lg text-white/80">✦</span>
      <span aria-hidden className="pointer-events-none absolute right-10 top-1/2 text-sm text-white/70">✦</span>
      <span aria-hidden className="pointer-events-none absolute left-1/2 top-3 text-xs text-white/70">✦</span>

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
        <TutorAvatar mood="cheering" lang={uiLang} size={large ? 128 : 112} className="hidden shrink-0 sm:block [&_figcaption]:hidden" />

        <div className="min-w-0 flex-1">
          <span className="inline-flex items-center rounded-full bg-white/25 px-3 py-1 text-xs font-extrabold backdrop-blur">
            {tr("continueLearning", uiLang)}
          </span>
          <p className="mt-2 text-sm font-bold text-white/90">
            {subjectName} • {chapter}
          </p>
          <h2 className={`mt-0.5 font-extrabold leading-tight ${large ? "text-3xl" : "text-2xl"}`}>{topic}</h2>

          <div className="mt-4 max-w-lg">
            <div className="mb-1.5 flex items-center justify-between text-sm font-extrabold">
              <span>{tr("lessonProgress", uiLang)}</span>
              <span>{tr("complete", uiLang, { n: pct })}</span>
            </div>
            <div
              role="progressbar"
              aria-label={tr("lessonProgress", uiLang)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
              className="h-4 rounded-full bg-white/35 p-1"
            >
              <div
                className="h-full rounded-full bg-linear-to-r from-[#22c55e] to-[#4ade80] shadow-[0_0_8px_rgb(34_197_94/0.6)] transition-[width] duration-700 ease-out"
                style={{ width: `${pct}%`, minWidth: pct > 0 ? "0.5rem" : 0 }}
              />
            </div>
          </div>
        </div>

        <Link
          href={`/student/syllabus/${entry.subject.id}/${entry.lesson.id}/${entry.topic.id}`}
          className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-linear-to-b from-[#fde047] to-[#facc15] font-extrabold text-[#5b3b00] shadow-[0_8px_18px_rgb(250_204_21/0.45),inset_0_1px_0_rgb(255_255_255/0.6)] transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white active:translate-y-0.5 ${large ? "min-h-16 px-9 text-xl" : "min-h-14 px-8 text-lg"}`}
        >
          {tr("continue", uiLang)}
          <ArrowRight className="size-5" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
