"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  CheckCircle2,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Clock,
  Lock,
  PlayCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { LessonDownloadButton } from "./LessonDownloadButton";
import { BookCover3D } from "./BookCover3D";
import { BookOpenDialog } from "./BookOpenDialog";
import { BookReader } from "./BookReader";
import { bookForSubject } from "@/lib/subject-book";
import { hasSecureOfflineEdition } from "@/lib/secure-offline/eligibility";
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
import type { ClassGrade, SyllabusSubject } from "@/types/rag";

/**
 * Clean Subject -> Chapter -> Topic Browser aligned with the student's class.
 */
export function SyllabusBrowser() {
  const { lang, uiLang } = useLanguage();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { student: ragStudent } = useActiveRagStudent();
  const demoStudent = useStudent();

  const studentId = ragStudent?.id ?? demoStudent.id;
  const studentName = ragStudent?.name ?? demoStudent.name;
  const assignedGrade = (
    ragStudent?.classGrade ?? Math.min(10, Math.max(1, demoStudent.grade))
  ) as ClassGrade;

  const uiStage = getStudentUiStage(assignedGrade);
  const isEarlyPrimary = uiStage === "1-2";

  const { subjects } = getSubjectsForClass(assignedGrade);
  const { progress } = useStudentRagProgress(studentId);

  const querySubjectId = searchParams.get("subject");
  const [chosen, setChosen] = useState<SyllabusSubject | null>(null);
  const [readingBookId, setReadingBookId] = useState<string | null>(null);
  const [expandedLessons, setExpandedLessons] = useState<Record<string, boolean>>({});

  // No `?subject=` means "show the bookshelf"; opening a book adds it, and only then do chapters show.
  const selectedSubject = subjects.find((s) => s.id === querySubjectId);

  function handleToggleLesson(lessonId: string, currentlyExpanded: boolean) {
    setExpandedLessons((prev) => ({
      ...prev,
      [lessonId]: !currentlyExpanded,
    }));
  }

  const orderedLessons = selectedSubject
    ? [...selectedSubject.lessons].sort((a, b) => a.order - b.order)
    : [];

  const subjectLabelFor = (subject: SyllabusSubject) => {
    const native = getSubjectDefaultLanguage(subject);
    return native === "te"
      ? subject.name.te
      : native === "hi"
        ? subject.name.hi ?? subject.name.en
        : subject.name[lang] || subject.name.en;
  };

  if (!selectedSubject) {
    return (
      <div className="space-y-8">
        <PageHeader
          title={lang === "te" ? "నా విషయాలు" : "My Subjects"}
          subtitle={
            lang === "te"
              ? `${studentName} • ${assignedGrade}వ తరగతి • ఒక పుస్తకాన్ని తెరవండి`
              : `${studentName} • Class ${assignedGrade} • Pick a book to open`
          }
        />
        <section aria-label={lang === "te" ? "పాఠ్యపుస్తకాలు" : "Textbooks"}>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4 xl:grid-cols-5">
            {subjects.map((subject) => (
              <li key={subject.id}>
                <BookCover3D
                  subject={subject}
                  classGrade={assignedGrade}
                  title={subjectLabelFor(subject)}
                  caption={`${lang === "te" ? "తెలంగాణ SCERT" : "Telangana SCERT"} • ${lang === "te" ? `${assignedGrade}వ తరగతి` : `Class ${assignedGrade}`}`}
                  onOpen={() => setChosen(subject)}
                  lang={lang}
                />
              </li>
            ))}
          </ul>
        </section>

        {chosen && !readingBookId && (
          <BookOpenDialog
            title={subjectLabelFor(chosen)}
            chaptersHref={`${pathname}?subject=${chosen.id}`}
            canReadFull={hasSecureOfflineEdition(bookForSubject(chosen))}
            uiLang={uiLang}
            onReadFull={() => {
              const book = bookForSubject(chosen);
              if (book) setReadingBookId(book.id);
            }}
            onClose={() => setChosen(null)}
          />
        )}
        {chosen && readingBookId && (
          <BookReader
            bookId={readingBookId}
            title={subjectLabelFor(chosen)}
            uiLang={uiLang}
            onClose={() => {
              setReadingBookId(null);
              setChosen(null);
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <Link href={pathname} className="neo-btn min-h-11 px-4 text-sm">
          <ArrowLeft className="size-4" aria-hidden />
          {lang === "te" ? "పుస్తకాలకు తిరిగి" : "All books"}
        </Link>
        <PageHeader
          title={subjectLabelFor(selectedSubject)}
          subtitle={`${studentName} • ${lang === "te" ? `${assignedGrade}వ తరగతి` : `Class ${assignedGrade}`}`}
        />
      </div>

      {/* Step 2 & 3: Chapters & Topics */}
      {selectedSubject && (
        <Card
          title={`${
            getSubjectDefaultLanguage(selectedSubject) === "te"
              ? selectedSubject.name.te
              : selectedSubject.name[lang] || selectedSubject.name.en
          } — ${lang === "te" ? "అధ్యాయాలు" : "Chapters"}`}
        >
          <div className="space-y-3.5">
            {orderedLessons.map((lesson) => {
              const completed = isLessonCompleted(lesson, progress);
              const unlocked = isLessonUnlocked(selectedSubject, lesson.order, progress);
              const inProgress = unlocked && !completed;
              const isExpanded =
                unlocked &&
                (lesson.id in expandedLessons ? expandedLessons[lesson.id] : inProgress);

              const orderedTopics = [...lesson.topics].sort((a, b) => a.order - b.order);
              const passedInLesson = orderedTopics.filter(
                (t) => progress.topics[t.id]?.assignmentPassed,
              ).length;

              return (
                <div
                  key={lesson.id}
                  className={`rounded-2xl border transition ${
                    !unlocked
                      ? "border-line bg-background/70 opacity-75"
                      : completed
                        ? "border-secondary/35 bg-secondary-soft/40"
                        : "border-[#bfdbfe] bg-white shadow-2xs"
                  }`}
                >
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => unlocked && handleToggleLesson(lesson.id, isExpanded)}
                    aria-expanded={unlocked ? isExpanded : false}
                    className="flex w-full items-center justify-between gap-4 p-4 text-left disabled:cursor-not-allowed sm:p-5"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex shrink-0 items-center justify-center rounded-2xl ${
                          isEarlyPrimary ? "size-12" : "size-10"
                        } ${
                          completed
                            ? "bg-secondary text-white"
                            : unlocked
                              ? "bg-primary text-white"
                              : "bg-line text-muted"
                        }`}
                      >
                        {completed ? (
                          <CheckCircle2 className="size-5" aria-hidden />
                        ) : unlocked ? (
                          <PlayCircle className="size-5" aria-hidden />
                        ) : (
                          <Lock className="size-4" aria-hidden />
                        )}
                      </span>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3
                            className={`font-extrabold text-foreground ${
                              isEarlyPrimary ? "text-lg" : "text-base"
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
                              ? lang === "te"
                                ? "పూర్తయింది"
                                : "Completed"
                              : unlocked
                                ? lang === "te"
                                  ? "అందుబాటులో ఉంది"
                                  : "Open"
                                : lang === "te"
                                  ? "లాక్ చేయబడింది"
                                  : `Complete Ch. ${lesson.order - 1} first`}
                          </Badge>
                        </div>
                        <p className="mt-1 text-xs font-medium text-muted">
                          {orderedTopics.length}{" "}
                          {lang === "te" ? "పాఠ్యాంశాలు" : "Topics"}
                          {!isEarlyPrimary &&
                            ` • ${passedInLesson}/${orderedTopics.length} completed`}
                        </p>
                      </div>
                    </div>

                    {unlocked && (
                      <ChevronDown
                        className={`size-5 shrink-0 text-muted transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        aria-hidden
                      />
                    )}
                  </button>

                  {unlocked && isExpanded && (
                    <div className="border-t border-line/80 bg-background/40 p-3.5 sm:p-4">
                      <div className="space-y-2.5">
                        {orderedTopics.map((topic) => {
                          const topicRecord = progress.topics[topic.id];
                          const isPassed = topicRecord?.assignmentPassed === true;
                          const isViewed = topicRecord?.explanationViewed === true;

                          return (
                            <div
                              key={topic.id}
                              className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-center"
                            >
                              <div className="flex items-start gap-3">
                                <span
                                  className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${
                                    isPassed
                                      ? "bg-secondary-soft text-secondary"
                                      : isViewed
                                        ? "bg-accent-soft text-[#a16207]"
                                        : "bg-primary-soft text-primary"
                                  }`}
                                >
                                  {topic.order}
                                </span>

                                <div>
                                  <h4
                                    className={`font-bold text-foreground ${
                                      isEarlyPrimary ? "text-base" : "text-sm"
                                    }`}
                                  >
                                    {topic.title[lang] || topic.title.en}
                                  </h4>
                                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
                                    <span className="inline-flex items-center gap-1">
                                      <Clock className="size-3.5" aria-hidden />
                                      {topic.estimatedMinutes} min
                                    </span>
                                    {isPassed ? (
                                      <Badge variant="success">
                                        {isEarlyPrimary
                                          ? "Done ✓"
                                          : `Completed • ${topicRecord.bestScore}%`}
                                      </Badge>
                                    ) : isViewed ? (
                                      <Badge variant="warning">In Progress</Badge>
                                    ) : (
                                      <Badge variant="neutral">New</Badge>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="flex shrink-0 items-center gap-2">
                              <LessonDownloadButton
                                ui={uiLang}
                                target={{
                                  subjectId: selectedSubject.id,
                                  lessonId: lesson.id,
                                  topicId: topic.id,
                                  lang,
                                  title: topic.title[lang] || topic.title.en,
                                }}
                              />
                              <Link
                                href={`/student/syllabus/${selectedSubject.id}/${lesson.id}/${topic.id}`}
                                className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-2xl font-bold transition ${
                                  isEarlyPrimary ? "px-6 py-3.5 text-base" : "px-4 py-2.5 text-xs"
                                } ${
                                  isPassed
                                    ? "border border-line bg-white text-foreground hover:border-primary/40 hover:text-primary"
                                    : "bg-primary text-white shadow-2xs hover:opacity-95"
                                }`}
                              >
                                {isPassed
                                  ? lang === "te"
                                    ? "మళ్ళీ చూడండి"
                                    : "Review"
                                  : isViewed
                                    ? lang === "te"
                                      ? "కొనసాగించండి"
                                      : "Continue"
                                    : lang === "te"
                                      ? "ప్రారంభించండి"
                                      : "Start"}
                                <ChevronRight className="size-4" aria-hidden />
                              </Link>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}
