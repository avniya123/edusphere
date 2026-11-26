import { findLessonAndTopic } from "@/data/telangana-syllabus";
import { authorExplanation, readCachedExplanation } from "@/lib/server/explain-author";
import { requireApiRole } from "@/lib/server/next-session";
import { checkRateLimit, clientKeyFromRequest } from "@/lib/server/rate-limit";

const NO_STORE = { "Cache-Control": "no-store" };
const ID = /^[A-Za-z0-9._-]{1,80}$/;

/** GET /api/explain?topicId=.. : the cached Telugu-English explanation of a topic, or {status:"missing"}. */
export async function GET(req: Request): Promise<Response> {
  const topicId = new URL(req.url).searchParams.get("topicId") ?? "";
  if (!ID.test(topicId)) return Response.json({ error: "topicId is required." }, { status: 400, headers: NO_STORE });
  const explanation = readCachedExplanation(topicId);
  return Response.json(explanation ? { status: "ready", explanation } : { status: "missing" }, { headers: NO_STORE });
}

/** POST /api/explain {subjectId, lessonId, topicId} : writes the explanation with the local model (cached). */
export async function POST(req: Request): Promise<Response> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) return Response.json({ error: auth.error }, { status: auth.status, headers: NO_STORE });
  const rl = checkRateLimit(clientKeyFromRequest(req, `explain:${auth.session.userId}`), 8, 60_000);
  if (!rl.allowed) {
    return Response.json({ error: "Too many requests. Please wait a moment." }, { status: 429, headers: { ...NO_STORE, "Retry-After": String(rl.retryAfterSec) } });
  }
  let body: { subjectId?: unknown; lessonId?: unknown; topicId?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400, headers: NO_STORE });
  }
  if (typeof body.subjectId !== "string" || typeof body.lessonId !== "string" || typeof body.topicId !== "string") {
    return Response.json({ error: "subjectId, lessonId and topicId are required." }, { status: 400, headers: NO_STORE });
  }
  const { subject, lesson, topic } = findLessonAndTopic(body.subjectId, body.lessonId, body.topicId);
  if (!subject || !lesson || !topic || !ID.test(topic.id)) {
    return Response.json({ error: "Unknown topic." }, { status: 404, headers: NO_STORE });
  }
  const result = await authorExplanation(subject, lesson, topic);
  if (result.ok) return Response.json({ status: "ready", explanation: result.explanation }, { headers: NO_STORE });
  const status = result.reason === "invalid-output" ? 502 : result.reason === "timeout" ? 504 : 503;
  return Response.json({ status: "unavailable", reason: result.reason, message: result.message }, { status, headers: NO_STORE });
}
