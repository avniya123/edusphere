import { NextResponse } from "next/server";
import { requireApiRole } from "@/lib/server/next-session";
import {
  createUserAccount,
  deleteUserAccount,
  listUsersByRole,
  updateUserAccount,
} from "@/lib/server/repository";
import type { TeachingLanguage } from "@/types";

export async function GET(): Promise<NextResponse> {
  const auth = await requireApiRole(["admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  return NextResponse.json({ teachers: listUsersByRole("teacher") });
}

export async function POST(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  let body: {
    name?: string;
    username?: string;
    password?: string;
    subjectSpecialty?: string;
    preferredLanguage?: TeachingLanguage;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const res = createUserAccount({
    name: body.name ?? "",
    username: body.username ?? "",
    password: body.password ?? "",
    role: "teacher",
    subjectSpecialty: body.subjectSpecialty,
    preferredLanguage: body.preferredLanguage ?? "en",
    createdBy: auth.session.userId,
  });

  if (!res.ok) {
    return NextResponse.json({ error: res.error }, { status: 400 });
  }

  return NextResponse.json(
    { teacher: res.user, teachers: listUsersByRole("teacher") },
    { status: 201 },
  );
}

export async function PATCH(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  let body: {
    id?: string;
    name?: string;
    username?: string;
    password?: string;
    subjectSpecialty?: string | null;
    preferredLanguage?: TeachingLanguage;
    status?: "active" | "inactive";
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.id) {
    return NextResponse.json({ error: "Teacher id is required." }, { status: 400 });
  }

  const res = updateUserAccount(body.id, {
    name: body.name,
    username: body.username,
    password: body.password,
    subjectSpecialty: body.subjectSpecialty,
    preferredLanguage: body.preferredLanguage,
    status: body.status,
  });

  if (!res.ok) {
    return NextResponse.json({ error: res.error }, { status: 400 });
  }

  return NextResponse.json({
    teacher: res.user,
    teachers: listUsersByRole("teacher"),
  });
}

export async function DELETE(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json({ error: "Query param ?id= is required." }, { status: 400 });
  }

  const deleted = deleteUserAccount(id);
  if (!deleted) {
    return NextResponse.json({ error: "Teacher account not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, teachers: listUsersByRole("teacher") });
}
