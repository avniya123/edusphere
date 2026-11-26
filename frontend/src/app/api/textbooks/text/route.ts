import { findLessonAndTopic } from "@/data/telangana-syllabus";
import { requireApiRole } from "@/lib/server/next-session";
import { topicPageText } from "@/lib/server/textbook-text";

const NO_STORE = { "Cache-Control": "no-store, private" };
const ID = /^[A-Za-z0-9._-]{1,80}$/;

/** GET /api/textbooks/text?subjectId=..&lessonId=..&topicId=.. : the text of each textbook page of a topic. */
export async function GET(req: Request): Promise<Response> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) return Response.json({ error: auth.error }, { status: auth.status, headers: NO_STORE });
  const q = new URL(req.url).searchParams;
  const [subjectId, lessonId, topicId] = ["subjectId", "lessonId", "topicId"].map((k) => q.get(k) ?? "");
  if (![subjectId, lessonId, topicId].every((v) => ID.test(v))) {
    return Response.json({ error: "subjectId, lessonId and topicId are required." }, { status: 400, headers: NO_STORE });
  }
  const { topic } = findLessonAndTopic(subjectId, lessonId, topicId);
  if (!topic) return Response.json({ error: "Unknown topic." }, { status: 404, headers: NO_STORE });
  return Response.json(topicPageText(topic), { headers: NO_STORE });
}
