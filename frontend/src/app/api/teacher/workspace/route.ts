import { NextResponse } from "next/server";
import { requireApiRole } from "@/lib/server/next-session";
import {
  createTeacherAssignmentDb,
  getAllStudentsProgressMap,
  gradeSubmissionDb,
  listCurriculumSubjectsDb,
  listNotificationsDb,
  listStudentAccounts,
  listTeacherAssignmentsDb,
} from "@/lib/server/repository";
import type { ClassGrade } from "@/types/rag";

export async function GET(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["teacher", "admin"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(req.url);
  const gradeParam = searchParams.get("classGrade");
  const classGrade =
    gradeParam && Number.isInteger(Number(gradeParam))
      ? (Number(gradeParam) as ClassGrade)
      : undefined;

  const { assignments, submissions } = listTeacherAssignmentsDb(classGrade);
  const students = listStudentAccounts();
  const progressByStudent = getAllStudentsProgressMap();
  const subjects = listCurriculumSubjectsDb();

  return NextResponse.json({
    assignments,
    submissions,
    students,
    progressByStudent,
    subjects,
    notifications: listNotificationsDb(auth.session.role),
  });
}

export async function POST(req: Request): Promise<NextResponse> {
  const auth = await requireApiRole(["teacher", "admin"]);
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

  if (action === "create-assignment") {
    const title = String(body.title ?? "").trim();
    const subjectId = String(body.subjectId ?? "6-sci").trim();
    const instructions = String(body.instructions ?? "").trim();
    const dueDate = String(body.dueDate ?? "2026-11-30").trim();
    const grade = Number(body.classGrade ?? 6);
    const classGrade = (Number.isInteger(grade) && grade >= 1 && grade <= 10 ? grade : 6) as ClassGrade;

    if (!title || !instructions) {
      return NextResponse.json(
        { error: "Assignment title and instructions are required." },
        { status: 400 },
      );
    }

    const id = createTeacherAssignmentDb({
      title,
      subjectId,
      classGrade,
      topicId: typeof body.topicId === "string" ? body.topicId : undefined,
      instructions,
      dueDate,
      createdBy: auth.session.userId,
    });

    const data = listTeacherAssignmentsDb();
    return NextResponse.json({ id, ...data }, { status: 201 });
  }

  if (action === "grade-submission") {
    const submissionId = String(body.submissionId ?? "").trim();
    const score = Number(body.score ?? 0);
    const feedback = String(body.feedback ?? "").trim() || "Reviewed by teacher.";
    if (!submissionId || !Number.isFinite(score)) {
      return NextResponse.json(
        { error: "submissionId and numeric score are required." },
        { status: 400 },
      );
    }

    const ok = gradeSubmissionDb(submissionId, score, feedback);
    if (!ok) {
      return NextResponse.json({ error: "Submission record not found." }, { status: 404 });
    }

    const data = listTeacherAssignmentsDb();
    return NextResponse.json({ ok: true, ...data });
  }

  return NextResponse.json({ error: `Unsupported action: ${action}` }, { status: 400 });
}
