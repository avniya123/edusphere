"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, ClipboardList, Plus, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import type { ClassGrade, RagStudentAccount, StudentRagProgress } from "@/types/rag";

interface TeacherAssignment {
  id: string;
  title: string;
  subjectId: string;
  classGrade: ClassGrade;
  instructions: string;
  dueDate: string;
}

interface SubmissionItem {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName: string;
  responseText: string;
  score: number | null;
  feedback: string | null;
  status: "Needs review" | "Graded";
  submittedAt: string;
}

export function TeacherAssignmentsPanel({ mode = "assignments" }: { mode?: "assignments" | "performance" }) {
  const [assignments, setAssignments] = useState<TeacherAssignment[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionItem[]>([]);
  const [students, setStudents] = useState<RagStudentAccount[]>([]);
  const [progressByStudent, setProgressByStudent] = useState<Record<string, StudentRagProgress>>({});

  // Create Assignment Form
  const [title, setTitle] = useState("");
  const [subjectId, setSubjectId] = useState("6-sci");
  const [classGrade, setClassGrade] = useState<ClassGrade>(6);
  const [dueDate, setDueDate] = useState("2026-11-25");
  const [instructions, setInstructions] = useState("");
  const [notice, setNotice] = useState<string | null>(null);

  // Grading State
  const [scoreInputs, setScoreInputs] = useState<Record<string, string>>({});
  const [feedbackInputs, setFeedbackInputs] = useState<Record<string, string>>({});

  useEffect(() => {
    void (async () => {
      const res = await fetch("/api/teacher/workspace", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        assignments?: TeacherAssignment[];
        submissions?: SubmissionItem[];
        students?: RagStudentAccount[];
        progressByStudent?: Record<string, StudentRagProgress>;
      };
      setAssignments(data.assignments ?? []);
      setSubmissions(data.submissions ?? []);
      setStudents(data.students ?? []);
      setProgressByStudent(data.progressByStudent ?? {});
    })();
  }, []);

  const handleCreateAssignment = async (e: FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const res = await fetch("/api/teacher/workspace", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create-assignment",
        title,
        subjectId,
        classGrade,
        dueDate,
        instructions,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { assignments?: TeacherAssignment[] };
      if (data.assignments) setAssignments(data.assignments);
      setTitle("");
      setInstructions("");
      setNotice("Class assignment published to student workspaces!");
    }
  };

  const handleGrade = async (submissionId: string) => {
    const score = Number(scoreInputs[submissionId] ?? 85);
    const feedback = feedbackInputs[submissionId] ?? "Well reasoned explanation!";
    const res = await fetch("/api/teacher/workspace", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "grade-submission",
        submissionId,
        score,
        feedback,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { submissions?: SubmissionItem[] };
      if (data.submissions) setSubmissions(data.submissions);
      setNotice("Submission graded and saved to SQLite.");
    }
  };

  if (mode === "performance") {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Student Learning Performance & Topic Mastery"
          subtitle="Live student progress, completed lessons, and Quick Check accuracy across Classes 1–10."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {students.map((stu) => {
            const p = progressByStudent[stu.id];
            const topicValues = Object.values(p?.topics ?? {});
            const passed = topicValues.filter((t) => t.assignmentPassed).length;
            const avg =
              topicValues.length > 0
                ? Math.round(
                    topicValues.reduce((acc, t) => acc + t.bestScore, 0) / topicValues.length,
                  )
                : 0;
            return (
              <Card key={stu.id} className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-foreground">{stu.name}</p>
                    <p className="text-xs text-muted">
                      Class {stu.classGrade} · {stu.rollNumber ?? stu.username}
                    </p>
                  </div>
                  <Badge variant={passed > 0 ? "success" : "info"}>
                    <TrendingUp className="mr-1 size-3" aria-hidden />
                    {avg > 0 ? `${avg}% avg` : "New"}
                  </Badge>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 text-xs">
                  <span className="text-muted">Topics mastered:</span>
                  <span className="font-bold text-foreground">{passed}</span>
                </div>
                <div className="mt-1 flex items-center justify-between text-xs">
                  <span className="text-muted">Lessons completed:</span>
                  <span className="font-bold text-foreground">{p?.completedLessons.length ?? 0}</span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assignments & Submission Grading"
        subtitle="Create homework tasks for Classes 1–10 and grade student submissions directly into SQLite."
      />

      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
          {notice}
        </div>
      )}

      <Card title="Create Class Assignment" action={<ClipboardList className="size-4 text-primary" />}>
        <form onSubmit={handleCreateAssignment} className="grid gap-4 sm:grid-cols-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Assignment title..."
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm sm:col-span-2"
          />
          <select
            value={classGrade}
            onChange={(e) => setClassGrade(Number(e.target.value) as ClassGrade)}
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((g) => (
              <option key={g} value={g}>
                Class {g}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            placeholder="Subject ID (e.g. 6-sci, 3-mat, 10-phy)"
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
          />
          <div />

          <textarea
            rows={2}
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            required
            placeholder="Student instructions and real-life observation prompt..."
            className="sm:col-span-3 rounded-xl border border-line bg-background p-3 text-sm"
          />

          <div className="sm:col-span-3 flex justify-end">
            <button
              type="submit"
              className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90"
            >
              <Plus className="size-4" aria-hidden />
              Publish Assignment
            </button>
          </div>
        </form>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title={`Active Class Assignments (${assignments.length})`}>
          <ul className="space-y-3">
            {assignments.map((a) => (
              <li key={a.id} className="rounded-xl border border-line bg-background p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="info">Class {a.classGrade}</Badge>
                  <span className="text-xs text-muted">Due {a.dueDate}</span>
                </div>
                <p className="mt-1.5 font-bold text-foreground">{a.title}</p>
                <p className="mt-1 text-xs text-muted">{a.instructions}</p>
              </li>
            ))}
          </ul>
        </Card>

        <Card title={`Student Submissions (${submissions.length})`}>
          <ul className="space-y-3">
            {submissions.map((sub) => (
              <li key={sub.id} className="rounded-xl border border-line bg-background p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-foreground">{sub.studentName}</p>
                  <Badge variant={sub.status === "Graded" ? "success" : "warning"}>
                    {sub.status}
                    {sub.score !== null ? ` · ${sub.score}%` : ""}
                  </Badge>
                </div>
                <p className="mt-1.5 rounded-lg bg-card p-2.5 text-xs text-foreground">
                  {sub.responseText}
                </p>

                {sub.status === "Needs review" ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={scoreInputs[sub.id] ?? "88"}
                      onChange={(e) =>
                        setScoreInputs((prev) => ({ ...prev, [sub.id]: e.target.value }))
                      }
                      className="min-h-9 w-20 rounded-lg border border-line bg-card px-2 text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={feedbackInputs[sub.id] ?? ""}
                      onChange={(e) =>
                        setFeedbackInputs((prev) => ({ ...prev, [sub.id]: e.target.value }))
                      }
                      placeholder="Teacher feedback..."
                      className="min-h-9 flex-1 rounded-lg border border-line bg-card px-2.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => void handleGrade(sub.id)}
                      className="inline-flex min-h-9 items-center gap-1 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <Check className="size-3.5" aria-hidden />
                      Save Grade
                    </button>
                  </div>
                ) : (
                  sub.feedback && (
                    <p className="mt-2 text-xs font-medium text-emerald-700">
                      Feedback: {sub.feedback}
                    </p>
                  )
                )}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

