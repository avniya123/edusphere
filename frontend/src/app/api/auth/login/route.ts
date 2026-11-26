import { NextResponse } from "next/server";
import { createSessionToken } from "@/lib/server/auth-core";
import { attachSessionCookie } from "@/lib/server/next-session";
import { checkRateLimit, clientKeyFromRequest } from "@/lib/server/rate-limit";
import {
  authenticateUserCredential,
  getStudentProgressRecord,
  getVideoProgressMapDb,
  listCompletedChallengesDb,
  listNotificationsDb,
} from "@/lib/server/repository";
import type { Role } from "@/types";

export async function POST(req: Request): Promise<NextResponse> {
  const rl = checkRateLimit(clientKeyFromRequest(req, "auth-login"), 30, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many sign-in attempts. Please wait a moment and retry." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } },
    );
  }

  let body: { username?: string; password?: string; role?: Role };
  try {
    body = (await req.json()) as { username?: string; password?: string; role?: Role };
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const username = body.username?.trim() ?? "";
  const password = body.password?.trim() ?? "";
  if (!username || !password) {
    return NextResponse.json(
      { error: "Username/roll number and password are required." },
      { status: 400 },
    );
  }

  const user = authenticateUserCredential(username, password, body.role);
  if (!user) {
    return NextResponse.json(
      {
        error:
          body.role === "admin"
            ? "Invalid administrator credentials. Please check your username and password."
            : body.role === "teacher"
              ? "Invalid teacher credentials. Please check your username and password."
              : "Invalid username, roll number, or password. Please verify your login details.",
      },
      { status: 401 },
    );
  }

  const token = createSessionToken({
    userId: user.id,
    username: user.username,
    role: user.role,
    name: user.name,
    classGrade: user.classGrade,
  });
  const progress = user.role === "student" ? getStudentProgressRecord(user.id) : null;
  const videoProgress = user.role === "student" ? getVideoProgressMapDb(user.id) : {};
  const completedChallenges = user.role === "student" ? listCompletedChallengesDb(user.id) : [];
  const notifications = listNotificationsDb(user.role);

  const response = NextResponse.json({
    user,
    progress,
    videoProgress,
    completedChallenges,
    notifications,
  });
  attachSessionCookie(response, token);
  return response;
}
