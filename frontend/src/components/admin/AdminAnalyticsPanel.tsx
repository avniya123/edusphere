"use client";

import { useEffect, useState } from "react";
import { Activity, Cpu, Database, DollarSign, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

interface FullAnalytics {
  counts: {
    students: number;
    teachers: number;
    activeSubjects: number;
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
    recentLogs: Array<{
      id: string;
      action: string;
      topicId: string | null;
      language: string;
      provider: string;
      cacheHit: boolean;
      gpuAccelerated: boolean;
      latencyMs: number;
      estimatedTokens: number;
      estimatedCostUsd: number;
      status: string;
      createdAt: string;
    }>;
  };
  weakTopics: Array<{
    topicId: string;
    subjectId: string;
    avgScore: number;
    attempts: number;
  }>;
  integrations: {
    geminiConfigured: boolean;
    openaiConfigured: boolean;
    localLlmConfigured: boolean;
    localLlmModel: string;
    sessionSecretConfigured: boolean;
    setupInstructions: string[];
    gpuStatus: {
      online: boolean;
      cudaAvailable: boolean;
      device: string | null;
      vramMb: number;
      generatedVideoCount: number;
    };
  };
}

export function AdminAnalyticsPanel() {
  const [data, setData] = useState<FullAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch("/api/admin/analytics", { cache: "no-store" });
        if (res.ok) setData((await res.json()) as FullAnalytics);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading || !data) {
    return (
      <div className="space-y-4">
        <PageHeader
          title="Platform Analytics, AI Cache & Diagnostics"
          subtitle="Loading SQLite telemetry and integration readiness..."
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform Analytics, AI Telemetry & System Readiness"
        subtitle="Inspect honest integration state, AI cache efficiency, token cost logs, GPU WebM status, and weak-topic performance."
      />

      {/* Top Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span>AI Requests Logged</span>
            <Activity className="size-4 text-primary" />
          </div>
          <p className="mt-2 text-2xl font-bold">{data.aiTelemetry.totalRequests}</p>
          <p className="mt-1 text-xs text-muted">Avg latency: {data.aiTelemetry.avgLatencyMs} ms</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span>SQLite Cache Hits</span>
            <Database className="size-4 text-secondary" />
          </div>
          <p className="mt-2 text-2xl font-bold">{data.aiTelemetry.cacheHitRatePct}%</p>
          <p className="mt-1 text-xs text-muted">{data.aiTelemetry.cacheHits} cached serves</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span>Estimated Token Cost</span>
            <DollarSign className="size-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl font-bold">${data.aiTelemetry.totalCostUsd.toFixed(4)}</p>
          <p className="mt-1 text-xs text-muted">Curriculum RAG is $0/req</p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-muted">
            <span>GPU Video &amp; Search Service</span>
            <Cpu className="size-4 text-indigo-600" />
          </div>
          <p className="mt-2 text-xl font-bold">
            {data.integrations.gpuStatus.online ? "Online" : "Offline"}
          </p>
          <p className="mt-1 text-xs text-muted">
            {data.integrations.gpuStatus.online
              ? `${data.integrations.gpuStatus.device ?? "GPU"} (${data.integrations.gpuStatus.generatedVideoCount} WebM)`
              : "Pre-rendered WebM files served statically"}
          </p>
        </Card>
      </div>

      {/* Honest Integration Config Readiness (Admin Diagnostics Only) */}
      <Card title="Honest Integration & Environment Readiness">
        <div className="flex flex-wrap gap-2">
          <Badge variant={data.integrations.geminiConfigured ? "success" : "warning"}>
            Gemini API: {data.integrations.geminiConfigured ? "Configured" : "Not configured"}
          </Badge>
          <Badge variant={data.integrations.openaiConfigured ? "success" : "warning"}>
            OpenAI API: {data.integrations.openaiConfigured ? "Configured" : "Not configured"}
          </Badge>
          <Badge variant={data.integrations.localLlmConfigured ? "success" : "info"}>
            Local LLM ({data.integrations.localLlmModel}):{" "}
            {data.integrations.localLlmConfigured ? "Configured" : "Not configured"}
          </Badge>
          <Badge variant={data.integrations.sessionSecretConfigured ? "success" : "warning"}>
            Production Session Secret:{" "}
            {data.integrations.sessionSecretConfigured ? "Set" : "Using local dev derived secret"}
          </Badge>
        </div>

        {data.integrations.setupInstructions.length > 0 && (
          <ul className="mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">
            {data.integrations.setupInstructions.map((note, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-700" aria-hidden />
                {note}
              </li>
            ))}
          </ul>
        )}
      </Card>

      {/* Weakest Topics & Recent Logs */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Topics with Lowest Student Quiz Scores">
          {data.weakTopics.length === 0 ? (
            <p className="text-sm text-muted">No topic quiz attempts recorded yet.</p>
          ) : (
            <ul className="space-y-2.5">
              {data.weakTopics.map((w) => (
                <li
                  key={w.topicId}
                  className="flex items-center justify-between rounded-xl border border-line bg-background p-3"
                >
                  <div>
                    <p className="text-sm font-bold text-foreground">{w.topicId}</p>
                    <p className="text-xs text-muted">
                      Subject: {w.subjectId} · {w.attempts} attempts
                    </p>
                  </div>
                  <Badge variant={w.avgScore < 60 ? "warning" : "success"}>{w.avgScore}%</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Recent AI & RAG Usage Logs">
          {data.aiTelemetry.recentLogs.length === 0 ? (
            <p className="text-sm text-muted">No AI calls logged yet. Open any AI Tutor topic to populate telemetry.</p>
          ) : (
            <ul className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {data.aiTelemetry.recentLogs.map((log) => (
                <li
                  key={log.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-background p-2.5 text-xs"
                >
                  <div>
                    <span className="font-bold text-foreground">{log.action}</span> ·{" "}
                    <span>{log.topicId ?? "general"}</span> ({log.language.toUpperCase()})
                    <p className="text-muted">
                      Provider: {log.provider} · {log.latencyMs} ms · {log.estimatedTokens} tok
                    </p>
                  </div>
                  <Badge variant={log.cacheHit ? "success" : "info"}>
                    {log.cacheHit ? "CACHE HIT" : log.gpuAccelerated ? "GPU RAG" : "LIVE"}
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

