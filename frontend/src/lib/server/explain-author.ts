import fs from "node:fs";
import path from "node:path";
import { topicPageText } from "@/lib/server/textbook-text";
import { dataDir } from "@/lib/server/paths";
import type { SyllabusLesson, SyllabusSubject, SyllabusTopic } from "@/types/rag";

/**
 * "Explain the topic": a natural, spoken-style walkthrough that mixes Telugu and English the way a
 * friendly teacher talks in class (Telugu sentences with the English science words kept as they are).
 * Written by the local model from the textbook text of the topic's pages, then cached on disk so the
 * second student gets it instantly and it keeps working offline. Nothing here calls a cloud service.
 */

export interface TopicExplanation {
  topicId: string;
  style: "telugu-english";
  parts: string[];
  grounded: boolean;
  model: string;
  generatedAt: string;
}

export type ExplainFailure = "llm-offline" | "model-missing" | "timeout" | "invalid-output";
export type ExplainResult = { ok: true; explanation: TopicExplanation } | { ok: false; reason: ExplainFailure; message: string };

const TOPIC_ID = /^[A-Za-z0-9._-]{1,80}$/;
const dir = () => dataDir("explanations");
const fileFor = (topicId: string) => path.join(dir(), `${topicId}.json`);

export function readCachedExplanation(topicId: string): TopicExplanation | null {
  if (!TOPIC_ID.test(topicId)) return null;
  try {
    const data = JSON.parse(fs.readFileSync(fileFor(topicId), "utf8")) as TopicExplanation;
    return Array.isArray(data.parts) && data.parts.length > 0 ? data : null;
  } catch {
    return null;
  }
}

const SCHEMA = {
  type: "object",
  properties: { parts: { type: "array", minItems: 5, maxItems: 14, items: { type: "string" } } },
  required: ["parts"],
};

function buildMessages(subject: SyllabusSubject, lesson: SyllabusLesson, topic: SyllabusTopic, source: string) {
  const system = [
    "You are a warm, funny Telugu-medium school teacher in Telangana explaining a topic to a child.",
    "Speak the way teachers really talk in class: a natural mix of Telugu and English (Tenglish).",
    "Write the Telugu words in Telugu script, and keep the English science/maths/social words in English letters",
    "(for example: 'ఈ plants sunlight ని వాడుకుని food తయారు చేసుకుంటాయి, దీన్నే photosynthesis అంటారు').",
    "Rules: short sentences a child can follow; start with a small hook or everyday example; explain step by step;",
    "use one simple example from a village, home or school; end with a one-line recap and a tiny question for the child.",
    "Stay strictly on this topic. Every fact must come from the textbook text given; never bring in other topics (for example do not explain photosynthesis in an animals lesson) and never invent facts or numbers.",
    "If the text is only a list of aims or instructions, tell the child in a friendly way what they will learn and do in this lesson. If no text is given, use only very well-known facts for this class and topic.",
    'Return JSON: {"parts": [...]} where each part is 1-2 spoken sentences (under 220 characters). Use 6 to 12 parts, fewer when the text is short.',
  ].join(" ");
  const user = [
    `Class ${subject.classGrade} ${subject.name.en}. Chapter: ${lesson.title.en}. Topic: ${topic.title.en}.`,
    source ? `Textbook text of this topic:\n${source}` : "No textbook text is available for this topic.",
  ].join("\n\n");
  return [
    { role: "system", content: system },
    { role: "user", content: user },
  ];
}

const hasTelugu = (s: string) => /[ఀ-౿]/.test(s);

const inflight = new Map<string, Promise<ExplainResult>>();
let queueTail: Promise<unknown> = Promise.resolve();

export function authorExplanation(subject: SyllabusSubject, lesson: SyllabusLesson, topic: SyllabusTopic, force = false): Promise<ExplainResult> {
  const existing = inflight.get(topic.id);
  if (existing) return existing;
  const job = (async (): Promise<ExplainResult> => {
    if (!force) {
      const cached = readCachedExplanation(topic.id);
      if (cached) return { ok: true, explanation: cached };
    }
    const run = queueTail.then(() => generate(subject, lesson, topic));
    queueTail = run.catch(() => undefined);
    return run;
  })().finally(() => inflight.delete(topic.id));
  inflight.set(topic.id, job);
  return job;
}

async function generate(subject: SyllabusSubject, lesson: SyllabusLesson, topic: SyllabusTopic): Promise<ExplainResult> {
  const url = (process.env.OLLAMA_URL?.trim() || "http://127.0.0.1:11434").replace(/\/+$/, "");
  const model = process.env.SCENE_MODEL?.trim() || process.env.TUTOR_MODEL?.trim() || "gemma3:12b";
  const source = topicPageText(topic)
    .pages.map((p) => p.text)
    .filter(Boolean)
    .join(" ")
    .slice(0, 4200);
  const messages = buildMessages(subject, lesson, topic, source);

  for (let attempt = 1; attempt <= 2; attempt++) {
    let res: Response;
    try {
      res = await fetch(`${url}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout((Number(process.env.SCENE_LLM_TIMEOUT_SEC) || 300) * 1000),
        body: JSON.stringify({
          model,
          messages,
          stream: false,
          format: SCHEMA,
          keep_alive: process.env.TUTOR_KEEP_ALIVE?.trim() || "30m",
          options: { temperature: 0.5, top_p: 0.9, num_ctx: Number(process.env.TUTOR_NUM_CTX) || 6144, num_predict: 2400 },
        }),
      });
    } catch (err) {
      if (err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError")) {
        return { ok: false, reason: "timeout", message: "The local model took too long." };
      }
      return { ok: false, reason: "llm-offline", message: `Local LLM not reachable at ${url}. Start Ollama.` };
    }
    if (res.status === 404) return { ok: false, reason: "model-missing", message: `Model '${model}' is not installed.` };
    if (!res.ok) return { ok: false, reason: "llm-offline", message: `Ollama answered ${res.status}.` };
    try {
      const body = (await res.json()) as { message?: { content?: string } };
      const parsed = JSON.parse(body.message?.content ?? "") as { parts?: unknown };
      const parts = (Array.isArray(parsed.parts) ? parsed.parts : [])
        .filter((p): p is string => typeof p === "string")
        .map((p) => p.replace(/\s+/g, " ").trim().slice(0, 320))
        .filter((p) => p.length > 8);
      // A real mixed explanation has Telugu in it; if the model answered in English only, try once more.
      if (parts.length >= 5 && (parts.some(hasTelugu) || attempt === 2)) {
        const explanation: TopicExplanation = {
          topicId: topic.id,
          style: "telugu-english",
          parts,
          grounded: source.length > 0,
          model,
          generatedAt: new Date().toISOString(),
        };
        fs.mkdirSync(dir(), { recursive: true });
        const tmp = `${fileFor(topic.id)}.${process.pid}.tmp`;
        fs.writeFileSync(tmp, JSON.stringify(explanation, null, 1), "utf8");
        fs.renameSync(tmp, fileFor(topic.id));
        return { ok: true, explanation };
      }
    } catch {
      // fall through to the retry
    }
  }
  return { ok: false, reason: "invalid-output", message: "The model's explanation could not be used." };
}
