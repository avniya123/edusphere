"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Loader2,
  Sparkles,
} from "lucide-react";
import { TopicAssignment } from "@/components/syllabus/TopicAssignment";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllSyllabusChunks, getSubjectsForClass } from "@/data/telangana-syllabus";
import { getStudentUiStage } from "@/lib/grade-adapter";
import { useLanguage } from "@/lib/language";
import { resolveLessonLanguage } from "@/lib/language-intelligence";
import { generateTopicAssignment, retrieveChunks } from "@/lib/rag-engine";
import {
  isLessonUnlocked,
  useActiveRagStudent,
  useCustomRagChunks,
  useStudentRagProgress,
} from "@/lib/rag-store";
import { useStudent } from "@/lib/student";
import type {
  ClassGrade,
  RagAssignment,
  SyllabusLesson,
  SyllabusSubject,
  SyllabusTopic,
} from "@/types/rag";

interface PracticeCandidate {
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
}

function PracticeWorkspace() {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();
  const student = useStudent();
  const { student: ragStudent } = useActiveRagStudent();
  const { chunks: customChunks } = useCustomRagChunks();

  const studentId = ragStudent?.id ?? student.id;
  const effectiveGrade = (ragStudent?.classGrade ?? student.grade ?? 6) as ClassGrade;
  const isEarlyPrimary = getStudentUiStage(effectiveGrade) === "1-2";

  const { subjects } = getSubjectsForClass(effectiveGrade);
  const { progress } = useStudentRagProgress(studentId);

  const candidates = useMemo<PracticeCandidate[]>(() => {
    const list: PracticeCandidate[] = [];
    for (const subject of subjects) {
      const orderedLessons = [...subject.lessons].sort((a, b) => a.order - b.order);
      for (const lesson of orderedLessons) {
        if (!isLessonUnlocked(subject, lesson.order, progress)) continue;
        const orderedTopics = [...lesson.topics].sort((a, b) => a.order - b.order);
        for (const topic of orderedTopics) {
          list.push({ subject, lesson, topic });
        }
      }
    }
    return list;
  }, [subjects, progress]);

  const queryTopicId = searchParams.get("topic");
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(queryTopicId);
  const [assignment, setAssignment] = useState<RagAssignment | null>(null);
  const [loading, setLoading] = useState(false);

  const activeCandidate = useMemo(() => {
    if (selectedTopicId) {
      const found = candidates.find((c) => c.topic.id === selectedTopicId);
      if (found) return found;
    }
    return candidates.find((c) => !progress.topics[c.topic.id]?.assignmentPassed) ?? candidates[0] ?? null;
  }, [candidates, selectedTopicId, progress.topics]);

  const loadPracticeAssignment = async (candidate: PracticeCandidate): Promise<RagAssignment> => {
    const resolution = resolveLessonLanguage({
      subject: candidate.subject,
      uiLang: lang,
    });

    try {
      const res = await fetch("/api/rag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "assignment",
          classGrade: candidate.subject.classGrade,
          subjectId: candidate.subject.id,
          lessonId: candidate.lesson.id,
          topicId: candidate.topic.id,
          language: resolution.activeLang,
          teachingLanguage: resolution.activeLang,
          customChunks,
        }),
      });
      if (res.ok) {
        return (await res.json()) as RagAssignment;
      }
    } catch {
      // Fallback cleanly to deterministic generator
    }

    const allChunks = [...getAllSyllabusChunks(), ...customChunks];
    const query = `${candidate.topic.title.en} ${candidate.topic.concepts.join(" ")}`;
    const retrieved = retrieveChunks(query, allChunks, {
      classGrade: candidate.subject.classGrade,
      subjectId: candidate.subject.id,
      lessonId: candidate.lesson.id,
      topicId: candidate.topic.id,
      topK: 5,
    });
    return generateTopicAssignment(
      candidate.topic,
      candidate.subject,
      candidate.lesson,
      retrieved,
      resolution.activeLang,
    );
  };

  const startPracticeFor = async (candidate: PracticeCandidate) => {
    setSelectedTopicId(candidate.topic.id);
    setLoading(true);
    setAssignment(null);
    const data = await loadPracticeAssignment(candidate);
    setAssignment(data);
    setLoading(false);
  };

  useEffect(() => {
    if (!queryTopicId || !activeCandidate || assignment || loading) return;
    let cancelled = false;
    void loadPracticeAssignment(activeCandidate).then((data) => {
      if (!cancelled) {
        setAssignment(data);
      }
    });
    return () => {
      cancelled = true;
    };
    // Only auto-start when arriving via a direct ?topic=... recommendation link
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryTopicId]);

  if (assignment && activeCandidate) {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setAssignment(null)}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-line bg-white px-4 py-2 text-xs font-bold text-foreground hover:border-primary/40 hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {lang === "te" ? "అన్ని అభ్యాసాలకు" : "All Practice Topics"}
          </button>

          <Link
            href={`/student/syllabus/${activeCandidate.subject.id}/${activeCandidate.lesson.id}/${activeCandidate.topic.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
          >
            <BookOpen className="size-4" aria-hidden />
            {lang === "te" ? "పాఠాన్ని సమీక్షించండి" : "Review This Lesson"}
          </Link>
        </div>

        <TopicAssignment
          assignment={assignment}
          studentId={studentId}
          subject={activeCandidate.subject}
          lesson={activeCandidate.lesson}
          topic={activeCandidate.topic}
          onRetryTopic={() => {
            void startPracticeFor(activeCandidate);
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={lang === "te" ? "అభ్యాసం" : "Practice"}
        subtitle={
          lang === "te"
            ? `తరగతి ${effectiveGrade} • చిన్న ప్రశ్నలకు సమాధానం ఇచ్చి వెంటనే వివరణ తెలుసుకోండి`
            : `Class ${effectiveGrade} • Answer multiple-choice questions, get immediate explanations, and master each topic`
        }
      />

      {loading && (
        <Card className="flex items-center justify-center gap-3 p-8">
          <Loader2 className="size-6 animate-spin text-primary" aria-hidden />
          <p className="text-sm font-bold text-foreground">
            {lang === "te" ? "అభ్యాస ప్రశ్నలు సిద్ధమవుతున్నాయి..." : "Preparing your practice quiz..."}
          </p>
        </Card>
      )}

      {/* Recommended Next Practice Card */}
      {activeCandidate && !loading && (
        <div className="rounded-3xl border border-[#bfdbfe] bg-gradient-to-r from-[#eff6ff] to-white p-5 shadow-card sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-primary">
                <Sparkles className="size-3.5" aria-hidden />
                {lang === "te" ? "సిఫార్సు చేసిన అభ్యాసం" : "Recommended Practice"}
              </span>
              <p className="mt-2 text-xs font-semibold text-muted">
                {activeCandidate.subject.name[lang] || activeCandidate.subject.name.en} •{" "}
                {activeCandidate.lesson.title[lang] || activeCandidate.lesson.title.en}
              </p>
              <h2 className="mt-0.5 text-lg font-extrabold text-foreground">
                {activeCandidate.topic.title[lang] || activeCandidate.topic.title.en}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => void startPracticeFor(activeCandidate)}
              className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-primary text-white shadow-sm transition hover:opacity-95 ${
                isEarlyPrimary ? "px-6 py-4 text-base font-extrabold" : "px-5 py-3 text-sm font-bold"
              }`}
            >
              {lang === "te" ? "అభ్యాసం ప్రారంభించండి" : "Start Practice"}
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      )}

      {/* Topic Picker List */}
      <Card title={lang === "te" ? "అందుబాటులో ఉన్న అభ్యాసాలు" : "Unlocked Topics to Practice"}>
        <div className="space-y-2.5">
          {candidates.map((item) => {
            const rec = progress.topics[item.topic.id];
            const passed = rec?.assignmentPassed === true;
            return (
              <div
                key={item.topic.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl ${
                      passed
                        ? "bg-secondary-soft text-secondary"
                        : "bg-primary-soft text-primary"
                    }`}
                  >
                    <CheckCircle2 className="size-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-muted">
                      {item.subject.name[lang] || item.subject.name.en} •{" "}
                      {item.lesson.title[lang] || item.lesson.title.en}
                    </p>
                    <h3
                      className={`font-bold text-foreground ${
                        isEarlyPrimary ? "text-base" : "text-sm"
                      }`}
                    >
                      {item.topic.title[lang] || item.topic.title.en}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      {passed ? (
                        <Badge variant="success">Best Score: {rec.bestScore}%</Badge>
                      ) : rec?.attempts ? (
                        <Badge variant="warning">Last Try: {rec.bestScore}%</Badge>
                      ) : (
                        <Badge variant="neutral">Ready to Practice</Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/student/syllabus/${item.subject.id}/${item.lesson.id}/${item.topic.id}`}
                    className="rounded-xl border border-line px-3 py-2 text-xs font-bold text-muted hover:border-primary/40 hover:text-primary"
                  >
                    {lang === "te" ? "పాఠం చూడండి" : "Lesson"}
                  </Link>
                  <button
                    type="button"
                    onClick={() => void startPracticeFor(item)}
                    className={`rounded-xl font-bold transition ${
                      isEarlyPrimary ? "px-5 py-3 text-sm" : "px-4 py-2 text-xs"
                    } ${
                      passed
                        ? "border border-primary/30 bg-primary-soft text-primary hover:bg-primary hover:text-white"
                        : "bg-primary text-white hover:opacity-95"
                    }`}
                  >
                    {passed
                      ? lang === "te"
                        ? "మళ్ళీ సాధన"
                        : "Practice Again"
                      : lang === "te"
                        ? "ప్రారంభించు"
                        : "Practice"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

export default function StudentPracticePage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <PracticeWorkspace />
    </Suspense>
  );
}
