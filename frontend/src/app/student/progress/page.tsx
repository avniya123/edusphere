"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { getSubjectsForClass } from "@/data/telangana-syllabus";
import { getStudentUiStage } from "@/lib/grade-adapter";
import { getSubjectDefaultLanguage } from "@/lib/language-intelligence";
import { useLanguage } from "@/lib/language";
import {
  isLessonCompleted,
  useActiveRagStudent,
  useStudentRagProgress,
} from "@/lib/rag-store";
import { useStudent } from "@/lib/student";
import type { ClassGrade, SyllabusLesson, SyllabusSubject, SyllabusTopic } from "@/types/rag";

interface TopicProgressRow {
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
  bestScore: number;
  attempts: number;
  passed: boolean;
  viewed: boolean;
}

export default function StudentProgressPage() {
  const { lang } = useLanguage();
  const student = useStudent();
  const { student: ragStudent } = useActiveRagStudent();

  const studentId = ragStudent?.id ?? student.id;
  const effectiveGrade = (ragStudent?.classGrade ?? student.grade ?? 6) as ClassGrade;
  const uiStage = getStudentUiStage(effectiveGrade);
  const isEarlyPrimary = uiStage === "1-2";

  const { subjects } = getSubjectsForClass(effectiveGrade);
  const { progress } = useStudentRagProgress(studentId);

  const stats = useMemo(() => {
    let totalLessons = 0;
    let completedLessons = 0;
    let totalTopics = 0;
    let passedTopics = 0;
    let scoredSum = 0;
    let scoredCount = 0;

    const subjectRows: Array<{
      subject: SyllabusSubject;
      completedLessons: number;
      totalLessons: number;
      passedTopics: number;
      totalTopics: number;
      pct: number;
    }> = [];

    const revisionTopics: TopicProgressRow[] = [];
    const recentResults: TopicProgressRow[] = [];

    for (const subject of subjects) {
      let subjLessonsDone = 0;
      let subjTopicsTotal = 0;
      let subjTopicsPassed = 0;

      for (const lesson of subject.lessons) {
        totalLessons += 1;
        if (isLessonCompleted(lesson, progress)) {
          completedLessons += 1;
          subjLessonsDone += 1;
        }
        for (const topic of lesson.topics) {
          totalTopics += 1;
          subjTopicsTotal += 1;
          const rec = progress.topics[topic.id];
          const passed = rec?.assignmentPassed === true;
          const viewed = rec?.explanationViewed === true;
          const bestScore = rec?.bestScore ?? 0;
          const attempts = rec?.attempts ?? 0;

          if (passed) {
            passedTopics += 1;
            subjTopicsPassed += 1;
          }
          if (attempts > 0) {
            scoredSum += bestScore;
            scoredCount += 1;
            recentResults.push({
              subject,
              lesson,
              topic,
              bestScore,
              attempts,
              passed,
              viewed,
            });
          }

          if ((viewed && !passed) || (attempts > 0 && bestScore < 80)) {
            revisionTopics.push({
              subject,
              lesson,
              topic,
              bestScore,
              attempts,
              passed,
              viewed,
            });
          }
        }
      }

      const pct =
        subjTopicsTotal > 0 ? Math.round((subjTopicsPassed / subjTopicsTotal) * 100) : 0;
      subjectRows.push({
        subject,
        completedLessons: subjLessonsDone,
        totalLessons: subject.lessons.length,
        passedTopics: subjTopicsPassed,
        totalTopics: subjTopicsTotal,
        pct,
      });
    }

    const avgScore = scoredCount > 0 ? Math.round(scoredSum / scoredCount) : 0;
    const overallPct =
      totalTopics > 0 ? Math.round((passedTopics / totalTopics) * 100) : 0;

    return {
      totalLessons,
      completedLessons,
      totalTopics,
      passedTopics,
      avgScore,
      scoredCount,
      overallPct,
      subjectRows,
      revisionTopics,
      recentResults,
    };
  }, [subjects, progress]);

  return (
    <div className="space-y-6">
      <PageHeader
        title={lang === "te" ? "నా పురోగతి" : "My Progress"}
        subtitle={
          lang === "te"
            ? `${ragStudent?.name ?? student.name} • తరగతి ${effectiveGrade} • మీరు పూర్తి చేసిన పాఠాలు మరియు అభ్యాసాలు`
            : `${ragStudent?.name ?? student.name} • Class ${effectiveGrade} • Clear overview of your lessons, practice scores, and topics to review`
        }
      />

      {/* Simple Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-muted">
            <BookOpen className="size-4 text-primary" aria-hidden />
            {lang === "te" ? "పూర్తయిన పాఠాలు" : "Lessons Completed"}
          </div>
          <p className="mt-2 text-3xl font-extrabold text-foreground">
            {stats.completedLessons}
            <span className="text-sm font-semibold text-muted">
              {" "}
              / {stats.totalLessons}
            </span>
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-muted">
            <CheckCircle2 className="size-4 text-secondary" aria-hidden />
            {lang === "te" ? "పూర్తయిన అభ్యాసాలు" : "Topics Mastered"}
          </div>
          <p className="mt-2 text-3xl font-extrabold text-secondary">
            {stats.passedTopics}
            <span className="text-sm font-semibold text-muted">
              {" "}
              / {stats.totalTopics}
            </span>
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-muted">
            {isEarlyPrimary ? (
              <Award className="size-4 text-accent" aria-hidden />
            ) : (
              <TrendingUp className="size-4 text-primary" aria-hidden />
            )}
            {isEarlyPrimary
              ? lang === "te"
                ? "మొత్తం పురోగతి"
                : "Learning Progress"
              : lang === "te"
                ? "సగటు అభ్యాస స్కోరు"
                : "Average Practice Score"}
          </div>
          <p className="mt-2 text-3xl font-extrabold text-primary">
            {isEarlyPrimary
              ? `${stats.overallPct}%`
              : stats.scoredCount > 0
                ? `${stats.avgScore}%`
                : "—"}
          </p>
        </Card>
      </div>

      {/* Subject-wise Simple Progress */}
      <Card title={lang === "te" ? "విషయాల వారీ పురోగతి" : "Progress by Subject"}>
        <div className="space-y-4">
          {stats.subjectRows.map((row) => {
            const defLang = getSubjectDefaultLanguage(row.subject);
            const name =
              defLang === "te"
                ? row.subject.name.te
                : defLang === "hi"
                  ? row.subject.name.hi ?? row.subject.name.en
                  : row.subject.name[lang] || row.subject.name.en;
            return (
              <div key={row.subject.id} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-bold text-foreground">{name}</span>
                  <span className="text-xs font-semibold text-muted">
                    {row.completedLessons}/{row.totalLessons} chapters •{" "}
                    <span className="font-bold text-primary">{row.pct}%</span>
                  </span>
                </div>
                <ProgressBar value={row.pct} label={`${name} progress ${row.pct}%`} />
              </div>
            );
          })}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Topics That Need Revision */}
        <Card title={lang === "te" ? "పునశ్చరణ చేయాల్సిన అంశాలు" : "Topics to Review"}>
          {stats.revisionTopics.length === 0 ? (
            <div className="rounded-2xl bg-background p-5 text-center">
              <p className="text-sm font-semibold text-foreground">
                {lang === "te"
                  ? "అద్భుతం! ప్రస్తుతం పునశ్చరణ అవసరమైన అంశాలు లేవు."
                  : "Great job! You have no topics needing extra revision right now."}
              </p>
              <Link
                href="/student/syllabus"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                Explore Next Chapter <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {stats.revisionTopics.map((item) => (
                <li
                  key={item.topic.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-background/60 p-3.5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-xs font-semibold text-muted">
                      {item.subject.name[lang] || item.subject.name.en}
                    </p>
                    <p className="text-sm font-bold text-foreground">
                      {item.topic.title[lang] || item.topic.title.en}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      {item.attempts > 0 ? (
                        <Badge variant="warning">Best Score: {item.bestScore}%</Badge>
                      ) : (
                        <Badge variant="neutral">Lesson Viewed • Needs Practice</Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Link
                      href={`/student/syllabus/${item.subject.id}/${item.lesson.id}/${item.topic.id}`}
                      className="inline-flex items-center gap-1 rounded-xl border border-line bg-white px-3 py-1.5 text-xs font-bold text-foreground hover:border-primary/40 hover:text-primary"
                    >
                      <RotateCcw className="size-3.5" aria-hidden />
                      Review
                    </Link>
                    <Link
                      href={`/student/practice?subject=${item.subject.id}&lesson=${item.lesson.id}&topic=${item.topic.id}`}
                      className="rounded-xl bg-primary px-3 py-1.5 text-xs font-bold text-white hover:opacity-95"
                    >
                      Practice
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Practice Results */}
        <Card title={lang === "te" ? "ఇటీవలి అభ్యాస ఫలితాలు" : "Practice Results"}>
          {stats.recentResults.length === 0 ? (
            <div className="rounded-2xl bg-background p-5 text-center">
              <p className="text-sm text-muted">
                {lang === "te"
                  ? "మీరు పూర్తి చేసిన అభ్యాసాల ఫలితాలు ఇక్కడ కనిపిస్తాయి."
                  : "Complete a topic practice quiz to see your saved results here."}
              </p>
              <Link
                href="/student/practice"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                Go to Practice <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </div>
          ) : (
            <ul className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {stats.recentResults.map((item) => (
                <li
                  key={item.topic.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-white p-3.5"
                >
                  <div>
                    <p className="text-xs font-semibold text-muted">
                      {item.subject.name[lang] || item.subject.name.en}
                    </p>
                    <p className="text-sm font-bold text-foreground">
                      {item.topic.title[lang] || item.topic.title.en}
                    </p>
                    <p className="text-[11px] text-muted">
                      {item.attempts} attempt{item.attempts === 1 ? "" : "s"}
                    </p>
                  </div>
                  <Badge variant={item.passed ? "success" : "warning"}>
                    {item.bestScore}%
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

