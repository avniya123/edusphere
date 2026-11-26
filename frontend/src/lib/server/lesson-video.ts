import { spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { loc, tr } from "@/lib/student-ui-strings";
import { authorAndCachePlan } from "@/lib/server/scene-author";
import { backendDir, dataDir, fromRoot, repoRoot } from "@/lib/server/paths";
import type { TeachingLanguage } from "@/types";
import type { SyllabusLesson, SyllabusSubject, SyllabusTopic } from "@/types/rag";

/**
 * Explanation videos: a narrated, captioned mp4 of the tutor's lesson, made once on this PC and then
 * served to every student from disk.
 *
 *   scene script (cached, LLM)  ->  backend/lesson_video/render_video.py  ->  lesson-videos/<lang>/<topicId>.mp4
 *
 * The renderer is fully local (headless Chrome draws the board, a local voice model narrates, ffmpeg
 * encodes). It takes about a minute or two per topic, so videos are made on request, one at a time
 * (a queue in this process plus a lock file in the renderer), and kept. The files in lesson-videos/ are
 * the cache: a topic that has a video never renders again, however many students open it.
 */

/** Bump together with VERSION in render_video.py when the look of the videos changes. */
export const VIDEO_VERSION = 1;
const MAX_QUEUE = 60;
const LANGS: TeachingLanguage[] = ["en", "te", "hi"];

export interface VideoMeta {
  version: number;
  topicId: string;
  lang: TeachingLanguage;
  title: string;
  durationSec: number;
  bytes: number;
  width: number;
  height: number;
  fps: number;
  scenes: number;
  planHash: string;
  generatedAt: string;
  renderSeconds: number;
}

export type VideoState =
  | { state: "missing" }
  | { state: "queued" | "rendering"; progress: number; message: string; position?: number }
  | { state: "failed"; message: string }
  /** `v` changes when the file does, so it is safe to cache `?v=` URLs forever. */
  | { state: "ready"; meta: VideoMeta; v: string; stale: boolean };

export type VideoKind = "mp4" | "jpg" | "vtt";
export const VIDEO_MIME: Record<VideoKind, string> = { mp4: "video/mp4", jpg: "image/jpeg", vtt: "text/vtt; charset=utf-8" };

const TOPIC_ID = /^[A-Za-z0-9._-]{1,80}$/;
export const isVideoTopicId = (id: string) => TOPIC_ID.test(id);
export const isVideoLang = (l: string): l is TeachingLanguage => (LANGS as string[]).includes(l);

export function videosRoot(): string {
  const configured = process.env.LESSON_VIDEOS_DIR?.trim();
  if (configured) return fromRoot(configured);
  return dataDir("lesson-videos");
}

export function videoFiles(topicId: string, lang: TeachingLanguage) {
  const dir = path.join(videosRoot(), lang);
  const at = (ext: string) => path.join(dir, `${topicId}${ext}`);
  return { dir, mp4: at(".mp4"), jpg: at(".jpg"), vtt: at(".vtt"), meta: at(".json"), status: at(".status.json") };
}

function readJson<T>(file: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8")) as T;
  } catch {
    return null;
  }
}

function writeStatus(topicId: string, lang: TeachingLanguage, state: "queued" | "rendering" | "failed", progress: number, message: string): void {
  const f = videoFiles(topicId, lang);
  fs.mkdirSync(f.dir, { recursive: true });
  const body = { state, progress, message, pid: process.pid, startedAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
  const tmp = `${f.status}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(body), "utf8");
  fs.renameSync(tmp, f.status);
}

function pidAlive(pid: number): boolean {
  try {
    process.kill(pid, 0); // signal 0 only checks that the process exists
    return true;
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ state */

const queue: Job[] = [];
const active = new Map<string, Job>();
let running = false;

const keyOf = (topicId: string, lang: TeachingLanguage) => `${lang}/${topicId}`;

/** Where a video is right now: finished, waiting, rendering, failed or never asked for. */
export function videoState(topicId: string, lang: TeachingLanguage): VideoState {
  const f = videoFiles(topicId, lang);
  const meta = readJson<VideoMeta>(f.meta);
  if (meta && fs.existsSync(f.mp4)) {
    const st = fs.statSync(f.mp4);
    const v = crypto.createHash("sha1").update(`${meta.generatedAt}:${st.size}`).digest("hex").slice(0, 10);
    return { state: "ready", meta, v, stale: meta.version < VIDEO_VERSION };
  }
  const job = active.get(keyOf(topicId, lang));
  const status = readJson<{ state: string; progress: number; message: string; pid: number }>(f.status);
  if (job) {
    const position = queue.indexOf(job);
    if (position >= 0) {
      return { state: "queued", progress: 0, message: position === 0 ? "Next in line" : `${position + 1} videos ahead in the queue`, position: position + 1 };
    }
    return {
      state: "rendering",
      progress: status && status.state === "rendering" ? status.progress : 0.01,
      message: status?.message || "Getting started",
    };
  }
  if (status?.state === "failed") return { state: "failed", message: status.message || "The video could not be made." };
  if (status && (status.state === "queued" || status.state === "rendering")) {
    // started by `npm run videos:generate` (another process) or left behind by a crash
    if (pidAlive(status.pid)) return { state: status.state, progress: status.progress, message: status.message };
    return { state: "failed", message: "The video job was interrupted. Try again." };
  }
  return { state: "missing" };
}

/* ------------------------------------------------------------------ jobs */

export interface VideoRequest {
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
  lang: TeachingLanguage;
  /** Where the renderer's Chrome can reach this app, e.g. http://localhost:3000 */
  baseUrl: string;
}

interface Job extends VideoRequest {
  done: Promise<VideoState>;
  finish: (s: VideoState) => void;
}

function pythonBin(): string {
  return process.env.LESSON_VIDEO_PYTHON?.trim() || process.env.PYTHON?.trim() || (process.platform === "win32" ? "python" : "python3");
}

function metaInput(req: VideoRequest) {
  const { subject, lesson, topic, lang } = req;
  return {
    lang,
    title: loc(topic.title, lang) || topic.title.en,
    subtitle: loc(lesson.title, lang) || lesson.title.en,
    chip: `${tr("classLabel", lang, { n: subject.classGrade })} • ${loc(subject.name, lang) || subject.name.en}`,
    header: `${tr("classLabel", lang, { n: subject.classGrade })} • ${loc(subject.name, lang) || subject.name.en}`,
  };
}

function runRenderer(req: VideoRequest, planFile: string, metaFile: string): Promise<{ code: number; stderr: string }> {
  const script = backendDir("lesson_video", "render_video.py");
  const f = videoFiles(req.topic.id, req.lang);
  return new Promise((resolve) => {
    const child = spawn(
      pythonBin(),
      ["-X", "utf8", script, "--plan", planFile, "--meta", metaFile, "--out", f.dir, "--id", req.topic.id, "--base-url", req.baseUrl],
      { cwd: repoRoot(), env: { ...process.env, PYTHONIOENCODING: "utf-8" }, stdio: ["ignore", "ignore", "pipe"], windowsHide: true },
    );
    let stderr = "";
    child.stderr.on("data", (d: Buffer) => {
      stderr = (stderr + d.toString("utf8")).slice(-4000);
    });
    child.on("error", (err) => resolve({ code: -1, stderr: `Could not start Python (${pythonBin()}): ${err.message}` }));
    child.on("close", (code) => resolve({ code: code ?? -1, stderr }));
  });
}

async function makeVideo(job: Job): Promise<VideoState> {
  const { topic, lang } = job;
  const f = videoFiles(topic.id, lang);
  try {
    writeStatus(topic.id, lang, "rendering", 0.005, "Writing the lesson script");
    const plan = await authorAndCachePlan({ subject: job.subject, lesson: job.lesson, topic, lang });
    if (!plan.ok) {
      const message = `The lesson script could not be written (${plan.reason}): ${plan.message}`;
      writeStatus(topic.id, lang, "failed", 0, message);
      return { state: "failed", message };
    }
    const jobs = path.join(videosRoot(), ".jobs");
    fs.mkdirSync(jobs, { recursive: true });
    const planFile = path.join(jobs, `${lang}-${topic.id}.plan.json`);
    const metaFile = path.join(jobs, `${lang}-${topic.id}.meta.json`);
    fs.writeFileSync(planFile, JSON.stringify(plan.plan), "utf8");
    fs.writeFileSync(metaFile, JSON.stringify(metaInput(job)), "utf8");
    const { code, stderr } = await runRenderer(job, planFile, metaFile);
    fs.rmSync(planFile, { force: true });
    fs.rmSync(metaFile, { force: true });
    const state = videoState(topic.id, lang);
    if (code === 0 && state.state === "ready") return state;
    const detail = (readJson<{ message?: string }>(f.status)?.message || stderr.trim().split("\n").pop() || "The renderer stopped.").slice(0, 400);
    writeStatus(topic.id, lang, "failed", 0, detail);
    return { state: "failed", message: detail };
  } catch (err) {
    const message = err instanceof Error ? err.message : "The video could not be made.";
    writeStatus(topic.id, lang, "failed", 0, message);
    return { state: "failed", message };
  }
}

async function pump(): Promise<void> {
  if (running) return;
  running = true;
  try {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const result = await makeVideo(job);
      active.delete(keyOf(job.topic.id, job.lang));
      job.finish(result);
    }
  } finally {
    running = false;
  }
}

/** Asks for a video. Returns at once: the video is made in the background (one at a time). */
export function requestVideo(req: VideoRequest, opts: { force?: boolean } = {}): VideoState {
  const current = videoState(req.topic.id, req.lang);
  if (!opts.force && (current.state === "ready" || current.state === "queued" || current.state === "rendering")) return current;
  if (active.has(keyOf(req.topic.id, req.lang))) return videoState(req.topic.id, req.lang);
  if (queue.length >= MAX_QUEUE) return { state: "failed", message: "Too many videos are waiting. Please try again later." };
  let finish: (s: VideoState) => void = () => {};
  const done = new Promise<VideoState>((resolve) => {
    finish = resolve;
  });
  const job: Job = { ...req, done, finish };
  fs.rmSync(videoFiles(req.topic.id, req.lang).status, { force: true });
  active.set(keyOf(req.topic.id, req.lang), job);
  queue.push(job);
  void pump();
  return videoState(req.topic.id, req.lang);
}

/** Same as requestVideo, but resolves when the video is done (used by `npm run videos:generate`). */
export async function renderVideo(req: VideoRequest, opts: { force?: boolean } = {}): Promise<VideoState> {
  const first = requestVideo(req, opts);
  if (first.state === "ready" || first.state === "failed") return first;
  const job = active.get(keyOf(req.topic.id, req.lang));
  return job ? job.done : videoState(req.topic.id, req.lang);
}

/** Total size of the stored videos, for admin pages and the batch script. */
export function videoCount(): number {
  let n = 0;
  for (const lang of LANGS) {
    try {
      n += fs.readdirSync(path.join(videosRoot(), lang)).filter((x) => x.endsWith(".mp4")).length;
    } catch {
      // folder not created yet
    }
  }
  return n;
}
