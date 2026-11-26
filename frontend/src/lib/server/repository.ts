import crypto from "node:crypto";
import type { DatabaseSync } from "node:sqlite";
import { books } from "@/data/books";
import { allSyllabusSubjects, getAllSyllabusChunks } from "@/data/telangana-syllabus";
import type { Role, TeachingLanguage, ToneKey } from "@/types";
import type {
  ClassGrade,
  ContentReviewStatus,
  ContentSourceMode,
  LessonContentRecord,
  LessonRevisionRecord,
  RagChunk,
  RagStudentAccount,
  StudentRagProgress,
  SyncedTeachingStep,
  TopicCompletionRecord,
  VideoAssetKind,
  VideoAssetMetadata,
  VideoSceneItem,
  VisualHotspot,
} from "@/types/rag";
import { hashPassword, verifyPassword } from "./auth-core";
import { getDb } from "./db";

export interface PublicUserDto {
  id: string;
  username: string;
  name: string;
  role: Role;
  classGrade: ClassGrade | null;
  rollNumber?: string;
  initials: string;
  tone: ToneKey;
  preferredLanguage: TeachingLanguage;
  subjectSpecialty?: string;
  isDemo: boolean;
  status: "active" | "inactive";
  createdAt: string;
  createdBy: string;
}

interface RawUserRow {
  id: string;
  username: string;
  name: string;
  role: Role;
  password_hash: string;
  class_grade: number | null;
  roll_number: string | null;
  initials: string;
  tone: string;
  preferred_language: string;
  subject_specialty: string | null;
  is_demo: number;
  status: string;
  created_at: string;
  created_by: string;
}

const VALID_TONES = new Set<ToneKey>(["indigo", "teal", "amber", "rose", "sky"]);

function toPublicUser(row: RawUserRow): PublicUserDto {
  const tone: ToneKey = VALID_TONES.has(row.tone as ToneKey)
    ? (row.tone as ToneKey)
    : "indigo";
  const prefLang: TeachingLanguage =
    row.preferred_language === "te" || row.preferred_language === "hi"
      ? row.preferred_language
      : "en";
  return {
    id: row.id,
    username: row.username,
    name: row.name,
    role: row.role,
    classGrade: row.class_grade ? (row.class_grade as ClassGrade) : null,
    rollNumber: row.roll_number ?? undefined,
    initials: row.initials,
    tone,
    preferredLanguage: prefLang,
    subjectSpecialty: row.subject_specialty ?? undefined,
    isDemo: row.is_demo === 1,
    status: row.status === "inactive" ? "inactive" : "active",
    createdAt: row.created_at,
    createdBy: row.created_by,
  };
}

function toRagStudentAccount(user: PublicUserDto): RagStudentAccount {
  return {
    id: user.id,
    name: user.name,
    username: user.username,
    password: "",
    classGrade: user.classGrade ?? 3,
    rollNumber: user.rollNumber,
    initials: user.initials,
    tone: user.tone,
    createdAt: user.createdAt,
    createdBy: user.createdBy,
  };
}

function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ED";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/* -------------------------------------------------------------------------- */
/*  Authentication & Users                                                    */
/* -------------------------------------------------------------------------- */

export function authenticateUserCredential(
  usernameOrRoll: string,
  password: string,
  roleFilter?: Role,
  db: DatabaseSync = getDb(),
): PublicUserDto | null {
  const clean = usernameOrRoll.trim().toLowerCase();
  const cleanPass = password.trim();
  if (!clean || !cleanPass) return null;

  // Support legacy convenience admin aliases for seeded admin login while keeping scrypt verification
  const lookupUser =
    roleFilter === "admin" &&
    (clean === "master" ||
      clean === "masteradmin" ||
      clean === "master admin" ||
      clean === "admin@edusphere.demo" ||
      clean === "lakshmi.prasad@edusphere.demo")
      ? "admin"
      : clean;

  const row = db
    .prepare(
      `SELECT * FROM users
       WHERE status = 'active'
         AND (LOWER(username) = ? OR LOWER(roll_number) = ?)
       LIMIT 1`,
    )
    .get(lookupUser, lookupUser) as RawUserRow | undefined;

  if (!row) return null;
  if (roleFilter && row.role !== roleFilter) return null;
  if (!verifyPassword(cleanPass, row.password_hash)) return null;
  return toPublicUser(row);
}

export function findUserById(
  userId: string,
  db: DatabaseSync = getDb(),
): PublicUserDto | null {
  const row = db
    .prepare("SELECT * FROM users WHERE id = ? LIMIT 1")
    .get(userId) as RawUserRow | undefined;
  return row ? toPublicUser(row) : null;
}

export function listUsersByRole(
  role: Role,
  db: DatabaseSync = getDb(),
): PublicUserDto[] {
  const rows = db
    .prepare("SELECT * FROM users WHERE role = ? ORDER BY class_grade ASC, created_at ASC")
    .all(role) as unknown as RawUserRow[];
  return rows.map(toPublicUser);
}

export function listStudentAccounts(db: DatabaseSync = getDb()): RagStudentAccount[] {
  return listUsersByRole("student", db).map(toRagStudentAccount);
}

export function createUserAccount(
  input: {
    name: string;
    username: string;
    password: string;
    role: Role;
    classGrade?: ClassGrade | null;
    rollNumber?: string;
    subjectSpecialty?: string;
    preferredLanguage?: TeachingLanguage;
    createdBy: string;
  },
  db: DatabaseSync = getDb(),
): { ok: true; user: PublicUserDto } | { ok: false; error: string } {
  const name = input.name.trim();
  const username = input.username.trim();
  const password = input.password.trim();
  if (!name || !username || !password) {
    return { ok: false, error: "Name, username, and password are required." };
  }
  if (password.length < 4) {
    return { ok: false, error: "Password must be at least 4 characters long." };
  }

  const dup = db
    .prepare("SELECT id FROM users WHERE LOWER(username) = LOWER(?) LIMIT 1")
    .get(username) as { id: string } | undefined;
  if (dup) {
    return { ok: false, error: `Username "${username}" is already assigned.` };
  }

  const toneCycle: ToneKey[] = ["indigo", "teal", "amber", "rose", "sky"];
  const countRow = db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number };
  const tone = toneCycle[countRow.c % toneCycle.length];
  const id = `${input.role === "student" ? "rag-stu" : input.role}-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`;
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO users (
      id, username, name, role, password_hash, class_grade, roll_number,
      initials, tone, preferred_language, subject_specialty, is_demo, status, created_at, created_by
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'active', ?, ?)`,
  ).run(
    id,
    username,
    name,
    input.role,
    hashPassword(password),
    input.role === "student" ? (input.classGrade ?? 3) : null,
    input.rollNumber?.trim() || null,
    computeInitials(name),
    tone,
    input.preferredLanguage ?? "en",
    input.subjectSpecialty?.trim() || null,
    now,
    input.createdBy,
  );

  const created = findUserById(id, db);
  if (!created) return { ok: false, error: "Failed to persist new user." };
  return { ok: true, user: created };
}

export function updateUserAccount(
  id: string,
  patch: {
    name?: string;
    username?: string;
    password?: string;
    classGrade?: ClassGrade;
    rollNumber?: string | null;
    subjectSpecialty?: string | null;
    preferredLanguage?: TeachingLanguage;
    status?: "active" | "inactive";
  },
  db: DatabaseSync = getDb(),
): { ok: true; user: PublicUserDto } | { ok: false; error: string } {
  const existing = db
    .prepare("SELECT * FROM users WHERE id = ? LIMIT 1")
    .get(id) as RawUserRow | undefined;
  if (!existing) {
    return { ok: false, error: "User record not found." };
  }

  const nextUsername = patch.username !== undefined ? patch.username.trim() : existing.username;
  if (!nextUsername) return { ok: false, error: "Username cannot be empty." };

  if (nextUsername.toLowerCase() !== existing.username.toLowerCase()) {
    const dup = db
      .prepare("SELECT id FROM users WHERE LOWER(username) = LOWER(?) AND id != ? LIMIT 1")
      .get(nextUsername, id) as { id: string } | undefined;
    if (dup) return { ok: false, error: `Username "${nextUsername}" is already taken.` };
  }

  const nextName = patch.name !== undefined ? patch.name.trim() : existing.name;
  if (!nextName) return { ok: false, error: "Name cannot be empty." };

  const nextPasswordHash =
    patch.password && patch.password.trim().length > 0
      ? hashPassword(patch.password.trim())
      : existing.password_hash;

  db.prepare(
    `UPDATE users SET
      name = ?, username = ?, password_hash = ?, class_grade = ?, roll_number = ?,
      initials = ?, preferred_language = ?, subject_specialty = ?, status = ?
     WHERE id = ?`,
  ).run(
    nextName,
    nextUsername,
    nextPasswordHash,
    patch.classGrade ?? existing.class_grade,
    patch.rollNumber !== undefined ? patch.rollNumber : existing.roll_number,
    patch.name !== undefined ? computeInitials(nextName) : existing.initials,
    patch.preferredLanguage ?? existing.preferred_language,
    patch.subjectSpecialty !== undefined ? patch.subjectSpecialty : existing.subject_specialty,
    patch.status ?? existing.status,
    id,
  );

  const updated = findUserById(id, db);
  if (!updated) return { ok: false, error: "Failed to reload updated user." };
  return { ok: true, user: updated };
}

export function deleteUserAccount(id: string, db: DatabaseSync = getDb()): boolean {
  const res = db.prepare("DELETE FROM users WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

/* -------------------------------------------------------------------------- */
/*  Student Progress, Quizzes, Videos, Journals, Challenges & History         */
/* -------------------------------------------------------------------------- */

export function getStudentProgressRecord(
  studentId: string,
  db: DatabaseSync = getDb(),
): StudentRagProgress {
  const topicRows = db
    .prepare("SELECT * FROM student_progress WHERE student_id = ?")
    .all(studentId) as unknown as Array<{
    topic_id: string;
    lesson_id: string;
    subject_id: string;
    explanation_viewed: number;
    assignment_passed: number;
    best_score: number;
    attempts: number;
    completed_at: string | null;
  }>;

  const attemptRows = db
    .prepare("SELECT * FROM quiz_attempts WHERE student_id = ? ORDER BY submitted_at ASC")
    .all(studentId) as unknown as Array<{
    id: string;
    topic_id: string;
    lesson_id: string;
    subject_id: string;
    score: number;
    correct: number;
    total: number;
    passed: number;
    submitted_at: string;
  }>;

  const topics: Record<string, TopicCompletionRecord> = {};
  for (const r of topicRows) {
    topics[r.topic_id] = {
      topicId: r.topic_id,
      lessonId: r.lesson_id,
      subjectId: r.subject_id,
      explanationViewed: r.explanation_viewed === 1,
      assignmentPassed: r.assignment_passed === 1,
      bestScore: r.best_score,
      attempts: r.attempts,
      completedAt: r.completed_at ?? undefined,
    };
  }

  const completedLessonsSet = new Set<string>();
  for (const subj of allSyllabusSubjects) {
    for (const lesson of subj.lessons) {
      if (
        lesson.topics.length > 0 &&
        lesson.topics.every((t) => topics[t.id]?.assignmentPassed === true)
      ) {
        completedLessonsSet.add(lesson.id);
      }
    }
  }

  return {
    studentId,
    topics,
    completedLessons: Array.from(completedLessonsSet),
    assignments: attemptRows.map((a) => ({
      id: a.id,
      topicId: a.topic_id,
      lessonId: a.lesson_id,
      subjectId: a.subject_id,
      score: a.score,
      correct: a.correct,
      total: a.total,
      passed: a.passed === 1,
      submittedAt: a.submitted_at,
    })),
  };
}

export function getAllStudentsProgressMap(
  db: DatabaseSync = getDb(),
): Record<string, StudentRagProgress> {
  const students = listUsersByRole("student", db);
  const out: Record<string, StudentRagProgress> = {};
  for (const st of students) {
    out[st.id] = getStudentProgressRecord(st.id, db);
  }
  return out;
}

export function recordTopicViewedDb(
  params: {
    studentId: string;
    subjectId: string;
    lessonId: string;
    topicId: string;
  },
  db: DatabaseSync = getDb(),
): StudentRagProgress {
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO student_progress (
      student_id, topic_id, lesson_id, subject_id, explanation_viewed,
      assignment_passed, best_score, attempts, completed_at, updated_at
    ) VALUES (?, ?, ?, ?, 1, 0, 0, 0, NULL, ?)
    ON CONFLICT(student_id, topic_id) DO UPDATE SET
      explanation_viewed = 1,
      updated_at = excluded.updated_at`,
  ).run(params.studentId, params.topicId, params.lessonId, params.subjectId, now);

  db.prepare(
    `INSERT INTO learning_history (id, student_id, event_type, subject_id, lesson_id, topic_id, details_json, created_at)
     VALUES (?, ?, 'topic_viewed', ?, ?, ?, ?, ?)`,
  ).run(
    `hist-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`,
    params.studentId,
    params.subjectId,
    params.lessonId,
    params.topicId,
    JSON.stringify({ action: "explanation_viewed" }),
    now,
  );

  return getStudentProgressRecord(params.studentId, db);
}

export function recordQuizAttemptDb(
  params: {
    studentId: string;
    subjectId: string;
    lessonId: string;
    topicId: string;
    score: number;
    correct: number;
    total: number;
    passingScore?: number;
    answers?: number[];
  },
  db: DatabaseSync = getDb(),
): {
  passed: boolean;
  progress: StudentRagProgress;
} {
  const passingScore = params.passingScore ?? 60;
  const passed = params.score >= passingScore;
  const now = new Date().toISOString();

  const existing = db
    .prepare("SELECT * FROM student_progress WHERE student_id = ? AND topic_id = ?")
    .get(params.studentId, params.topicId) as
    | { assignment_passed: number; best_score: number; attempts: number; completed_at: string | null }
    | undefined;

  const prevPassed = existing?.assignment_passed === 1;
  const nextPassed = prevPassed || passed;
  const nextBest = Math.max(existing?.best_score ?? 0, params.score);
  const nextAttempts = (existing?.attempts ?? 0) + 1;
  const completedAt = nextPassed ? (existing?.completed_at ?? now) : null;

  db.prepare(
    `INSERT INTO student_progress (
      student_id, topic_id, lesson_id, subject_id, explanation_viewed,
      assignment_passed, best_score, attempts, completed_at, updated_at
    ) VALUES (?, ?, ?, ?, 1, ?, ?, ?, ?, ?)
    ON CONFLICT(student_id, topic_id) DO UPDATE SET
      explanation_viewed = 1,
      assignment_passed = excluded.assignment_passed,
      best_score = excluded.best_score,
      attempts = excluded.attempts,
      completed_at = excluded.completed_at,
      updated_at = excluded.updated_at`,
  ).run(
    params.studentId,
    params.topicId,
    params.lessonId,
    params.subjectId,
    nextPassed ? 1 : 0,
    nextBest,
    nextAttempts,
    completedAt,
    now,
  );

  db.prepare(
    `INSERT INTO quiz_attempts (id, student_id, topic_id, lesson_id, subject_id, score, correct, total, passed, answers_json, submitted_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    `asgn-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`,
    params.studentId,
    params.topicId,
    params.lessonId,
    params.subjectId,
    params.score,
    params.correct,
    params.total,
    passed ? 1 : 0,
    params.answers ? JSON.stringify(params.answers) : null,
    now,
  );

  db.prepare(
    `INSERT INTO learning_history (id, student_id, event_type, subject_id, lesson_id, topic_id, details_json, created_at)
     VALUES (?, ?, 'quiz_submitted', ?, ?, ?, ?, ?)`,
  ).run(
    `hist-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`,
    params.studentId,
    params.subjectId,
    params.lessonId,
    params.topicId,
    JSON.stringify({ score: params.score, correct: params.correct, total: params.total, passed }),
    now,
  );

  return {
    passed,
    progress: getStudentProgressRecord(params.studentId, db),
  };
}

export function saveVideoWatchProgressDb(
  params: {
    studentId: string;
    videoId: string;
    positionSec: number;
    durationSec: number;
    completed: boolean;
  },
  db: DatabaseSync = getDb(),
): void {
  const now = new Date().toISOString();
  const prev = db
    .prepare("SELECT completed FROM video_progress WHERE student_id = ? AND video_id = ?")
    .get(params.studentId, params.videoId) as { completed: number } | undefined;
  const completedFlag = prev?.completed === 1 || params.completed ? 1 : 0;

  db.prepare(
    `INSERT INTO video_progress (student_id, video_id, position_sec, duration_sec, completed, updated_at)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(student_id, video_id) DO UPDATE SET
       position_sec = excluded.position_sec,
       duration_sec = excluded.duration_sec,
       completed = excluded.completed,
       updated_at = excluded.updated_at`,
  ).run(params.studentId, params.videoId, params.positionSec, params.durationSec, completedFlag, now);
}

export function getVideoProgressMapDb(
  studentId: string,
  db: DatabaseSync = getDb(),
): Record<string, { positionSec: number; durationSec: number; completed: boolean; updatedAt: string }> {
  const rows = db
    .prepare("SELECT * FROM video_progress WHERE student_id = ?")
    .all(studentId) as unknown as Array<{
    video_id: string;
    position_sec: number;
    duration_sec: number;
    completed: number;
    updated_at: string;
  }>;
  const out: Record<string, { positionSec: number; durationSec: number; completed: boolean; updatedAt: string }> = {};
  for (const r of rows) {
    out[r.video_id] = {
      positionSec: r.position_sec,
      durationSec: r.duration_sec,
      completed: r.completed === 1,
      updatedAt: r.updated_at,
    };
  }
  return out;
}

export function listLearningHistory(
  studentId: string,
  limit = 25,
  db: DatabaseSync = getDb(),
): Array<{
  id: string;
  eventType: string;
  subjectId: string | null;
  lessonId: string | null;
  topicId: string | null;
  videoId: string | null;
  details: Record<string, unknown>;
  createdAt: string;
}> {
  const rows = db
    .prepare("SELECT * FROM learning_history WHERE student_id = ? ORDER BY created_at DESC LIMIT ?")
    .all(studentId, limit) as unknown as Array<{
    id: string;
    event_type: string;
    subject_id: string | null;
    lesson_id: string | null;
    topic_id: string | null;
    video_id: string | null;
    details_json: string | null;
    created_at: string;
  }>;
  return rows.map((r) => ({
    id: r.id,
    eventType: r.event_type,
    subjectId: r.subject_id,
    lessonId: r.lesson_id,
    topicId: r.topic_id,
    videoId: r.video_id,
    details: r.details_json ? (JSON.parse(r.details_json) as Record<string, unknown>) : {},
    createdAt: r.created_at,
  }));
}

/* -------------------------------------------------------------------------- */
/*  Journals & Challenges (Student Persistence)                               */
/* -------------------------------------------------------------------------- */

export interface StudentJournalDto {
  id: string;
  studentId: string;
  title: string;
  subject: string;
  content: string;
  takeaway: string;
  mood: "curious" | "excited" | "focused" | "proud";
  starred: boolean;
  createdAt: string;
  updatedAt: string;
}

export function listJournalsDb(
  studentId: string,
  db: DatabaseSync = getDb(),
): StudentJournalDto[] {
  const rows = db
    .prepare("SELECT * FROM student_journals WHERE student_id = ? ORDER BY updated_at DESC")
    .all(studentId) as unknown as Array<{
    id: string;
    student_id: string;
    title: string;
    subject: string;
    content: string;
    takeaway: string;
    mood: string;
    starred: number;
    created_at: string;
    updated_at: string;
  }>;
  return rows.map((r) => ({
    id: r.id,
    studentId: r.student_id,
    title: r.title,
    subject: r.subject,
    content: r.content,
    takeaway: r.takeaway,
    mood: (["curious", "excited", "focused", "proud"].includes(r.mood) ? r.mood : "curious") as StudentJournalDto["mood"],
    starred: r.starred === 1,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));
}

export function createJournalDb(
  input: {
    studentId: string;
    title: string;
    subject: string;
    content: string;
    takeaway: string;
    mood: StudentJournalDto["mood"];
  },
  db: DatabaseSync = getDb(),
): StudentJournalDto {
  const id = `jrnl-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`;
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO student_journals (id, student_id, title, subject, content, takeaway, mood, starred, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`,
  ).run(
    id,
    input.studentId,
    input.title.trim(),
    input.subject.trim(),
    input.content.trim(),
    input.takeaway.trim(),
    input.mood,
    now,
    now,
  );
  return listJournalsDb(input.studentId, db).find((j) => j.id === id)!;
}

export function toggleJournalStarDb(
  id: string,
  studentId: string,
  starred: boolean,
  db: DatabaseSync = getDb(),
): void {
  db.prepare("UPDATE student_journals SET starred = ?, updated_at = ? WHERE id = ? AND student_id = ?").run(
    starred ? 1 : 0,
    new Date().toISOString(),
    id,
    studentId,
  );
}

export function deleteJournalDb(
  id: string,
  studentId: string,
  db: DatabaseSync = getDb(),
): void {
  db.prepare("DELETE FROM student_journals WHERE id = ? AND student_id = ?").run(id, studentId);
}

export function listCompletedChallengesDb(
  studentId: string,
  db: DatabaseSync = getDb(),
): Array<{ questId: string; xpAwarded: number; completedAt: string }> {
  const rows = db
    .prepare("SELECT quest_id, xp_awarded, completed_at FROM student_challenges WHERE student_id = ?")
    .all(studentId) as unknown as Array<{ quest_id: string; xp_awarded: number; completed_at: string }>;
  return rows.map((r) => ({
    questId: r.quest_id,
    xpAwarded: r.xp_awarded,
    completedAt: r.completed_at,
  }));
}

export function completeChallengeDb(
  studentId: string,
  questId: string,
  xpAwarded: number,
  db: DatabaseSync = getDb(),
): { newlyAwarded: boolean } {
  const exists = db
    .prepare("SELECT quest_id FROM student_challenges WHERE student_id = ? AND quest_id = ?")
    .get(studentId, questId);
  if (exists) return { newlyAwarded: false };
  db.prepare(
    "INSERT INTO student_challenges (student_id, quest_id, xp_awarded, completed_at) VALUES (?, ?, ?, ?)",
  ).run(studentId, questId, xpAwarded, new Date().toISOString());
  return { newlyAwarded: true };
}

/* -------------------------------------------------------------------------- */
/*  RAG Chunks, Curriculum Config, Content Review & Version History           */
/* -------------------------------------------------------------------------- */

export function listCustomRagChunksDb(db: DatabaseSync = getDb()): RagChunk[] {
  const rows = db
    .prepare("SELECT * FROM rag_chunks ORDER BY created_at DESC")
    .all() as unknown as Array<{
    id: string;
    class_grade: number;
    subject_id: string;
    subject_name: string;
    lesson_id: string;
    lesson_order: number;
    lesson_title: string;
    topic_id: string;
    topic_order: number;
    topic_title: string;
    text: string;
    keywords_json: string;
    key_points_json: string;
    examples_json: string;
    is_custom: number;
  }>;
  return rows.map((r) => ({
    id: r.id,
    classGrade: r.class_grade as ClassGrade,
    subjectId: r.subject_id,
    subjectName: r.subject_name,
    lessonId: r.lesson_id,
    lessonOrder: r.lesson_order,
    lessonTitle: r.lesson_title,
    topicId: r.topic_id,
    topicOrder: r.topic_order,
    topicTitle: r.topic_title,
    text: r.text,
    keywords: JSON.parse(r.keywords_json) as string[],
    keyPoints: JSON.parse(r.key_points_json) as string[],
    examples: JSON.parse(r.examples_json) as string[],
    isCustom: r.is_custom === 1,
  }));
}

export function addCustomRagChunkDb(
  input: Omit<RagChunk, "id" | "isCustom"> & { authorId?: string },
  db: DatabaseSync = getDb(),
): RagChunk {
  const id = `custom-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`;
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO rag_chunks (
      id, class_grade, subject_id, subject_name, lesson_id, lesson_order, lesson_title,
      topic_id, topic_order, topic_title, text, keywords_json, key_points_json, examples_json,
      is_custom, author_id, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`,
  ).run(
    id,
    input.classGrade,
    input.subjectId,
    input.subjectName,
    input.lessonId,
    input.lessonOrder,
    input.lessonTitle,
    input.topicId,
    input.topicOrder,
    input.topicTitle,
    input.text,
    JSON.stringify(input.keywords),
    JSON.stringify(input.keyPoints),
    JSON.stringify(input.examples),
    input.authorId ?? "adm-001",
    now,
  );
  return { ...input, id, isCustom: true };
}

export function deleteCustomRagChunkDb(id: string, db: DatabaseSync = getDb()): boolean {
  const res = db.prepare("DELETE FROM rag_chunks WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export interface CurriculumSubjectRow {
  id: string;
  classGrade: ClassGrade;
  nameEn: string;
  nameTe: string;
  nameHi: string | null;
  medium: TeachingLanguage;
  textbookTitle: string;
  lessonCount: number;
  status: "active" | "draft";
  updatedAt: string;
}

export function listCurriculumSubjectsDb(db: DatabaseSync = getDb()): CurriculumSubjectRow[] {
  const rows = db
    .prepare("SELECT * FROM curriculum_subjects ORDER BY class_grade ASC, name_en ASC")
    .all() as unknown as Array<{
    id: string;
    class_grade: number;
    name_en: string;
    name_te: string;
    name_hi: string | null;
    medium: TeachingLanguage;
    textbook_title: string;
    lesson_count: number;
    status: "active" | "draft";
    updated_at: string;
  }>;
  return rows.map((r) => ({
    id: r.id,
    classGrade: r.class_grade as ClassGrade,
    nameEn: r.name_en,
    nameTe: r.name_te,
    nameHi: r.name_hi,
    medium: r.medium,
    textbookTitle: r.textbook_title,
    lessonCount: r.lesson_count,
    status: r.status,
    updatedAt: r.updated_at,
  }));
}

export function upsertCurriculumSubjectDb(
  input: {
    id?: string;
    classGrade: ClassGrade;
    nameEn: string;
    nameTe: string;
    nameHi?: string;
    medium: TeachingLanguage;
    textbookTitle: string;
    status?: "active" | "draft";
  },
  db: DatabaseSync = getDb(),
): CurriculumSubjectRow {
  const id =
    input.id?.trim() ||
    `${input.classGrade}-${input.nameEn.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO curriculum_subjects (id, class_grade, name_en, name_te, name_hi, medium, textbook_title, lesson_count, status, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       class_grade = excluded.class_grade,
       name_en = excluded.name_en,
       name_te = excluded.name_te,
       name_hi = excluded.name_hi,
       medium = excluded.medium,
       textbook_title = excluded.textbook_title,
       status = excluded.status,
       updated_at = excluded.updated_at`,
  ).run(
    id,
    input.classGrade,
    input.nameEn.trim(),
    input.nameTe.trim() || input.nameEn.trim(),
    input.nameHi?.trim() || null,
    input.medium,
    input.textbookTitle.trim(),
    input.status ?? "active",
    now,
  );
  return listCurriculumSubjectsDb(db).find((s) => s.id === id)!;
}

export function addCurriculumChapterDb(
  input: {
    subjectId: string;
    titleEn: string;
    titleTe: string;
    titleHi?: string;
    summaryEn: string;
    summaryTe?: string;
  },
  db: DatabaseSync = getDb(),
): { ok: true; id: string } | { ok: false; error: string } {
  const subj = db
    .prepare("SELECT id FROM curriculum_subjects WHERE id = ?")
    .get(input.subjectId);
  if (!subj) return { ok: false, error: "Subject not found." };

  const countRow = db
    .prepare("SELECT COALESCE(MAX(chapter_order), 0) as maxOrd FROM curriculum_chapters WHERE subject_id = ?")
    .get(input.subjectId) as { maxOrd: number };
  const nextOrder = countRow.maxOrd + 1;
  const id = `${input.subjectId}-ch-${nextOrder}-${crypto.randomBytes(2).toString("hex")}`;
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO curriculum_chapters (id, subject_id, chapter_order, title_en, title_te, title_hi, summary_en, summary_te, summary_hi, status, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, 'active', ?)`,
  ).run(
    id,
    input.subjectId,
    nextOrder,
    input.titleEn.trim(),
    input.titleTe.trim() || input.titleEn.trim(),
    input.titleHi?.trim() || null,
    input.summaryEn.trim(),
    input.summaryTe?.trim() || input.summaryEn.trim(),
    now,
  );

  db.prepare("UPDATE curriculum_subjects SET lesson_count = lesson_count + 1, updated_at = ? WHERE id = ?").run(
    now,
    input.subjectId,
  );

  return { ok: true, id };
}

export function listChaptersForSubjectDb(
  subjectId: string,
  db: DatabaseSync = getDb(),
): Array<{
  id: string;
  subjectId: string;
  chapterOrder: number;
  titleEn: string;
  titleTe: string;
  titleHi: string | null;
  summaryEn: string;
  summaryTe: string;
  status: string;
}> {
  const rows = db
    .prepare("SELECT * FROM curriculum_chapters WHERE subject_id = ? ORDER BY chapter_order ASC")
    .all(subjectId) as unknown as Array<{
    id: string;
    subject_id: string;
    chapter_order: number;
    title_en: string;
    title_te: string;
    title_hi: string | null;
    summary_en: string;
    summary_te: string;
    status: string;
  }>;
  return rows.map((r) => ({
    id: r.id,
    subjectId: r.subject_id,
    chapterOrder: r.chapter_order,
    titleEn: r.title_en,
    titleTe: r.title_te,
    titleHi: r.title_hi,
    summaryEn: r.summary_en,
    summaryTe: r.summary_te,
    status: r.status,
  }));
}

/* -------------------------------------------------------------------------- */
/*  Lesson Contents, Review Queue & Version History                           */
/* -------------------------------------------------------------------------- */

interface RawLessonContentRow {
  id: string;
  topic_id: string;
  subject_id: string;
  lesson_id: string;
  class_grade: number;
  teaching_language: TeachingLanguage;
  title: string;
  learning_objective: string;
  why_it_matters: string;
  steps_json: string;
  source_mode: ContentSourceMode;
  review_status: ContentReviewStatus;
  version: number;
  updated_by: string;
  updated_at: string;
  approved_by: string | null;
  approved_at: string | null;
}

function toLessonContentDto(row: RawLessonContentRow): LessonContentRecord {
  return {
    id: row.id,
    topicId: row.topic_id,
    subjectId: row.subject_id,
    lessonId: row.lesson_id,
    classGrade: row.class_grade as ClassGrade,
    teachingLanguage: row.teaching_language,
    title: row.title,
    learningObjective: row.learning_objective,
    whyItMatters: row.why_it_matters,
    steps: JSON.parse(row.steps_json) as SyncedTeachingStep[],
    sourceMode: row.source_mode,
    reviewStatus: row.review_status,
    version: row.version,
    updatedBy: row.updated_by,
    updatedAt: row.updated_at,
    approvedBy: row.approved_by,
    approvedAt: row.approved_at,
  };
}

export function listLessonContentsDb(
  filter?: { reviewStatus?: ContentReviewStatus; subjectId?: string },
  db: DatabaseSync = getDb(),
): LessonContentRecord[] {
  const clauses: string[] = [];
  const params: string[] = [];
  if (filter?.reviewStatus) {
    clauses.push("review_status = ?");
    params.push(filter.reviewStatus);
  }
  if (filter?.subjectId) {
    clauses.push("subject_id = ?");
    params.push(filter.subjectId);
  }
  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const rows = db
    .prepare(`SELECT * FROM lesson_contents ${where} ORDER BY updated_at DESC`)
    .all(...params) as unknown as RawLessonContentRow[];
  return rows.map(toLessonContentDto);
}

export function saveLessonContentVersionDb(
  input: {
    topicId: string;
    subjectId: string;
    lessonId: string;
    classGrade: ClassGrade;
    teachingLanguage: TeachingLanguage;
    title: string;
    learningObjective: string;
    whyItMatters: string;
    steps: SyncedTeachingStep[];
    sourceMode: ContentSourceMode;
    reviewStatus: ContentReviewStatus;
    changeSummary: string;
    authorId: string;
  },
  db: DatabaseSync = getDb(),
): LessonContentRecord {
  const now = new Date().toISOString();
  const existing = db
    .prepare("SELECT * FROM lesson_contents WHERE topic_id = ? AND teaching_language = ?")
    .get(input.topicId, input.teachingLanguage) as RawLessonContentRow | undefined;

  const id = existing?.id ?? `lc-${input.topicId}-${input.teachingLanguage}`;
  const nextVersion = existing ? existing.version + 1 : 1;
  const approvedBy = input.reviewStatus === "approved" ? input.authorId : (existing?.approved_by ?? null);
  const approvedAt = input.reviewStatus === "approved" ? now : (existing?.approved_at ?? null);

  db.prepare(
    `INSERT INTO lesson_contents (
      id, topic_id, subject_id, lesson_id, class_grade, teaching_language,
      title, learning_objective, why_it_matters, steps_json, source_mode,
      review_status, version, updated_by, updated_at, approved_by, approved_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(topic_id, teaching_language) DO UPDATE SET
      title = excluded.title,
      learning_objective = excluded.learning_objective,
      why_it_matters = excluded.why_it_matters,
      steps_json = excluded.steps_json,
      source_mode = excluded.source_mode,
      review_status = excluded.review_status,
      version = excluded.version,
      updated_by = excluded.updated_by,
      updated_at = excluded.updated_at,
      approved_by = excluded.approved_by,
      approved_at = excluded.approved_at`,
  ).run(
    id,
    input.topicId,
    input.subjectId,
    input.lessonId,
    input.classGrade,
    input.teachingLanguage,
    input.title,
    input.learningObjective,
    input.whyItMatters,
    JSON.stringify(input.steps),
    input.sourceMode,
    input.reviewStatus,
    nextVersion,
    input.authorId,
    now,
    approvedBy,
    approvedAt,
  );

  db.prepare(
    `INSERT INTO lesson_revisions (id, lesson_content_id, version, change_summary, author_id, snapshot_json, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    `rev-${id}-v${nextVersion}-${crypto.randomBytes(2).toString("hex")}`,
    id,
    nextVersion,
    input.changeSummary,
    input.authorId,
    JSON.stringify({
      title: input.title,
      learningObjective: input.learningObjective,
      whyItMatters: input.whyItMatters,
      steps: input.steps,
    }),
    now,
  );

  return toLessonContentDto(
    db.prepare("SELECT * FROM lesson_contents WHERE id = ?").get(id) as unknown as RawLessonContentRow,
  );
}

export function reviewLessonContentDb(
  id: string,
  decision: "approved" | "rejected" | "pending_review",
  reviewerId: string,
  db: DatabaseSync = getDb(),
): LessonContentRecord | null {
  const now = new Date().toISOString();
  const res = db
    .prepare(
      `UPDATE lesson_contents SET
        review_status = ?,
        approved_by = CASE WHEN ? = 'approved' THEN ? ELSE approved_by END,
        approved_at = CASE WHEN ? = 'approved' THEN ? ELSE approved_at END,
        updated_at = ?
       WHERE id = ?`,
    )
    .run(decision, decision, reviewerId, decision, now, now, id);
  if (Number(res.changes) === 0) return null;
  return toLessonContentDto(
    db.prepare("SELECT * FROM lesson_contents WHERE id = ?").get(id) as unknown as RawLessonContentRow,
  );
}

export function listLessonRevisionsDb(
  lessonContentId: string,
  db: DatabaseSync = getDb(),
): LessonRevisionRecord[] {
  const rows = db
    .prepare("SELECT * FROM lesson_revisions WHERE lesson_content_id = ? ORDER BY version DESC")
    .all(lessonContentId) as unknown as Array<{
    id: string;
    lesson_content_id: string;
    version: number;
    change_summary: string;
    author_id: string;
    snapshot_json: string;
    created_at: string;
  }>;
  return rows.map((r) => ({
    id: r.id,
    lessonContentId: r.lesson_content_id,
    version: r.version,
    changeSummary: r.change_summary,
    authorId: r.author_id,
    createdAt: r.created_at,
    snapshot: JSON.parse(r.snapshot_json) as LessonRevisionRecord["snapshot"],
  }));
}

export function restoreLessonRevisionDb(
  lessonContentId: string,
  targetVersion: number,
  authorId: string,
  db: DatabaseSync = getDb(),
): LessonContentRecord | null {
  const current = db
    .prepare("SELECT * FROM lesson_contents WHERE id = ?")
    .get(lessonContentId) as RawLessonContentRow | undefined;
  const rev = db
    .prepare("SELECT * FROM lesson_revisions WHERE lesson_content_id = ? AND version = ?")
    .get(lessonContentId, targetVersion) as { snapshot_json: string } | undefined;
  if (!current || !rev) return null;

  const snap = JSON.parse(rev.snapshot_json) as LessonRevisionRecord["snapshot"];
  return saveLessonContentVersionDb(
    {
      topicId: current.topic_id,
      subjectId: current.subject_id,
      lessonId: current.lesson_id,
      classGrade: current.class_grade as ClassGrade,
      teachingLanguage: current.teaching_language,
      title: snap.title,
      learningObjective: snap.learningObjective,
      whyItMatters: snap.whyItMatters,
      steps: snap.steps,
      sourceMode: current.source_mode,
      reviewStatus: "pending_review",
      changeSummary: `Restored from v${targetVersion}`,
      authorId,
    },
    db,
  );
}

/* -------------------------------------------------------------------------- */
/*  Video Assets & Diagrams                                                   */
/* -------------------------------------------------------------------------- */

interface RawVideoAssetRow {
  id: string;
  subject_id: string;
  class_grade: number;
  chapter_id: string;
  chapter_title: string;
  topic_id: string;
  language: TeachingLanguage;
  title: string;
  asset_kind: VideoAssetKind;
  scenes_json: string;
  duration_sec: number;
  captions_vtt: string;
  thumbnail_url: string;
  media_url: string | null;
  source_info: string;
  license_info: string;
  review_status: ContentReviewStatus;
  version: number;
  updated_at: string;
}

function toVideoAssetDto(row: RawVideoAssetRow): VideoAssetMetadata {
  return {
    id: row.id,
    subjectId: row.subject_id,
    classGrade: row.class_grade as ClassGrade,
    chapterId: row.chapter_id,
    chapterTitle: row.chapter_title,
    topicId: row.topic_id,
    language: row.language,
    title: row.title,
    assetKind: row.asset_kind,
    scenes: JSON.parse(row.scenes_json) as VideoSceneItem[],
    durationSec: row.duration_sec,
    captionsVtt: row.captions_vtt,
    thumbnailUrl: row.thumbnail_url,
    mediaUrl: row.media_url ?? undefined,
    sourceInfo: row.source_info,
    licenseInfo: row.license_info,
    reviewStatus: row.review_status,
    version: row.version,
    updatedAt: row.updated_at,
  };
}

export function listVideoAssetsDb(
  filter?: { reviewStatus?: ContentReviewStatus; topicId?: string; language?: TeachingLanguage },
  db: DatabaseSync = getDb(),
): VideoAssetMetadata[] {
  const clauses: string[] = [];
  const params: string[] = [];
  if (filter?.reviewStatus) {
    clauses.push("review_status = ?");
    params.push(filter.reviewStatus);
  }
  if (filter?.topicId) {
    clauses.push("topic_id = ?");
    params.push(filter.topicId);
  }
  if (filter?.language) {
    clauses.push("language = ?");
    params.push(filter.language);
  }
  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const rows = db
    .prepare(`SELECT * FROM video_assets ${where} ORDER BY updated_at DESC`)
    .all(...params) as unknown as RawVideoAssetRow[];
  return rows.map(toVideoAssetDto);
}

export function upsertVideoAssetDb(
  asset: VideoAssetMetadata,
  db: DatabaseSync = getDb(),
): VideoAssetMetadata {
  const now = new Date().toISOString();
  const existing = db
    .prepare("SELECT version FROM video_assets WHERE id = ?")
    .get(asset.id) as { version: number } | undefined;
  const nextVersion = existing ? existing.version + 1 : asset.version || 1;

  db.prepare(
    `INSERT INTO video_assets (
      id, subject_id, class_grade, chapter_id, chapter_title, topic_id, language,
      title, asset_kind, scenes_json, duration_sec, captions_vtt, thumbnail_url,
      media_url, source_info, license_info, review_status, version, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      title = excluded.title,
      asset_kind = excluded.asset_kind,
      scenes_json = excluded.scenes_json,
      duration_sec = excluded.duration_sec,
      captions_vtt = excluded.captions_vtt,
      thumbnail_url = excluded.thumbnail_url,
      media_url = excluded.media_url,
      source_info = excluded.source_info,
      license_info = excluded.license_info,
      review_status = excluded.review_status,
      version = excluded.version,
      updated_at = excluded.updated_at`,
  ).run(
    asset.id,
    asset.subjectId,
    asset.classGrade,
    asset.chapterId,
    asset.chapterTitle,
    asset.topicId,
    asset.language,
    asset.title,
    asset.assetKind,
    JSON.stringify(asset.scenes),
    asset.durationSec,
    asset.captionsVtt,
    asset.thumbnailUrl,
    asset.mediaUrl ?? null,
    asset.sourceInfo,
    asset.licenseInfo,
    asset.reviewStatus,
    nextVersion,
    now,
    now,
  );

  return toVideoAssetDto(
    db.prepare("SELECT * FROM video_assets WHERE id = ?").get(asset.id) as unknown as RawVideoAssetRow,
  );
}

export function reviewVideoAssetDb(
  id: string,
  reviewStatus: ContentReviewStatus,
  db: DatabaseSync = getDb(),
): VideoAssetMetadata | null {
  const res = db
    .prepare("UPDATE video_assets SET review_status = ?, updated_at = ? WHERE id = ?")
    .run(reviewStatus, new Date().toISOString(), id);
  if (Number(res.changes) === 0) return null;
  return toVideoAssetDto(
    db.prepare("SELECT * FROM video_assets WHERE id = ?").get(id) as unknown as RawVideoAssetRow,
  );
}

export function listDiagramsDb(db: DatabaseSync = getDb()): Array<{
  id: string;
  subjectId: string;
  classGrade: ClassGrade;
  topicId: string;
  title: string;
  themeKey: string;
  hotspots: VisualHotspot[];
  svgMarkup?: string;
  reviewStatus: ContentReviewStatus;
  createdAt: string;
}> {
  const rows = db
    .prepare("SELECT * FROM diagrams ORDER BY created_at DESC")
    .all() as unknown as Array<{
    id: string;
    subject_id: string;
    class_grade: number;
    topic_id: string;
    title: string;
    theme_key: string;
    hotspots_json: string;
    svg_markup: string | null;
    review_status: ContentReviewStatus;
    created_at: string;
  }>;
  return rows.map((r) => ({
    id: r.id,
    subjectId: r.subject_id,
    classGrade: r.class_grade as ClassGrade,
    topicId: r.topic_id,
    title: r.title,
    themeKey: r.theme_key,
    hotspots: JSON.parse(r.hotspots_json) as VisualHotspot[],
    svgMarkup: r.svg_markup ?? undefined,
    reviewStatus: r.review_status,
    createdAt: r.created_at,
  }));
}

export function addDiagramDb(
  input: {
    subjectId: string;
    classGrade: ClassGrade;
    topicId: string;
    title: string;
    themeKey: string;
    hotspots: VisualHotspot[];
    svgMarkup?: string;
    createdBy: string;
  },
  db: DatabaseSync = getDb(),
): string {
  const id = `diag-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`;
  db.prepare(
    `INSERT INTO diagrams (id, subject_id, class_grade, topic_id, title, theme_key, hotspots_json, svg_markup, review_status, created_by, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'approved', ?, ?)`,
  ).run(
    id,
    input.subjectId,
    input.classGrade,
    input.topicId,
    input.title.trim(),
    input.themeKey.trim(),
    JSON.stringify(input.hotspots),
    input.svgMarkup?.trim() || null,
    input.createdBy,
    new Date().toISOString(),
  );
  return id;
}

/* -------------------------------------------------------------------------- */
/*  Teacher Assignments, Submissions & Library Books                          */
/* -------------------------------------------------------------------------- */

export function listTeacherAssignmentsDb(
  classGrade?: ClassGrade,
  db: DatabaseSync = getDb(),
) {
  const assignments = (
    classGrade
      ? db.prepare("SELECT * FROM teacher_assignments WHERE class_grade = ? ORDER BY created_at DESC").all(classGrade)
      : db.prepare("SELECT * FROM teacher_assignments ORDER BY created_at DESC").all()
  ) as unknown as Array<{
    id: string;
    title: string;
    subject_id: string;
    class_grade: number;
    topic_id: string | null;
    instructions: string;
    due_date: string;
    created_by: string;
    created_at: string;
  }>;

  const submissions = db
    .prepare("SELECT * FROM assignment_submissions ORDER BY submitted_at DESC")
    .all() as unknown as Array<{
    id: string;
    assignment_id: string;
    student_id: string;
    student_name: string;
    response_text: string;
    score: number | null;
    feedback: string | null;
    status: "Needs review" | "Graded";
    submitted_at: string;
    graded_at: string | null;
  }>;

  return {
    assignments: assignments.map((a) => ({
      id: a.id,
      title: a.title,
      subjectId: a.subject_id,
      classGrade: a.class_grade as ClassGrade,
      topicId: a.topic_id ?? undefined,
      instructions: a.instructions,
      dueDate: a.due_date,
      createdBy: a.created_by,
      createdAt: a.created_at,
    })),
    submissions: submissions.map((s) => ({
      id: s.id,
      assignmentId: s.assignment_id,
      studentId: s.student_id,
      studentName: s.student_name,
      responseText: s.response_text,
      score: s.score,
      feedback: s.feedback,
      status: s.status,
      submittedAt: s.submitted_at,
      gradedAt: s.graded_at,
    })),
  };
}

export function createTeacherAssignmentDb(
  input: {
    title: string;
    subjectId: string;
    classGrade: ClassGrade;
    topicId?: string;
    instructions: string;
    dueDate: string;
    createdBy: string;
  },
  db: DatabaseSync = getDb(),
): string {
  const id = `tasg-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`;
  db.prepare(
    `INSERT INTO teacher_assignments (id, title, subject_id, class_grade, topic_id, instructions, due_date, created_by, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    id,
    input.title.trim(),
    input.subjectId,
    input.classGrade,
    input.topicId ?? null,
    input.instructions.trim(),
    input.dueDate,
    input.createdBy,
    new Date().toISOString(),
  );
  return id;
}

export function gradeSubmissionDb(
  id: string,
  score: number,
  feedback: string,
  db: DatabaseSync = getDb(),
): boolean {
  const res = db
    .prepare(
      "UPDATE assignment_submissions SET score = ?, feedback = ?, status = 'Graded', graded_at = ? WHERE id = ?",
    )
    .run(Math.max(0, Math.min(100, Math.round(score))), feedback.trim(), new Date().toISOString(), id);
  return Number(res.changes) > 0;
}

export function listCustomLibraryBooksDb(db: DatabaseSync = getDb()) {
  const rows = db
    .prepare("SELECT * FROM custom_library_books ORDER BY created_at DESC")
    .all() as unknown as Array<{
    id: string;
    title_en: string;
    title_te: string;
    author: string;
    subject: string;
    class_grade: number;
    language: TeachingLanguage;
    description: string;
    chapters_json: string;
    status: string;
    created_at: string;
  }>;
  return rows.map((r) => ({
    id: r.id,
    titleEn: r.title_en,
    titleTe: r.title_te,
    author: r.author,
    subject: r.subject,
    classGrade: r.class_grade as ClassGrade,
    language: r.language,
    description: r.description,
    chapters: JSON.parse(r.chapters_json) as Array<{ title: string; summary: string }>,
    status: r.status,
    createdAt: r.created_at,
  }));
}

export function addCustomLibraryBookDb(
  input: {
    titleEn: string;
    titleTe: string;
    author: string;
    subject: string;
    classGrade: ClassGrade;
    language: TeachingLanguage;
    description: string;
    chapters: Array<{ title: string; summary: string }>;
  },
  db: DatabaseSync = getDb(),
): string {
  const id = `book-custom-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`;
  db.prepare(
    `INSERT INTO custom_library_books (id, title_en, title_te, author, subject, class_grade, language, description, chapters_json, status, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', ?)`,
  ).run(
    id,
    input.titleEn.trim(),
    input.titleTe.trim() || input.titleEn.trim(),
    input.author.trim(),
    input.subject.trim(),
    input.classGrade,
    input.language,
    input.description.trim(),
    JSON.stringify(input.chapters),
    new Date().toISOString(),
  );
  return id;
}

/* -------------------------------------------------------------------------- */
/*  AI Caching, Cost/Latency Telemetry & Live Platform Analytics              */
/* -------------------------------------------------------------------------- */

export function getCachedLessonResponseDb(
  cacheKey: string,
  db: DatabaseSync = getDb(),
): { payloadJson: string; sourceMode: string } | null {
  const now = new Date().toISOString();
  const row = db
    .prepare("SELECT payload_json, source_mode, expires_at FROM lesson_cache WHERE cache_key = ?")
    .get(cacheKey) as { payload_json: string; source_mode: string; expires_at: string } | undefined;
  if (!row || row.expires_at < now) return null;
  db.prepare("UPDATE lesson_cache SET hit_count = hit_count + 1 WHERE cache_key = ?").run(cacheKey);
  return { payloadJson: row.payload_json, sourceMode: row.source_mode };
}

export function setCachedLessonResponseDb(
  params: {
    cacheKey: string;
    action: string;
    topicId: string;
    language: TeachingLanguage;
    payloadJson: string;
    sourceMode: string;
    ttlMs?: number;
  },
  db: DatabaseSync = getDb(),
): void {
  const now = new Date();
  const expires = new Date(now.getTime() + (params.ttlMs ?? 1000 * 60 * 60 * 12));
  db.prepare(
    `INSERT INTO lesson_cache (cache_key, action, topic_id, language, payload_json, source_mode, hit_count, created_at, expires_at)
     VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?)
     ON CONFLICT(cache_key) DO UPDATE SET
       payload_json = excluded.payload_json,
       source_mode = excluded.source_mode,
       created_at = excluded.created_at,
       expires_at = excluded.expires_at`,
  ).run(
    params.cacheKey,
    params.action,
    params.topicId,
    params.language,
    params.payloadJson,
    params.sourceMode,
    now.toISOString(),
    expires.toISOString(),
  );
}

export function logAiUsageDb(
  entry: {
    action: string;
    topicId?: string;
    language: TeachingLanguage;
    provider: string;
    cacheHit: boolean;
    gpuAccelerated: boolean;
    latencyMs: number;
    estimatedTokens: number;
    estimatedCostUsd: number;
    status?: string;
    errorMessage?: string;
  },
  db: DatabaseSync = getDb(),
): void {
  db.prepare(
    `INSERT INTO ai_usage_logs (
      id, action, topic_id, language, provider, cache_hit, gpu_accelerated,
      latency_ms, estimated_tokens, estimated_cost_usd, status, error_message, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    `ailog-${Date.now()}-${crypto.randomBytes(2).toString("hex")}`,
    entry.action,
    entry.topicId ?? null,
    entry.language,
    entry.provider,
    entry.cacheHit ? 1 : 0,
    entry.gpuAccelerated ? 1 : 0,
    Math.max(0, Math.round(entry.latencyMs)),
    Math.max(0, Math.round(entry.estimatedTokens)),
    entry.estimatedCostUsd,
    entry.status ?? "ok",
    entry.errorMessage ?? null,
    new Date().toISOString(),
  );
}

export function listNotificationsDb(role: Role, db: DatabaseSync = getDb()) {
  const rows = db
    .prepare("SELECT id, message, href, created_at FROM notifications WHERE role = ? ORDER BY created_at DESC LIMIT 8")
    .all(role) as unknown as Array<{ id: string; message: string; href: string | null; created_at: string }>;
  return rows.map((r) => ({
    id: r.id,
    message: r.message,
    href: r.href ?? undefined,
    createdAt: r.created_at,
  }));
}

export function getPlatformAnalyticsDb(db: DatabaseSync = getDb()) {
  const students = listUsersByRole("student", db);
  const teachers = listUsersByRole("teacher", db);
  const subjects = listCurriculumSubjectsDb(db);
  const videosList = listVideoAssetsDb(undefined, db);
  const lessonsList = listLessonContentsDb(undefined, db);
  const customChunks = listCustomRagChunksDb(db);
  const customBooks = listCustomLibraryBooksDb(db);
  const builtInChunkCount = getAllSyllabusChunks().length;

  const progressRows = db
    .prepare("SELECT * FROM student_progress")
    .all() as unknown as Array<{
    student_id: string;
    topic_id: string;
    subject_id: string;
    assignment_passed: number;
    best_score: number;
  }>;

  const attemptRows = db
    .prepare("SELECT * FROM quiz_attempts ORDER BY submitted_at DESC LIMIT 100")
    .all() as unknown as Array<{
    score: number;
    passed: number;
    subject_id: string;
    topic_id: string;
    submitted_at: string;
  }>;

  const aiLogs = db
    .prepare("SELECT * FROM ai_usage_logs ORDER BY created_at DESC LIMIT 50")
    .all() as unknown as Array<{
    id: string;
    action: string;
    topic_id: string | null;
    language: string;
    provider: string;
    cache_hit: number;
    gpu_accelerated: number;
    latency_ms: number;
    estimated_tokens: number;
    estimated_cost_usd: number;
    status: string;
    created_at: string;
  }>;

  const totalAiRequests = aiLogs.length;
  const cacheHits = aiLogs.filter((l) => l.cache_hit === 1).length;
  const avgLatencyMs =
    totalAiRequests > 0
      ? Math.round(aiLogs.reduce((acc, l) => acc + l.latency_ms, 0) / totalAiRequests)
      : 0;
  const totalCostUsd = Number(
    aiLogs.reduce((acc, l) => acc + l.estimated_cost_usd, 0).toFixed(5),
  );

  // Compute real weak topics across all student quiz attempts (< 60 or lowest average)
  const topicScoreAgg = new Map<string, { sum: number; count: number; subjectId: string }>();
  for (const row of progressRows) {
    if (row.best_score <= 0) continue;
    const prev = topicScoreAgg.get(row.topic_id) ?? {
      sum: 0,
      count: 0,
      subjectId: row.subject_id,
    };
    prev.sum += row.best_score;
    prev.count += 1;
    topicScoreAgg.set(row.topic_id, prev);
  }

  const weakTopics = Array.from(topicScoreAgg.entries())
    .map(([topicId, agg]) => ({
      topicId,
      subjectId: agg.subjectId,
      avgScore: Math.round(agg.sum / agg.count),
      attempts: agg.count,
    }))
    .sort((a, b) => a.avgScore - b.avgScore)
    .slice(0, 6);

  return {
    counts: {
      students: students.length,
      teachers: teachers.length,
      activeSubjects: subjects.filter((s) => s.status === "active").length,
      totalSubjects: subjects.length,
      libraryTitles: books.length + customBooks.length,
      videoAssets: videosList.length,
      generatedMediaVideos: videosList.filter((v) => v.assetKind === "generated-video" && v.mediaUrl).length,
      approvedLessons: lessonsList.filter((l) => l.reviewStatus === "approved").length,
      pendingReviewLessons: lessonsList.filter((l) => l.reviewStatus === "pending_review").length,
      ragChunksTotal: builtInChunkCount + customChunks.length,
      quizAttemptsTotal: attemptRows.length,
      passedTopicsTotal: progressRows.filter((p) => p.assignment_passed === 1).length,
    },
    aiTelemetry: {
      totalRequests: totalAiRequests,
      cacheHits,
      cacheHitRatePct: totalAiRequests > 0 ? Math.round((cacheHits / totalAiRequests) * 100) : 0,
      avgLatencyMs,
      totalCostUsd,
      recentLogs: aiLogs.slice(0, 15).map((l) => ({
        id: l.id,
        action: l.action,
        topicId: l.topic_id,
        language: l.language,
        provider: l.provider,
        cacheHit: l.cache_hit === 1,
        gpuAccelerated: l.gpu_accelerated === 1,
        latencyMs: l.latency_ms,
        estimatedTokens: l.estimated_tokens,
        estimatedCostUsd: l.estimated_cost_usd,
        status: l.status,
        createdAt: l.created_at,
      })),
    },
    weakTopics,
    classDistribution: ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as ClassGrade[])
      .map((g) => ({
        grade: `Class ${g}`,
        students: students.filter((s) => s.classGrade === g).length,
      }))
      .filter((row) => row.students > 0),
    contentCoverageByGrade: [
      {
        label: "Classes 1–4",
        subjects: subjects.filter((s) => s.classGrade <= 4).length,
        videos: videosList.filter((v) => v.classGrade <= 4).length,
      },
      {
        label: "Classes 5–8",
        subjects: subjects.filter((s) => s.classGrade >= 5 && s.classGrade <= 8).length,
        videos: videosList.filter((v) => v.classGrade >= 5 && v.classGrade <= 8).length,
      },
      {
        label: "Classes 9–10",
        subjects: subjects.filter((s) => s.classGrade >= 9).length,
        videos: videosList.filter((v) => v.classGrade >= 9).length,
      },
    ],
  };
}
