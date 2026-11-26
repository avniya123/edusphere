"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { DemoUser, Role, StudentProfile } from "@/types";
import type { ClassGrade, RagStudentAccount, StudentRagProgress } from "@/types/rag";
import { writeStored, useStoredJson, useStoredString } from "./local-store";
// Statically imported (tiny, no React) so the sign-out wipe works offline, without having
// to fetch the secure-offline manager chunk first.
import { type DeviceRecord, clearAll as clearSecureStore, get as getSecureRecord } from "./secure-offline/idb";
import {
  COMPLETED_CHALLENGES_KEY,
  RAG_ACTIVE_STUDENT_KEY,
  RAG_ADMIN_LOGGED_IN_KEY,
  SESSION_USER_KEY,
  hydrateNotificationsInStore,
  hydrateStudentProgressInStore,
  hydrateVideoProgressInStore,
  logoutRagAdmin,
  logoutRagStudent,
  type PublicSessionUser,
  type SessionNotification,
} from "./rag-store";

export const SESSION_KEY = "edusphere.demo.role";
const STUDENT_KEY = "edusphere.demo.student";

export type SessionState =
  | { status: "loading" }
  | { status: "signed-out" }
  | {
      status: "signed-in";
      role: Role;
      user: DemoUser;
      /**
       * True once the server confirmed this user for this tab, or could not be reached
       * (offline: the cached user is the best we have). Until then `user` may be a stale
       * cached user that differs from the cookie's, so device-bound actions (the secure
       * offline store) must wait for it.
       */
      identityChecked: boolean;
    };

let sessionVerifiedWithServer = false;

type ServerCheck = "pending" | "verified" | "unreachable";
let serverCheck: ServerCheck = "pending";
const serverCheckListeners = new Set<() => void>();

function setServerCheck(next: ServerCheck) {
  if (serverCheck === next) return;
  serverCheck = next;
  serverCheckListeners.forEach((l) => l());
}

function subscribeServerCheck(l: () => void) {
  serverCheckListeners.add(l);
  return () => {
    serverCheckListeners.delete(l);
  };
}

function isRole(value: string | null | undefined): value is Role {
  return value === "student" || value === "teacher" || value === "admin";
}

/** Converts a server-authenticated student account into a portal StudentProfile. */
export function ragStudentToProfile(s: RagStudentAccount): StudentProfile {
  return {
    id: s.id,
    name: s.name,
    age: s.classGrade + 5,
    grade: s.classGrade,
    band: s.classGrade <= 4 ? "7-9" : "10-12",
    initials: s.initials,
    tone: s.tone,
    streak: 5,
    baseXp: s.classGrade * 40,
    seedBadges: ["bookworm"],
  };
}

function publicUserToDemoUser(u: PublicSessionUser): DemoUser {
  if (u.role === "student") {
    const grade = (u.classGrade ?? 3) as ClassGrade;
    return {
      id: u.id,
      name: u.name,
      role: "student",
      email: `${u.username}@edusphere.edu`,
      title: `Class ${grade} · ${u.rollNumber ?? u.username}`,
      initials: u.initials,
    };
  }
  if (u.role === "teacher") {
    return {
      id: u.id,
      name: u.name,
      role: "teacher",
      email: `${u.username}@edusphere.edu`,
      title: u.subjectSpecialty ?? "Senior Faculty",
      initials: u.initials,
    };
  }
  return {
    id: u.id,
    name: u.name,
    role: "admin",
    email: `${u.username}@edusphere.edu`,
    title: u.subjectSpecialty ?? "Master Administrator",
    initials: u.initials,
  };
}

function applyAuthenticatedPayload(payload: {
  user: PublicSessionUser;
  progress?: StudentRagProgress | null;
  videoProgress?: Record<
    string,
    { positionSec: number; durationSec: number; completed: boolean; updatedAt: string }
  >;
  completedChallenges?: string[];
  notifications?: SessionNotification[];
}) {
  const u = payload.user;
  writeStored(SESSION_USER_KEY, JSON.stringify(u));
  writeStored(SESSION_KEY, u.role);
  if (u.role === "student") {
    writeStored(RAG_ACTIVE_STUDENT_KEY, u.id);
    writeStored(STUDENT_KEY, u.id);
    writeStored(RAG_ADMIN_LOGGED_IN_KEY, null);
  } else if (u.role === "admin") {
    writeStored(RAG_ACTIVE_STUDENT_KEY, null);
    writeStored(RAG_ADMIN_LOGGED_IN_KEY, "true");
  } else {
    writeStored(RAG_ACTIVE_STUDENT_KEY, null);
    writeStored(RAG_ADMIN_LOGGED_IN_KEY, null);
  }
  if (payload.progress) {
    hydrateStudentProgressInStore(payload.progress);
  }
  if (payload.videoProgress && u.role === "student") {
    hydrateVideoProgressInStore(u.id, payload.videoProgress);
  }
  if (Array.isArray(payload.completedChallenges) && u.role === "student") {
    writeStored(
      `${COMPLETED_CHALLENGES_KEY}.${u.id}`,
      JSON.stringify(payload.completedChallenges),
    );
  }
  if (payload.notifications) {
    hydrateNotificationsInStore(payload.notifications);
  }
  // A different user's encrypted books must not stay on (or be listed by) this device,
  // even when the previous user never pressed "Sign out" (cookie expiry, other browser).
  reconcileSecureOfflineStore(u.id);
  sessionVerifiedWithServer = true;
  setServerCheck("verified");
}

export async function signInWithCredentials(
  username: string,
  password: string,
  role?: Role,
): Promise<{ ok: true; user: PublicSessionUser } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, role }),
    });
    const data = (await res.json()) as {
      error?: string;
      user?: PublicSessionUser;
      progress?: StudentRagProgress | null;
      videoProgress?: Record<
        string,
        { positionSec: number; durationSec: number; completed: boolean; updatedAt: string }
      >;
      completedChallenges?: string[];
      notifications?: SessionNotification[];
    };
    if (!res.ok || !data.user) {
      return { ok: false, error: data.error ?? "Authentication failed." };
    }
    applyAuthenticatedPayload({
      user: data.user,
      progress: data.progress,
      videoProgress: data.videoProgress,
      completedChallenges: data.completedChallenges,
      notifications: data.notifications,
    });
    return { ok: true, user: data.user };
  } catch {
    return { ok: false, error: "Could not reach EduSphere authentication server." };
  }
}

export function useSession(): SessionState {
  const storedRole = useStoredString(SESSION_KEY);
  const { value: storedUser, loaded: userLoaded } = useStoredJson<PublicSessionUser | null>(
    SESSION_USER_KEY,
    null,
  );

  useEffect(() => {
    if (sessionVerifiedWithServer) return;
    sessionVerifiedWithServer = true;
    void (async () => {
      try {
        const res = await fetch("/api/auth/session", { cache: "no-store" });
        if (!res.ok) {
          setServerCheck("unreachable");
          return;
        }
        const data = (await res.json()) as {
          authenticated?: boolean;
          user?: PublicSessionUser | null;
          progress?: StudentRagProgress | null;
          videoProgress?: Record<
            string,
            { positionSec: number; durationSec: number; completed: boolean; updatedAt: string }
          >;
          completedChallenges?: string[];
          notifications?: SessionNotification[];
        };
        if (data.authenticated && data.user) {
          applyAuthenticatedPayload({
            user: data.user,
            progress: data.progress,
            videoProgress: data.videoProgress,
            completedChallenges: data.completedChallenges,
            notifications: data.notifications,
          });
        } else {
          // Clear stale unauthenticated local cache when HTTP-only session cookie is absent
          writeStored(SESSION_KEY, null);
          writeStored(SESSION_USER_KEY, null);
          writeStored(RAG_ACTIVE_STUDENT_KEY, null);
          writeStored(RAG_ADMIN_LOGGED_IN_KEY, null);
          setServerCheck("verified");
        }
      } catch {
        // Keep current state on transient offline failure
        setServerCheck("unreachable");
      }
    })();
  }, []);

  const check = useSyncExternalStore(
    subscribeServerCheck,
    () => serverCheck,
    () => "pending" as ServerCheck,
  );

  if (storedRole === undefined || !userLoaded) {
    return { status: "loading" };
  }
  if (!isRole(storedRole) || !storedUser) {
    return { status: "signed-out" };
  }

  return {
    status: "signed-in",
    role: storedUser.role,
    user: publicUserToDemoUser(storedUser),
    identityChecked: check !== "pending",
  };
}

export function signIn(role: Role) {
  writeStored(SESSION_KEY, role);
}

/**
 * Erases the secure offline textbook store (encrypted pages, book records and the
 * device key) so the next person on a shared device cannot read this child's books.
 * Fire-and-forget and never throws: sign-out must always succeed.
 */
function wipeSecureOfflineStore() {
  if (typeof window === "undefined") return;
  // 1. Erase the database directly. idb.ts is bundled with this module, so this works
  //    offline and on pages that never loaded the manager chunk.
  try {
    void clearSecureStore().catch(() => {});
  } catch {
    // IndexedDB unavailable: nothing is stored
  }
  // 2. If the manager is loaded (or can be), also abort in-flight downloads (so none
  //    writes pages back after the clear) and reset every on-screen book status.
  try {
    void import("./secure-offline/manager")
      .then((m) => m.wipeAllOfflineData())
      .catch(() => {});
  } catch {
    // chunk unavailable (offline): step 1 already erased the data
  }
}

/** Wipes the secure store when its device key belongs to someone other than `userId`. */
function reconcileSecureOfflineStore(userId: string) {
  if (typeof window === "undefined" || typeof indexedDB === "undefined") return;
  try {
    void getSecureRecord<DeviceRecord>("meta", "device")
      .then((device) => {
        if (device && device.userId !== userId) wipeSecureOfflineStore();
      })
      .catch(() => {});
  } catch {
    // IndexedDB unavailable: nothing is stored
  }
}

export function signOut() {
  sessionVerifiedWithServer = false;
  setServerCheck("pending");
  // Started before the logout request so the wipe is under way even if the tab closes.
  wipeSecureOfflineStore();
  logoutRagStudent();
  logoutRagAdmin();
  writeStored(SESSION_KEY, null);
  writeStored(STUDENT_KEY, null);
  if (typeof window !== "undefined") {
    void fetch("/api/auth/logout", { method: "POST", keepalive: true }).catch(() => {});
  }
}
