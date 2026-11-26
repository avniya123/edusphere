"use client";

import { useEffect } from "react";
import { findLessonAndTopic } from "@/data/telangana-syllabus";
import type { Role, TeachingLanguage, ToneKey, VideoProgress } from "@/types";
import type {
  ClassGrade,
  RagChunk,
  RagStudentAccount,
  StudentRagProgress,
  SyllabusLesson,
  SyllabusSubject,
  TopicCompletionRecord,
} from "@/types/rag";
import {
  readStored,
  readStoredJson,
  updateStoredJson,
  useStoredJson,
  useStoredString,
  writeStored,
} from "./local-store";

export const RAG_STUDENTS_KEY = "edusphere.rag.students";
export const RAG_ACTIVE_STUDENT_KEY = "edusphere.rag.activeStudentId";
export const RAG_ADMIN_LOGGED_IN_KEY = "edusphere.rag.adminLoggedIn";
export const RAG_PROGRESS_KEY = "edusphere.rag.progress";
export const RAG_CUSTOM_CHUNKS_KEY = "edusphere.rag.customChunks";
export const SESSION_USER_KEY = "edusphere.session.user";
export const SESSION_NOTIFICATIONS_KEY = "edusphere.session.notifications";
export const COMPLETED_CHALLENGES_KEY = "edusphere.completed.challenges";

export interface PublicSessionUser {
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
}

export interface SessionNotification {
  id: string;
  message: string;
  href?: string;
  createdAt: string;
}

const TONE_CYCLE: ToneKey[] = ["indigo", "teal", "amber", "rose", "sky"];
const EMPTY_STUDENTS: RagStudentAccount[] = [];
const EMPTY_PROGRESS_MAP: Record<string, StudentRagProgress> = {};
const EMPTY_CUSTOM_CHUNKS: RagChunk[] = [];
const EMPTY_NOTIFICATIONS: SessionNotification[] = [];
const EMPTY_CHALLENGES: string[] = [];

const hydratedResources = new Set<string>();

function computeInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function createEmptyProgress(studentId: string): StudentRagProgress {
  return {
    studentId,
    topics: {},
    completedLessons: [],
    assignments: [],
  };
}

export function hydrateStudentProgressInStore(progress: StudentRagProgress | null | undefined) {
  if (!progress || !progress.studentId) return;
  updateStoredJson<Record<string, StudentRagProgress>>(
    RAG_PROGRESS_KEY,
    EMPTY_PROGRESS_MAP,
    (map) => ({
      ...map,
      [progress.studentId]: progress,
    }),
  );
}

export function hydrateAllStudentsProgressInStore(
  progressByStudent: Record<string, StudentRagProgress>,
) {
  writeStored(RAG_PROGRESS_KEY, JSON.stringify(progressByStudent));
}

export function hydrateVideoProgressInStore(
  studentId: string,
  map: Record<string, { positionSec: number; durationSec: number; completed: boolean; updatedAt: string }>,
) {
  if (!studentId || !map) return;
  const converted: Record<string, VideoProgress> = {};
  for (const [vid, item] of Object.entries(map)) {
    converted[vid] = {
      position: item.positionSec,
      duration: item.durationSec,
      completed: item.completed,
      at: item.updatedAt,
    };
  }
  writeStored(`edusphere.demo.videoprogress.${studentId}`, JSON.stringify(converted));
}

export function hydrateNotificationsInStore(items: SessionNotification[] | undefined) {
  writeStored(SESSION_NOTIFICATIONS_KEY, JSON.stringify(items ?? []));
}

export function useSessionNotifications(): SessionNotification[] {
  const { value } = useStoredJson<SessionNotification[]>(
    SESSION_NOTIFICATIONS_KEY,
    EMPTY_NOTIFICATIONS,
  );
  return Array.isArray(value) ? value : EMPTY_NOTIFICATIONS;
}

export function useCompletedChallenges(studentId: string): string[] {
  const { value } = useStoredJson<string[]>(
    `${COMPLETED_CHALLENGES_KEY}.${studentId}`,
    EMPTY_CHALLENGES,
  );
  return Array.isArray(value) ? value : EMPTY_CHALLENGES;
}

export async function completeChallengeApi(
  studentId: string,
  questId: string,
  xpAwarded: number,
): Promise<void> {
  updateStoredJson<string[]>(
    `${COMPLETED_CHALLENGES_KEY}.${studentId}`,
    EMPTY_CHALLENGES,
    (cur) => (cur.includes(questId) ? cur : [...cur, questId]),
  );
  try {
    const res = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "complete-challenge", studentId, questId, xpAwarded }),
    });
    if (res.ok) {
      const data = (await res.json()) as { completedChallenges?: string[] };
      if (Array.isArray(data.completedChallenges)) {
        writeStored(
          `${COMPLETED_CHALLENGES_KEY}.${studentId}`,
          JSON.stringify(data.completedChallenges),
        );
      }
    }
  } catch {
    // Kept locally until next network sync
  }
}

/* -------------------------------------------------------------------------- */
/*  Student Accounts CRUD (API-backed with reactive cache)                    */
/* -------------------------------------------------------------------------- */

export async function refreshStudentsFromServer(): Promise<RagStudentAccount[]> {
  try {
    const res = await fetch("/api/admin/students", { cache: "no-store" });
    if (!res.ok) return readStoredJson<RagStudentAccount[]>(RAG_STUDENTS_KEY, EMPTY_STUDENTS);
    const data = (await res.json()) as { students?: RagStudentAccount[] };
    const list = Array.isArray(data.students) ? data.students : EMPTY_STUDENTS;
    writeStored(RAG_STUDENTS_KEY, JSON.stringify(list));
    return list;
  } catch {
    return readStoredJson<RagStudentAccount[]>(RAG_STUDENTS_KEY, EMPTY_STUDENTS);
  }
}

export function getRagStudents(): RagStudentAccount[] {
  return readStoredJson<RagStudentAccount[]>(RAG_STUDENTS_KEY, EMPTY_STUDENTS);
}

export function useRagStudents(): { students: RagStudentAccount[]; loaded: boolean } {
  const { value, loaded } = useStoredJson<RagStudentAccount[]>(
    RAG_STUDENTS_KEY,
    EMPTY_STUDENTS,
  );

  useEffect(() => {
    const sessionRaw = readStored(SESSION_USER_KEY);
    if (!sessionRaw) return;
    let role: Role | null = null;
    try {
      role = (JSON.parse(sessionRaw) as PublicSessionUser).role;
    } catch {
      role = null;
    }
    if ((role === "admin" || role === "teacher") && !hydratedResources.has("admin-students")) {
      hydratedResources.add("admin-students");
      void refreshStudentsFromServer();
    }
  }, []);

  return {
    students: Array.isArray(value) ? value : EMPTY_STUDENTS,
    loaded,
  };
}

export interface AddRagStudentInput {
  name: string;
  username: string;
  password: string;
  classGrade: ClassGrade;
  rollNumber?: string;
  preferredLanguage?: TeachingLanguage;
  initials?: string;
  tone?: ToneKey;
  createdBy?: string;
}

export async function createRagStudentApi(
  input: AddRagStudentInput,
): Promise<{ ok: true; student: RagStudentAccount } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/admin/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    const data = (await res.json()) as {
      error?: string;
      student?: PublicSessionUser;
      students?: RagStudentAccount[];
    };
    if (!res.ok) {
      return { ok: false, error: data.error ?? "Failed to create student account." };
    }
    if (Array.isArray(data.students)) {
      writeStored(RAG_STUDENTS_KEY, JSON.stringify(data.students));
    }
    const created: RagStudentAccount =
      data.students?.find((s) => s.id === data.student?.id) ?? {
        id: data.student?.id ?? `rag-stu-${Date.now()}`,
        name: input.name.trim(),
        username: input.username.trim(),
        password: "",
        classGrade: input.classGrade,
        rollNumber: input.rollNumber?.trim(),
        initials: computeInitials(input.name),
        tone: TONE_CYCLE[0],
        createdAt: new Date().toISOString(),
        createdBy: "Master Admin",
      };
    return { ok: true, student: created };
  } catch {
    return { ok: false, error: "Network error while contacting server." };
  }
}

export async function updateRagStudentApi(
  id: string,
  patch: {
    name?: string;
    username?: string;
    password?: string;
    classGrade?: ClassGrade;
    rollNumber?: string | null;
    preferredLanguage?: TeachingLanguage;
  },
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/admin/students", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    const data = (await res.json()) as {
      error?: string;
      students?: RagStudentAccount[];
    };
    if (!res.ok) {
      return { ok: false, error: data.error ?? "Failed to update student." };
    }
    if (Array.isArray(data.students)) {
      writeStored(RAG_STUDENTS_KEY, JSON.stringify(data.students));
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Network error while updating student." };
  }
}

export async function deleteRagStudentApi(id: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/admin/students?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { students?: RagStudentAccount[] };
    if (Array.isArray(data.students)) {
      writeStored(RAG_STUDENTS_KEY, JSON.stringify(data.students));
    }
    return true;
  } catch {
    return false;
  }
}

export function getActiveRagStudent(): RagStudentAccount | null {
  const userRaw = readStored(SESSION_USER_KEY);
  if (userRaw) {
    try {
      const u = JSON.parse(userRaw) as PublicSessionUser;
      if (u.role === "student") {
        return {
          id: u.id,
          name: u.name,
          username: u.username,
          password: "",
          classGrade: (u.classGrade ?? 3) as ClassGrade,
          rollNumber: u.rollNumber,
          initials: u.initials,
          tone: u.tone,
          createdAt: "",
          createdBy: "Server",
        };
      }
    } catch {
      // fall through
    }
  }
  const id = readStored(RAG_ACTIVE_STUDENT_KEY);
  if (!id) return null;
  return getRagStudents().find((s) => s.id === id) ?? null;
}

export function useActiveRagStudent(): {
  student: RagStudentAccount | null;
  activeStudentId: string | null | undefined;
  loaded: boolean;
} {
  const activeStudentId = useStoredString(RAG_ACTIVE_STUDENT_KEY);
  const userRaw = useStoredString(SESSION_USER_KEY);
  const { students, loaded } = useRagStudents();

  if (userRaw === undefined && activeStudentId === undefined) {
    return { student: null, activeStudentId, loaded: false };
  }

  if (userRaw) {
    try {
      const u = JSON.parse(userRaw) as PublicSessionUser;
      if (u.role === "student") {
        return {
          student: {
            id: u.id,
            name: u.name,
            username: u.username,
            password: "",
            classGrade: (u.classGrade ?? 3) as ClassGrade,
            rollNumber: u.rollNumber,
            initials: u.initials,
            tone: u.tone,
            createdAt: "",
            createdBy: "Server",
          },
          activeStudentId: u.id,
          loaded: true,
        };
      }
    } catch {
      // fall through
    }
  }

  const student = activeStudentId
    ? (students.find((s) => s.id === activeStudentId) ?? null)
    : null;
  return { student, activeStudentId, loaded: loaded || userRaw !== undefined };
}

export function setActiveRagStudent(studentId: string | null): void {
  writeStored(RAG_ACTIVE_STUDENT_KEY, studentId);
}

export function logoutRagStudent(): void {
  hydratedResources.clear();
  writeStored(RAG_ACTIVE_STUDENT_KEY, null);
  writeStored(SESSION_USER_KEY, null);
  writeStored(SESSION_NOTIFICATIONS_KEY, null);
}

export function isRagAdminLoggedIn(): boolean {
  return readStored(RAG_ADMIN_LOGGED_IN_KEY) === "true";
}

export function useRagAdminLoggedIn(): { loggedIn: boolean; loaded: boolean } {
  const raw = useStoredString(RAG_ADMIN_LOGGED_IN_KEY);
  return { loggedIn: raw === "true", loaded: raw !== undefined };
}

export function logoutRagAdmin(): void {
  hydratedResources.clear();
  writeStored(RAG_ADMIN_LOGGED_IN_KEY, null);
  writeStored(SESSION_USER_KEY, null);
  writeStored(SESSION_NOTIFICATIONS_KEY, null);
}

/* -------------------------------------------------------------------------- */
/*  Student Syllabus Progress & Sequential Lesson Unlocking                   */
/* -------------------------------------------------------------------------- */

export function getStudentRagProgress(studentId: string): StudentRagProgress {
  const map = readStoredJson<Record<string, StudentRagProgress>>(
    RAG_PROGRESS_KEY,
    EMPTY_PROGRESS_MAP,
  );
  return map[studentId] ?? createEmptyProgress(studentId);
}

export function useStudentRagProgress(studentId: string | null | undefined): {
  progress: StudentRagProgress;
  loaded: boolean;
} {
  const { value: map, loaded } = useStoredJson<Record<string, StudentRagProgress>>(
    RAG_PROGRESS_KEY,
    EMPTY_PROGRESS_MAP,
  );
  const id = studentId ?? "";

  useEffect(() => {
    if (!id || hydratedResources.has(`progress:${id}`)) return;
    hydratedResources.add(`progress:${id}`);
    void (async () => {
      try {
        const res = await fetch(`/api/students?studentId=${encodeURIComponent(id)}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = (await res.json()) as {
          progress?: StudentRagProgress;
          videoProgress?: Record<string, { positionSec: number; durationSec: number; completed: boolean; updatedAt: string }>;
          completedChallenges?: string[];
        };
        if (data.progress) hydrateStudentProgressInStore(data.progress);
        if (data.videoProgress) hydrateVideoProgressInStore(id, data.videoProgress);
        if (Array.isArray(data.completedChallenges)) {
          writeStored(
            `${COMPLETED_CHALLENGES_KEY}.${id}`,
            JSON.stringify(data.completedChallenges),
          );
        }
      } catch {
        // Offline/unauthenticated safe fallback
      }
    })();
  }, [id]);

  return {
    progress: (id && map[id]) || createEmptyProgress(id),
    loaded,
  };
}

export function useAllStudentsRagProgress(): {
  progressMap: Record<string, StudentRagProgress>;
  loaded: boolean;
} {
  const { value: progressMap, loaded } = useStoredJson<Record<string, StudentRagProgress>>(
    RAG_PROGRESS_KEY,
    EMPTY_PROGRESS_MAP,
  );

  useEffect(() => {
    if (hydratedResources.has("progress-all")) return;
    const sessionRaw = readStored(SESSION_USER_KEY);
    if (!sessionRaw) return;
    let role: Role | null = null;
    try {
      role = (JSON.parse(sessionRaw) as PublicSessionUser).role;
    } catch {
      role = null;
    }
    if (role !== "admin" && role !== "teacher") return;
    hydratedResources.add("progress-all");
    void (async () => {
      try {
        const res = await fetch("/api/students?scope=all", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as {
          progressByStudent?: Record<string, StudentRagProgress>;
        };
        if (data.progressByStudent) {
          hydrateAllStudentsProgressInStore(data.progressByStudent);
        }
      } catch {
        // Keep current map
      }
    })();
  }, []);

  return { progressMap, loaded };
}

export function markTopicExplanationViewed(
  studentId: string,
  subjectId: string,
  lessonId: string,
  topicId: string,
): StudentRagProgress {
  let result = createEmptyProgress(studentId);

  updateStoredJson<Record<string, StudentRagProgress>>(
    RAG_PROGRESS_KEY,
    EMPTY_PROGRESS_MAP,
    (map) => {
      const current = map[studentId] ?? createEmptyProgress(studentId);
      const existingTopic: TopicCompletionRecord = current.topics[topicId] ?? {
        topicId,
        lessonId,
        subjectId,
        explanationViewed: false,
        assignmentPassed: false,
        bestScore: 0,
        attempts: 0,
      };

      const nextProgress: StudentRagProgress = {
        ...current,
        topics: {
          ...current.topics,
          [topicId]: {
            ...existingTopic,
            lessonId,
            subjectId,
            explanationViewed: true,
          },
        },
      };
      result = nextProgress;
      return { ...map, [studentId]: nextProgress };
    },
  );

  if (typeof window !== "undefined") {
    void fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "view-topic",
        studentId,
        subjectId,
        lessonId,
        topicId,
      }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { progress?: StudentRagProgress } | null) => {
        if (d?.progress) hydrateStudentProgressInStore(d.progress);
      })
      .catch(() => {});
  }

  return result;
}

export interface TopicAssignmentOutcome {
  passed: boolean;
  lessonNewlyCompleted: boolean;
  nextLessonId: string | null;
  progress: StudentRagProgress;
}

export function recordTopicAssignmentResult(
  studentId: string,
  subjectId: string,
  lessonId: string,
  topicId: string,
  score: number,
  correct: number,
  total: number,
  passingScore = 60,
): TopicAssignmentOutcome {
  const passed = score >= passingScore;
  const now = new Date().toISOString();
  const { subject, lesson } = findLessonAndTopic(subjectId, lessonId, topicId);

  let lessonNewlyCompleted = false;
  let nextLessonId: string | null = null;
  let updatedProgress = createEmptyProgress(studentId);

  if (subject && lesson) {
    const orderedLessons = [...subject.lessons].sort((a, b) => a.order - b.order);
    const idx = orderedLessons.findIndex((l) => l.id === lesson.id);
    if (idx >= 0 && idx + 1 < orderedLessons.length) {
      nextLessonId = orderedLessons[idx + 1].id;
    }
  }

  updateStoredJson<Record<string, StudentRagProgress>>(
    RAG_PROGRESS_KEY,
    EMPTY_PROGRESS_MAP,
    (map) => {
      const current = map[studentId] ?? createEmptyProgress(studentId);
      const prevTopic: TopicCompletionRecord = current.topics[topicId] ?? {
        topicId,
        lessonId,
        subjectId,
        explanationViewed: true,
        assignmentPassed: false,
        bestScore: 0,
        attempts: 0,
      };

      const topicPassed = prevTopic.assignmentPassed || passed;
      const nextTopics: Record<string, TopicCompletionRecord> = {
        ...current.topics,
        [topicId]: {
          ...prevTopic,
          lessonId,
          subjectId,
          explanationViewed: true,
          assignmentPassed: topicPassed,
          bestScore: Math.max(prevTopic.bestScore, score),
          attempts: prevTopic.attempts + 1,
          completedAt: topicPassed ? (prevTopic.completedAt ?? now) : prevTopic.completedAt,
        },
      };

      let nextCompletedLessons = [...current.completedLessons];
      if (
        lesson &&
        lesson.topics.length > 0 &&
        lesson.topics.every((t) => nextTopics[t.id]?.assignmentPassed === true) &&
        !nextCompletedLessons.includes(lessonId)
      ) {
        nextCompletedLessons = [...nextCompletedLessons, lessonId];
        lessonNewlyCompleted = true;
      }

      const nextAssignments = [
        ...current.assignments,
        {
          id: `asgn-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          topicId,
          lessonId,
          subjectId,
          score,
          correct,
          total,
          passed,
          submittedAt: now,
        },
      ];

      updatedProgress = {
        ...current,
        topics: nextTopics,
        completedLessons: nextCompletedLessons,
        assignments: nextAssignments,
      };

      return { ...map, [studentId]: updatedProgress };
    },
  );

  if (typeof window !== "undefined") {
    void fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "submit-assignment",
        studentId,
        subjectId,
        lessonId,
        topicId,
        score,
        correct,
        total,
      }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { progress?: StudentRagProgress } | null) => {
        if (d?.progress) hydrateStudentProgressInStore(d.progress);
      })
      .catch(() => {});
  }

  return {
    passed,
    lessonNewlyCompleted,
    nextLessonId,
    progress: updatedProgress,
  };
}

export function isLessonCompleted(
  lesson: SyllabusLesson,
  progress: StudentRagProgress,
): boolean {
  if (progress.completedLessons.includes(lesson.id)) return true;
  if (lesson.topics.length === 0) return false;
  return lesson.topics.every((t) => progress.topics[t.id]?.assignmentPassed === true);
}

export function isLessonUnlocked(
  subject: SyllabusSubject,
  lessonOrder: number,
  progress: StudentRagProgress,
): boolean {
  if (lessonOrder <= 1) return true;
  const ordered = [...subject.lessons].sort((a, b) => a.order - b.order);
  const currentIdx = ordered.findIndex((l) => l.order === lessonOrder);
  const prevLesson =
    currentIdx > 0
      ? ordered[currentIdx - 1]
      : ordered.find((l) => l.order === lessonOrder - 1);

  if (!prevLesson) return true;
  return isLessonCompleted(prevLesson, progress);
}

export function resetStudentProgress(studentId: string): void {
  updateStoredJson<Record<string, StudentRagProgress>>(
    RAG_PROGRESS_KEY,
    EMPTY_PROGRESS_MAP,
    (map) => {
      const next = { ...map };
      delete next[studentId];
      return next;
    },
  );
}

/* -------------------------------------------------------------------------- */
/*  Custom Knowledge Chunks (DB-Synced Admin RAG Corpus Enrichment)           */
/* -------------------------------------------------------------------------- */

export async function refreshCustomRagChunksFromServer(): Promise<RagChunk[]> {
  try {
    const res = await fetch("/api/content/rag-chunks", { cache: "no-store" });
    if (!res.ok) return getCustomRagChunks();
    const data = (await res.json()) as { chunks?: RagChunk[] };
    const list = Array.isArray(data.chunks) ? data.chunks : EMPTY_CUSTOM_CHUNKS;
    writeStored(RAG_CUSTOM_CHUNKS_KEY, JSON.stringify(list));
    return list;
  } catch {
    return getCustomRagChunks();
  }
}

export function getCustomRagChunks(): RagChunk[] {
  const stored = readStoredJson<RagChunk[]>(RAG_CUSTOM_CHUNKS_KEY, EMPTY_CUSTOM_CHUNKS);
  return Array.isArray(stored) ? stored : EMPTY_CUSTOM_CHUNKS;
}

export function useCustomRagChunks(): { chunks: RagChunk[]; loaded: boolean } {
  const { value: chunks, loaded } = useStoredJson<RagChunk[]>(
    RAG_CUSTOM_CHUNKS_KEY,
    EMPTY_CUSTOM_CHUNKS,
  );

  useEffect(() => {
    if (hydratedResources.has("custom-rag-chunks")) return;
    if (!readStored(SESSION_USER_KEY)) return;
    hydratedResources.add("custom-rag-chunks");
    void refreshCustomRagChunksFromServer();
  }, []);

  return { chunks: Array.isArray(chunks) ? chunks : EMPTY_CUSTOM_CHUNKS, loaded };
}

export function addCustomRagChunk(
  input: Omit<RagChunk, "id" | "isCustom"> & { id?: string },
): RagChunk {
  const optimistic: RagChunk = {
    ...input,
    id: input.id ?? `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    isCustom: true,
  };

  updateStoredJson<RagChunk[]>(RAG_CUSTOM_CHUNKS_KEY, EMPTY_CUSTOM_CHUNKS, (list) => [
    optimistic,
    ...list,
  ]);

  if (typeof window !== "undefined") {
    void fetch("/api/content/rag-chunks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { chunks?: RagChunk[] } | null) => {
        if (Array.isArray(d?.chunks)) {
          writeStored(RAG_CUSTOM_CHUNKS_KEY, JSON.stringify(d.chunks));
        }
      })
      .catch(() => {});
  }

  return optimistic;
}

export function deleteCustomRagChunk(id: string): void {
  updateStoredJson<RagChunk[]>(RAG_CUSTOM_CHUNKS_KEY, EMPTY_CUSTOM_CHUNKS, (list) =>
    list.filter((c) => c.id !== id),
  );
  if (typeof window !== "undefined") {
    void fetch(`/api/content/rag-chunks?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { chunks?: RagChunk[] } | null) => {
        if (Array.isArray(d?.chunks)) {
          writeStored(RAG_CUSTOM_CHUNKS_KEY, JSON.stringify(d.chunks));
        }
      })
      .catch(() => {});
  }
}
