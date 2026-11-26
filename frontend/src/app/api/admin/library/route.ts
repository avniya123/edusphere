import { NextResponse } from "next/server";
import { books } from "@/data/books";
import { requireApiRole } from "@/lib/server/next-session";
import { addCustomLibraryBookDb, listCustomLibraryBooksDb } from "@/lib/server/repository";
import type { TeachingLanguage } from "@/types";
import type { ClassGrade } from "@/types/rag";

export async function GET(): Promise<NextResponse> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  return NextResponse.json({
    customBooks: listCustomLibraryBooksDb(),
    builtInCount: books.length,
  });
}

export async function POST(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["admin", "teacher"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  let body: {
    titleEn?: string;
    titleTe?: string;
    author?: string;
    subject?: string;
    classGrade?: number;
    language?: TeachingLanguage;
    description?: string;
    chapters?: Array<{ title: string; summary: string }>;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const titleEn = body.titleEn?.trim() ?? "";
  const author = body.author?.trim() ?? "";
  const subject = body.subject?.trim() ?? "";
  const description = body.description?.trim() ?? "";
  if (!titleEn || !author || !subject || !description) {
    return NextResponse.json(
      { error: "Title, author, subject, and description are required." },
      { status: 400 },
    );
  }

  const gradeNum = Number(body.classGrade ?? 6);
  const classGrade = (
    Number.isInteger(gradeNum) && gradeNum >= 1 && gradeNum <= 10 ? gradeNum : 6
  ) as ClassGrade;

  const id = addCustomLibraryBookDb({
    titleEn,
    titleTe: body.titleTe?.trim() || titleEn,
    author,
    subject,
    classGrade,
    language: body.language ?? "en",
    description,
    chapters:
      Array.isArray(body.chapters) && body.chapters.length > 0
        ? body.chapters
        : [{ title: "Chapter 1 Overview", summary: description }],
  });

  return NextResponse.json(
    { id, customBooks: listCustomLibraryBooksDb() },
    { status: 201 },
  );
}

