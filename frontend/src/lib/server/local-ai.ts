import { getGpuServiceUrl } from "@/lib/server/env";
import type { TeachingLanguage } from "@/types";

/** Response of the Python local tutor (`POST /api/tutor/ask`, backend/edusphere_ai/api.py). */
export interface LocalTutorAnswer {
  answer: string;
  lang: TeachingLanguage;
  /** llm: grounded local LLM · llm-ungrounded: no textbook hit · extractive: LLM offline, textbook passage · not-found · safety */
  mode: "llm" | "llm-ungrounded" | "extractive" | "not-found" | "safety";
  grounded: boolean;
  model: string | null;
  retrievalScope: string;
  sources: {
    source: string;
    page: number | null;
    classGrade: number | null;
    subject: string | null;
    topicId: string | null;
    lang: string;
    score: number;
    excerpt: string;
  }[];
  latencyMs: number;
  llmError: string | null;
}

function serviceHeaders(): HeadersInit {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  const token = process.env.EDUSPHERE_AI_TOKEN?.trim();
  if (token) headers["X-EduSphere-Token"] = token;
  return headers;
}

function tutorTimeoutMs(): number {
  const raw = Number(process.env.LOCAL_TUTOR_TIMEOUT_MS);
  // A 12B Q4 model on an RTX 3060 needs ~5-15 s for a 150-word Telugu answer, plus cold-load time.
  return Number.isFinite(raw) && raw > 0 ? raw : 45_000;
}

/** Asks the local RAG + LLM tutor. Returns null when the Python service is offline or errors. */
export async function askLocalTutor(params: {
  question: string;
  lang?: TeachingLanguage;
  classGrade?: number;
  subjectId?: string;
  topicTitle?: string;
}): Promise<LocalTutorAnswer | null> {
  try {
    const res = await fetch(`${getGpuServiceUrl()}/api/tutor/ask`, {
      method: "POST",
      headers: serviceHeaders(),
      signal: AbortSignal.timeout(tutorTimeoutMs()),
      body: JSON.stringify({
        question: params.question.slice(0, 1000),
        lang: params.lang,
        classGrade: params.classGrade,
        subjectId: params.subjectId,
        topicTitle: params.topicTitle?.slice(0, 200),
      }),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as LocalTutorAnswer;
    return typeof data?.answer === "string" && data.answer.trim() ? data : null;
  } catch {
    return null;
  }
}

export async function getLocalTutorStatus(): Promise<unknown | null> {
  try {
    const res = await fetch(`${getGpuServiceUrl()}/api/tutor/status`, {
      headers: serviceHeaders(),
      signal: AbortSignal.timeout(2_500),
      cache: "no-store",
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}
