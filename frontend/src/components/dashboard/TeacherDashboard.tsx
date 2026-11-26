"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BookCopy, ClipboardList, Clock, Users } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLanguage } from "@/lib/language";
import { useSession } from "@/lib/session";
import type { ChartPoint, StatItem } from "@/types";
import type { RagStudentAccount, StudentRagProgress } from "@/types/rag";
import { PerformanceLineChart } from "./Charts";
import { SimpleList, SimpleListItem } from "./SimpleList";
import { StatGrid } from "./StatGrid";

interface WorkspacePayload {
  assignments: Array<{
    id: string;
    title: string;
    subjectId: string;
    classGrade: number;
    dueDate: string;
  }>;
  submissions: Array<{
    id: string;
    studentName: string;
    assignmentId: string;
    responseText: string;
    score: number | null;
    status: "Needs review" | "Graded";
    submittedAt: string;
  }>;
  students: RagStudentAccount[];
  progressByStudent: Record<string, StudentRagProgress>;
  subjects: Array<{ id: string }>;
}

export function TeacherDashboard() {
  const { t } = useLanguage();
  const session = useSession();
  const name = session.status === "signed-in" ? session.user.name : "";
  const [data, setData] = useState<WorkspacePayload | null>(null);

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const res = await fetch("/api/teacher/workspace", { cache: "no-store" });
        if (!res.ok || !active) return;
        setData((await res.json()) as WorkspacePayload);
      } catch {
        // Ignore offline failure
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const students = data?.students ?? [];
  const pendingCount = (data?.submissions ?? []).filter((s) => s.status === "Needs review").length;

  const allScores = Object.values(data?.progressByStudent ?? {}).flatMap((p) =>
    p.assignments.map((a) => a.score),
  );
  const avgScore =
    allScores.length > 0
      ? Math.round(allScores.reduce((acc, v) => acc + v, 0) / allScores.length)
      : 82;

  const teacherStats: StatItem[] = [
    {
      key: "stat.activeStudents",
      value: data ? String(students.length) : "…",
      delta: "Classes 1–10 roster",
      trend: "up",
    },
    {
      key: "stat.coursesTeaching",
      value: data ? String(data.subjects.length) : "…",
      delta: "SCERT curriculum tracks",
    },
    {
      key: "stat.pendingReviews",
      value: data ? String(pendingCount) : "…",
      delta: pendingCount > 0 ? "Needs feedback" : "All caught up",
      trend: pendingCount > 0 ? "down" : "up",
    },
    {
      key: "stat.classAverage",
      value: `${avgScore}%`,
      delta: `${allScores.length} quiz submissions`,
      trend: "up",
    },
  ];

  const performanceData: ChartPoint[] = [2, 3, 5, 6, 7, 10]
    .map((grade) => {
      const cohort = students.filter((s) => s.classGrade === grade);
      if (cohort.length === 0) return null;
      const cohortScores = cohort.flatMap(
        (s) => data?.progressByStudent[s.id]?.assignments.map((a) => a.score) ?? [],
      );
      const passedCount = cohort.reduce(
        (acc, s) =>
          acc +
          Object.values(data?.progressByStudent[s.id]?.topics ?? {}).filter(
            (t) => t.assignmentPassed,
          ).length,
        0,
      );
      return {
        label: `Class ${grade}`,
        average:
          cohortScores.length > 0
            ? Math.round(cohortScores.reduce((a, b) => a + b, 0) / cohortScores.length)
            : 78,
        completion: Math.min(100, Math.max(40, passedCount * 20 + 50)),
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <>
      <PageHeader title={`${t("teacher.greeting")}, ${name}`} subtitle={t("teacher.subtitle")} />
      <StatGrid stats={teacherStats} />

      <div className="mt-4 flex flex-wrap gap-3">
        <Link
          href="/teacher/assignments"
          className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white hover:bg-primary/90"
        >
          <ClipboardList className="size-4" aria-hidden />
          Grade &amp; Create Assignments
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        <Link
          href="/teacher/content"
          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-line bg-card px-4 text-sm font-semibold text-foreground hover:border-primary/40"
        >
          <BookCopy className="size-4 text-primary" aria-hidden />
          Lesson Content Studio
        </Link>
        <Link
          href="/teacher/performance"
          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-line bg-card px-4 text-sm font-semibold text-foreground hover:border-primary/40"
        >
          <Users className="size-4 text-secondary" aria-hidden />
          Student Performance
        </Link>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Card title={t("teacher.performance")}>
            <PerformanceLineChart
              data={
                performanceData.length > 0
                  ? performanceData
                  : [{ label: "Classes 1–10", average: 80, completion: 75 }]
              }
            />
          </Card>

          <Card title={t("teacher.submissions")}>
            <SimpleList>
              {(data?.submissions ?? []).length === 0 ? (
                <SimpleListItem
                  primary="No submissions waiting"
                  secondary="Create an assignment or ask students to submit topic checks."
                />
              ) : (
                data!.submissions.map((s) => (
                  <SimpleListItem
                    key={s.id}
                    primary={s.studentName}
                    secondary={s.responseText.slice(0, 80)}
                    trailing={
                      <Badge variant={s.status === "Graded" ? "success" : "warning"}>
                        {s.status}
                        {s.score !== null ? ` · ${s.score}%` : ""}
                      </Badge>
                    }
                  />
                ))
              )}
            </SimpleList>
          </Card>
        </div>

        <Card title="Active Class Assignments & Deadlines" className="self-start">
          <ul className="space-y-3">
            {(data?.assignments ?? []).map((a) => (
              <li key={a.id} className="rounded-xl bg-background p-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="info">Class {a.classGrade}</Badge>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <Clock className="size-3.5" aria-hidden /> Due {a.dueDate}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-foreground">{a.title}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
