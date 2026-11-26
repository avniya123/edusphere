"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
  PartyPopper,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { addXp } from "@/lib/progress";
import { getStudentRagProgress, recordTopicAssignmentResult } from "@/lib/rag-store";
import type {
  RagAssignment,
  SyllabusLesson,
  SyllabusSubject,
  SyllabusTopic,
} from "@/types/rag";

interface TopicAssignmentProps {
  assignment: RagAssignment;
  studentId: string;
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
  onLessonCompleted?: (nextLessonId?: string) => void;
  onRetryTopic?: () => void;
}

interface AssignmentResultState {
  score: number;
  correct: number;
  total: number;
  passed: boolean;
  lessonNewlyCompleted: boolean;
  nextLessonId?: string;
  xpAwarded: number;
}

const OPTION_LETTERS = ["A", "B", "C", "D"];

/**
 * Interactive step-by-step RAG-generated mini assignment with per-question
 * source citations, instant feedback, XP reward, and sequential lesson unlocking.
 */
export function TopicAssignment({
  assignment,
  studentId,
  subject,
  lesson,
  topic,
  onLessonCompleted,
  onRetryTopic,
}: TopicAssignmentProps) {
  const questions = assignment.questions;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<AssignmentResultState | null>(null);

  const currentQuestion = questions[currentIdx];

  function handleCheckAnswer() {
    if (selectedIdx === null || !currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentIdx]: selectedIdx }));
    setChecked(true);
  }

  function handleNextOrFinish() {
    if (!currentQuestion) return;
    const finalAnswers = { ...answers, [currentIdx]: selectedIdx ?? -1 };

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((idx) => idx + 1);
      setSelectedIdx(null);
      setChecked(false);
      setShowHint(false);
      return;
    }

    const total = Math.max(1, questions.length);
    let correct = 0;
    questions.forEach((q, idx) => {
      if (finalAnswers[idx] === q.correctIndex) {
        correct += 1;
      }
    });
    const score = Math.round((correct / total) * 100);

    const prevTopicProgress = getStudentRagProgress(studentId).topics[topic.id];
    const wasAlreadyPassed = prevTopicProgress?.assignmentPassed === true;

    const outcome = recordTopicAssignmentResult(
      studentId,
      subject.id,
      lesson.id,
      topic.id,
      score,
      correct,
      total,
      assignment.passingScore,
    );

    let xpAwarded = 0;
    if (outcome.passed && !wasAlreadyPassed) {
      addXp(studentId, 25);
      xpAwarded = 25;
    }

    if (outcome.lessonNewlyCompleted) {
      onLessonCompleted?.(outcome.nextLessonId ?? undefined);
    }

    setResult({
      score,
      correct,
      total,
      passed: outcome.passed,
      lessonNewlyCompleted: outcome.lessonNewlyCompleted,
      nextLessonId: outcome.nextLessonId ?? undefined,
      xpAwarded,
    });
  }

  function handleRetryQuiz() {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setChecked(false);
    setAnswers({});
    setResult(null);
  }

  if (questions.length === 0) {
    return (
      <Card>
        <p className="text-sm text-muted">
          No assignment questions could be generated for this topic.
        </p>
      </Card>
    );
  }

  const nextLesson = result?.nextLessonId
    ? subject.lessons.find((l) => l.id === result.nextLessonId)
    : undefined;
  const nextLessonFirstTopic = nextLesson?.topics[0];

  const orderedTopics = [...lesson.topics].sort((a, b) => a.order - b.order);
  const currentTopicIdx = orderedTopics.findIndex((t) => t.id === topic.id);
  const nextTopicInLesson =
    currentTopicIdx >= 0 && currentTopicIdx + 1 < orderedTopics.length
      ? orderedTopics[currentTopicIdx + 1]
      : undefined;

  if (result) {
    return (
      <Card className="animate-fade border-primary/25 bg-gradient-to-br from-card via-card to-primary-soft/25">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <Badge variant="info">
            <Sparkles className="mr-1 h-3 w-3" />
            Practice Assignment • Official Telangana SCERT Curriculum
          </Badge>
          <span className="text-xs font-medium text-muted">
            Pass threshold: {assignment.passingScore}%
          </span>
        </div>

        {/* Celebratory Sequential Lesson Unlock Banner */}
        {result.lessonNewlyCompleted && (
          <div className="animate-pop mb-5 flex flex-col gap-3 rounded-2xl border border-secondary/40 bg-secondary-soft/70 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-white shadow-sm">
                <PartyPopper className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0b7a6e] sm:text-base">
                  🎉 Lesson {lesson.order} Complete!{" "}
                  {nextLesson
                    ? `Lesson ${lesson.order + 1} is now unlocked!`
                    : "You completed every lesson in this subject!"}
                </p>
                <p className="mt-0.5 text-xs text-foreground/80">
                  Great mastery of Telangana SCERT Class {subject.classGrade}{" "}
                  {subject.name.en}.
                </p>
              </div>
            </div>
            {nextLesson && nextLessonFirstTopic ? (
              <Link
                href={`/student/syllabus/${subject.id}/${nextLesson.id}/${nextLessonFirstTopic.id}`}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-secondary px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                Start Lesson {nextLesson.order}
                <ChevronRight className="h-4 w-4" />
              </Link>
            ) : (
              <Link
                href={`/student/syllabus?subject=${subject.id}`}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-secondary px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                Back to Syllabus
                <ChevronRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        )}

        {/* Score Summary Card */}
        <div className="flex flex-col items-center rounded-2xl border border-line bg-card p-6 text-center">
          <div
            className={`mb-3 flex h-14 w-14 items-center justify-center rounded-2xl ${
              result.passed
                ? "bg-secondary-soft text-[#0b7a6e]"
                : "bg-coral-soft text-[#b13a3a]"
            }`}
          >
            {result.passed ? (
              <Award className="h-7 w-7" />
            ) : (
              <RotateCcw className="h-7 w-7" />
            )}
          </div>

          <h3 className="text-xl font-bold text-foreground">
            {result.passed ? "Assignment Passed!" : "Keep Practising — Almost There!"}
          </h3>
          <p className="mt-1 text-sm text-muted">
            You scored{" "}
            <span className="font-bold text-foreground">
              {result.correct}/{result.total} ({result.score}%)
            </span>{" "}
            on <span className="font-medium text-foreground">{topic.title.en}</span>
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <Badge variant={result.passed ? "success" : "warning"}>
              {result.passed ? "Passed (60%+ met)" : `Needs ${assignment.passingScore}% to pass`}
            </Badge>
            {result.xpAwarded > 0 && (
              <Badge variant="info">+{result.xpAwarded} XP Awarded!</Badge>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {!result.passed && (
              <button
                type="button"
                onClick={handleRetryQuiz}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                <RotateCcw className="h-4 w-4" />
                Review &amp; Retry Assignment
              </button>
            )}

            {!result.passed && onRetryTopic && (
              <button
                type="button"
                onClick={onRetryTopic}
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-background"
              >
                Review AI Explanation
              </button>
            )}

            {result.passed && nextTopicInLesson && !result.lessonNewlyCompleted && (
              <Link
                href={`/student/syllabus/${subject.id}/${lesson.id}/${nextTopicInLesson.id}`}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
              >
                Next Topic: {nextTopicInLesson.title.en}
                <ChevronRight className="h-4 w-4" />
              </Link>
            )}

            <Link
              href={`/student/syllabus?subject=${subject.id}`}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-background"
            >
              Back to {subject.name.en} Syllabus
            </Link>

            {result.passed && (
              <button
                type="button"
                onClick={handleRetryQuiz}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-muted transition hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Practise Again
              </button>
            )}
          </div>
        </div>
      </Card>
    );
  }

  const isCorrectSelection =
    checked && selectedIdx !== null && selectedIdx === currentQuestion.correctIndex;

  return (
    <Card className="animate-fade border-primary/25">
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="info">
            <Sparkles className="mr-1 h-3 w-3" />
            Practice Assignment • Official Telangana SCERT Curriculum
          </Badge>
        </div>
        <span className="text-xs font-semibold text-muted">
          Question {currentIdx + 1} of {questions.length}
        </span>
      </div>

      <div className="mb-5">
        <ProgressBar
          value={((currentIdx + (checked ? 1 : 0)) / questions.length) * 100}
          label={`Assignment progress: question ${currentIdx + 1} of ${questions.length}`}
        />
      </div>

      {/* Question Prompt & Citation Pill */}
      <div className="mb-4">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-secondary-soft/70 px-3 py-1 text-[11px] font-semibold text-[#0b7a6e]">
          <BookOpenCheck className="h-3.5 w-3.5" />
          <span>Source: {currentQuestion.sourceCitation}</span>
        </div>
        <h3 className="text-base font-bold leading-snug text-foreground sm:text-lg">
          {currentQuestion.question}
        </h3>
      </div>

      {/* Radio Option Cards */}
      <div className="space-y-2.5" role="radiogroup" aria-label={currentQuestion.question}>
        {currentQuestion.options.map((option, idx) => {
          const isSelected = selectedIdx === idx;
          const isCorrectOption = idx === currentQuestion.correctIndex;

          let cardClass =
            "border-line bg-card hover:border-primary/40 hover:bg-primary-soft/20";
          if (!checked && isSelected) {
            cardClass = "border-primary bg-primary-soft/50 ring-1 ring-primary/30";
          } else if (checked && isCorrectOption) {
            cardClass = "border-secondary bg-secondary-soft/60 ring-1 ring-secondary/40";
          } else if (checked && isSelected && !isCorrectOption) {
            cardClass = "border-danger bg-coral-soft/60 ring-1 ring-danger/30";
          }

          return (
            <button
              key={`${currentQuestion.id}-opt-${idx}`}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={checked}
              onClick={() => setSelectedIdx(idx)}
              className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${cardClass} disabled:cursor-default`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  checked && isCorrectOption
                    ? "bg-secondary text-white"
                    : checked && isSelected && !isCorrectOption
                      ? "bg-danger text-white"
                      : isSelected
                        ? "bg-primary text-white"
                        : "bg-background text-muted ring-1 ring-line"
                }`}
              >
                {OPTION_LETTERS[idx] ?? idx + 1}
              </span>
              <span className="flex-1 text-sm font-medium leading-relaxed text-foreground">
                {option}
              </span>
              {checked && isCorrectOption && (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0b7a6e]" />
              )}
              {checked && isSelected && !isCorrectOption && (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-danger" />
              )}
            </button>
          );
        })}
      </div>

      {/* Hint Box (Encourages thinking before answering) */}
      {!checked && (
        <div className="mt-3">
          {!showHint ? (
            <button
              type="button"
              onClick={() => setShowHint(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
            >
              💡 Need a teacher hint?
            </button>
          ) : (
            <div className="rounded-xl border border-primary/30 bg-primary-soft/40 p-3 text-xs text-foreground animate-in fade-in">
              <span className="font-bold text-primary">Teacher Hint: </span>
              {topic.concepts && topic.concepts.length > 0
                ? `Think about key concept: "${topic.concepts[0]}". Remember how we broke this down step-by-step on the board!`
                : "Remember the core rule we practiced on the whiteboard!"}
            </div>
          )}
        </div>
      )}

      {/* Instant Feedback & Explanation */}
      {checked && (
        <div
          className={`animate-fade mt-4 rounded-xl border p-4 ${
            isCorrectSelection
              ? "border-secondary/40 bg-secondary-soft/50"
              : "border-coral/40 bg-coral-soft/40"
          }`}
        >
          <div className="flex items-center gap-2">
            {isCorrectSelection ? (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-white text-xs">
                ✓
              </span>
            ) : (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-danger text-white text-xs">
                ✕
              </span>
            )}
            <p
              className={`text-sm font-bold ${
                isCorrectSelection ? "text-[#0b7a6e]" : "text-[#b13a3a]"
              }`}
            >
              {isCorrectSelection
                ? "🎉 Super Star! That is completely right! Excellent work!"
                : "💡 Great try! Let's work this out together like real scientists:"}
            </p>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-foreground">
            {currentQuestion.explanation}
          </p>
          <p className="mt-2 text-xs font-medium text-muted">
            Official Source: {currentQuestion.sourceCitation}
          </p>
        </div>
      )}

      {/* Action Row */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="text-xs text-muted">
          Pass mark: {assignment.passingScore}%+ to master this topic
        </p>

        {!checked ? (
          <button
            type="button"
            disabled={selectedIdx === null}
            onClick={handleCheckAnswer}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-45"
          >
            Check Answer
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNextOrFinish}
            className="inline-flex items-center gap-2 rounded-xl bg-secondary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            {currentIdx + 1 < questions.length ? "Next Question" : "Finish & See Score"}
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </Card>
  );
}
