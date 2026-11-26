import { findLessonAndTopic } from "@/data/telangana-syllabus";
import { requireApiRole } from "@/lib/server/next-session";
import { checkRateLimit, clientKeyFromRequest } from "@/lib/server/rate-limit";
import { authorAndCachePlan, isValidTopicId, readCachedPlan, sceneAuthorStatus } from "@/lib/server/scene-author";
import type { TeachingLanguage } from "@/types";

const NO_STORE = { "Cache-Control": "no-store" };
const LANGS: TeachingLanguage[] = ["en", "te", "hi"];

function asLang(value: unknown): TeachingLanguage | null {
  return typeof value === "string" && (LANGS as string[]).includes(value) ? (value as TeachingLanguage) : null;
}

/**
 * GET /api/scenes?topicId=..&lang=..
 * The cached animated lesson for a topic, or `{status:"missing"}` plus whether the local model is
 * up so the page can offer "Make my visual lesson". Cheap: a file read.
 */
export async function GET(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const topicId = url.searchParams.get("topicId") ?? "";
  const lang = asLang(url.searchParams.get("lang"));
  if (!lang || !isValidTopicId(topicId)) {
    return Response.json({ error: "topicId and lang (en|te|hi) are required." }, { status: 400, headers: NO_STORE });
  }
  const plan = readCachedPlan(topicId, lang);
  if (plan) return Response.json({ status: "ready", plan }, { headers: NO_STORE });
  return Response.json({ status: "missing", ai: await sceneAuthorStatus() }, { headers: NO_STORE });
}

/**
 * POST /api/scenes {subjectId, lessonId, topicId, lang, force?}
 * Authors the lesson with the local model (about 15-60 s on an RTX 3060), caches it, returns it.
 */
export async function POST(req: Request): Promise<Response> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) return Response.json({ error: auth.error }, { status: auth.status, headers: NO_STORE });

  const rl = checkRateLimit(clientKeyFromRequest(req, `scenes:${auth.session.userId}`), 10, 60_000);
  if (!rl.allowed) {
    return Response.json(
      { error: "Too many requests. Please wait a moment." },
      { status: 429, headers: { ...NO_STORE, "Retry-After": String(rl.retryAfterSec) } },
    );
  }

  let body: { subjectId?: unknown; lessonId?: unknown; topicId?: unknown; lang?: unknown; force?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400, headers: NO_STORE });
  }
  const lang = asLang(body.lang);
  if (!lang || typeof body.subjectId !== "string" || typeof body.lessonId !== "string" || typeof body.topicId !== "string") {
    return Response.json({ error: "subjectId, lessonId, topicId and lang are required." }, { status: 400, headers: NO_STORE });
  }
  const { subject, lesson, topic } = findLessonAndTopic(body.subjectId, body.lessonId, body.topicId);
  if (!subject || !lesson || !topic || !isValidTopicId(topic.id)) {
    return Response.json({ error: "Unknown topic." }, { status: 404, headers: NO_STORE });
  }

  // Regenerating overwrites a good cached lesson, so it is limited to teachers and admins.
  const force = body.force === true && auth.session.role !== "student";
  const result = await authorAndCachePlan({ subject, lesson, topic, lang }, { force });
  if (result.ok) {
    return Response.json({ status: "ready", plan: result.plan, attempts: result.attempts, warnings: result.warnings }, { headers: NO_STORE });
  }
  const status = result.reason === "invalid-output" ? 502 : result.reason === "timeout" ? 504 : 503;
  return Response.json({ status: "unavailable", reason: result.reason, message: result.message }, { status, headers: NO_STORE });
}
