"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BookOpenCheck, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLanguage } from "@/lib/language";
import { useStudentRagProgress } from "@/lib/rag-store";
import { useStudent } from "@/lib/student";

interface HistoryEvent {
  id: string;
  eventType: string;
  subjectId: string | null;
  lessonId: string | null;
  topicId: string | null;
  details: Record<string, unknown>;
  createdAt: string;
}

interface TeacherAssignedTask {
  id: string;
  title: string;
  subjectId: string;
  dueDate: string;
  instructions: string;
}

export default function StudentLearningPage() {
  const { lang } = useLanguage();
  const student = useStudent();
  const { progress } = useStudentRagProgress(student.id);
  const [history, setHistory] = useState<HistoryEvent[]>([]);
  const [assignments, setAssignments] = useState<TeacherAssignedTask[]>([]);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch(`/api/students?studentId=${encodeURIComponent(student.id)}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = (await res.json()) as {
          history?: HistoryEvent[];
          assignments?: TeacherAssignedTask[];
        };
        setHistory(data.history ?? []);
        setAssignments(data.assignments ?? []);
      } catch {
        // Offline safe
      }
    })();
  }, [student.id]);

  const topicRecords = Object.values(progress.topics);
  const passedTopics = topicRecords.filter((t) => t.assignmentPassed);

  return (
    <div className="space-y-6">
      <PageHeader
        title={lang === "te" ? "నా అభ్యాస ప్రయాణం & చరిత్ర" : "My Learning Journey & History"}
        subtitle={`${student.name} (Class ${student.grade}) · Track mastered topics, teacher homework tasks, and recent study timeline`}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <p className="text-xs font-semibold text-muted">Topics Studied</p>
          <p className="mt-1 text-2xl font-bold text-foreground">{topicRecords.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs font-semibold text-muted">Topics Passed</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">{passedTopics.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs font-semibold text-muted">Lessons Completed</p>
          <p className="mt-1 text-2xl font-bold text-primary">{progress.completedLessons.length}</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Class Homework & Teacher Tasks">
          {assignments.length === 0 ? (
            <p className="text-sm text-muted">No pending homework assigned for your class.</p>
          ) : (
            <ul className="space-y-3">
              {assignments.map((a) => (
                <li key={a.id} className="rounded-xl border border-line bg-background p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-foreground">{a.title}</span>
                    <Badge variant="warning">Due {a.dueDate}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted">{a.instructions}</p>
                  <Link
                    href="/student/syllabus"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    Open in AI Tutor <ArrowRight className="size-3" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Recent Study Activity Log">
          {history.length === 0 ? (
            <div className="py-4 text-center">
              <Sparkles className="mx-auto size-8 text-primary/60" />
              <p className="mt-2 text-sm text-muted">
                Every lesson explanation and Quick Check you finish is saved here permanently.
              </p>
              <Link
                href="/student/syllabus"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                Start a SCERT Lesson <ArrowRight className="size-4" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {history.map((h) => (
                <li
                  key={h.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-line bg-background p-3 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    {h.eventType === "quiz_submitted" ? (
                      <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
                    ) : (
                      <BookOpenCheck className="size-4 text-primary shrink-0" />
                    )}
                    <div>
                      <p className="font-bold text-foreground">
                        {h.eventType === "quiz_submitted"
                          ? `Completed Quick Check (${h.topicId})`
                          : `Studied Topic (${h.topicId})`}
                      </p>
                      <p className="text-muted">Subject: {h.subjectId}</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-muted shrink-0">
                    <Clock className="size-3" /> {h.createdAt.slice(0, 10)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

