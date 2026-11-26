import { NextResponse } from "next/server";
import { requireApiRole } from "@/lib/server/next-session";
import {
  addCurriculumChapterDb,
  listChaptersForSubjectDb,
  listCurriculumSubjectsDb,
  upsertCurriculumSubjectDb,
} from "@/lib/server/repository";
import type { TeachingLanguage } from "@/types";
import type { ClassGrade } from "@/types/rag";

export async function GET(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(req.url);
  const subjectId = searchParams.get("subjectId")?.trim();
  const subjects = listCurriculumSubjectsDb();

  return NextResponse.json({
    subjects,
    chapters: subjectId ? listChaptersForSubjectDb(subjectId) : [],
  });
}

export async function POST(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["admin", "teacher"]);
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

  if (action === "upsert-subject") {
    const grade = Number(body.classGrade ?? 6);
    const classGrade = (
      Number.isInteger(grade) && grade >= 1 && grade <= 10 ? grade : 6
    ) as ClassGrade;
    const nameEn = String(body.nameEn ?? "").trim();
    const textbookTitle = String(body.textbookTitle ?? "").trim();
    if (!nameEn || !textbookTitle) {
      return NextResponse.json(
        { error: "Subject name and textbook title are required." },
        { status: 400 },
      );
    }

    const saved = upsertCurriculumSubjectDb({
      id: typeof body.id === "string" ? body.id : undefined,
      classGrade,
      nameEn,
      nameTe: String(body.nameTe ?? nameEn),
      nameHi: typeof body.nameHi === "string" ? body.nameHi : undefined,
      medium: (String(body.medium ?? "en") as TeachingLanguage),
      textbookTitle,
      status: body.status === "draft" ? "draft" : "active",
    });

    return NextResponse.json(
      { subject: saved, subjects: listCurriculumSubjectsDb() },
      { status: 201 },
    );
  }

  if (action === "add-chapter") {
    const subjectId = String(body.subjectId ?? "").trim();
    const titleEn = String(body.titleEn ?? "").trim();
    const summaryEn = String(body.summaryEn ?? "").trim();
    if (!subjectId || !titleEn || !summaryEn) {
      return NextResponse.json(
        { error: "subjectId, chapter titleEn, and summaryEn are required." },
        { status: 400 },
      );
    }

    const res = addCurriculumChapterDb({
      subjectId,
      titleEn,
      titleTe: String(body.titleTe ?? titleEn),
      titleHi: typeof body.titleHi === "string" ? body.titleHi : undefined,
      summaryEn,
      summaryTe: typeof body.summaryTe === "string" ? body.summaryTe : summaryEn,
    });

    if (!res.ok) {
      return NextResponse.json({ error: res.error }, { status: 404 });
    }

    return NextResponse.json(
      {
        chapterId: res.id,
        chapters: listChaptersForSubjectDb(subjectId),
        subjects: listCurriculumSubjectsDb(),
      },
      { status: 201 },
    );
  }

  return NextResponse.json({ error: `Unsupported curriculum action: ${action}` }, { status: 400 });
}

