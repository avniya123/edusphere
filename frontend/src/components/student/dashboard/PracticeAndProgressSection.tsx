import Link from "next/link";
import { ArrowRight, Gamepad2, ListChecks, Trophy, TrendingUp, type LucideIcon } from "lucide-react";
import { NeoCard } from "@/components/neo/Neo";
import { NeoRing } from "@/components/neo/NeoRing";
import { loc, tr } from "@/lib/student-ui-strings";
import type { TeachingLanguage } from "@/types";
import type { SyllabusLesson, SyllabusSubject, SyllabusTopic } from "@/types/rag";

export interface PracticeTarget {
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
}

export interface SubjectProgress {
  id: string;
  name: string;
  percent: number;
}

export interface ProgressTotals {
  overallPct: number;
  completedLessons: number;
  totalLessons: number;
  passedTopics: number;
  totalTopics: number;
  bySubject: SubjectProgress[];
}

function PracticeRow({
  href,
  icon: Icon,
  title,
  hint,
  primary = false,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  hint: string;
  primary?: boolean;
}) {
  return (
    <Link
      href={href}
      className="neo-inset group flex min-h-16 items-center gap-3 p-3 transition-shadow hover:shadow-(--neo-shadow-sm) focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neo-sky-ink"
    >
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-2xl ${
          primary ? "bg-linear-to-br from-[#3b82f6] to-[#2563eb] text-white" : "bg-neo-sky text-neo-sky-ink"
        }`}
      >
        <Icon className="size-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-extrabold text-neo-ink">{title}</span>
        <span className="block truncate text-xs font-bold text-neo-ink-soft">{hint}</span>
      </span>
      <ArrowRight className="size-4 shrink-0 text-neo-ink-soft transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

/**
 * The bottom row: today's practice (a quiz on the topic the student is at, an activity, a daily
 * challenge) and progress as rings: one big ring for everything, one small ring per subject.
 */
export function PracticeAndProgressSection({
  practice,
  totals,
  uiLang,
}: {
  practice: PracticeTarget | null;
  totals: ProgressTotals;
  uiLang: TeachingLanguage;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <NeoCard aria-labelledby="practice-title" className="flex flex-col">
        <h2 id="practice-title" className="text-lg font-extrabold text-neo-ink">
          {tr("todaysPractice", uiLang)}
        </h2>
        {practice ? (
          <div className="mt-4 flex flex-1 flex-col gap-3">
            <PracticeRow
              primary
              icon={ListChecks}
              title={`${tr("startPractice", uiLang)}: ${tr("practiceQuiz", uiLang)}`}
              hint={loc(practice.topic.title, uiLang)}
              href={`/student/practice?subject=${practice.subject.id}&lesson=${practice.lesson.id}&topic=${practice.topic.id}`}
            />
            <PracticeRow
              icon={Gamepad2}
              title={tr("practiceActivity", uiLang)}
              hint={tr("practiceActivityHint", uiLang)}
              href="/student/activities"
            />
            <PracticeRow
              icon={Trophy}
              title={tr("practiceChallenge", uiLang)}
              hint={tr("practiceChallengeHint", uiLang)}
              href="/student/challenges"
            />
          </div>
        ) : (
          <p className="mt-4 font-bold text-neo-ink-soft">{tr("practiceEmpty", uiLang)}</p>
        )}
      </NeoCard>

      <NeoCard aria-labelledby="progress-title">
        <div className="flex items-center justify-between gap-3">
          <h2 id="progress-title" className="text-lg font-extrabold text-neo-ink">
            {tr("myProgress", uiLang)}
          </h2>
          <Link
            href="/student/progress"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-extrabold text-[#1d4ed8] hover:shadow-(--neo-shadow-inset-sm) focus-visible:outline-3 focus-visible:outline-neo-sky-ink"
          >
            <TrendingUp className="size-4" aria-hidden />
            {tr("details", uiLang)}
          </Link>
        </div>

        <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row sm:items-center">
          <div className="flex flex-col items-center gap-2">
            <NeoRing value={totals.overallPct} label={`${tr("overall", uiLang)} ${totals.overallPct}%`} size={132} stroke={13}>
              <span>
                <span className="block text-2xl font-extrabold text-neo-ink">{totals.overallPct}%</span>
                <span className="block text-xs font-bold text-neo-ink-soft">{tr("overall", uiLang)}</span>
              </span>
            </NeoRing>
          </div>

          <dl className="grid w-full flex-1 grid-cols-2 gap-3">
            <div className="neo-inset p-3">
              <dt className="text-xs font-bold text-neo-ink-soft">{tr("lessonsDone", uiLang)}</dt>
              <dd className="mt-1 text-2xl font-extrabold text-neo-ink">
                {totals.completedLessons}
                <span className="text-sm font-bold text-neo-ink-soft"> / {totals.totalLessons}</span>
              </dd>
            </div>
            <div className="neo-inset p-3">
              <dt className="text-xs font-bold text-neo-ink-soft">{tr("practiceDone", uiLang)}</dt>
              <dd className="mt-1 text-2xl font-extrabold text-neo-ink">
                {totals.passedTopics}
                <span className="text-sm font-bold text-neo-ink-soft"> / {totals.totalTopics}</span>
              </dd>
            </div>
          </dl>
        </div>

        {totals.bySubject.length > 0 && (
          <div className="mt-5">
            <h3 className="text-sm font-extrabold text-neo-ink-soft">{tr("bySubject", uiLang)}</h3>
            <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
              {totals.bySubject.map((s) => (
                <li key={s.id} className="flex min-w-0 flex-col items-center gap-1.5 text-center">
                  <NeoRing value={s.percent} label={`${s.name} ${s.percent}%`} size={64} stroke={7}>
                    <span className="text-xs font-extrabold text-neo-ink">{s.percent}%</span>
                  </NeoRing>
                  <span className="w-full truncate text-xs font-bold text-neo-ink-soft" title={s.name}>
                    {s.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </NeoCard>
    </div>
  );
}
