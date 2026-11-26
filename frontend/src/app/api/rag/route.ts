import {
  allSyllabusSubjects,
  findLessonAndTopic,
  getAllSyllabusChunks,
} from "@/data/telangana-syllabus";
import {
  resolveLessonLanguage,
  validateLanguagePurity,
} from "@/lib/language-intelligence";
import {
  generateTopicAssignment,
  retrieveChunks,
  synthesizeDoubtAnswer,
  synthesizeTeacherExplanation,
} from "@/lib/rag-engine";
import { getGpuServiceUrl, getLocalLlmConfig } from "@/lib/server/env";
import { askLocalTutor } from "@/lib/server/local-ai";
import { checkRateLimit, clientKeyFromRequest } from "@/lib/server/rate-limit";
import {
  getCachedLessonResponseDb,
  listCustomRagChunksDb,
  listLessonContentsDb,
  logAiUsageDb,
  setCachedLessonResponseDb,
} from "@/lib/server/repository";
import type { TeachingLanguage } from "@/types";
import type {
  ContentSourceMode,
  RagApiRequest,
  RagAskResponse,
  RagAssignment,
  RagAssignmentQuestion,
  RagChunk,
  RagTeacherResponse,
  RetrievedChunk,
  TeachingSegment,
} from "@/types/rag";

function stripJsonFences(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("```")) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();
  }
  return trimmed;
}

function buildContextPrompt(retrieved: RetrievedChunk[]): string {
  if (retrieved.length === 0) return "No matching syllabus chunks found.";
  return retrieved
    .map(
      (r, idx) =>
        `[Chunk ${idx + 1} | ${r.citation} | Score: ${r.score}]\nText: ${r.chunk.text}\nKey Points: ${r.chunk.keyPoints.join("; ")}\nExamples: ${r.chunk.examples.join("; ")}`,
    )
    .join("\n\n");
}

async function probeGpuService(): Promise<boolean> {
  try {
    const res = await fetch(`${getGpuServiceUrl()}/api/gpu/status`, {
      signal: AbortSignal.timeout(500),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function rerankWithGpuIfOnline(
  query: string,
  candidates: RetrievedChunk[],
): Promise<{ chunks: RetrievedChunk[]; usedGpu: boolean }> {
  if (candidates.length <= 1) return { chunks: candidates, usedGpu: false };
  try {
    const res = await fetch(`${getGpuServiceUrl()}/api/gpu/semantic-search`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(800),
      body: JSON.stringify({
        query,
        documents: candidates.map((c) => `${c.chunk.topicTitle} ${c.chunk.text}`),
        top_k: candidates.length,
      }),
    });
    if (!res.ok) return { chunks: candidates, usedGpu: false };
    const payload = (await res.json()) as {
      indices?: number[];
      scores?: number[];
      cuda_used?: boolean;
    };
    if (!Array.isArray(payload.indices) || payload.indices.length === 0) {
      return { chunks: candidates, usedGpu: false };
    }
    const reordered: RetrievedChunk[] = [];
    for (let i = 0; i < payload.indices.length; i++) {
      const idx = payload.indices[i];
      const item = candidates[idx];
      if (!item) continue;
      const boost = Number(payload.scores?.[i] ?? 0);
      reordered.push({
        ...item,
        score: Number((item.score + boost * 0.25).toFixed(2)),
      });
    }
    for (const item of candidates) {
      if (!reordered.some((r) => r.chunk.id === item.chunk.id)) {
        reordered.push(item);
      }
    }
    return { chunks: reordered, usedGpu: Boolean(payload.cuda_used) };
  } catch {
    return { chunks: candidates, usedGpu: false };
  }
}

interface LlmCallOutcome<T> {
  data: T | null;
  provider: string;
  estimatedTokens: number;
  estimatedCostUsd: number;
}

async function callLlmJsonWithMeta<T>(
  systemPrompt: string,
  userPrompt: string,
): Promise<LlmCallOutcome<T>> {
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();
  const localLlm = getLocalLlmConfig();

  const approxInTokens = Math.ceil((systemPrompt.length + userPrompt.length) / 4);

  // Local-first (zero-API): the on-device LLM is tried before any optional cloud provider.
  if (localLlm.url) {
    try {
      const chatUrl = localLlm.url.endsWith("/v1")
        ? `${localLlm.url}/chat/completions`
        : `${localLlm.url}/v1/chat/completions`;
      const res = await fetch(chatUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(15_000),
        body: JSON.stringify({
          model: localLlm.model,
          temperature: 0.3,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const text = data.choices?.[0]?.message?.content;
        if (text) {
          const parsed = JSON.parse(stripJsonFences(text)) as T;
          const totalTokens = approxInTokens + Math.ceil(text.length / 4);
          return {
            data: parsed,
            provider: `local-gpu:${localLlm.model}`,
            estimatedTokens: totalTokens,
            estimatedCostUsd: 0,
          };
        }
      }
    } catch {
      // Local LLM offline; optional cloud providers below are the next fallback
    }
  }

  if (geminiKey) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiKey)}`;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(12_000),
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }],
            },
          ],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.3,
          },
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const parsed = JSON.parse(stripJsonFences(text)) as T;
          const totalTokens = approxInTokens + Math.ceil(text.length / 4);
          return {
            data: parsed,
            provider: "gemini-2.0-flash",
            estimatedTokens: totalTokens,
            estimatedCostUsd: Number((totalTokens * 0.00000015).toFixed(6)),
          };
        }
      }
    } catch {
      // Fall through to next provider
    }
  }

  if (openaiKey) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        signal: AbortSignal.timeout(12_000),
        body: JSON.stringify({
          model: "gpt-4o-mini",
          response_format: { type: "json_object" },
          temperature: 0.3,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const text = data.choices?.[0]?.message?.content;
        if (text) {
          const parsed = JSON.parse(stripJsonFences(text)) as T;
          const totalTokens = approxInTokens + Math.ceil(text.length / 4);
          return {
            data: parsed,
            provider: "gpt-4o-mini",
            estimatedTokens: totalTokens,
            estimatedCostUsd: Number((totalTokens * 0.0000003).toFixed(6)),
          };
        }
      }
    } catch {
      // Fall through to local LLM or deterministic curriculum engine
    }
  }

  return {
    data: null,
    provider: "curriculum-rag",
    estimatedTokens: 0,
    estimatedCostUsd: 0,
  };
}

const VALID_STAGES = new Set<TeachingSegment["stage"]>([
  "welcome",
  "concept",
  "example",
  "summary",
]);

function isValidSegments(value: unknown): value is TeachingSegment[] {
  if (!Array.isArray(value) || value.length !== 4) return false;
  return value.every((seg) => {
    if (!seg || typeof seg !== "object") return false;
    const s = seg as Record<string, unknown>;
    return (
      typeof s.id === "string" &&
      typeof s.stage === "string" &&
      VALID_STAGES.has(s.stage as TeachingSegment["stage"]) &&
      typeof s.title === "string" &&
      s.title.trim().length > 0 &&
      typeof s.spokenText === "string" &&
      s.spokenText.trim().length > 0 &&
      typeof s.boardTitle === "string" &&
      Array.isArray(s.boardBullets) &&
      s.boardBullets.every((b) => typeof b === "string")
    );
  });
}

function isValidAssignmentQuestions(value: unknown): value is RagAssignmentQuestion[] {
  if (!Array.isArray(value) || value.length !== 4) return false;
  return value.every((q) => {
    if (!q || typeof q !== "object") return false;
    const item = q as Record<string, unknown>;
    return (
      typeof item.id === "string" &&
      typeof item.question === "string" &&
      item.question.trim().length > 0 &&
      Array.isArray(item.options) &&
      item.options.length === 4 &&
      item.options.every((o) => typeof o === "string" && o.trim().length > 0) &&
      typeof item.correctIndex === "number" &&
      Number.isInteger(item.correctIndex) &&
      item.correctIndex >= 0 &&
      item.correctIndex <= 3 &&
      typeof item.explanation === "string" &&
      typeof item.sourceCitation === "string"
    );
  });
}

function safeLogUsage(entry: Parameters<typeof logAiUsageDb>[0]) {
  try {
    logAiUsageDb(entry);
  } catch {
    // Non-blocking telemetry
  }
}

export async function POST(req: Request): Promise<Response> {
  const tStart = performance.now();
  const rl = checkRateLimit(clientKeyFromRequest(req, "rag-api"), 90, 60_000);
  if (!rl.allowed) {
    return Response.json(
      { error: "Rate limit exceeded. Please pause briefly before sending more requests." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } },
    );
  }

  let body: RagApiRequest;
  try {
    body = (await req.json()) as RagApiRequest;
  } catch {
    return Response.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || !body.action) {
    return Response.json({ error: "Missing required field: action." }, { status: 400 });
  }

  const matchedSubject = body.subjectId
    ? allSyllabusSubjects.find((s) => s.id === body.subjectId)
    : undefined;
  const requestedLanguage = (body.teachingLanguage ?? body.language) as
    | TeachingLanguage
    | undefined;
  const studentPrefLang: TeachingLanguage | undefined =
    body.contentLanguage === "Telugu"
      ? "te"
      : body.contentLanguage === "Hindi"
        ? "hi"
        : body.contentLanguage === "English"
          ? "en"
          : undefined;

  const languageResolution = resolveLessonLanguage({
    subject: matchedSubject ?? { id: body.subjectId ?? "general" },
    uiLang: body.language === "te" ? "te" : "en",
    studentPreferredLang: studentPrefLang,
    explicitOverride: requestedLanguage,
  });
  const language: TeachingLanguage = languageResolution.activeLang;

  const langPromptInstruction =
    language === "te"
      ? "Write 100% in natural, clear Telugu script (తెలుగు). Use familiar everyday Telugu examples. Do NOT paste English sentences or mix English explanations."
      : language === "hi"
        ? "Write 100% in natural, clear Hindi Devanagari script (हिन्दी). Use familiar everyday Indian examples. Do NOT mix English explanations."
        : "Write in warm, clear, age-appropriate English. Explain why and how concepts work using relatable analogies instead of reciting textbook paragraphs.";

  let dbCustomChunks: RagChunk[] = [];
  try {
    dbCustomChunks = listCustomRagChunksDb();
  } catch {
    dbCustomChunks = [];
  }
  const reqCustomChunks: RagChunk[] = Array.isArray(body.customChunks) ? body.customChunks : [];
  const allChunks: RagChunk[] = [...getAllSyllabusChunks(), ...dbCustomChunks, ...reqCustomChunks];

  if (body.action === "search") {
    const retrieved = retrieveChunks(body.question ?? "", allChunks, {
      classGrade: body.classGrade,
      subjectId: body.subjectId || undefined,
      lessonId: body.lessonId || undefined,
      topicId: body.topicId || undefined,
      topK: 8,
    });
    const reranked = await rerankWithGpuIfOnline(body.question ?? "", retrieved);
    return Response.json({ chunks: reranked.chunks, gpuAccelerated: reranked.usedGpu });
  }

  if (body.action === "ask") {
    const question = body.question?.trim() ?? "";
    if (!question) {
      return Response.json(
        { error: "A question is required for action 'ask'." },
        { status: 400 },
      );
    }

    const { topic } =
      body.subjectId && body.lessonId
        ? findLessonAndTopic(body.subjectId, body.lessonId, body.topicId)
        : {};

    const baseRetrieved = retrieveChunks(question, allChunks, {
      classGrade: body.classGrade,
      subjectId: body.subjectId || undefined,
      lessonId: body.lessonId || undefined,
      topicId: body.topicId || undefined,
      topK: 5,
    });
    const reranked = await rerankWithGpuIfOnline(question, baseRetrieved);
    const retrieved = reranked.chunks;

    const fallback: RagAskResponse = {
      ...synthesizeDoubtAnswer(
        question,
        retrieved,
        topic?.title[language === "te" ? "te" : "en"] ?? topic?.title.en,
        language,
        topic,
      ),
      contentSource: "pregenerated",
      cacheHit: false,
    };

    // 1) Local-first: FAISS textbook retrieval + local LLM (Ollama) on the RTX 3060. No cloud call.
    const local = await askLocalTutor({
      question,
      lang: language,
      classGrade: body.classGrade,
      subjectId: body.subjectId,
      topicTitle: topic?.title.en,
    });
    if (local && validateLanguagePurity(local.answer, language).isValid) {
      const localTutor: RagAskResponse["localTutor"] = {
        mode: local.mode,
        grounded: local.grounded,
        model: local.model,
        sources: local.sources.map((s) => ({ source: s.source, page: s.page, score: s.score, excerpt: s.excerpt })),
      };
      // Generated or safety-screened answers are final. Extractive / not-found mean the local LLM is
      // offline: keep the textbook passage as the fallback and still let an optional provider try.
      if (local.mode === "llm" || local.mode === "llm-ungrounded" || local.mode === "safety") {
        safeLogUsage({
          action: "ask",
          topicId: body.topicId,
          language,
          provider: local.model ? `local:${local.model}` : "local-safety",
          cacheHit: false,
          gpuAccelerated: true,
          latencyMs: performance.now() - tStart,
          estimatedTokens: 0,
          estimatedCostUsd: 0,
        });
        return Response.json({
          question,
          answer: local.answer,
          teachingLanguage: language,
          mode: "local-rag",
          contentSource: "live-ai",
          cacheHit: false,
          retrievedChunks: retrieved,
          localTutor,
        } satisfies RagAskResponse);
      }
      if (local.mode === "extractive") {
        fallback.answer = local.answer;
        fallback.mode = "local-rag";
        fallback.localTutor = localTutor;
      }
    }

    const llmOutcome = await callLlmJsonWithMeta<{ answer?: string }>(
      `You are Teacher Lakshmi, a warm, patient school tutor for Class ${body.classGrade ?? 1}. Answer the student's question step by step using a creative, out-of-the-box everyday childhood analogy from daily Indian life (kitchen cooking, boiling tea, rain drops, cricket, sharing dosa/pizza, bicycles, toys). Do NOT blindly recite textbook definitions. ${langPromptInstruction} Return valid JSON: { "answer": "..." }.`,
      `Student Question: ${question}\n\nRetrieved Syllabus Context:\n${buildContextPrompt(retrieved)}`,
    );

    if (
      llmOutcome.data?.answer &&
      typeof llmOutcome.data.answer === "string" &&
      llmOutcome.data.answer.trim() &&
      validateLanguagePurity(llmOutcome.data.answer, language).isValid
    ) {
      const enhanced: RagAskResponse = {
        question,
        answer: llmOutcome.data.answer.trim(),
        teachingLanguage: language,
        mode: "llm",
        contentSource: "live-ai",
        cacheHit: false,
        retrievedChunks: retrieved,
      };
      safeLogUsage({
        action: "ask",
        topicId: body.topicId,
        language,
        provider: llmOutcome.provider,
        cacheHit: false,
        gpuAccelerated: reranked.usedGpu,
        latencyMs: performance.now() - tStart,
        estimatedTokens: llmOutcome.estimatedTokens,
        estimatedCostUsd: llmOutcome.estimatedCostUsd,
      });
      return Response.json(enhanced);
    }

    const isGpuOnline = reranked.usedGpu || (await probeGpuService());
    if (isGpuOnline) {
      fallback.mode = "gpu-accelerated";
    }
    safeLogUsage({
      action: "ask",
      topicId: body.topicId,
      language,
      provider: isGpuOnline ? "gpu-rag-engine" : "curriculum-rag",
      cacheHit: false,
      gpuAccelerated: isGpuOnline,
      latencyMs: performance.now() - tStart,
      estimatedTokens: 0,
      estimatedCostUsd: 0,
    });
    return Response.json(fallback);
  }

  if (body.action === "explain" || body.action === "assignment") {
    if (!body.subjectId || !body.lessonId || !body.topicId) {
      return Response.json(
        { error: "subjectId, lessonId, and topicId are required." },
        { status: 400 },
      );
    }

    const { subject, lesson, topic } = findLessonAndTopic(
      body.subjectId,
      body.lessonId,
      body.topicId,
    );

    if (!subject || !lesson || !topic) {
      return Response.json(
        { error: "Requested subject, lesson, or topic was not found." },
        { status: 404 },
      );
    }

    const topicLang = resolveLessonLanguage({
      subject,
      uiLang: body.language === "te" ? "te" : "en",
      studentPreferredLang: studentPrefLang,
      explicitOverride: requestedLanguage,
    }).activeLang;

    const cacheKey = `${body.action}:${topic.id}:${topicLang}:v2`;
    if (dbCustomChunks.length === 0 && reqCustomChunks.length === 0) {
      try {
        const cached = getCachedLessonResponseDb(cacheKey);
        if (cached) {
          const parsed = JSON.parse(cached.payloadJson) as Record<string, unknown>;
          safeLogUsage({
            action: body.action,
            topicId: topic.id,
            language: topicLang,
            provider: "sqlite-cache",
            cacheHit: true,
            gpuAccelerated: false,
            latencyMs: performance.now() - tStart,
            estimatedTokens: 0,
            estimatedCostUsd: 0,
          });
          return Response.json({
            ...parsed,
            cacheHit: true,
            contentSource: (parsed.contentSource ?? cached.sourceMode) as ContentSourceMode,
          });
        }
      } catch {
        // Proceed cleanly without cache on parse error
      }
    }

    const topicLangInstruction =
      topicLang === "te"
        ? "Write 100% in natural Telugu script (తెలుగు). Never copy English sentences or English prose."
        : topicLang === "hi"
          ? "Write 100% in natural Hindi Devanagari script (हिन्दी). Never copy English sentences."
          : "Explain conceptually in simple, warm, age-appropriate English (never recite raw textbook prose verbatim).";

    const query = `${topic.title.en} ${topic.concepts.join(" ")} ${topic.summary.en}`;
    const retrieved = retrieveChunks(query, allChunks, {
      classGrade: body.classGrade ?? subject.classGrade,
      subjectId: subject.id,
      lessonId: lesson.id,
      topicId: topic.id,
      topK: 5,
    });

    if (body.action === "explain") {
      const basePlan: RagTeacherResponse = {
        ...synthesizeTeacherExplanation(topic, subject, lesson, retrieved, topicLang),
        contentSource: "pregenerated",
        cacheHit: false,
      };

      // Check for teacher-reviewed / admin-approved content record in SQLite
      let approvedOverride = null;
      try {
        approvedOverride = listLessonContentsDb({
          reviewStatus: "approved",
          subjectId: subject.id,
        }).find(
          (row) => row.topicId === topic.id && row.teachingLanguage === topicLang,
        );
      } catch {
        approvedOverride = null;
      }

      if (approvedOverride && approvedOverride.steps.length > 0) {
        basePlan.segments = approvedOverride.steps.map((step) => ({
          id: step.id,
          stage: step.stage,
          title: step.conceptTitle,
          spokenText: step.spokenNarration,
          boardTitle: approvedOverride.title || step.conceptTitle,
          boardBullets: step.keywords.length > 0 ? step.keywords : [step.explanationText],
          whiteboardLines: step.whiteboardLines,
          highlightTerm: step.highlightTerm,
        }));
        if (basePlan.studyNotes && approvedOverride.learningObjective) {
          basePlan.studyNotes = {
            ...basePlan.studyNotes,
            definition: approvedOverride.learningObjective,
          };
        }
        basePlan.contentSource = "admin-authored";
      }

      const llmOutcome = await callLlmJsonWithMeta<{
        segments?: unknown;
        suggestedQuestions?: unknown;
      }>(
        `You are Vidya Ma'am, a human-style visual concept teacher for Class ${subject.classGrade}. Teach intuitively—hook with a curiosity question, explain WHY and HOW step by step, connect to everyday life, and recap—NEVER recite the textbook narrative verbatim. Return JSON with "segments" (array of 4 objects with stage in ["welcome","concept","example","summary"], id, title, spokenText, boardTitle, boardBullets string[], optional highlightTerm) and "suggestedQuestions" (array of 3 strings). ${topicLangInstruction}`,
        `Topic: ${topic.title.en}\nSummary: ${topic.summary.en}\nKey Concepts: ${topic.concepts.join(", ")}\nKey Points: ${topic.keyPoints.map((k) => (topicLang === "te" ? k.te : k.en)).join("; ")}\nRetrieved Context:\n${buildContextPrompt(retrieved)}`,
      );

      const llmSegmentsPure =
        llmOutcome.data &&
        isValidSegments(llmOutcome.data.segments) &&
        llmOutcome.data.segments.every(
          (seg) => validateLanguagePurity(seg.spokenText, topicLang).isValid,
        );

      if (llmOutcome.data && isValidSegments(llmOutcome.data.segments) && llmSegmentsPure) {
        const suggested =
          Array.isArray(llmOutcome.data.suggestedQuestions) &&
          llmOutcome.data.suggestedQuestions.length >= 1 &&
          llmOutcome.data.suggestedQuestions.every(
            (q) =>
              typeof q === "string" && validateLanguagePurity(q, topicLang).isValid,
          )
            ? (llmOutcome.data.suggestedQuestions as string[]).slice(0, 3)
            : basePlan.suggestedQuestions;

        const mergedSegments = llmOutcome.data.segments.map((seg, idx) => ({
          ...seg,
          whiteboardLines:
            seg.whiteboardLines && seg.whiteboardLines.length > 0
              ? seg.whiteboardLines
              : basePlan.segments[idx]?.whiteboardLines,
        }));

        const enhanced: RagTeacherResponse = {
          ...basePlan,
          mode: "llm",
          contentSource: "live-ai",
          teachingLanguage: topicLang,
          segments: mergedSegments,
          suggestedQuestions: suggested,
        };

        try {
          setCachedLessonResponseDb({
            cacheKey,
            action: "explain",
            topicId: topic.id,
            language: topicLang,
            payloadJson: JSON.stringify(enhanced),
            sourceMode: "live-ai",
          });
        } catch {
          // Non-fatal
        }

        safeLogUsage({
          action: "explain",
          topicId: topic.id,
          language: topicLang,
          provider: llmOutcome.provider,
          cacheHit: false,
          gpuAccelerated: false,
          latencyMs: performance.now() - tStart,
          estimatedTokens: llmOutcome.estimatedTokens,
          estimatedCostUsd: llmOutcome.estimatedCostUsd,
        });
        return Response.json(enhanced);
      }

      const isGpuOnline = await probeGpuService();
      if (isGpuOnline) {
        basePlan.mode = "gpu-accelerated";
      }

      try {
        setCachedLessonResponseDb({
          cacheKey,
          action: "explain",
          topicId: topic.id,
          language: topicLang,
          payloadJson: JSON.stringify(basePlan),
          sourceMode: basePlan.contentSource ?? "pregenerated",
          ttlMs: 1000 * 60 * 60 * 2,
        });
      } catch {
        // Non-fatal
      }

      safeLogUsage({
        action: "explain",
        topicId: topic.id,
        language: topicLang,
        provider: isGpuOnline ? "gpu-rag-engine" : "curriculum-rag",
        cacheHit: false,
        gpuAccelerated: isGpuOnline,
        latencyMs: performance.now() - tStart,
        estimatedTokens: 0,
        estimatedCostUsd: 0,
      });
      return Response.json(basePlan);
    }

    // body.action === "assignment"
    const fallback: RagAssignment = generateTopicAssignment(
      topic,
      subject,
      lesson,
      retrieved,
      topicLang,
    );

    const llmOutcome = await callLlmJsonWithMeta<{ questions?: unknown }>(
      `You are an assessment writer for Class ${subject.classGrade}. Grounded in the concept ideas (not verbatim English quotes when another medium is active), generate JSON { "questions": [...] } with 4 multiple-choice questions (id, question, 4 unique options, correctIndex 0..3, explanation, sourceCitation). ${topicLangInstruction}`,
      `Topic: ${topic.title.en}\nSummary: ${topic.summary.en}\nKey Points: ${topic.keyPoints.map((k) => (topicLang === "te" ? k.te : k.en)).join("; ")}\nExamples: ${topic.examples.map((e) => (topicLang === "te" ? e.te : e.en)).join("; ")}`,
    );

    if (
      llmOutcome.data &&
      isValidAssignmentQuestions(llmOutcome.data.questions) &&
      llmOutcome.data.questions.every(
        (q) => validateLanguagePurity(q.question, topicLang).isValid,
      )
    ) {
      const enhanced: RagAssignment = {
        ...fallback,
        questions: llmOutcome.data.questions,
      };
      try {
        setCachedLessonResponseDb({
          cacheKey,
          action: "assignment",
          topicId: topic.id,
          language: topicLang,
          payloadJson: JSON.stringify(enhanced),
          sourceMode: "live-ai",
        });
      } catch {
        // Non-fatal
      }
      safeLogUsage({
        action: "assignment",
        topicId: topic.id,
        language: topicLang,
        provider: llmOutcome.provider,
        cacheHit: false,
        gpuAccelerated: false,
        latencyMs: performance.now() - tStart,
        estimatedTokens: llmOutcome.estimatedTokens,
        estimatedCostUsd: llmOutcome.estimatedCostUsd,
      });
      return Response.json(enhanced);
    }

    safeLogUsage({
      action: "assignment",
      topicId: topic.id,
      language: topicLang,
      provider: "curriculum-rag",
      cacheHit: false,
      gpuAccelerated: false,
      latencyMs: performance.now() - tStart,
      estimatedTokens: 0,
      estimatedCostUsd: 0,
    });
    return Response.json(fallback);
  }

  return Response.json(
    { error: `Unsupported action: ${String(body.action)}` },
    { status: 400 },
  );
}
