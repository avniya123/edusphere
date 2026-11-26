import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import type { Role } from "@/types";
import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
  type SessionTokenPayload,
} from "./auth-core";

export async function getServerSession(): Promise<SessionTokenPayload | null> {
  try {
    const cookieStore = await cookies();
    const raw = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    return verifySessionToken(raw);
  } catch {
    return null;
  }
}

export function attachSessionCookie(res: NextResponse, token: string): void {
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export function clearSessionCookie(res: NextResponse): void {
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function requireApiRole(
  allowedRoles: Role[],
): Promise<
  | { ok: true; session: SessionTokenPayload }
  | { ok: false; status: 401 | 403; error: string }
> {
  const session = await getServerSession();
  if (!session) {
    return { ok: false, status: 401, error: "Authentication required. Please sign in." };
  }
  if (!allowedRoles.includes(session.role)) {
    return {
      ok: false,
      status: 403,
      error: `Access denied. Requires role: ${allowedRoles.join(" or ")}.`,
    };
  }
  return { ok: true, session };
}

