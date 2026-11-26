"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lock,
  PlayCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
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
import type { ClassGrade } from "@/types/rag";

export default function StudentLessonsPage() {
  const { lang } = useLanguage();
  const student = useStudent();
  const { student: ragStudent } = useActiveRagStudent();

  const studentId = ragStudent?.id ?? student.id;
  const effectiveGrade = (ragStudent?.classGrade ?? student.grade ?? 6) as ClassGrade;
  const isEarlyPrimary = getStudentUiStage(effectiveGrade) === "1-2";

  const { subjects } = getSubjectsForClass(effectiveGrade);
  const { progress } = useStudentRagProgress(studentId);
  const [filterSubjectId, setFilterSubjectId] = useState<string>("all");

  const filteredSubjects = useMemo(
    () =>
      filterSubjectId === "all"
        ? subjects
        : subjects.filter((s) => s.id === filterSubjectId),
    [subjects, filterSubjectId],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={lang === "te" ? "నా పాఠాలు" : "My Lessons"}
        subtitle={
          lang === "te"
            ? `తరగతి ${effectiveGrade} • చదువుతున్న మరియు అందుబాటులో ఉన్న అన్ని పాఠాలు`
            : `Class ${effectiveGrade} • Pick any open topic to start or continue learning with your AI teacher`
        }
      />

      {/* Simple Subject Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilterSubjectId("all")}
          className={`rounded-2xl border px-4 py-2 text-xs font-bold transition ${
            filterSubjectId === "all"
              ? "border-primary bg-primary text-white shadow-2xs"
              : "border-line bg-white text-muted hover:border-primary/40 hover:text-foreground"
          }`}
        >
          {lang === "te" ? "అన్ని విషయాలు" : "All Subjects"}
        </button>
        {subjects.map((subj) => {
          const defLang = getSubjectDefaultLanguage(subj);
          const name =
            defLang === "te"
              ? subj.name.te
              : defLang === "hi"
                ? subj.name.hi ?? subj.name.en
                : subj.name[lang] || subj.name.en;
          return (
            <button
              key={subj.id}
              type="button"
              onClick={() => setFilterSubjectId(subj.id)}
              className={`rounded-2xl border px-4 py-2 text-xs font-bold transition ${
                filterSubjectId === subj.id
                  ? "border-primary bg-primary text-white shadow-2xs"
                  : "border-line bg-white text-muted hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>

      {/* Lessons by Subject */}
      <div className="space-y-6">
        {filteredSubjects.map((subject) => {
          const defLang = getSubjectDefaultLanguage(subject);
          const subjectName =
            defLang === "te"
              ? subject.name.te
              : defLang === "hi"
                ? subject.name.hi ?? subject.name.en
                : subject.name[lang] || subject.name.en;
          const orderedLessons = [...subject.lessons].sort((a, b) => a.order - b.order);

          return (
            <Card
              key={subject.id}
              title={subjectName}
              action={
                <Link
                  href={`/student/syllabus?subject=${subject.id}`}
                  className="text-xs font-bold text-primary hover:underline"
                >
                  {lang === "te" ? "విషయానికి వెళ్ళండి" : "Open Subject"}
                </Link>
              }
            >
              <div className="space-y-3">
                {orderedLessons.map((lesson) => {
                  const completed = isLessonCompleted(lesson, progress);
                  const unlocked = isLessonUnlocked(subject, lesson.order, progress);
                  const orderedTopics = [...lesson.topics].sort((a, b) => a.order - b.order);
                  const nextTopic =
                    orderedTopics.find((t) => !progress.topics[t.id]?.assignmentPassed) ??
                    orderedTopics[0];

                  return (
                    <div
                      key={lesson.id}
                      className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center ${
                        !unlocked
                          ? "border-line bg-background/60 opacity-75"
                          : completed
                            ? "border-secondary/35 bg-secondary-soft/40"
                            : "border-line bg-white"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                            completed
                              ? "bg-secondary text-white"
                              : unlocked
                                ? "bg-primary-soft text-primary"
                                : "bg-line text-muted"
                          }`}
                        >
                          {completed ? (
                            <CheckCircle2 className="size-5" aria-hidden />
                          ) : unlocked ? (
                            <BookOpen className="size-5" aria-hidden />
                          ) : (
                            <Lock className="size-4" aria-hidden />
                          )}
                        </span>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3
                              className={`font-extrabold text-foreground ${
                                isEarlyPrimary ? "text-base" : "text-sm"
                              }`}
                            >
                              {lesson.title[lang] || lesson.title.en}
                            </h3>
                            <Badge
                              variant={
                                completed ? "success" : unlocked ? "info" : "neutral"
                              }
                            >
                              {completed
                                ? "Completed"
                                : unlocked
                                  ? `${orderedTopics.length} Topics`
                                  : `Complete Ch. ${lesson.order - 1}`}
                            </Badge>
                          </div>
                          {nextTopic && unlocked && (
                            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                              <Clock className="size-3.5" aria-hidden />
                              {nextTopic.title[lang] || nextTopic.title.en}
                            </p>
                          )}
                        </div>
                      </div>

                      {unlocked && nextTopic ? (
                        <Link
                          href={`/student/syllabus/${subject.id}/${lesson.id}/${nextTopic.id}`}
                          className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-2xl font-bold transition ${
                            isEarlyPrimary ? "px-5 py-3 text-sm" : "px-4 py-2 text-xs"
                          } ${
                            completed
                              ? "border border-line bg-white text-foreground hover:border-primary/40 hover:text-primary"
                              : "bg-primary text-white shadow-2xs hover:opacity-95"
                          }`}
                        >
                          <PlayCircle className="size-4" aria-hidden />
                          {completed
                            ? lang === "te"
                              ? "పునశ్చరణ"
                              : "Review"
                            : lang === "te"
                              ? "పాఠం ప్రారంభించు"
                              : "Start Lesson"}
                          <ChevronRight className="size-3.5" aria-hidden />
                        </Link>
                      ) : (
                        <span className="text-xs font-semibold text-muted">Locked</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

