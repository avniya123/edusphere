import { findLessonAndTopic } from "@/data/telangana-syllabus";
import { requireApiRole } from "@/lib/server/next-session";
import { checkRateLimit, clientKeyFromRequest } from "@/lib/server/rate-limit";
import { isVideoLang, isVideoTopicId, requestVideo, videoState, type VideoState } from "@/lib/server/lesson-video";

const NO_STORE = { "Cache-Control": "no-store, private" };

/** The JSON the player needs: where the video is in its life, and (when ready) where to fetch it. */
function describe(topicId: string, lang: string, s: VideoState) {
  if (s.state !== "ready") return s;
  const q = `topicId=${encodeURIComponent(topicId)}&lang=${lang}&v=${s.v}`;
  return {
    state: "ready" as const,
    stale: s.stale,
    durationSec: s.meta.durationSec,
    bytes: s.meta.bytes,
    generatedAt: s.meta.generatedAt,
    urls: { mp4: `/api/lesson-videos/file?${q}&kind=mp4`, poster: `/api/lesson-videos/file?${q}&kind=jpg`, captions: `/api/lesson-videos/file?${q}&kind=vtt` },
  };
}

/** The renderer's Chrome opens this app's own drawing board page; it must reach the app on this PC. */
function renderBaseUrl(req: Request): string {
  const configured = process.env.LESSON_VIDEO_BASE_URL?.trim();
  if (configured) return configured;
  const url = new URL(req.url);
  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  return `http://127.0.0.1:${local && url.port ? url.port : process.env.PORT || "3000"}`;
}

/** GET /api/lesson-videos?topicId=..&lang=.. : cheap status check (a couple of small file reads). */
export async function GET(req: Request): Promise<Response> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) return Response.json({ error: auth.error }, { status: auth.status, headers: NO_STORE });
  const q = new URL(req.url).searchParams;
  const topicId = q.get("topicId") ?? "";
  const lang = q.get("lang") ?? "";
  if (!isVideoTopicId(topicId) || !isVideoLang(lang)) {
    return Response.json({ error: "topicId and lang (en|te|hi) are required." }, { status: 400, headers: NO_STORE });
  }
  return Response.json(describe(topicId, lang, videoState(topicId, lang)), { headers: NO_STORE });
}

/**
 * POST /api/lesson-videos {subjectId, lessonId, topicId, lang, force?}
 * Starts making the video if it does not exist yet (and returns at once). Many students asking for
 * the same topic share one render.
 */
export async function POST(req: Request): Promise<Response> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) return Response.json({ error: auth.error }, { status: auth.status, headers: NO_STORE });
  const rl = checkRateLimit(clientKeyFromRequest(req, `lesson-video:${auth.session.userId}`), 12, 60_000);
  if (!rl.allowed) {
    return Response.json({ error: "Too many requests. Please wait a moment." }, { status: 429, headers: { ...NO_STORE, "Retry-After": String(rl.retryAfterSec) } });
  }
  let body: { subjectId?: unknown; lessonId?: unknown; topicId?: unknown; lang?: unknown; force?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400, headers: NO_STORE });
  }
  const { subjectId, lessonId, topicId, lang } = body;
  if (typeof subjectId !== "string" || typeof lessonId !== "string" || typeof topicId !== "string" || typeof lang !== "string" || !isVideoLang(lang)) {
    return Response.json({ error: "subjectId, lessonId, topicId and lang are required." }, { status: 400, headers: NO_STORE });
  }
  const { subject, lesson, topic } = findLessonAndTopic(subjectId, lessonId, topicId);
  if (!subject || !lesson || !topic || !isVideoTopicId(topic.id)) {
    return Response.json({ error: "Unknown topic." }, { status: 404, headers: NO_STORE });
  }
  // Re-making a finished video is for teachers and admins only.
  const force = body.force === true && auth.session.role !== "student";
  const state = requestVideo({ subject, lesson, topic, lang, baseUrl: renderBaseUrl(req) }, { force });
  return Response.json(describe(topic.id, lang, state), { status: state.state === "failed" ? 503 : 202, headers: NO_STORE });
}
