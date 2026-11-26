import { NextResponse } from "next/server";
import { requireApiRole } from "@/lib/server/next-session";
import {
  addCustomRagChunkDb,
  deleteCustomRagChunkDb,
  listCustomRagChunksDb,
} from "@/lib/server/repository";
import type { ClassGrade } from "@/types/rag";

export async function GET(): Promise<NextResponse> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  return NextResponse.json({ chunks: listCustomRagChunksDb() });
}

export async function POST(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["admin", "teacher"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  let body: {
    classGrade?: number;
    subjectId?: string;
    subjectName?: string;
    lessonId?: string;
    lessonOrder?: number;
    lessonTitle?: string;
    topicId?: string;
    topicOrder?: number;
    topicTitle?: string;
    text?: string;
    keywords?: string[];
    keyPoints?: string[];
    examples?: string[];
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const topicTitle = body.topicTitle?.trim() ?? "";
  const text = body.text?.trim() ?? "";
  if (!topicTitle || !text) {
    return NextResponse.json(
      { error: "topicTitle and text content are required." },
      { status: 400 },
    );
  }

  const grade = Number(body.classGrade ?? 6);
  const classGrade = (Number.isInteger(grade) && grade >= 1 && grade <= 10 ? grade : 6) as ClassGrade;

  const created = addCustomRagChunkDb({
    classGrade,
    subjectId: body.subjectId?.trim() || `${classGrade}-custom`,
    subjectName: body.subjectName?.trim() || "Custom Curriculum Notes",
    lessonId: body.lessonId?.trim() || `${classGrade}-custom-l1`,
    lessonOrder: Number(body.lessonOrder ?? 1),
    lessonTitle: body.lessonTitle?.trim() || `Class ${classGrade} Supplementary Note`,
    topicId: body.topicId?.trim() || `custom-t-${Date.now()}`,
    topicOrder: Number(body.topicOrder ?? 1),
    topicTitle,
    text,
    keywords: Array.isArray(body.keywords) ? body.keywords : [],
    keyPoints: Array.isArray(body.keyPoints) ? body.keyPoints : [text.slice(0, 140)],
    examples: Array.isArray(body.examples) ? body.examples : [],
    authorId: auth.session.userId,
  });

  return NextResponse.json({ chunk: created, chunks: listCustomRagChunksDb() }, { status: 201 });
}

export async function DELETE(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["admin", "teacher"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json({ error: "Query param ?id= is required." }, { status: 400 });
  }

  const deleted = deleteCustomRagChunkDb(id);
  if (!deleted) {
    return NextResponse.json({ error: "Custom RAG chunk not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, chunks: listCustomRagChunksDb() });
}
