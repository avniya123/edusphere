import { requireApiRole } from "@/lib/server/next-session";
import { checkRateLimit, clientKeyFromRequest } from "@/lib/server/rate-limit";
import { authorDoubtPlan } from "@/lib/server/scene-author";
import type { TeachingLanguage } from "@/types";

const NO_STORE = { "Cache-Control": "no-store" };

/**
 * POST /api/scenes/doubt {question, answer, lang, classGrade, subjectName, topicTitle}
 * A short "show me" picture lesson that explains an answer the tutor just gave in text.
 */
export async function POST(req: Request): Promise<Response> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) return Response.json({ error: auth.error }, { status: auth.status, headers: NO_STORE });

  const rl = checkRateLimit(clientKeyFromRequest(req, `scenes-doubt:${auth.session.userId}`), 8, 60_000);
  if (!rl.allowed) {
    return Response.json(
      { error: "Too many requests. Please wait a moment." },
      { status: 429, headers: { ...NO_STORE, "Retry-After": String(rl.retryAfterSec) } },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400, headers: NO_STORE });
  }
  const lang = body.lang;
  const classGrade = Number(body.classGrade);
  if (
    (lang !== "en" && lang !== "te" && lang !== "hi") ||
    typeof body.question !== "string" ||
    typeof body.answer !== "string" ||
    !body.question.trim() ||
    body.answer.trim().length < 20 ||
    !Number.isInteger(classGrade) ||
    classGrade < 1 ||
    classGrade > 12
  ) {
    return Response.json({ error: "question, answer, lang and classGrade are required." }, { status: 400, headers: NO_STORE });
  }

  const result = await authorDoubtPlan({
    lang: lang as TeachingLanguage,
    classGrade,
    subjectName: typeof body.subjectName === "string" ? body.subjectName.slice(0, 80) : "School subject",
    topicTitle: typeof body.topicTitle === "string" ? body.topicTitle.slice(0, 120) : "",
    question: body.question,
    answer: body.answer,
  });
  if (result.ok) return Response.json({ status: "ready", plan: result.plan }, { headers: NO_STORE });
  const status = result.reason === "invalid-output" ? 502 : result.reason === "timeout" ? 504 : 503;
  return Response.json({ status: "unavailable", reason: result.reason, message: result.message }, { status, headers: NO_STORE });
}
