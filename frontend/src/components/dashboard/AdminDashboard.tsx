"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  Database,
  FileCheck2,
  FolderKanban,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLanguage } from "@/lib/language";
import type { ChartPoint, StatItem } from "@/types";
import { ContentBarChart, EnrollmentAreaChart } from "./Charts";
import { SimpleList, SimpleListItem } from "./SimpleList";
import { StatGrid } from "./StatGrid";

interface AnalyticsPayload {
  counts: {
    students: number;
    teachers: number;
    activeSubjects: number;
    totalSubjects: number;
    libraryTitles: number;
    videoAssets: number;
    generatedMediaVideos: number;
    approvedLessons: number;
    pendingReviewLessons: number;
    ragChunksTotal: number;
    quizAttemptsTotal: number;
    passedTopicsTotal: number;
  };
  aiTelemetry: {
    totalRequests: number;
    cacheHits: number;
    cacheHitRatePct: number;
    avgLatencyMs: number;
    totalCostUsd: number;
  };
  weakTopics: Array<{
    topicId: string;
    subjectId: string;
    avgScore: number;
    attempts: number;
  }>;
  classDistribution: Array<{ grade: string; students: number }>;
  contentCoverageByGrade: Array<{ label: string; subjects: number; videos: number }>;
  integrations?: {
    geminiConfigured: boolean;
    openaiConfigured: boolean;
    localLlmConfigured: boolean;
    gpuStatus?: { online: boolean; cudaAvailable: boolean; device: string | null };
  };
}

export function AdminDashboard() {
  const { t } = useLanguage();
  const [analytics, setAnalytics] = useState<AnalyticsPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const res = await fetch("/api/admin/analytics", { cache: "no-store" });
        if (!res.ok || !active) return;
        const data = (await res.json()) as AnalyticsPayload;
        setAnalytics(data);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const stats: StatItem[] = [
    {
      key: "stat.totalStudents",
      value: analytics ? String(analytics.counts.students) : "…",
      delta: `${analytics?.counts.passedTopicsTotal ?? 0} topics mastered`,
      trend: "up",
    },
    {
      key: "stat.totalTeachers",
      value: analytics ? String(analytics.counts.teachers) : "…",
      delta: "Active faculty",
      trend: "up",
    },
    {
      key: "stat.activeCourses",
      value: analytics ? String(analytics.counts.activeSubjects) : "…",
      delta: `${analytics?.counts.pendingReviewLessons ?? 0} pending review`,
    },
    {
      key: "stat.libraryTitles",
      value: analytics ? String(analytics.counts.libraryTitles) : "…",
      delta: `${analytics?.counts.generatedMediaVideos ?? 0} WebM videos`,
      trend: "up",
    },
  ];

  const enrollmentChart: ChartPoint[] =
    analytics?.classDistribution.map((c) => ({
      label: c.grade,
      students: c.students,
    })) ?? [{ label: "Classes 1–10", students: 0 }];

  const contentChart: ChartPoint[] =
    analytics?.contentCoverageByGrade.map((c) => ({
      label: c.label,
      videos: c.videos,
      readings: c.subjects,
      labs: analytics.counts.approvedLessons,
    })) ?? [{ label: "SCERT", videos: 0, readings: 0, labs: 0 }];

  return (
    <>
      <PageHeader title={t("admin.greeting")} subtitle={t("admin.subtitle")} />

      <section className="mb-6 rounded-2xl border border-primary/25 bg-gradient-to-br from-primary-soft via-card to-secondary-soft p-5 shadow-card sm:p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
              <ShieldCheck className="size-3.5" aria-hidden />
              Master Admin Control Center · SQLite Live
            </div>
            <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              {loading
                ? "Loading live school telemetry…"
                : `${analytics?.counts.students ?? 0} Students · ${analytics?.counts.ragChunksTotal ?? 0} RAG Chunks · ${analytics?.counts.generatedMediaVideos ?? 0} WebM Videos`}
            </h2>
            <p className="max-w-2xl text-sm text-muted">
              Real-time database governance across Classes 1–10: manage students &amp; teachers, review AI/teacher lessons with version rollback, and inspect AI latency &amp; GPU acceleration.
            </p>
            {analytics && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Badge variant={analytics.aiTelemetry.cacheHitRatePct > 0 ? "success" : "info"}>
                  <Activity className="mr-1 size-3" aria-hidden />
                  Cache Hit Rate: {analytics.aiTelemetry.cacheHitRatePct}%
                </Badge>
                <Badge variant={analytics.counts.pendingReviewLessons > 0 ? "warning" : "success"}>
                  <FileCheck2 className="mr-1 size-3" aria-hidden />
                  {analytics.counts.pendingReviewLessons} Pending Content Review
                </Badge>
                {analytics.integrations?.gpuStatus?.online && (
                  <Badge variant="success">GPU Renderer Online</Badge>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/admin/students"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
            >
              <UserPlus className="size-4" aria-hidden />
              Students (Classes 1–10)
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/admin/content"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-background"
            >
              <FolderKanban className="size-4 text-primary" aria-hidden />
              Review &amp; Video Studio
            </Link>
            <Link
              href="/admin/analytics"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-background"
            >
              <Database className="size-4 text-secondary" aria-hidden />
              Telemetry &amp; AI Cost
            </Link>
          </div>
        </div>
      </section>

      <StatGrid stats={stats} />

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Enrolled Students by Grade (Live DB)">
          <EnrollmentAreaChart data={enrollmentChart} />
        </Card>
        <Card title="SCERT Subjects & Video Assets Coverage">
          <ContentBarChart data={contentChart} />
        </Card>
      </div>

      <Card title="Recent AI Performance & Topics Needing Support" className="mt-6">
        <SimpleList>
          <SimpleListItem
            primary={`AI Telemetry: ${analytics?.aiTelemetry.totalRequests ?? 0} calls logged · Avg ${analytics?.aiTelemetry.avgLatencyMs ?? 0} ms`}
            secondary={`Estimated LLM Cost: $${(analytics?.aiTelemetry.totalCostUsd ?? 0).toFixed(4)} • Gemini: ${analytics?.integrations?.geminiConfigured ? "Configured" : "Not configured"} • OpenAI: ${analytics?.integrations?.openaiConfigured ? "Configured" : "Not configured"}`}
          />
          {analytics && analytics.weakTopics.length > 0 ? (
            analytics.weakTopics.slice(0, 4).map((w) => (
              <SimpleListItem
                key={w.topicId}
                primary={`Topic ${w.topicId} (${w.subjectId})`}
                secondary={`Average Quick Check score: ${w.avgScore}% across ${w.attempts} attempts`}
                trailing={
                  <Badge variant={w.avgScore < 60 ? "warning" : "success"}>
                    {w.avgScore}% avg
                  </Badge>
                }
              />
            ))
          ) : (
            <SimpleListItem
              primary="Quiz analytics populate as students complete topic Quick Checks"
              secondary="Every attempt records score, topic accuracy, and mastery history in SQLite."
            />
          )}
        </SimpleList>
      </Card>
    </>
  );
}
