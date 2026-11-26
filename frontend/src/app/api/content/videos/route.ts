import { NextResponse } from "next/server";
import { findLessonAndTopic } from "@/data/telangana-syllabus";
import { synthesizeTeacherExplanation } from "@/lib/rag-engine";
import { getGpuServiceUrl } from "@/lib/server/env";
import { requireApiRole } from "@/lib/server/next-session";
import {
  listVideoAssetsDb,
  reviewVideoAssetDb,
  upsertVideoAssetDb,
} from "@/lib/server/repository";
import { buildTopicVideoAsset, buildCaptionsVtt } from "@/lib/video-pipeline";
import { buildSyncedLessonPlan } from "@/lib/visual-lesson-builder";
import type { TeachingLanguage } from "@/types";
import type {
  ClassGrade,
  ContentReviewStatus,
  VideoAssetMetadata,
  VideoSceneItem,
} from "@/types/rag";

export async function GET(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(req.url);
  const topicId = searchParams.get("topicId")?.trim() || undefined;
  const language = (searchParams.get("language")?.trim() || undefined) as
    | TeachingLanguage
    | undefined;
  const statusParam = searchParams.get("reviewStatus")?.trim() as ContentReviewStatus | undefined;

  return NextResponse.json({
    videos: listVideoAssetsDb({
      topicId,
      language,
      reviewStatus: auth.session.role === "student" ? "approved" : statusParam,
    }),
  });
}

export async function POST(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["admin", "teacher"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const action = String(body.action ?? "");

  if (action === "review") {
    const id = String(body.id ?? "").trim();
    const reviewStatus = String(body.reviewStatus ?? "") as ContentReviewStatus;
    if (!id || !["approved", "rejected", "pending_review", "draft"].includes(reviewStatus)) {
      return NextResponse.json({ error: "Invalid id or reviewStatus." }, { status: 400 });
    }
    const updated = reviewVideoAssetDb(id, reviewStatus);
    if (!updated) {
      return NextResponse.json({ error: "Video asset not found." }, { status: 404 });
    }
    return NextResponse.json({ video: updated, videos: listVideoAssetsDb() });
  }

  if (action === "upsert") {
    const topicId = String(body.topicId ?? "").trim();
    const subjectId = String(body.subjectId ?? "general").trim();
    const chapterId = String(body.chapterId ?? "custom").trim();
    const chapterTitle = String(body.chapterTitle ?? "Curriculum Chapter").trim();
    const title = String(body.title ?? "").trim();
    const language = (String(body.language ?? "en") as TeachingLanguage);
    const grade = Number(body.classGrade ?? 6);
    const classGrade = (Number.isInteger(grade) && grade >= 1 && grade <= 10 ? grade : 6) as ClassGrade;
    const scenes = Array.isArray(body.scenes) ? (body.scenes as VideoSceneItem[]) : [];

    if (!topicId || !title || scenes.length === 0) {
      return NextResponse.json(
        { error: "topicId, title, and at least 1 scene are required." },
        { status: 400 },
      );
    }

    const durationSec = Math.max(
      10,
      scenes.reduce((acc, s) => Math.max(acc, Number(s.endSec ?? 0)), 0),
    );
    const asset: VideoAssetMetadata = {
      id: typeof body.id === "string" && body.id.trim() ? body.id.trim() : `vid-${topicId}-${language}`,
      subjectId,
      classGrade,
      chapterId,
      chapterTitle,
      topicId,
      language,
      title,
      assetKind: body.mediaUrl ? "generated-video" : "interactive-animation",
      scenes,
      durationSec,
      captionsVtt: buildCaptionsVtt(scenes),
      thumbnailUrl: String(body.thumbnailUrl ?? "/generated-videos/water-cycle.png"),
      mediaUrl: typeof body.mediaUrl === "string" && body.mediaUrl.trim() ? body.mediaUrl.trim() : undefined,
      sourceInfo: String(body.sourceInfo ?? "EduSphere Curated Visual Video"),
      licenseInfo: String(body.licenseInfo ?? "CC-BY-4.0 • EduSphere Educational Media"),
      reviewStatus: auth.session.role === "admin" ? "approved" : "pending_review",
      version: 1,
      updatedAt: new Date().toISOString(),
    };

    const saved = upsertVideoAssetDb(asset);
    return NextResponse.json({ video: saved, videos: listVideoAssetsDb() }, { status: 201 });
  }

  if (action === "render-gpu") {
    const subjectId = String(body.subjectId ?? "").trim();
    const lessonId = String(body.lessonId ?? "").trim();
    const topicId = String(body.topicId ?? "").trim();
    const language = (String(body.language ?? "en") as TeachingLanguage);
    const slug =
      String(body.slug ?? "").trim() ||
      topicId.replace(/[^a-zA-Z0-9_-]/g, "-");

    const { subject, lesson, topic } = findLessonAndTopic(subjectId, lessonId, topicId);
    if (!subject || !lesson || !topic) {
      return NextResponse.json(
        { error: "Subject, lesson, or topic was not found in syllabus." },
        { status: 404 },
      );
    }

    const teacherData = synthesizeTeacherExplanation(topic, subject, lesson, [], language);
    const plan = buildSyncedLessonPlan(
      subject,
      lesson,
      topic,
      teacherData,
      subject.classGrade,
      language,
    );
    const baseAsset = buildTopicVideoAsset({
      subject,
      lesson,
      topic,
      classGrade: subject.classGrade,
      plan,
    });

    try {
      const gpuRes = await fetch(`${getGpuServiceUrl()}/api/gpu/render-video`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(45_000),
        body: JSON.stringify({
          slug,
          title: baseAsset.title,
          subjectLabel: `Class ${subject.classGrade} ${subject.name.en}`,
          theme: plan.theme,
          fps: 12,
          scenes: baseAsset.scenes.map((s) => ({
            sceneNumber: s.sceneNumber,
            conceptLabel: s.conceptLabel,
            title: s.title,
            caption: s.caption,
            realLifeExample: s.realLifeExample,
            visualFocus: s.visualFocus,
            startSec: s.startSec,
            endSec: s.endSec,
          })),
        }),
      });

      if (!gpuRes.ok) {
        return NextResponse.json(
          { error: `GPU worker returned status ${gpuRes.status}. Start backend/gpu_rag_service.py to render live WebM files.` },
          { status: 502 },
        );
      }

      const rendered = (await gpuRes.json()) as {
        mediaUrl: string;
        thumbnailUrl: string;
        durationSec: number;
      };

      const saved = upsertVideoAssetDb({
        ...baseAsset,
        assetKind: "generated-video",
        mediaUrl: rendered.mediaUrl,
        thumbnailUrl: rendered.thumbnailUrl,
        durationSec: rendered.durationSec,
        sourceInfo: "EduSphere GPU-Accelerated WebM Render (VP8)",
        reviewStatus: auth.session.role === "admin" ? "approved" : "pending_review",
      });

      return NextResponse.json({ video: saved, rendered, videos: listVideoAssetsDb() }, { status: 201 });
    } catch {
      return NextResponse.json(
        {
          error:
            "GPU video rendering microservice is offline. Run `python backend/gpu_rag_service.py` (or `python backend/pipelines/generate_showcase_videos.py`) to render WebM files.",
        },
        { status: 503 },
      );
    }
  }

  return NextResponse.json({ error: `Unsupported action: ${action}` }, { status: 400 });
}
