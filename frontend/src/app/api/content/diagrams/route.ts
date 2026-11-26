import { NextResponse } from "next/server";
import { requireApiRole } from "@/lib/server/next-session";
import { addDiagramDb, listDiagramsDb } from "@/lib/server/repository";
import type { ClassGrade, VisualHotspot } from "@/types/rag";

export async function GET(): Promise<NextResponse> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  return NextResponse.json({ diagrams: listDiagramsDb() });
}

export async function POST(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["admin", "teacher"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  let body: {
    subjectId?: string;
    classGrade?: number;
    topicId?: string;
    title?: string;
    themeKey?: string;
    hotspots?: VisualHotspot[];
    svgMarkup?: string;
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const title = body.title?.trim() ?? "";
  const topicId = body.topicId?.trim() ?? "";
  const subjectId = body.subjectId?.trim() ?? "general";
  if (!title || !topicId) {
    return NextResponse.json(
      { error: "Diagram title and topicId are required." },
      { status: 400 },
    );
  }

  const grade = Number(body.classGrade ?? 6);
  const classGrade = (Number.isInteger(grade) && grade >= 1 && grade <= 10 ? grade : 6) as ClassGrade;

  const id = addDiagramDb({
    subjectId,
    classGrade,
    topicId,
    title,
    themeKey: body.themeKey?.trim() || "general-concept",
    hotspots: Array.isArray(body.hotspots) ? body.hotspots : [],
    svgMarkup: body.svgMarkup,
    createdBy: auth.session.userId,
  });

  return NextResponse.json({ id, diagrams: listDiagramsDb() }, { status: 201 });
}
