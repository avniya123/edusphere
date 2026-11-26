"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ContinueLearningCard } from "@/components/student/dashboard/ContinueLearningCard";
import {
  PracticeAndProgressSection,
  type ProgressTotals,
} from "@/components/student/dashboard/PracticeAndProgressSection";
import { SubjectCard } from "@/components/student/dashboard/SubjectCard";
import { getSubjectsForClass } from "@/data/telangana-syllabus";
import { getStudentUiStage } from "@/lib/grade-adapter";
import { getSubjectDefaultLanguage } from "@/lib/language-intelligence";
import { useLanguage } from "@/lib/language";
import {
  isLessonCompleted,
  isLessonUnlocked,
  useActiveRagStudent,
  useStudentRagProgress,
} from "@/lib/rag-store";
import { useStudent } from "@/lib/student";
import { loc, tr } from "@/lib/student-ui-strings";
import type {
  ClassGrade,
  SyllabusLesson,
  SyllabusSubject,
  SyllabusTopic,
} from "@/types/rag";

interface HistoryItem {
  id: string;
  subjectId: string | null;
  lessonId: string | null;
  topicId: string | null;
  createdAt: string;
}

interface TopicTriple {
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
}

function findTopicTriple(
  subjects: SyllabusSubject[],
  subjectId?: string | null,
  lessonId?: string | null,
  topicId?: string | null,
): TopicTriple | null {
  for (const subject of subjects) {
    if (subjectId && subject.id !== subjectId) continue;
    for (const lesson of subject.lessons) {
      if (lessonId && lesson.id !== lessonId) continue;
      for (const topic of lesson.topics) {
        if (!topicId || topic.id === topicId) {
          return { subject, lesson, topic };
        }
      }
    }
  }
  return null;
}

/** A subject's name the way its textbook is written: Telugu and Hindi books keep their own script. */
function subjectLabel(subject: SyllabusSubject, uiLang: "en" | "te" | "hi"): string {
  const native = getSubjectDefaultLanguage(subject);
  return native === "en" ? loc(subject.name, uiLang) : loc(subject.name, native);
}

export function StudentDashboard() {
  const { uiLang } = useLanguage();
  const student = useStudent();
  const { student: ragStudent } = useActiveRagStudent();

  const studentId = ragStudent?.id ?? student.id;
  const effectiveGrade = (ragStudent?.classGrade ?? student.grade ?? 6) as ClassGrade;
  const isEarlyPrimary = getStudentUiStage(effectiveGrade) === "1-2";

  const { subjects } = getSubjectsForClass(effectiveGrade);
  const { progress } = useStudentRagProgress(studentId);
  const [recentHistory, setRecentHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const res = await fetch(`/api/students?studentId=${encodeURIComponent(studentId)}`, { cache: "no-store" });
        if (!res.ok || !active) return;
        const data = (await res.json()) as { history?: HistoryItem[] };
        if (Array.isArray(data.history)) setRecentHistory(data.history);
      } catch {
        // Offline: the dashboard falls back to the first unfinished topic.
      }
    })();
    return () => {
      active = false;
    };
  }, [studentId]);

  const summary = useMemo(() => {
    let totalLessons = 0;
    let completedLessons = 0;
    let totalTopics = 0;
    let passedTopics = 0;
    let firstIncomplete: TopicTriple | null = null;
    let practiceTarget: TopicTriple | null = null;
    const bySubject: ProgressTotals["bySubject"] = [];

    for (const subject of subjects) {
      let subjectTopics = 0;
      let subjectPassed = 0;
      const sortedLessons = [...subject.lessons].sort((a, b) => a.order - b.order);
      for (const lesson of sortedLessons) {
        totalLessons += 1;
        if (isLessonCompleted(lesson, progress)) completedLessons += 1;
        const unlocked = isLessonUnlocked(subject, lesson.order, progress);

        const sortedTopics = [...lesson.topics].sort((a, b) => a.order - b.order);
        for (const topic of sortedTopics) {
          totalTopics += 1;
          subjectTopics += 1;
          const rec = progress.topics[topic.id];
          if (rec?.assignmentPassed) {
            passedTopics += 1;
            subjectPassed += 1;
          } else if (unlocked) {
            if (!firstIncomplete) firstIncomplete = { subject, lesson, topic };
            if (!practiceTarget && (rec?.explanationViewed || firstIncomplete?.topic.id === topic.id)) {
              practiceTarget = { subject, lesson, topic };
            }
          }
        }
      }
      bySubject.push({
        id: subject.id,
        name: subjectLabel(subject, uiLang),
        percent: subjectTopics > 0 ? Math.round((subjectPassed / subjectTopics) * 100) : 0,
      });
    }

    return {
      totals: {
        overallPct: totalTopics > 0 ? Math.round((passedTopics / totalTopics) * 100) : 0,
        completedLessons,
        totalLessons,
        passedTopics,
        totalTopics,
        bySubject,
      } satisfies ProgressTotals,
      firstIncomplete: firstIncomplete as TopicTriple | null,
      practiceTarget: (practiceTarget ?? firstIncomplete) as TopicTriple | null,
    };
  }, [subjects, progress, uiLang]);

  // Where the student last was, else the first topic they have not passed, else the very first topic.
  const continueEntry = useMemo<TopicTriple | null>(() => {
    for (const ev of recentHistory) {
      if (ev.subjectId && ev.lessonId && ev.topicId) {
        const match = findTopicTriple(subjects, ev.subjectId, ev.lessonId, ev.topicId);
        if (match) return match;
      }
    }
    if (summary.firstIncomplete) return summary.firstIncomplete;
    const subject = subjects[0];
    const lesson = subject?.lessons[0];
    const topic = lesson?.topics[0];
    return subject && lesson && topic ? { subject, lesson, topic } : null;
  }, [recentHistory, subjects, summary.firstIncomplete]);

  const continuePct = useMemo(() => {
    if (!continueEntry) return 0;
    const topics = continueEntry.lesson.topics;
    if (topics.length === 0) return 0;
    let score = 0;
    for (const t of topics) {
      const rec = progress.topics[t.id];
      if (rec?.assignmentPassed) score += 100;
      else if (rec?.explanationViewed) score += 50;
    }
    return Math.round(score / topics.length);
  }, [continueEntry, progress.topics]);

  return (
    <div className="space-y-6">
      {continueEntry && (
        <ContinueLearningCard entry={continueEntry} percent={continuePct} uiLang={uiLang} large={isEarlyPrimary} />
      )}

      <section aria-labelledby="subjects-title">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 id="subjects-title" className="text-lg font-extrabold text-neo-ink">
            {tr("mySubjects", uiLang)}
          </h2>
          <Link
            href="/student/syllabus"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-extrabold text-[#1d4ed8] hover:shadow-(--neo-shadow-inset-sm) focus-visible:outline-3 focus-visible:outline-neo-sky-ink"
          >
            {tr("viewAll", uiLang)}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {subjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              percent={summary.totals.bySubject.find((x) => x.id === subject.id)?.percent ?? 0}
              uiLang={uiLang}
            />
          ))}
        </div>
      </section>

      <PracticeAndProgressSection practice={summary.practiceTarget} totals={summary.totals} uiLang={uiLang} />
    </div>
  );
}
