import { NextResponse } from "next/server";
import { findLessonAndTopic } from "@/data/telangana-syllabus";
import { requireApiRole } from "@/lib/server/next-session";
import {
  completeChallengeDb,
  createJournalDb,
  deleteJournalDb,
  findUserById,
  getAllStudentsProgressMap,
  getStudentProgressRecord,
  getVideoProgressMapDb,
  listCompletedChallengesDb,
  listJournalsDb,
  listLearningHistory,
  listNotificationsDb,
  listTeacherAssignmentsDb,
  recordQuizAttemptDb,
  recordTopicViewedDb,
  saveVideoWatchProgressDb,
  toggleJournalStarDb,
  type StudentJournalDto,
} from "@/lib/server/repository";
import type { ClassGrade } from "@/types/rag";

const VALID_MOODS = new Set<StudentJournalDto["mood"]>([
  "curious",
  "excited",
  "focused",
  "proud",
]);

export async function GET(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(req.url);
  const scope = searchParams.get("scope");

  if (scope === "all" && (auth.session.role === "admin" || auth.session.role === "teacher")) {
    return NextResponse.json({
      progressByStudent: getAllStudentsProgressMap(),
    });
  }

  const requestedId = searchParams.get("studentId")?.trim() || auth.session.userId;
  const targetId =
    auth.session.role === "student" ? auth.session.userId : requestedId;

  const user = findUserById(targetId);
  const classGrade = (user?.classGrade ?? auth.session.classGrade ?? undefined) as
    | ClassGrade
    | undefined;

  return NextResponse.json({
    studentId: targetId,
    progress: getStudentProgressRecord(targetId),
    videoProgress: getVideoProgressMapDb(targetId),
    history: listLearningHistory(targetId, 40),
    journals: listJournalsDb(targetId),
    completedChallenges: listCompletedChallengesDb(targetId),
    assignments: listTeacherAssignmentsDb(classGrade).assignments,
    notifications: listNotificationsDb(auth.session.role),
  });
}

export async function POST(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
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
  const requestedStudentId =
    typeof body.studentId === "string" && body.studentId.trim()
      ? body.studentId.trim()
      : auth.session.userId;

  if (auth.session.role === "student" && requestedStudentId !== auth.session.userId) {
    return NextResponse.json(
      { error: "Forbidden: students can only update their own progress." },
      { status: 403 },
    );
  }

  if (action === "view-topic") {
    const subjectId = String(body.subjectId ?? "");
    const lessonId = String(body.lessonId ?? "");
    const topicId = String(body.topicId ?? "");
    if (!subjectId || !lessonId || !topicId) {
      return NextResponse.json(
        { error: "subjectId, lessonId, and topicId are required." },
        { status: 400 },
      );
    }
    const progress = recordTopicViewedDb({
      studentId: requestedStudentId,
      subjectId,
      lessonId,
      topicId,
    });
    return NextResponse.json({ progress });
  }

  if (action === "submit-assignment") {
    const subjectId = String(body.subjectId ?? "");
    const lessonId = String(body.lessonId ?? "");
    const topicId = String(body.topicId ?? "");
    const score = Number(body.score ?? 0);
    const correct = Number(body.correct ?? 0);
    const total = Number(body.total ?? 0);
    const answers =
      Array.isArray(body.answers) ? (body.answers as number[]) : undefined;

    if (!subjectId || !lessonId || !topicId || !Number.isFinite(score) || total <= 0) {
      return NextResponse.json(
        { error: "Invalid quiz submission payload." },
        { status: 400 },
      );
    }

    const { lesson } = findLessonAndTopic(subjectId, lessonId, topicId);
    const result = recordQuizAttemptDb({
      studentId: requestedStudentId,
      subjectId,
      lessonId,
      topicId,
      score: Math.max(0, Math.min(100, Math.round(score))),
      correct: Math.max(0, Math.round(correct)),
      total: Math.max(1, Math.round(total)),
      passingScore: lesson ? 60 : 60,
      answers,
    });

    return NextResponse.json(result);
  }

  if (action === "video-progress") {
    const videoId = String(body.videoId ?? "");
    const positionSec = Number(body.positionSec ?? 0);
    const durationSec = Number(body.durationSec ?? 0);
    const completed = Boolean(body.completed);
    if (!videoId) {
      return NextResponse.json({ error: "videoId is required." }, { status: 400 });
    }
    saveVideoWatchProgressDb({
      studentId: requestedStudentId,
      videoId,
      positionSec: Math.max(0, Math.round(positionSec)),
      durationSec: Math.max(1, Math.round(durationSec)),
      completed,
    });
    return NextResponse.json({
      videoProgress: getVideoProgressMapDb(requestedStudentId),
    });
  }

  if (action === "create-journal") {
    const title = String(body.title ?? "").trim();
    const subject = String(body.subject ?? "General").trim();
    const content = String(body.content ?? "").trim();
    const takeaway = String(body.takeaway ?? "").trim() || content.slice(0, 120);
    const rawMood = String(body.mood ?? "curious").toLowerCase() as StudentJournalDto["mood"];
    const mood: StudentJournalDto["mood"] = VALID_MOODS.has(rawMood) ? rawMood : "curious";

    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and journal note content are required." },
        { status: 400 },
      );
    }
    const created = createJournalDb({
      studentId: requestedStudentId,
      title,
      subject,
      content,
      takeaway,
      mood,
    });
    return NextResponse.json(
      { entry: created, journals: listJournalsDb(requestedStudentId) },
      { status: 201 },
    );
  }

  if (action === "toggle-journal-star") {
    const journalId = String(body.journalId ?? "");
    if (!journalId) {
      return NextResponse.json({ error: "journalId is required." }, { status: 400 });
    }
    const current = listJournalsDb(requestedStudentId).find((j) => j.id === journalId);
    if (!current) {
      return NextResponse.json({ error: "Journal entry not found." }, { status: 404 });
    }
    const nextStarred =
      typeof body.starred === "boolean" ? body.starred : !current.starred;
    toggleJournalStarDb(journalId, requestedStudentId, nextStarred);
    return NextResponse.json({ ok: true, journals: listJournalsDb(requestedStudentId) });
  }

  if (action === "delete-journal") {
    const journalId = String(body.journalId ?? "");
    if (!journalId) {
      return NextResponse.json({ error: "journalId is required." }, { status: 400 });
    }
    deleteJournalDb(journalId, requestedStudentId);
    return NextResponse.json({ ok: true, journals: listJournalsDb(requestedStudentId) });
  }

  if (action === "complete-challenge") {
    const questId = String(body.questId ?? "");
    const xpAwarded = Number(body.xpAwarded ?? 0);
    if (!questId) {
      return NextResponse.json({ error: "questId is required." }, { status: 400 });
    }
    const outcome = completeChallengeDb(
      requestedStudentId,
      questId,
      Math.max(0, Math.round(xpAwarded)),
    );
    return NextResponse.json({
      newlyAwarded: outcome.newlyAwarded,
      completedChallenges: listCompletedChallengesDb(requestedStudentId),
    });
  }

  return NextResponse.json({ error: `Unknown student action: ${action}` }, { status: 400 });
}
