import fs from "node:fs";
import path from "node:path";
import { buildAuthorMessages, buildDoubtMessages, buildRetryMessage, type ChatMessage } from "@/lib/scene-script/prompt";
import { SCENE_JSON_SCHEMA } from "@/lib/scene-script/schema";
import type { ScenePlan } from "@/lib/scene-script/types";
import { normalizeScenePlan, parseStoredPlan } from "@/lib/scene-script/validate";
import { getGpuServiceUrl } from "@/lib/server/env";
import { dataDir, fromRoot } from "@/lib/server/paths";
import type { TeachingLanguage } from "@/types";
import type { SyllabusLesson, SyllabusSubject, SyllabusTopic } from "@/types/rag";

/**
 * Authors animated lesson scripts with the local LLM (Ollama) and caches them on disk.
 *
 * Flow per topic and language: retrieve the textbook passages for the topic from the local RAG
 * service (grounding) -> ask the model for a scene script under a JSON-Schema grammar ->
 * normalizeScenePlan (language, shape, safety) -> one retry that tells the model what was wrong
 * -> write data/scene-scripts/<lang>/<topicId>.json. Nothing here calls a cloud service.
 */

const TOPIC_ID = /^[A-Za-z0-9._-]{1,80}$/;

export function scenesDir(): string {
  const configured = process.env.EDUSPHERE_SCENES_DIR?.trim();
  if (configured) return fromRoot(configured);
  return dataDir("scene-scripts");
}

export function isValidTopicId(id: string): boolean {
  return TOPIC_ID.test(id);
}

function planPath(topicId: string, lang: TeachingLanguage): string {
  return path.join(scenesDir(), lang, `${topicId}.json`);
}

export function readCachedPlan(topicId: string, lang: TeachingLanguage): ScenePlan | null {
  if (!isValidTopicId(topicId)) return null;
  try {
    return parseStoredPlan(JSON.parse(fs.readFileSync(planPath(topicId, lang), "utf8")), { topicId, lang });
  } catch {
    return null;
  }
}

export function writeCachedPlan(plan: ScenePlan): void {
  const file = planPath(plan.topicId, plan.lang);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(plan, null, 1), "utf8");
  fs.renameSync(tmp, file); // atomic: a reader never sees half a file
}

/* ------------------------------------------------------------------ Ollama */

export type AuthorFailure = "llm-offline" | "model-missing" | "timeout" | "invalid-output";

export type AuthorResult =
  | { ok: true; plan: ScenePlan; attempts: number; warnings: string[]; ms: number }
  | { ok: false; reason: AuthorFailure; message: string };

class LlmError extends Error {
  constructor(
    readonly reason: AuthorFailure,
    message: string,
  ) {
    super(message);
  }
}

function llmConfig() {
  return {
    url: (process.env.OLLAMA_URL?.trim() || "http://127.0.0.1:11434").replace(/\/+$/, ""),
    model: process.env.SCENE_MODEL?.trim() || process.env.TUTOR_MODEL?.trim() || "gemma3:12b",
    numCtx: Number(process.env.TUTOR_NUM_CTX) || 6144,
    timeoutMs: (Number(process.env.SCENE_LLM_TIMEOUT_SEC) || 300) * 1000,
    keepAlive: process.env.TUTOR_KEEP_ALIVE?.trim() || "30m",
  };
}

async function ollamaJson(messages: ChatMessage[], maxTokens: number): Promise<{ data: unknown; model: string }> {
  const cfg = llmConfig();
  let res: Response;
  try {
    res = await fetch(`${cfg.url}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(cfg.timeoutMs),
      body: JSON.stringify({
        model: cfg.model,
        messages,
        stream: false,
        format: SCENE_JSON_SCHEMA,
        keep_alive: cfg.keepAlive,
        options: { temperature: 0.4, top_p: 0.9, num_ctx: cfg.numCtx, num_predict: maxTokens },
      }),
    });
  } catch (err) {
    if (err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError")) {
      throw new LlmError("timeout", `The local model did not answer within ${cfg.timeoutMs / 1000}s.`);
    }
    throw new LlmError("llm-offline", `Local LLM not reachable at ${cfg.url}. Start Ollama.`);
  }
  if (res.status === 404) throw new LlmError("model-missing", `Model '${cfg.model}' is not installed. Run: ollama pull ${cfg.model}`);
  if (!res.ok) throw new LlmError("llm-offline", `Ollama answered ${res.status}.`);
  const body = (await res.json()) as { message?: { content?: string } };
  const content = body.message?.content?.trim();
  if (!content) throw new LlmError("invalid-output", "The model returned an empty reply.");
  try {
    return { data: JSON.parse(content), model: cfg.model };
  } catch {
    throw new LlmError("invalid-output", "The model reply was not valid JSON.");
  }
}

/** One generation at a time: a single GPU gains nothing from parallel 12B decodes of the same model per request. */
let queueTail: Promise<unknown> = Promise.resolve();
function enqueue<T>(job: () => Promise<T>): Promise<T> {
  const run = queueTail.then(job, job);
  queueTail = run.catch(() => undefined);
  return run;
}

async function generate(
  messages: ChatMessage[],
  ctx: { topicId: string; lang: TeachingLanguage; grounded: boolean; allowForeignScript?: boolean },
  maxTokens: number,
  maxAttempts = 2,
): Promise<AuthorResult> {
  const started = Date.now();
  const convo = [...messages];
  let lastIssues: string[] = [];
  let best: { penalty: number; attempt: number; plan: ScenePlan; warnings: string[] } | null = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    let reply: { data: unknown; model: string };
    try {
      reply = await ollamaJson(convo, maxTokens);
    } catch (err) {
      if (err instanceof LlmError) {
        if (err.reason === "invalid-output" && attempt < maxAttempts) {
          lastIssues = [err.message];
          convo.push(buildRetryMessage(lastIssues));
          continue;
        }
        return { ok: false, reason: err.reason, message: err.message };
      }
      throw err;
    }
    const result = normalizeScenePlan(reply.data, {
      topicId: ctx.topicId,
      lang: ctx.lang,
      source: "llm",
      grounded: ctx.grounded,
      allowForeignScript: ctx.allowForeignScript,
      model: reply.model,
      generatedAt: new Date().toISOString(),
    });
    if (result.ok) {
      // Accept a clean lesson at once; if scenes were dropped or replaced by picture cards, ask once more
      // and keep whichever attempt lost less (a lesson that lost its opening scene teaches worse).
      const penalty = result.warnings.length;
      if (!best || penalty < best.penalty) best = { penalty, attempt, plan: result.plan, warnings: result.warnings };
      if (penalty <= 1 || attempt === maxAttempts) break;
      convo.push(buildRetryMessage(result.warnings));
      continue;
    }
    lastIssues = result.issues;
    convo.push(buildRetryMessage(result.issues));
  }
  if (best) return { ok: true, plan: best.plan, attempts: best.attempt, warnings: best.warnings, ms: Date.now() - started };
  return { ok: false, reason: "invalid-output", message: `The model's script was rejected twice: ${lastIssues.slice(0, 3).join("; ")}` };
}

/* --------------------------------------------------------------- grounding */

interface SearchHit {
  score?: number;
  text?: string;
  kind?: string;
  lang?: string;
}

/** Textbook passages for the topic from the local RAG service; empty when it is not running. */
export async function fetchExcerpts(subject: SyllabusSubject, lesson: SyllabusLesson, topic: SyllabusTopic): Promise<string[]> {
  try {
    const token = process.env.EDUSPHERE_AI_TOKEN?.trim();
    const res = await fetch(`${getGpuServiceUrl()}/api/rag/search`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { "X-EduSphere-Token": token } : {}) },
      signal: AbortSignal.timeout(6000),
      body: JSON.stringify({
        query: `${topic.title.en} ${lesson.title.en}`,
        classGrade: subject.classGrade,
        subjectId: subject.id,
        k: 4,
        kind: "textbook", // skip the placeholder curriculum outline records; they outrank real passages
        lang: "en",
      }),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { hits?: SearchHit[] };
    return (data.hits ?? [])
      .filter((h) => typeof h.text === "string" && (h.score ?? 0) >= 0.5)
      .slice(0, 3)
      .map((h) => (h.text as string).replace(/\s+/g, " ").slice(0, 520));
  } catch {
    return [];
  }
}

/* -------------------------------------------------------------- public API */

export interface AuthorInput {
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
  lang: TeachingLanguage;
}

const inflight = new Map<string, Promise<AuthorResult>>();

/** Cached plan if present, otherwise author one (deduplicated) and cache it. */
export function authorAndCachePlan(input: AuthorInput, opts: { force?: boolean } = {}): Promise<AuthorResult> {
  const { subject, lesson, topic, lang } = input;
  const key = `${lang}/${topic.id}`;
  const existing = inflight.get(key);
  if (existing) return existing;

  const job = (async (): Promise<AuthorResult> => {
    if (!opts.force) {
      const cached = readCachedPlan(topic.id, lang);
      if (cached) return { ok: true, plan: cached, attempts: 0, warnings: [], ms: 0 };
    }
    return enqueue(async () => {
      const excerpts = await fetchExcerpts(subject, lesson, topic);
      const messages = buildAuthorMessages({
        lang,
        classGrade: subject.classGrade,
        subjectId: subject.id,
        subjectName: subject.name.en,
        lessonTitle: lesson.title.en,
        topicTitle: topic.title.en,
        excerpts,
      });
      const languageSubject = /telugu|hindi/i.test(subject.id);
      const result = await generate(
        messages,
        { topicId: topic.id, lang, grounded: excerpts.length > 0, allowForeignScript: languageSubject },
        lang === "en" ? 1800 : 3000,
      );
      if (result.ok) writeCachedPlan(result.plan);
      return result;
    });
  })().finally(() => inflight.delete(key));

  inflight.set(key, job);
  return job;
}

export interface DoubtInput {
  lang: TeachingLanguage;
  classGrade: number;
  subjectName: string;
  topicTitle: string;
  question: string;
  answer: string;
}

/** A short picture explanation of an answer the tutor just gave. Not cached: every doubt is different. */
export function authorDoubtPlan(input: DoubtInput): Promise<AuthorResult> {
  const stamp = `doubt-${Date.now().toString(36)}`;
  return enqueue(() =>
    generate(
      buildDoubtMessages({
        lang: input.lang,
        classGrade: input.classGrade,
        subjectName: input.subjectName,
        topicTitle: input.topicTitle,
        question: input.question.slice(0, 400),
        answer: input.answer.slice(0, 900),
      }),
      { topicId: stamp, lang: input.lang, grounded: true },
      input.lang === "en" ? 1100 : 1900,
    ),
  );
}

/** Cheap status for the UI: is the model reachable and installed? */
export async function sceneAuthorStatus(): Promise<{ online: boolean; modelReady: boolean; model: string; url: string }> {
  const cfg = llmConfig();
  try {
    const res = await fetch(`${cfg.url}/api/tags`, { signal: AbortSignal.timeout(2000) });
    if (!res.ok) return { online: false, modelReady: false, model: cfg.model, url: cfg.url };
    const data = (await res.json()) as { models?: { name?: string }[] };
    const names = (data.models ?? []).map((m) => m.name ?? "");
    const modelReady = names.some((n) => n === cfg.model || (!cfg.model.includes(":") && n.startsWith(`${cfg.model}:`)));
    return { online: true, modelReady, model: cfg.model, url: cfg.url };
  } catch {
    return { online: false, modelReady: false, model: cfg.model, url: cfg.url };
  }
}
