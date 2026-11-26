import { NextResponse } from "next/server";
import { requireApiRole } from "@/lib/server/next-session";
import {
  createUserAccount,
  deleteUserAccount,
  listStudentAccounts,
  updateUserAccount,
} from "@/lib/server/repository";
import type { TeachingLanguage } from "@/types";
import type { ClassGrade } from "@/types/rag";

export async function GET(): Promise<NextResponse> {
  const auth = await requireApiRole(["admin", "teacher"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  return NextResponse.json({ students: listStudentAccounts() });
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
    classGrade?: number;
    rollNumber?: string;
    preferredLanguage?: TeachingLanguage;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const gradeNum = Number(body.classGrade ?? 3);
  const classGrade = (
    Number.isInteger(gradeNum) && gradeNum >= 1 && gradeNum <= 10 ? gradeNum : 3
  ) as ClassGrade;

  const res = createUserAccount({
    name: body.name ?? "",
    username: body.username ?? "",
    password: body.password ?? "",
    role: "student",
    classGrade,
    rollNumber: body.rollNumber,
    preferredLanguage: body.preferredLanguage ?? "en",
    createdBy: auth.session.userId,
  });

  if (!res.ok) {
    return NextResponse.json({ error: res.error }, { status: 400 });
  }

  return NextResponse.json({ student: res.user, students: listStudentAccounts() }, { status: 201 });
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
    classGrade?: number;
    rollNumber?: string | null;
    preferredLanguage?: TeachingLanguage;
    status?: "active" | "inactive";
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.id) {
    return NextResponse.json({ error: "Student id is required." }, { status: 400 });
  }

  const grade =
    body.classGrade !== undefined &&
    Number.isInteger(body.classGrade) &&
    body.classGrade >= 1 &&
    body.classGrade <= 10
      ? (body.classGrade as ClassGrade)
      : undefined;

  const res = updateUserAccount(body.id, {
    name: body.name,
    username: body.username,
    password: body.password,
    classGrade: grade,
    rollNumber: body.rollNumber,
    preferredLanguage: body.preferredLanguage,
    status: body.status,
  });

  if (!res.ok) {
    return NextResponse.json({ error: res.error }, { status: 400 });
  }

  return NextResponse.json({ student: res.user, students: listStudentAccounts() });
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
    return NextResponse.json({ error: "Student account not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, students: listStudentAccounts() });
}
