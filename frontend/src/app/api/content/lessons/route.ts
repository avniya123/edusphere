import { NextResponse } from "next/server";
import { findLessonAndTopic } from "@/data/telangana-syllabus";
import { requireApiRole } from "@/lib/server/next-session";
import {
  listLessonContentsDb,
  listLessonRevisionsDb,
  restoreLessonRevisionDb,
  reviewLessonContentDb,
  saveLessonContentVersionDb,
} from "@/lib/server/repository";
import type { TeachingLanguage } from "@/types";
import type {
  ClassGrade,
  ContentReviewStatus,
  ContentSourceMode,
  SyncedTeachingStep,
} from "@/types/rag";

export async function GET(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(req.url);
  const revisionsOf = searchParams.get("revisionsOf")?.trim();
  if (revisionsOf) {
    if (auth.session.role === "student") {
      return NextResponse.json({ error: "Forbidden." }, { status: 403 });
    }
    return NextResponse.json({
      revisions: listLessonRevisionsDb(revisionsOf),
    });
  }

  const statusParam = searchParams.get("reviewStatus")?.trim() as ContentReviewStatus | undefined;
  const subjectId = searchParams.get("subjectId")?.trim() || undefined;
  const effectiveStatus: ContentReviewStatus | undefined =
    auth.session.role === "student" ? "approved" : statusParam || undefined;

  return NextResponse.json({
    lessons: listLessonContentsDb({
      reviewStatus: effectiveStatus,
      subjectId,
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

  if (action === "save") {
    const topicId = String(body.topicId ?? "").trim();
    const subjectId = String(body.subjectId ?? "").trim();
    const lessonId = String(body.lessonId ?? "").trim();
    const title = String(body.title ?? "").trim();
    const learningObjective = String(body.learningObjective ?? "").trim();
    const whyItMatters = String(body.whyItMatters ?? "").trim();
    const teachingLanguage = String(body.teachingLanguage ?? "en") as TeachingLanguage;
    const changeSummary =
      String(body.changeSummary ?? "").trim() || `Updated by ${auth.session.name}`;
    const steps = Array.isArray(body.steps) ? (body.steps as SyncedTeachingStep[]) : [];

    if (!topicId || !subjectId || !lessonId || !title || !learningObjective) {
      return NextResponse.json(
        { error: "topicId, subjectId, lessonId, title, and learningObjective are required." },
        { status: 400 },
      );
    }

    const { subject } = findLessonAndTopic(subjectId, lessonId, topicId);
    const grade = Number(body.classGrade ?? subject?.classGrade ?? 6);
    const classGrade = (
      Number.isInteger(grade) && grade >= 1 && grade <= 10 ? grade : 6
    ) as ClassGrade;

    // Admins can approve directly; teachers submit for admin review by default unless explicitly trusted
    const requestedStatus = String(body.reviewStatus ?? "") as ContentReviewStatus;
    const reviewStatus: ContentReviewStatus =
      auth.session.role === "admin" &&
      (requestedStatus === "approved" || requestedStatus === "pending_review" || requestedStatus === "draft")
        ? requestedStatus
        : "pending_review";

    const requestedSource = String(body.sourceMode ?? "");
    const sourceMode: ContentSourceMode =
      requestedSource === "pregenerated" ||
      requestedSource === "live-ai" ||
      requestedSource === "admin-authored" ||
      requestedSource === "gpu-rendered"
        ? requestedSource
        : "admin-authored";

    const saved = saveLessonContentVersionDb({
      topicId,
      subjectId,
      lessonId,
      classGrade,
      teachingLanguage,
      title,
      learningObjective,
      whyItMatters: whyItMatters || learningObjective,
      steps,
      sourceMode,
      reviewStatus,
      changeSummary,
      authorId: auth.session.userId,
    });

    return NextResponse.json(
      { lesson: saved, lessons: listLessonContentsDb() },
      { status: 201 },
    );
  }

  if (action === "review") {
    if (auth.session.role !== "admin" && auth.session.role !== "teacher") {
      return NextResponse.json({ error: "Forbidden." }, { status: 403 });
    }
    const id = String(body.id ?? "").trim();
    const decision = String(body.decision ?? "") as "approved" | "rejected" | "pending_review";
    if (!id || !["approved", "rejected", "pending_review"].includes(decision)) {
      return NextResponse.json({ error: "Invalid id or review decision." }, { status: 400 });
    }
    const updated = reviewLessonContentDb(id, decision, auth.session.userId);
    if (!updated) {
      return NextResponse.json({ error: "Lesson content record not found." }, { status: 404 });
    }
    return NextResponse.json({ lesson: updated, lessons: listLessonContentsDb() });
  }

  if (action === "restore") {
    const lessonContentId = String(body.lessonContentId ?? "").trim();
    const targetVersion = Number(body.targetVersion ?? 0);
    if (!lessonContentId || !Number.isInteger(targetVersion) || targetVersion <= 0) {
      return NextResponse.json(
        { error: "Valid lessonContentId and targetVersion are required." },
        { status: 400 },
      );
    }
    const restored = restoreLessonRevisionDb(lessonContentId, targetVersion, auth.session.userId);
    if (!restored) {
      return NextResponse.json({ error: "Target revision not found." }, { status: 404 });
    }
    return NextResponse.json({
      lesson: restored,
      revisions: listLessonRevisionsDb(lessonContentId),
      lessons: listLessonContentsDb(),
    });
  }

  return NextResponse.json({ error: `Unsupported action: ${action}` }, { status: 400 });
}
