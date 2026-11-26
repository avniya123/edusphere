import {
  buildConceptTeachingSteps,
  buildSegmentsFromSteps,
  extractHindiPhrase,
  synthesizeNativeDoubtAnswer,
} from "@/lib/concept-teacher-engine";
import { detectVisualTheme, getThemeHotspots } from "@/lib/visual-lesson-builder";
import type { Localized, TeachingLanguage } from "@/types";
import type {
  ClassGrade,
  RagAskResponse,
  RagAssignment,
  RagAssignmentQuestion,
  RagChunk,
  RagTeacherResponse,
  RetrievedChunk,
  SyllabusLesson,
  SyllabusSubject,
  SyllabusTopic,
  TopicStudyNotes,
  WhiteboardLine,
} from "@/types/rag";

const STOP_WORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "have",
  "has",
  "had",
  "do",
  "does",
  "did",
  "will",
  "would",
  "could",
  "should",
  "may",
  "might",
  "must",
  "can",
  "of",
  "in",
  "to",
  "for",
  "with",
  "on",
  "at",
  "from",
  "by",
  "about",
  "as",
  "into",
  "like",
  "through",
  "after",
  "over",
  "between",
  "out",
  "against",
  "during",
  "without",
  "before",
  "under",
  "around",
  "among",
  "and",
  "but",
  "if",
  "or",
  "because",
  "until",
  "while",
  "that",
  "which",
  "who",
  "whom",
  "this",
  "these",
  "those",
  "what",
  "where",
  "when",
  "why",
  "how",
  "all",
  "any",
  "both",
  "each",
  "few",
  "more",
  "most",
  "other",
  "some",
  "such",
  "no",
  "nor",
  "not",
  "only",
  "own",
  "same",
  "so",
  "than",
  "too",
  "very",
  "just",
  "also",
  "we",
  "you",
  "they",
  "he",
  "she",
  "it",
  "i",
  "me",
  "my",
  "our",
  "your",
  "their",
  "its",
  "tell",
  "explain",
  "please",
  "mean",
  "means",
]);

function stemToken(token: string): string {
  if (token.length <= 3) return token;
  if (token.endsWith("ies") && token.length > 4) return `${token.slice(0, -3)}y`;
  if (token.endsWith("ing") && token.length > 5) return token.slice(0, -3);
  if (token.endsWith("ed") && token.length > 4) return token.slice(0, -2);
  if (token.endsWith("es") && token.length > 4) return token.slice(0, -2);
  if (token.endsWith("s") && !token.endsWith("ss") && token.length > 3) return token.slice(0, -1);
  return token;
}

/**
 * Lowercases text, strips punctuation, and filters out common English stop words.
 */
export function tokenize(text: string): string[] {
  if (!text) return [];
  const cleaned = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  return cleaned
    .split(/\s+/)
    .filter((token) => {
      if (!token) return false;
      if (STOP_WORDS.has(token)) return false;
      return token.length >= 2 || /^\d$/.test(token);
    });
}

export function formatChunkCitation(chunk: RagChunk): string {
  const base = `Class ${chunk.classGrade} ${chunk.subjectName} • Lesson ${chunk.lessonOrder}: ${chunk.lessonTitle} • Topic ${chunk.topicOrder}`;
  return chunk.isCustom ? `${base} • Teacher Note` : base;
}

export interface RetrieveChunksOptions {
  classGrade?: ClassGrade;
  subjectId?: string;
  lessonId?: string;
  topicId?: string;
  topK?: number;
}

interface IndexedChunk {
  chunk: RagChunk;
  tokens: string[];
  tf: Map<string, number>;
  stemTf: Map<string, number>;
  searchableLower: string;
  keywordsLower: string;
  topicTitleLower: string;
  keyPointsLower: string;
}

/**
 * Retrieves the highest-ranked syllabus & custom knowledge chunks using
 * BM25 + TF-IDF weighting, concept/phrase boosts, and curriculum affinity.
 */
const indexedChunkCache = new WeakMap<RagChunk, IndexedChunk>();

export function retrieveChunks(
  query: string,
  allChunks: RagChunk[],
  options: RetrieveChunksOptions = {},
): RetrievedChunk[] {
  if (allChunks.length === 0) return [];
  const topK = options.topK ?? 5;

  // RAM & Performance Optimization:
  // When querying a specific subject, lesson, or class, narrow candidate chunks first.
  // This reduces memory allocations and BM25 token matrices from 3000+ items to ~20-60 items (98% reduction).
  let candidateChunks = allChunks;
  if (options.subjectId || options.lessonId || options.classGrade) {
    const filtered = allChunks.filter((chunk) => {
      if (chunk.isCustom) return true;
      if (options.subjectId && chunk.subjectId === options.subjectId) return true;
      if (options.lessonId && chunk.lessonId === options.lessonId) return true;
      if (options.classGrade && chunk.classGrade === options.classGrade) return true;
      return false;
    });
    if (filtered.length >= Math.min(3, allChunks.length)) {
      candidateChunks = filtered;
    }
  }

  const docs: IndexedChunk[] = candidateChunks.map((chunk) => {
    const cached = indexedChunkCache.get(chunk);
    if (cached) return cached;

    const searchable = [
      chunk.topicTitle,
      chunk.lessonTitle,
      chunk.subjectName,
      chunk.keywords.join(" "),
      chunk.keyPoints.join(" "),
      chunk.examples.join(" "),
      chunk.text,
    ].join(" ");
    const tokens = tokenize(searchable);
    const tf = new Map<string, number>();
    const stemTf = new Map<string, number>();
    for (const t of tokens) {
      tf.set(t, (tf.get(t) ?? 0) + 1);
      const s = stemToken(t);
      stemTf.set(s, (stemTf.get(s) ?? 0) + 1);
    }
    const indexed: IndexedChunk = {
      chunk,
      tokens,
      tf,
      stemTf,
      searchableLower: searchable.toLowerCase(),
      keywordsLower: chunk.keywords.join(" ").toLowerCase(),
      topicTitleLower: chunk.topicTitle.toLowerCase(),
      keyPointsLower: chunk.keyPoints.join(" ").toLowerCase(),
    };
    indexedChunkCache.set(chunk, indexed);
    return indexed;
  });

  const N = docs.length;
  const avgDocLen =
    docs.reduce((sum, d) => sum + d.tokens.length, 0) / Math.max(1, N);

  const dfMap = new Map<string, number>();
  const stemDfMap = new Map<string, number>();
  for (const doc of docs) {
    for (const term of doc.tf.keys()) {
      dfMap.set(term, (dfMap.get(term) ?? 0) + 1);
    }
    for (const stem of doc.stemTf.keys()) {
      stemDfMap.set(stem, (stemDfMap.get(stem) ?? 0) + 1);
    }
  }

  const queryTokens = tokenize(query);
  const uniqueQueryTokens = Array.from(new Set(queryTokens));
  const normalizedQuery = query.trim().toLowerCase().replace(/\s+/g, " ");

  const bigrams: string[] = [];
  for (let i = 0; i < queryTokens.length - 1; i++) {
    bigrams.push(`${queryTokens[i]} ${queryTokens[i + 1]}`);
  }

  const k1 = 1.5;
  const b = 0.75;

  const scored = docs.map((doc) => {
    let lexicalScore = 0;
    const matchedSet = new Set<string>();
    const docLen = Math.max(1, doc.tokens.length);

    for (const qTerm of uniqueQueryTokens) {
      const exactTf = doc.tf.get(qTerm) ?? 0;
      const qStem = stemToken(qTerm);
      const fuzzyTf = exactTf > 0 ? 0 : (doc.stemTf.get(qStem) ?? 0) * 0.65;
      const freq = exactTf > 0 ? exactTf : fuzzyTf;

      if (freq > 0) {
        matchedSet.add(qTerm);
        const df = exactTf > 0 ? (dfMap.get(qTerm) ?? 0) : (stemDfMap.get(qStem) ?? 0);
        const idf = Math.log((N - df + 0.5) / (df + 0.5) + 1);
        const bm25 =
          idf * ((freq * (k1 + 1)) / (freq + k1 * (1 - b + b * (docLen / avgDocLen))));
        lexicalScore += bm25;

        if (doc.keywordsLower.includes(qTerm) || doc.keywordsLower.includes(qStem)) {
          lexicalScore += 1.8 * idf;
        }
        if (doc.topicTitleLower.includes(qTerm) || doc.topicTitleLower.includes(qStem)) {
          lexicalScore += 1.5 * idf;
        }
        if (doc.keyPointsLower.includes(qTerm)) {
          lexicalScore += 0.9 * idf;
        }
      }
    }

    if (normalizedQuery.length >= 4 && doc.searchableLower.includes(normalizedQuery)) {
      lexicalScore += 3.0;
    }
    for (const bg of bigrams) {
      if (doc.searchableLower.includes(bg)) {
        lexicalScore += 1.2;
      }
    }

    let affinityScore = 0;
    if (options.topicId && doc.chunk.topicId === options.topicId) {
      affinityScore += 4.5;
      if (doc.chunk.isCustom) affinityScore += 1.5;
    }
    if (options.lessonId && doc.chunk.lessonId === options.lessonId) {
      affinityScore += 2.0;
    }
    if (options.subjectId && doc.chunk.subjectId === options.subjectId) {
      affinityScore += 1.2;
    }
    if (options.classGrade && doc.chunk.classGrade === options.classGrade) {
      affinityScore += 0.8;
    }

    return {
      chunk: doc.chunk,
      lexicalScore,
      affinityScore,
      totalScore: lexicalScore + affinityScore,
      matchedTerms: Array.from(matchedSet),
    };
  });

  const lexicalMatches = scored.filter((item) => item.lexicalScore > 0);
  const pool =
    lexicalMatches.length > 0
      ? lexicalMatches
      : scored.filter((item) => item.affinityScore > 0);

  if (pool.length === 0) return [];

  pool.sort((a, b) => b.totalScore - a.totalScore);
  const topSlice = pool.slice(0, topK);
  const maxTotal = Math.max(0.001, topSlice[0].totalScore);
  const queryLen = Math.max(1, uniqueQueryTokens.length);

  return topSlice.map((item, idx) => {
    let confidence: number;
    if (item.lexicalScore <= 0) {
      confidence = Math.max(0.55, 0.72 - idx * 0.04);
    } else {
      const coverage = Math.min(1, item.matchedTerms.length / queryLen);
      const relative = item.totalScore / maxTotal;
      confidence = 0.55 + 0.44 * (0.62 * relative + 0.38 * coverage);
    }
    const clamped = Math.min(0.99, Math.max(0.55, Number(confidence.toFixed(2))));

    return {
      chunk: item.chunk,
      score: clamped,
      matchedTerms: item.matchedTerms,
      citation: formatChunkCitation(item.chunk),
    };
  });
}

/* -------------------------------------------------------------------------- */
/*  Virtual Teacher Explanation Synthesizer                                   */
/* -------------------------------------------------------------------------- */

function stripEnglishAnnotationsTe(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const cleaned = raw
    .replace(/\([^)]*[A-Za-z][^)]*\)/g, "")
    .replace(/[A-Za-z]{2,}(?:\s+[A-Za-z0-9.,:-]+)*/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return /[\u0C00-\u0C7F]/.test(cleaned) ? cleaned : fallback;
}

function pickText(loc: Localized, lang: TeachingLanguage, fallback = ""): string {
  if (lang === "te") return stripEnglishAnnotationsTe(loc.te, loc.te || fallback || loc.en);
  if (lang === "hi") {
    if (loc.hi && /[\u0900-\u097F]/.test(loc.hi)) return loc.hi;
    return extractHindiPhrase(loc.en, fallback || "हिन्दी पाठ्यांश");
  }
  return loc.en;
}

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 15);
}

function isMathOrScienceSubject(subjectId: string): "math" | "science" | "other" {
  if (subjectId.includes("math") || subjectId.includes("physics")) return subjectId.includes("physics") ? "science" : "math";
  if (subjectId.includes("science") || subjectId.includes("evs")) return "science";
  return "other";
}

function extractFormulasAndEquations(
  topic: SyllabusTopic,
  subject: SyllabusSubject,
  language: TeachingLanguage,
): { label: string; expression: string; meaning?: string }[] {
  const combined = [
    topic.title.en,
    topic.summary.en,
    topic.ragContent,
    ...topic.keyPoints.map((k) => k.en),
    ...topic.examples.map((e) => e.en),
  ].join(" ");
  const lower = combined.toLowerCase();
  const domain = isMathOrScienceSubject(subject.id);
  const found: { label: string; expression: string; meaning?: string }[] = [];
  const seen = new Set<string>();

  const pushUnique = (label: string, expression: string, meaning?: string) => {
    const key = expression.trim().toLowerCase();
    if (!key || seen.has(key)) return;
    seen.add(key);
    found.push({ label, expression: expression.trim(), meaning });
  };

  // Extract explicit equations/expressions present in the syllabus text
  const sentences = splitSentences(combined);
  for (const s of sentences) {
    if (/[=×÷→±≤≥]|H₂O|CO₂|O₂|°C|cm²|m²/.test(s)) {
      // Pull concise segment around the equation
      const eqMatch = s.match(
        /([A-Za-z0-9₂₃₆()²³°%/.,+\-−×÷\s]{3,45}[=→][A-Za-z0-9₂₃₆()²³°%/.,+\-−×÷\s]{2,45})/,
      );
      if (eqMatch) {
        pushUnique(
          domain === "science" ? "Scientific Relation" : "Formula / Equation",
          eqMatch[1].trim(),
          s,
        );
      }
    }
  }

  // Domain-grounded Telangana SCERT equations/formulas for key Math & Science topics
  if (lower.includes("photosynthesis") || lower.includes("chlorophyll") || (lower.includes("leaf") && lower.includes("sunlight"))) {
    pushUnique(
      "Chemical Equation (Photosynthesis)",
      "6CO₂ + 6H₂O + Sunlight  →  C₆H₁₂O₆ (Glucose) + 6O₂ ↑",
      "Plants combine Carbon Dioxide & Water using Sunlight and Chlorophyll to make food and release Oxygen.",
    );
  }
  if (lower.includes("water cycle") || lower.includes("evaporation") || lower.includes("condensation")) {
    pushUnique(
      "Phase Transformation Cycle",
      "Liquid Water + Heat → Vapour (Evaporation) → Clouds (Condensation) → Rain (Precipitation)",
      "Heat from the Sun turns water into vapour; cooling high in the sky turns vapour back into water droplets.",
    );
  }
  if (lower.includes("circuit") || lower.includes("electric") || lower.includes("conductor")) {
    pushUnique(
      "Closed Electric Circuit Path",
      "Cell (+) ──▶ Switch (ON) ──▶ Bulb Filament (Glows) ──▶ Cell (−)",
      "Current flows only when the loop is closed with conductors like copper.",
    );
  }
  if (lower.includes("magnet") || lower.includes("pole")) {
    pushUnique(
      "Magnetic Pole Law",
      "N ↔ S : Attract (Unlike poles)   |   N ⇄ N , S ⇄ S : Repel (Like poles)",
      "Every magnet always has two inseparable poles: North (N) and South (S).",
    );
  }
  if (lower.includes("shadow") || lower.includes("pinhole") || lower.includes("reflection")) {
    pushUnique(
      "Shadow & Light Rule",
      "Light Source + Opaque Object + Screen  ⇒  Dark Shadow (Inverted image in Pinhole)",
      "Light travels in straight lines (rectilinear propagation).",
    );
  }
  if (lower.includes("perimeter") || lower.includes("area")) {
    pushUnique(
      "Rectangle & Square Formulas",
      "Perimeter = 2 × (l + b)   |   Area = l × b   (Square: P = 4s, A = s²)",
      "Perimeter measures the outer boundary; Area measures the inner surface covered.",
    );
  }
  if (lower.includes("fraction") || lower.includes("decimal")) {
    pushUnique(
      "Fraction & Decimal Form",
      "Fraction = Numerator / Denominator   (e.g., 3/4 = 0.75, 1/2 = 0.5)",
      "Equal parts of a whole; equivalent fractions multiply/divide top & bottom by the same number.",
    );
  }
  if (lower.includes("ratio") || lower.includes("proportion") || lower.includes("percent")) {
    pushUnique(
      "Ratio & Proportion",
      "Ratio = a : b = a / b   |   Proportion: a : b :: c : d  ⇒  a × d = b × c",
      "Always compare two quantities in the exact same unit.",
    );
  }
  if (lower.includes("algebra") || lower.includes("variable") || lower.includes("equation")) {
    pushUnique(
      "Algebraic Balance Rule",
      "x + a = b  ⇒  x = b − a   |   a × x = b  ⇒  x = b ÷ a",
      "Whatever operation you apply to the Left-Hand Side (LHS), apply to the Right-Hand Side (RHS).",
    );
  }
  if (lower.includes("integer") || lower.includes("number line")) {
    pushUnique(
      "Integer Sign & Order Rule",
      "… −3 < −2 < −1 < 0 < +1 < +2 < +3 …   |   (+) × (−) = (−)",
      "Moving right on the number line increases value; moving left decreases value.",
    );
  }
  if (lower.includes("addition") || lower.includes("place value") || lower.includes("1000")) {
    pushUnique(
      "Place Value Decomposition",
      "10 Ones = 1 Ten (10)  |  10 Tens = 1 Hundred (100)  |  10 Hundreds = 1 Thousand (1000)",
      "Always align Ones, Tens, and Hundreds columns before adding or subtracting.",
    );
  }
  if (lower.includes("multiplication") || lower.includes("division")) {
    pushUnique(
      "Inverse Operations",
      "Dividend = (Divisor × Quotient) + Remainder   |   a × b = Repeated Addition",
      "Multiplication and division undo each other.",
    );
  }
  if (lower.includes("angle") || lower.includes("triangle") || lower.includes("polygon")) {
    pushUnique(
      "Angle Classification",
      "Acute (< 90°)  |  Right (= 90°)  |  Obtuse (90°–180°)  |  Straight (= 180°)",
      "Measured in degrees (°) using a protractor from the vertex.",
    );
  }

  if (found.length === 0) {
    const firstKp = pickText(topic.keyPoints[0] ?? topic.summary, language);
    pushUnique(
      domain === "science" ? "Core Scientific Principle" : domain === "math" ? "Core Rule" : "Core Takeaway",
      topic.concepts.slice(0, 3).join("  →  ") || pickText(topic.title, language),
      firstKp,
    );
  }

  return found.slice(0, 3);
}

function buildStudyNotesAndWhiteboard(
  topic: SyllabusTopic,
  subject: SyllabusSubject,
  lesson: SyllabusLesson,
  retrieved: RetrievedChunk[],
  language: TeachingLanguage,
): {
  studyNotes: TopicStudyNotes;
  welcomeLines: WhiteboardLine[];
  conceptLines: WhiteboardLine[];
  exampleLines: WhiteboardLine[];
  summaryLines: WhiteboardLine[];
} {
  const topicTitle = pickText(topic.title, language, language === "hi" ? "आज का पाठ" : "");
  const topicSummary = pickText(
    topic.summary,
    language,
    language === "hi" ? "पाठ के मुख्य विचार और दैनिक उदाहरण समझें।" : "",
  );
  const localizedKeyPoints = topic.keyPoints.map((kp, i) =>
    pickText(kp, language, language === "hi" ? `मुख्य बिंदु ${i + 1}` : ""),
  );
  const localizedExamples = topic.examples.map((ex, i) =>
    pickText(ex, language, language === "hi" ? `दैनिक जीवन का उदाहरण ${i + 1}` : ""),
  );
  const domain = isMathOrScienceSubject(subject.id);
  const formulas = language === "en" ? extractFormulasAndEquations(topic, subject, language) : [];
  const ragSentences = language === "en" ? splitSentences(topic.ragContent) : [];
  const customBullets =
    language === "en"
      ? retrieved
          .filter((r) => r.chunk.isCustom)
          .flatMap((r) => r.chunk.keyPoints)
          .slice(0, 2)
      : [];

  // Native-language concept-first Study Notes (NEVER paste English ragContent into te/hi notes)
  if (language === "te") {
    const studyNotes: TopicStudyNotes = {
      definition: topicSummary,
      howItWorks: [topicSummary, ...localizedKeyPoints].slice(0, 5),
      formulasOrEquations: formulas,
      stepByStepDerivation: [
        {
          stepNumber: 1,
          title: "ముందుగా గమనించండి",
          detail: topicSummary,
        },
        {
          stepNumber: 2,
          title: "ముఖ్య కారణం & భావన",
          detail: localizedKeyPoints[0] ?? topicSummary,
        },
        {
          stepNumber: 3,
          title: "నియమం / ముఖ్య అంశం",
          detail: localizedKeyPoints[1] ?? localizedKeyPoints[0] ?? topicSummary,
        },
        {
          stepNumber: 4,
          title: "నిత్యజీవిత ఉదాహరణ",
          detail: localizedExamples[0] ?? topicSummary,
        },
      ],
      examTips: [
        ...localizedKeyPoints.slice(0, 2),
        "ప్రతి భావాన్ని మీ స్వంత మాటల్లో మరియు ఉదాహరణతో కలిపి గుర్తుంచుకోండి.",
      ],
    };

    return {
      studyNotes,
      welcomeLines: [
        { kind: "heading", label: "పాఠ్యాంశం", text: topicTitle },
        { kind: "note", label: "లక్ష్యం", text: topicSummary },
      ],
      conceptLines: localizedKeyPoints.slice(0, 3).map((kp, i) => ({
        kind: "step" as const,
        label: `దశ ${i + 1}`,
        text: kp,
      })),
      exampleLines: localizedExamples.slice(0, 2).map((ex, i) => ({
        kind: "rule" as const,
        label: `ఉదాహరణ ${i + 1}`,
        text: ex,
      })),
      summaryLines: [
        { kind: "heading", label: "పునశ్చరణ", text: topicTitle },
        ...localizedKeyPoints.slice(0, 2).map((kp, i) => ({
          kind: "rule" as const,
          label: `ముఖ్య అంశం ${i + 1}`,
          text: kp,
        })),
      ],
    };
  }

  if (language === "hi") {
    const studyNotes: TopicStudyNotes = {
      definition: topicSummary,
      howItWorks: [topicSummary, ...localizedKeyPoints].slice(0, 5),
      formulasOrEquations: [],
      stepByStepDerivation: [
        {
          stepNumber: 1,
          title: "अवधारणा को समझें",
          detail: topicSummary,
        },
        {
          stepNumber: 2,
          title: "मुख्य कारण और नियम",
          detail: localizedKeyPoints[0] ?? topicSummary,
        },
        {
          stepNumber: 3,
          title: "अभ्यास और प्रयोग",
          detail: localizedKeyPoints[1] ?? topicSummary,
        },
        {
          stepNumber: 4,
          title: "दैनिक जीवन का उदाहरण",
          detail: localizedExamples[0] ?? topicSummary,
        },
      ],
      examTips: [
        "मात्राओं और शब्दों के सही उच्चारण का बोलकर अभ्यास करें।",
        "सीखे गए शब्दों का छोटे-छोटे सरल वाक्यों में प्रयोग करें।",
      ],
    };

    return {
      studyNotes,
      welcomeLines: [
        { kind: "heading", label: "विषय", text: topicTitle },
        { kind: "note", label: "सरल अर्थ", text: topicSummary },
      ],
      conceptLines: [
        { kind: "step", label: "कदम 1", text: localizedKeyPoints[0] ?? topicSummary },
        { kind: "step", label: "कदम 2", text: localizedKeyPoints[1] ?? topicSummary },
      ],
      exampleLines: [
        { kind: "rule", label: "उदाहरण", text: localizedExamples[0] ?? topicSummary },
      ],
      summaryLines: [
        { kind: "heading", label: "मुख्य निष्कर्ष", text: topicTitle },
        { kind: "rule", label: "याद रखें", text: topicSummary },
      ],
    };
  }

  // Step-by-step derivation / "How it came" flow (English conceptual synthesis)
  const stepByStepDerivation: TopicStudyNotes["stepByStepDerivation"] = [
    {
      stepNumber: 1,
      title: domain === "math" ? "Understand What Is Given" : domain === "science" ? "Observe the Phenomenon" : "Identify the Context",
      detail: topicSummary,
    },
    {
      stepNumber: 2,
      title: domain === "math" ? "Why the Rule Works" : domain === "science" ? "Cause & Mechanism" : "Core Idea",
      detail: localizedKeyPoints[0] ?? ragSentences[1] ?? topicSummary,
    },
    {
      stepNumber: 3,
      title: domain === "math" ? "Apply Formula / Method" : domain === "science" ? "Result / Equation" : "Key Pattern",
      detail:
        formulas[0]?.expression && formulas[0]?.meaning
          ? `${formulas[0].expression} — ${formulas[0].meaning}`
          : localizedKeyPoints[1] ?? ragSentences[2] ?? topicSummary,
    },
    {
      stepNumber: 4,
      title: "Verify with Example",
      detail: localizedExamples[0] ?? localizedKeyPoints[0] ?? topicSummary,
    },
  ];

  const studyNotes: TopicStudyNotes = {
    definition: topicSummary,
    howItWorks: [...localizedKeyPoints.slice(0, 3), ...ragSentences.slice(0, 2), ...customBullets].slice(0, 5),
    formulasOrEquations: formulas,
    stepByStepDerivation,
    examTips: [
      ...localizedKeyPoints.slice(0, 2),
      domain === "math"
        ? "Write each step clearly on paper and check units (cm, m, kg, °) at the end."
        : domain === "science"
          ? "Remember the exact cause-and-effect chain and draw neat labeled diagrams."
          : "Connect the main message with real-life examples from your surroundings.",
    ],
  };

  const welcomeLines: WhiteboardLine[] = [
    { kind: "heading", label: "Topic", text: `${lesson.order}.${topic.order}  ${topicTitle}` },
    { kind: "note", label: "Goal", text: topicSummary },
    ...topic.concepts.slice(0, 3).map((c, idx) => ({
      kind: "step" as const,
      label: `Concept ${idx + 1}`,
      text: c,
    })),
  ];

  const conceptLines: WhiteboardLine[] = [
    { kind: "heading", label: "How It Works", text: localizedKeyPoints[0] ?? topicSummary },
    ...formulas.slice(0, 2).map((f) => ({
      kind: (domain === "science" ? "chemical" : domain === "math" ? "equation" : "rule") as WhiteboardLine["kind"],
      label: f.label,
      text: f.expression,
    })),
    ...stepByStepDerivation.slice(1, 3).map((st) => ({
      kind: "step" as const,
      label: `Step ${st.stepNumber}: ${st.title}`,
      text: st.detail,
    })),
    ...localizedKeyPoints.slice(0, 2).map((kp) => ({
      kind: "rule" as const,
      label: "Key Point",
      text: kp,
    })),
  ];

  const exampleLines: WhiteboardLine[] = [
    { kind: "heading", label: "Worked Example", text: localizedExamples[0] ?? topicSummary },
    ...(localizedExamples[1]
      ? [{ kind: "step" as const, label: "Example 2", text: localizedExamples[1] }]
      : []),
    ...(formulas[0]
      ? [
          {
            kind: (domain === "science" ? "chemical" : "formula") as WhiteboardLine["kind"],
            label: "Applied Formula",
            text: formulas[0].expression,
          },
        ]
      : []),
    {
      kind: "note" as const,
      label: "Observation",
      text: localizedKeyPoints[1] ?? localizedKeyPoints[0] ?? topicSummary,
    },
  ];

  const summaryLines: WhiteboardLine[] = [
    { kind: "heading", label: "Quick Revision Board", text: topicTitle },
    ...(formulas[0]
      ? [
          {
            kind: (domain === "science" ? "chemical" : "formula") as WhiteboardLine["kind"],
            label: "Remember",
            text: formulas[0].expression,
          },
        ]
      : []),
    ...localizedKeyPoints.slice(0, 3).map((kp, idx) => ({
      kind: "rule" as const,
      label: `Rule ${idx + 1}`,
      text: kp,
    })),
  ];

  return { studyNotes, welcomeLines, conceptLines, exampleLines, summaryLines };
}

/**
 * Generates a concept-based Virtual Teacher explanation grounded in
 * the topic's SCERT concepts and custom chunks in the resolved instructional language.
 */
export function synthesizeTeacherExplanation(
  topic: SyllabusTopic,
  subject: SyllabusSubject,
  lesson: SyllabusLesson,
  retrieved: RetrievedChunk[],
  language: TeachingLanguage = "en",
): RagTeacherResponse {
  const subjectName = pickText(subject.name, language, language === "hi" ? "हिन्दी" : "");
  const lessonTitle = pickText(lesson.title, language, language === "hi" ? "पाठ" : "");
  const topicTitle = pickText(topic.title, language, language === "hi" ? "आज का पाठ" : "");
  const { studyNotes } = buildStudyNotesAndWhiteboard(
    topic,
    subject,
    lesson,
    retrieved,
    language,
  );
  const theme = detectVisualTheme(subject, lesson, topic);
  const hotspots = getThemeHotspots(theme, topic, language);
  const customChunks = retrieved.filter((r) => r.chunk.isCustom);

  const steps = buildConceptTeachingSteps({
    subject,
    lesson,
    topic,
    theme,
    classGrade: subject.classGrade,
    lang: language,
    hotspots: hotspots.map((h) => ({
      shortTitle: h.shortTitle,
      explanation: h.explanation,
      realLifeHint: h.realLifeHint,
    })),
    customChunks,
    formulas: studyNotes.formulasOrEquations,
  });

  const segments = buildSegmentsFromSteps(steps, topic.id);

  const c1 = steps[0]?.keywords[0] ?? topicTitle;
  const c2 = steps[1]?.keywords[0] ?? topicTitle;
  const suggestedQuestions =
    language === "te"
      ? [
          `${topicTitle} అంటే ఏమిటో సులభమైన ఉదాహరణతో వివరించగలరా?`,
          `${c1} మన నిత్యజీవితంలో ఎక్కడ కనిపిస్తుంది?`,
          `${c2} ఎందుకు ముఖ్యమైనదో మరోసారి చెబుతారా?`,
        ]
      : language === "hi"
        ? [
            `"${topicTitle}" को एक आसान दैनिक उदाहरण से समझा सकते हैं?`,
            `इस पाठ का मुख्य शब्द "${c1}" जीवन में कहाँ काम आता है?`,
            `"${c2}" को याद रखने का सबसे सरल तरीका क्या है?`,
          ]
        : [
            `Why does ${c1} work this way in real life?`,
            `Can you give another familiar example of ${topicTitle}?`,
            `What is the easiest way to avoid common mistakes in ${topicTitle}?`,
          ];

  return {
    topicId: topic.id,
    topicTitle,
    subjectName,
    lessonTitle,
    classGrade: subject.classGrade,
    teacherName:
      language === "te"
        ? "విద్య మామ్"
        : language === "hi"
          ? "विद्या मैम"
          : "Vidya Ma'am",
    teachingLanguage: language,
    mode: "rag-synthesizer",
    segments,
    studyNotes,
    retrievedChunks: retrieved,
    suggestedQuestions,
  };
}

/* -------------------------------------------------------------------------- */
/*  Doubt-Answering Synthesizer                                               */
/* -------------------------------------------------------------------------- */

/**
 * Crafts an encouraging, concept-first Virtual Teacher doubt answer in `en` | `te` | `hi`.
 */
export function synthesizeDoubtAnswer(
  question: string,
  retrieved: RetrievedChunk[],
  topicTitle?: string,
  language: TeachingLanguage = "en",
  topic?: SyllabusTopic,
): RagAskResponse {
  return synthesizeNativeDoubtAnswer({
    question,
    retrieved,
    topicTitle: topicTitle ?? "",
    topic,
    lang: language,
  });
}

/* -------------------------------------------------------------------------- */
/*  Topic Mini-Assignment Generator (4 Grounded MCQs)                         */
/* -------------------------------------------------------------------------- */

const DOMAIN_FALLBACK_DISTRACTORS: Record<TeachingLanguage, string[]> = {
  en: [
    "It occurs only in outer space where there is no air or gravity.",
    "It can only happen at temperatures above 500 degrees Celsius.",
    "It is an artificial process invented exclusively for factory machines.",
    "It stops working completely whenever sunlight is present.",
    "It requires multiplying every measurement by zero before comparing.",
    "It applies only to non-living metals and never to plants or animals.",
  ],
  te: [
    "ఇది కేవలం గాలి లేని అంతరిక్షంలో మాత్రమే జరుగుతుంది.",
    "దీనికి మన రోజువారీ జీవితంతో మరియు ప్రకృతితో ఎలాంటి సంబంధం లేదు.",
    "ఈ నియమం ప్రకారం ఏ మార్పూ లేకుండా అన్నీ ఒకేలా ఆగిపోతాయి.",
    "దీనిని కేవలం యంత్రాలు మాత్రమే ఉపయోగించగలవు.",
  ],
  hi: [
    "यह केवल किताब तक सीमित है और हमारे जीवन में कभी नहीं दिखता।",
    "इसे समझने के लिए बिना सोचे-समझे सब कुछ रट लेना चाहिए।",
    "यह केवल अंतरिक्ष या बहुत ऊँचे तापमान में ही संभव होता है।",
    "इसमें कारण और उदाहरण की कोई भूमिका नहीं होती।",
  ],
};

function deterministicHash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function buildUniqueOptions(
  correct: string,
  candidates: string[],
  seed: string,
  lang: TeachingLanguage = "en",
): { options: string[]; correctIndex: number } {
  const cleanCorrect = correct.trim();
  const seen = new Set<string>([cleanCorrect.toLowerCase()]);
  const distractors: string[] = [];

  for (const raw of [...candidates, ...DOMAIN_FALLBACK_DISTRACTORS[lang]]) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    distractors.push(trimmed);
    if (distractors.length === 3) break;
  }

  while (distractors.length < 3) {
    const fallback =
      lang === "te"
        ? `సంబంధం లేని అంశం ${distractors.length + 1}`
        : lang === "hi"
          ? `असंबंधित कथन ${distractors.length + 1}`
          : `Unrelated concept ${distractors.length + 1}`;
    if (!seen.has(fallback.toLowerCase())) {
      seen.add(fallback.toLowerCase());
      distractors.push(fallback);
    }
  }

  const combined = [cleanCorrect, ...distractors];
  const shift = deterministicHash(seed) % 4;
  const options = combined.map((_, idx) => combined[(idx + shift) % 4]);
  const correctIndex = options.indexOf(cleanCorrect);

  return { options, correctIndex };
}

function collectSiblingPools(
  topic: SyllabusTopic,
  subject: SyllabusSubject,
  retrieved: RetrievedChunk[],
  lang: TeachingLanguage,
) {
  const siblingKeyPoints: string[] = [];
  const siblingConcepts: string[] = [];
  const siblingExamples: string[] = [];

  for (const l of subject.lessons) {
    for (const t of l.topics) {
      if (t.id === topic.id) continue;
      if (lang === "te") {
        siblingKeyPoints.push(...t.keyPoints.map((kp) => pickText(kp, "te")).filter(Boolean));
        siblingExamples.push(...t.examples.map((ex) => pickText(ex, "te")).filter(Boolean));
        siblingConcepts.push(...t.title.te ? [pickText(t.title, "te")] : []);
      } else if (lang === "hi") {
        siblingKeyPoints.push(...t.keyPoints.map((kp) => extractHindiPhrase(kp.hi ?? kp.en, "")).filter(Boolean));
        siblingExamples.push(...t.examples.map((ex) => extractHindiPhrase(ex.hi ?? ex.en, "")).filter(Boolean));
        const hindiTitle = extractHindiPhrase(t.title.hi ?? t.title.en, "");
        if (hindiTitle) siblingConcepts.push(hindiTitle);
      } else {
        siblingKeyPoints.push(...t.keyPoints.map((kp) => kp.en));
        siblingConcepts.push(...t.concepts);
        siblingExamples.push(...t.examples.map((ex) => ex.en));
      }
    }
  }

  if (lang === "en") {
    for (const r of retrieved) {
      if (r.chunk.topicId === topic.id) continue;
      siblingKeyPoints.push(...r.chunk.keyPoints);
      siblingConcepts.push(...r.chunk.keywords);
      siblingExamples.push(...r.chunk.examples);
    }
  }

  return { siblingKeyPoints, siblingConcepts, siblingExamples };
}

/**
 * Generates a 4-question multiple-choice mini assignment grounded strictly
 * in the topic's syllabus content and localized cleanly in `en` | `te` | `hi`.
 */
export function generateTopicAssignment(
  topic: SyllabusTopic,
  subject: SyllabusSubject,
  lesson: SyllabusLesson,
  retrieved: RetrievedChunk[],
  language: TeachingLanguage = "en",
): RagAssignment {
  const tTitle = pickText(topic.title, language, language === "hi" ? "आज का पाठ" : "");
  const lTitle = pickText(lesson.title, language, language === "hi" ? "हिन्दी पाठ" : "");
  const sName = pickText(subject.name, language, language === "hi" ? "हिन्दी" : "");
  const tSummary = pickText(topic.summary, language, language === "hi" ? "यह पाठ हमारे दैनिक जीवन और भाषा को सरल ढंग से समझाता है।" : "");

  const baseCitation =
    language === "te"
      ? `తరగతి ${subject.classGrade} ${sName} • పాఠం ${lesson.order}: ${lTitle}`
      : language === "hi"
        ? `कक्षा ${subject.classGrade} ${sName} • पाठ ${lesson.order}: ${lTitle}`
        : `Class ${subject.classGrade} ${sName} • Lesson ${lesson.order}: ${lTitle} • Topic ${topic.order}`;

  const customChunk = language === "en" ? retrieved.find((r) => r.chunk.isCustom) : undefined;
  const { siblingKeyPoints, siblingConcepts, siblingExamples } = collectSiblingPools(
    topic,
    subject,
    retrieved,
    language,
  );

  const sentences = language === "en" ? splitSentences(topic.ragContent) : [];
  const kpList = topic.keyPoints
    .map((kp, i) =>
      pickText(kp, language, language === "hi" ? `${tTitle} का मुख्य नियम ${i + 1}` : ""),
    )
    .filter(Boolean);
  const exList = topic.examples
    .map((ex, i) =>
      pickText(ex, language, language === "hi" ? `दैनिक जीवन में "${tTitle}" का उपयोग (${i + 1})` : ""),
    )
    .filter(Boolean);

  // Q1: Core Key Point check
  const q1Correct = kpList[0] ?? sentences[0] ?? tSummary;
  const q1Built = buildUniqueOptions(q1Correct, siblingKeyPoints, `${topic.id}-${language}-q1`, language);

  // Q2: Core Concept identification
  const q2Correct =
    language === "te"
      ? tTitle
      : language === "hi"
        ? extractHindiPhrase(topic.title.hi ?? topic.title.en, "सही उच्चारण और अर्थ")
        : topic.concepts[0] ?? topic.title.en;
  const q2DistractorDefaults =
    language === "te"
      ? ["శూన్య ఘర్షణ సిద్ధాంతం", "గ్రహాంతర కక్ష్య", "యాంత్రిక భ్రమణం"]
      : language === "hi"
        ? ["बिना समझे रटना", "अनियमित अक्षर जोड़ना", "शून्य गुरुत्वाकर्षण"]
        : ["Photosynthetic Vacuum", "Magnetic Gravity Shift", "Crystalline Refraction"];
  const q2Built = buildUniqueOptions(
    q2Correct,
    [...siblingConcepts, ...q2DistractorDefaults],
    `${topic.id}-${language}-q2`,
    language,
  );

  // Q3: Real-Life Example application
  const q3Correct =
    exList[0] ??
    (language === "te"
      ? `మన నిత్యజీవితంలో "${tTitle}" భావాన్ని గమనించడం.`
      : language === "hi"
        ? `बाज़ार, घर और विद्यालय की बातचीत में "${tTitle}" के शब्दों का प्रयोग करना।`
        : `Observing ${topic.concepts[0] ?? topic.title.en} in everyday activities in Telangana.`);
  const q3Built = buildUniqueOptions(q3Correct, siblingExamples, `${topic.id}-${language}-q3`, language);

  // Q4: Secondary Key Point / Summary
  const q4Correct =
    customChunk?.chunk.keyPoints[0] ??
    kpList[1] ??
    sentences[1] ??
    kpList[kpList.length - 1] ??
    tSummary;
  const q4Citation = customChunk ? customChunk.citation : baseCitation;
  const q4Built = buildUniqueOptions(
    q4Correct,
    [...siblingKeyPoints.slice().reverse(), ...siblingExamples],
    `${topic.id}-${language}-q4`,
    language,
  );

  const questions: RagAssignmentQuestion[] = [
    {
      id: `q-${topic.id}-1`,
      question:
        language === "te"
          ? `"${tTitle}" పాఠంలోని ముఖ్య భావాన్ని సరిగ్గా తెలిపే వాక్యం ఏది?`
          : language === "hi"
            ? `"${tTitle}" के बारे में कौन-सा कथन बिल्कुल सही है?`
            : `Which statement accurately explains a key idea from "${tTitle}"?`,
      options: q1Built.options,
      correctIndex: q1Built.correctIndex,
      explanation:
        language === "te"
          ? `"${tTitle}" లో ముఖ్యంగా నేర్చుకున్న అంశం: ${q1Correct}`
          : language === "hi"
            ? `"${tTitle}" में हमने यही मुख्य बात सीखी है: ${q1Correct}`
            : `In "${tTitle}", the core concept is: ${q1Correct}`,
      sourceCitation: baseCitation,
    },
    {
      id: `q-${topic.id}-2`,
      question:
        language === "te"
          ? `"${tSummary}" అనే వివరణకు సరిపోయే ప్రధానాంశం ఏది?`
          : language === "hi"
            ? `"${tSummary}" का मुख्य विषय कौन-सा है?`
            : `Which concept is directly central to understanding: "${tSummary}"?`,
      options: q2Built.options,
      correctIndex: q2Built.correctIndex,
      explanation:
        language === "te"
          ? `"${q2Correct}" అనేది ఈ పాఠం యొక్క ప్రధానాంశం.`
          : language === "hi"
            ? `"${q2Correct}" आज के पाठ का केंद्र बिंदु है।`
            : `"${q2Correct}" is one of the core concepts taught in Topic ${topic.order}: ${tTitle}.`,
      sourceCitation: baseCitation,
    },
    {
      id: `q-${topic.id}-3`,
      question:
        language === "te"
          ? `"${tTitle}" కు సంబంధించిన మన నిత్యజీవిత ఉదాహరణ ఏది?`
          : language === "hi"
            ? `"${tTitle}" से जुड़ा दैनिक जीवन का सही उदाहरण कौन-सा है?`
            : `Which of the following is a real-life example connected to "${tTitle}"?`,
      options: q3Built.options,
      correctIndex: q3Built.correctIndex,
      explanation:
        language === "te"
          ? `రోజువారీ జీవితంలో దీనిని ఇలా గమనించవచ్చు: ${q3Correct}`
          : language === "hi"
            ? `यह उदाहरण पाठ को हमारे जीवन से जोड़ता है: ${q3Correct}`
            : `This example illustrates "${tTitle}" in daily life: ${q3Correct}`,
      sourceCitation: baseCitation,
    },
    {
      id: `q-${topic.id}-4`,
      question:
        language === "te"
          ? `పాఠం ${lesson.order} ("${tTitle}") నుండి మరో సరైన అంశాన్ని గుర్తించండి:`
          : language === "hi"
            ? `पाठ ${lesson.order} ("${tTitle}") का एक और महत्वपूर्ण बिंदु पहचानिए:`
            : customChunk
              ? `According to your teacher's enrichment note for "${tTitle}", which point is correct?`
              : `Which additional takeaway from Lesson ${lesson.order} (${tTitle}) is true?`,
      options: q4Built.options,
      correctIndex: q4Built.correctIndex,
      explanation:
        language === "te"
          ? `సరైన అంశం: ${q4Correct}`
          : language === "hi"
            ? `सही उत्तर: ${q4Correct}`
            : `From ${q4Citation}: ${q4Correct}`,
      sourceCitation: q4Citation,
    },
  ];

  return {
    id: `assign-${topic.id}-${language}-${deterministicHash(topic.id + language)}`,
    topicId: topic.id,
    lessonId: lesson.id,
    subjectId: subject.id,
    title:
      language === "te"
        ? `${tTitle} — అభ్యాస పరీక్ష`
        : language === "hi"
          ? `${tTitle} — अभ्यास प्रश्नोत्तरी`
          : `${tTitle} — Mini Assignment`,
    passingScore: 60,
    questions,
    generatedAt: new Date().toISOString(),
    retrievedChunks: retrieved,
  };
}
