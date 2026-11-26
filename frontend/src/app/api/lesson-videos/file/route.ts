import fs from "node:fs";
import { Readable } from "node:stream";
import { requireApiRole } from "@/lib/server/next-session";
import { isVideoLang, isVideoTopicId, videoFiles, videoState, VIDEO_MIME, type VideoKind } from "@/lib/server/lesson-video";

const KINDS: VideoKind[] = ["mp4", "jpg", "vtt"];

/** "bytes=0-1023" -> [0, 1023]; null when the header is absent or unusable (the whole file is sent). */
function parseRange(header: string | null, size: number): [number, number] | "invalid" | null {
  if (!header) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (m[1] === "" && m[2] === "")) return "invalid";
  let start: number;
  let end: number;
  if (m[1] === "") {
    const tail = Number(m[2]);
    start = Math.max(0, size - tail);
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  return start > end || start >= size ? "invalid" : [start, end];
}

/**
 * GET /api/lesson-videos/file?topicId=..&lang=..&kind=mp4|jpg|vtt&v=..
 * Streams a finished video from disk with Range support, so playback starts at once and seeking works.
 * With the `v` the status endpoint hands out, the browser may keep the file for a year, so a class
 * watching the same video downloads it once per device, not once per view.
 */
export async function GET(req: Request): Promise<Response> {
  const auth = await requireApiRole(["student", "teacher", "admin"]);
  if (!auth.ok) return Response.json({ error: auth.error }, { status: auth.status });
  const q = new URL(req.url).searchParams;
  const topicId = q.get("topicId") ?? "";
  const lang = q.get("lang") ?? "";
  const kind = (q.get("kind") ?? "mp4") as VideoKind;
  if (!isVideoTopicId(topicId) || !isVideoLang(lang) || !KINDS.includes(kind)) {
    return Response.json({ error: "topicId, lang and kind are required." }, { status: 400 });
  }
  const state = videoState(topicId, lang);
  if (state.state !== "ready") return Response.json({ error: "This video is not ready." }, { status: 404 });

  const file = videoFiles(topicId, lang)[kind];
  let stat: fs.Stats;
  try {
    stat = fs.statSync(file);
  } catch {
    return Response.json({ error: "File not found." }, { status: 404 });
  }
  const etag = `"${state.v}-${kind}"`;
  const immutable = q.get("v") === state.v;
  const headers: Record<string, string> = {
    "Content-Type": VIDEO_MIME[kind],
    "Accept-Ranges": "bytes",
    ETag: etag,
    // `private`: the file sits behind sign-in, so shared caches must not keep it
    "Cache-Control": immutable ? "private, max-age=31536000, immutable" : "private, no-cache",
    "X-Content-Type-Options": "nosniff",
    "Content-Disposition": "inline",
  };
  if (req.headers.get("if-none-match") === etag) return new Response(null, { status: 304, headers });

  const range = parseRange(req.headers.get("range"), stat.size);
  if (range === "invalid") {
    return new Response(null, { status: 416, headers: { ...headers, "Content-Range": `bytes */${stat.size}` } });
  }
  const [start, end] = range ?? [0, stat.size - 1];
  const body = Readable.toWeb(fs.createReadStream(file, { start, end })) as unknown as ReadableStream;
  return new Response(body, {
    status: range ? 206 : 200,
    headers: { ...headers, "Content-Length": String(end - start + 1), ...(range ? { "Content-Range": `bytes ${start}-${end}/${stat.size}` } : {}) },
  });
}
