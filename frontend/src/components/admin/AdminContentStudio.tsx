"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  Check,
  Clock,
  Cpu,
  Film,
  History,
  Layers,
  Plus,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { allSyllabusSubjects } from "@/data/telangana-syllabus";
import type {
  ClassGrade,
  ContentReviewStatus,
  LessonContentRecord,
  LessonRevisionRecord,
  VideoAssetMetadata,
} from "@/types/rag";

interface ContentStudioProps {
  role: "admin" | "teacher";
}

function statusVariant(status: ContentReviewStatus): "success" | "warning" | "info" {
  if (status === "approved") return "success";
  if (status === "pending_review") return "warning";
  return "info";
}

export function AdminContentStudio({ role }: ContentStudioProps) {
  const [lessons, setLessons] = useState<LessonContentRecord[]>([]);
  const [videos, setVideos] = useState<VideoAssetMetadata[]>([]);
  const [selectedRevisions, setSelectedRevisions] = useState<{
    lessonId: string;
    items: LessonRevisionRecord[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Create/Edit Lesson Form
  const [subjectId, setSubjectId] = useState(allSyllabusSubjects[0]?.id ?? "6-sci");
  const selectedSubject = allSyllabusSubjects.find((s) => s.id === subjectId) ?? allSyllabusSubjects[0];
  const firstLesson = selectedSubject?.lessons[0];
  const firstTopic = firstLesson?.topics[0];

  const [lessonId, setLessonId] = useState(firstLesson?.id ?? "6-sci-l3");
  const [topicId, setTopicId] = useState(firstTopic?.id ?? "6-sci-l3-t1");
  const [teachingLanguage, setTeachingLanguage] = useState<"en" | "te" | "hi">("en");
  const [title, setTitle] = useState(firstTopic?.title.en ?? "");
  const [learningObjective, setLearningObjective] = useState("");
  const [whyItMatters, setWhyItMatters] = useState("");
  const [changeSummary, setChangeSummary] = useState("Teacher/Admin curriculum refinement");
  const [renderingGpu, setRenderingGpu] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [lRes, vRes] = await Promise.all([
          fetch("/api/content/lessons", { cache: "no-store" }),
          fetch("/api/content/videos", { cache: "no-store" }),
        ]);
        if (cancelled) return;
        if (lRes.ok) {
          const ld = (await lRes.json()) as { lessons?: LessonContentRecord[] };
          setLessons(ld.lessons ?? []);
        }
        if (vRes.ok) {
          const vd = (await vRes.json()) as { videos?: VideoAssetMetadata[] };
          setVideos(vd.videos ?? []);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubjectSelect = (nextSubId: string) => {
    setSubjectId(nextSubId);
    const sub = allSyllabusSubjects.find((s) => s.id === nextSubId);
    const l = sub?.lessons[0];
    const tp = l?.topics[0];
    if (l) setLessonId(l.id);
    if (tp) {
      setTopicId(tp.id);
      setTitle(tp.title.en);
    }
  };

  const handleSaveLessonVersion = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    const res = await fetch("/api/content/lessons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "save",
        subjectId,
        lessonId,
        topicId,
        classGrade: (selectedSubject?.classGrade ?? 6) as ClassGrade,
        teachingLanguage,
        title,
        learningObjective,
        whyItMatters: whyItMatters || learningObjective,
        steps: [
          {
            id: `${topicId}-custom-1`,
            stepIndex: 0,
            stage: "concept",
            conceptTitle: title || "Core Visual Explanation",
            learningObjective,
            whyItMatters: whyItMatters || learningObjective,
            explanationText: learningObjective,
            simplerExplanationText: learningObjective,
            spokenNarration: learningObjective,
            simplerSpokenNarration: learningObjective,
            whiteboardLines: [
              { kind: "heading", label: "Concept", text: learningObjective },
              { kind: "note", label: "Why It Matters", text: whyItMatters || title },
            ],
            visualBeat: 0,
            keywords: [title.split(" ")[0] || "Concept"],
            videoChapter: {
              id: `${topicId}-vc-1`,
              stepIndex: 0,
              title: title || "Lesson Concept",
              startSec: 0,
              endSec: 20,
              visualFocus: "concept",
              caption: learningObjective.slice(0, 110),
            },
          },
        ],
        changeSummary,
        reviewStatus: role === "admin" ? "approved" : "pending_review",
      }),
    });

    const data = (await res.json()) as { error?: string; lessons?: LessonContentRecord[] };
    if (!res.ok) {
      setError(data.error ?? "Failed to save lesson content.");
      return;
    }
    if (data.lessons) setLessons(data.lessons);
    setNotice(
      role === "admin"
        ? "Lesson version saved and published to approved curriculum!"
        : "Submitted new lesson version for Master Admin review.",
    );
  };

  const handleReviewDecision = async (
    id: string,
    decision: "approved" | "rejected",
  ) => {
    const res = await fetch("/api/content/lessons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "review", id, decision }),
    });
    if (res.ok) {
      const data = (await res.json()) as { lessons?: LessonContentRecord[] };
      if (data.lessons) setLessons(data.lessons);
      setNotice(`Marked content item as ${decision}.`);
    }
  };

  const loadRevisions = async (lessonContentId: string) => {
    const res = await fetch(
      `/api/content/lessons?revisionsOf=${encodeURIComponent(lessonContentId)}`,
      { cache: "no-store" },
    );
    if (res.ok) {
      const data = (await res.json()) as { revisions?: LessonRevisionRecord[] };
      setSelectedRevisions({
        lessonId: lessonContentId,
        items: data.revisions ?? [],
      });
    }
  };

  const handleRestoreVersion = async (lessonContentId: string, targetVersion: number) => {
    const res = await fetch("/api/content/lessons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "restore", lessonContentId, targetVersion }),
    });
    if (res.ok) {
      const data = (await res.json()) as {
        lessons?: LessonContentRecord[];
        revisions?: LessonRevisionRecord[];
      };
      if (data.lessons) setLessons(data.lessons);
      if (data.revisions) setSelectedRevisions({ lessonId: lessonContentId, items: data.revisions });
      setNotice(`Restored lesson snapshot from v${targetVersion} cleanly!`);
    }
  };

  const handleRenderGpuVideo = async (
    subId: string,
    lesId: string,
    topId: string,
    slug: string,
  ) => {
    setRenderingGpu(topId);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/content/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "render-gpu",
          subjectId: subId,
          lessonId: lesId,
          topicId: topId,
          language: "en",
          slug,
        }),
      });
      const data = (await res.json()) as { error?: string; videos?: VideoAssetMetadata[] };
      if (!res.ok) {
        setError(data.error ?? "GPU render service unavailable.");
      } else {
        if (data.videos) setVideos(data.videos);
        setNotice(`Rendered WebM (VP8) asset for ${slug} and registered in Video Assets.`);
      }
    } finally {
      setRenderingGpu(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Content Studio, Review Queue & Version History"
        subtitle={
          role === "admin"
            ? "Approve/reject teacher updates, inspect full lesson revision history with rollback, and manage generated WebM videos."
            : "Author improved SCERT lesson explanations, review version snapshots, and submit updates for approval."
        }
      />

      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
          {notice}
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-900">
          {error}
        </div>
      )}

      {/* Author / Edit Lesson Version Form */}
      <Card title="Create or Update Versioned Lesson Explanation">
        <form onSubmit={handleSaveLessonVersion} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-foreground">Subject</label>
            <select
              value={subjectId}
              onChange={(e) => handleSubjectSelect(e.target.value)}
              className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm"
            >
              {allSyllabusSubjects.map((s) => (
                <option key={s.id} value={s.id}>
                  Class {s.classGrade} · {s.name.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-foreground">Topic</label>
            <select
              value={topicId}
              onChange={(e) => {
                const nextTopicId = e.target.value;
                setTopicId(nextTopicId);
                for (const l of selectedSubject?.lessons ?? []) {
                  const found = l.topics.find((tp) => tp.id === nextTopicId);
                  if (found) {
                    setLessonId(l.id);
                    setTitle(found.title.en);
                    break;
                  }
                }
              }}
              className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm"
            >
              {(selectedSubject?.lessons ?? []).flatMap((l) =>
                l.topics.map((tp) => (
                  <option key={tp.id} value={tp.id}>
                    {l.order}.{tp.order} {tp.title.en}
                  </option>
                )),
              )}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-foreground">Teaching Language</label>
            <select
              value={teachingLanguage}
              onChange={(e) => setTeachingLanguage(e.target.value as "en" | "te" | "hi")}
              className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm"
            >
              <option value="en">English (Concept First)</option>
              <option value="te">Telugu (తెలుగు)</option>
              <option value="hi">Hindi (हिन्दी)</option>
            </select>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <label className="mb-1 block text-xs font-semibold text-foreground">Lesson Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-foreground">
              Concept Learning Objective &amp; Explanation
            </label>
            <textarea
              rows={3}
              value={learningObjective}
              onChange={(e) => setLearningObjective(e.target.value)}
              required
              placeholder="Explain why and how the concept works using real-life examples..."
              className="w-full rounded-xl border border-line bg-background p-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-foreground">
              Real-Life Why It Matters / Change Note
            </label>
            <input
              type="text"
              value={whyItMatters}
              onChange={(e) => setWhyItMatters(e.target.value)}
              placeholder="Everyday example for students"
              className="mb-2 min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm"
            />
            <input
              type="text"
              value={changeSummary}
              onChange={(e) => setChangeSummary(e.target.value)}
              placeholder="Revision commit message"
              className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3 flex justify-end">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90"
            >
              <Plus className="size-4" aria-hidden />
              {role === "admin" ? "Save & Publish Lesson Version" : "Submit Version for Review"}
            </button>
          </div>
        </form>
      </Card>

      {/* Versioned Lesson Review Queue */}
      <Card title={`Managed Lesson Explanations (${lessons.length})`}>
        {loading ? (
          <p className="text-sm text-muted">Loading lessons from SQLite…</p>
        ) : (
          <div className="space-y-3">
            {lessons.map((l) => (
              <div
                key={l.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-background/60 p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={statusVariant(l.reviewStatus)}>{l.reviewStatus}</Badge>
                    <Badge variant="info">
                      Class {l.classGrade} · v{l.version} · {l.teachingLanguage.toUpperCase()}
                    </Badge>
                    <span className="text-xs text-muted">{l.sourceMode}</span>
                  </div>
                  <p className="font-semibold text-foreground">{l.title}</p>
                  <p className="text-xs text-muted line-clamp-2">{l.learningObjective}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void loadRevisions(l.id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-line bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-primary-soft"
                  >
                    <History className="size-3.5" aria-hidden />
                    History ({l.version})
                  </button>

                  {role === "admin" && l.reviewStatus !== "approved" && (
                    <button
                      type="button"
                      onClick={() => void handleReviewDecision(l.id, "approved")}
                      className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      <Check className="size-3.5" aria-hidden />
                      Approve
                    </button>
                  )}

                  {role === "admin" && l.reviewStatus !== "rejected" && (
                    <button
                      type="button"
                      onClick={() => void handleReviewDecision(l.id, "rejected")}
                      className="inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                    >
                      <XCircle className="size-3.5" aria-hidden />
                      Reject
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Revision History & Rollback Modal Drawer */}
      {selectedRevisions && (
        <Card
          title={`Revision History · ${selectedRevisions.lessonId}`}
          action={
            <button
              type="button"
              onClick={() => setSelectedRevisions(null)}
              className="text-xs font-semibold text-muted hover:text-foreground"
            >
              Close
            </button>
          }
        >
          <div className="space-y-2.5">
            {selectedRevisions.items.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-background p-3"
              >
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    v{rev.version} · {rev.snapshot.title}
                  </p>
                  <p className="flex items-center gap-2 text-xs text-muted">
                    <Clock className="size-3" aria-hidden />
                    {rev.changeSummary} · Author: {rev.authorId}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    void handleRestoreVersion(selectedRevisions.lessonId, rev.version)
                  }
                  className="inline-flex items-center gap-1 rounded-xl bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white"
                >
                  <RotateCcw className="size-3.5" aria-hidden />
                  Rollback to v{rev.version}
                </button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Video Assets & GPU WebM Pipeline */}
      <Card
        title={`Topic Video Pipeline & Pre-Generated WebM Assets (${videos.length})`}
        action={
          <Badge variant="info">
            <Cpu className="mr-1 size-3" aria-hidden />
            RTX 3060 / Scene Engine
          </Badge>
        }
      >
        <div className="space-y-3">
          {videos.map((v) => (
            <div
              key={v.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-background/60 p-4 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={statusVariant(v.reviewStatus)}>{v.reviewStatus}</Badge>
                  <Badge variant="info">
                    <Film className="mr-1 size-3" aria-hidden />
                    {v.assetKind}
                  </Badge>
                  <span className="text-xs font-semibold text-muted">
                    Class {v.classGrade} · {v.scenes.length} Scenes · {v.durationSec}s
                  </span>
                </div>
                <p className="font-semibold text-foreground">{v.title}</p>
                <p className="text-xs text-muted">
                  {v.sourceInfo} · {v.licenseInfo}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {v.mediaUrl && (
                  <a
                    href={v.mediaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-line bg-card px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary-soft"
                  >
                    <Sparkles className="size-3.5" aria-hidden />
                    Open WebM
                  </a>
                )}
                <button
                  type="button"
                  disabled={renderingGpu === v.topicId}
                  onClick={() =>
                    void handleRenderGpuVideo(
                      v.subjectId,
                      v.chapterId,
                      v.topicId,
                      v.topicId.replace(/[^a-zA-Z0-9_-]/g, "-"),
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-xl bg-secondary-soft px-3 py-1.5 text-xs font-semibold text-secondary hover:bg-secondary hover:text-white disabled:opacity-50"
                >
                  <Layers className="size-3.5" aria-hidden />
                  {renderingGpu === v.topicId ? "Rendering GPU WebM…" : "Re-render via GPU"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
