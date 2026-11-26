import type { TeachingLanguage } from "@/types";
import type { SyllabusSubject, SyncedLessonPlan } from "@/types/rag";

export interface LanguageMetadata {
  code: TeachingLanguage;
  label: string;
  nativeLabel: string;
  bcp47: string;
  scriptName: string;
}

export const TEACHING_LANGUAGES: Record<TeachingLanguage, LanguageMetadata> = {
  en: {
    code: "en",
    label: "English",
    nativeLabel: "English",
    bcp47: "en-IN",
    scriptName: "Latin",
  },
  te: {
    code: "te",
    label: "Telugu",
    nativeLabel: "తెలుగు",
    bcp47: "te-IN",
    scriptName: "Telugu",
  },
  hi: {
    code: "hi",
    label: "Hindi",
    nativeLabel: "हिन्दी",
    bcp47: "hi-IN",
    scriptName: "Devanagari",
  },
};

/** Common academic/scientific tokens allowed inside Telugu/Hindi technical explanations */
const ALLOWED_SCIENTIFIC_TOKENS = new Set([
  "scert",
  "ncert",
  "cm",
  "mm",
  "km",
  "kg",
  "ml",
  "ph",
  "dna",
  "led",
  "lhs",
  "rhs",
  "ac",
  "dc",
  "volt",
  "amp",
  "ohm",
  "co2",
  "h2o",
  "nacl",
]);

/**
 * Resolves the primary instructional language belonging to a syllabus subject.
 * Subject language takes priority over generic interface language.
 */
export function getSubjectDefaultLanguage(
  subject: Pick<SyllabusSubject, "id" | "medium">,
): TeachingLanguage {
  if (subject.medium) return subject.medium;
  const id = subject.id.toLowerCase();
  if (id.includes("telugu")) return "te";
  if (id.includes("hindi")) return "hi";
  if (id.includes("english")) return "en";
  return "en";
}

export function isLanguageSubject(subjectId: string): boolean {
  const id = subjectId.toLowerCase();
  return id.includes("telugu") || id.includes("hindi") || id.includes("english");
}

export interface ResolvedLessonLanguage {
  activeLang: TeachingLanguage;
  subjectDefaultLang: TeachingLanguage;
  allowedLanguages: TeachingLanguage[];
  comparisonHelperLang?: TeachingLanguage;
  reason: string;
  isExplicitOverride: boolean;
}

/**
 * Determines the authoritative teaching language for a lesson workspace without
 * silently switching away from the subject's primary instructional language.
 */
export function resolveLessonLanguage(params: {
  subject: Pick<SyllabusSubject, "id" | "medium">;
  uiLang: "en" | "te";
  studentPreferredLang?: TeachingLanguage;
  explicitOverride?: TeachingLanguage | null;
}): ResolvedLessonLanguage {
  const { subject, uiLang, studentPreferredLang, explicitOverride } = params;
  const subjectDefaultLang = getSubjectDefaultLanguage(subject);
  const id = subject.id.toLowerCase();

  const allowedLanguages: TeachingLanguage[] = id.includes("telugu")
    ? ["te", "en"]
    : id.includes("hindi")
      ? ["hi", "te", "en"]
      : id.includes("english")
        ? ["en", "te", "hi"]
        : // Maths, Science, EVS, Social: tutoring in all three supported languages.
          ["en", "te", "hi"];

  const comparisonHelperLang: TeachingLanguage | undefined =
    id.includes("english") || id.includes("hindi") ? "te" : undefined;

  if (explicitOverride && allowedLanguages.includes(explicitOverride)) {
    return {
      activeLang: explicitOverride,
      subjectDefaultLang,
      allowedLanguages,
      comparisonHelperLang,
      isExplicitOverride: true,
      reason: `Student selected ${TEACHING_LANGUAGES[explicitOverride].nativeLabel}`,
    };
  }

  // Language subjects ALWAYS default to their instructional language
  if (isLanguageSubject(subject.id)) {
    const reasonMap: Record<TeachingLanguage, string> = {
      te: "తెలుగు పాఠం — సహజ తెలుగులో బోధన",
      hi: "हिन्दी पाठ — हिन्दी माध्यम में शिक्षण",
      en: "English subject — primary English instruction",
    };
    return {
      activeLang: subjectDefaultLang,
      subjectDefaultLang,
      allowedLanguages,
      comparisonHelperLang,
      isExplicitOverride: false,
      reason: reasonMap[subjectDefaultLang],
    };
  }

  // Non-language subjects (Math, Science, Physics, EVS, Social) follow student's preference
  const activeLang: TeachingLanguage =
    studentPreferredLang && allowedLanguages.includes(studentPreferredLang)
      ? studentPreferredLang
      : uiLang;

  return {
    activeLang,
    subjectDefaultLang: activeLang,
    allowedLanguages,
    comparisonHelperLang,
    isExplicitOverride: false,
    reason:
      activeLang === "te"
        ? "తెలుగు మాధ్యమ వివరణ"
        : activeLang === "hi"
          ? "हिन्दी माध्यम में व्याख्या"
          : "English instructional medium",
  };
}

export interface LanguageValidationResult {
  isValid: boolean;
  targetLang: TeachingLanguage;
  nativeCharCount: number;
  latinWordCount: number;
  englishSentenceSequences: string[];
  violations: string[];
}

/**
 * Automated language validation to detect unwanted language mixing,
 * raw untranslated English paragraphs inside Telugu/Hindi lessons, or missing native script.
 */
export function validateLanguagePurity(
  text: string,
  targetLang: TeachingLanguage,
  options?: { strictPure?: boolean; allowTechnicalTokens?: boolean },
): LanguageValidationResult {
  const clean = text.trim();
  const strictPure = options?.strictPure ?? false;
  const allowTech = options?.allowTechnicalTokens ?? true;

  const teluguChars = (clean.match(/[\u0C00-\u0C7F]/g) ?? []).length;
  const hindiChars = (clean.match(/[\u0900-\u097F]/g) ?? []).length;
  const rawLatinWords = clean.match(/\b[A-Za-z]{3,}\b/g) ?? [];
  const filteredLatinWords = allowTech
    ? rawLatinWords.filter((w) => !ALLOWED_SCIENTIFIC_TOKENS.has(w.toLowerCase()))
    : rawLatinWords;

  // Catch multi-word English prose phrases (3+ consecutive English words)
  const englishSeqMatches = clean.match(/\b[A-Za-z]{2,}(?:\s+[A-Za-z]{2,}){2,}\b/g) ?? [];

  const violations: string[] = [];

  if (!clean) {
    violations.push("Explanation text is empty.");
  }

  if (targetLang === "te") {
    if (teluguChars < 12) {
      violations.push(
        `Telugu explanation lacks sufficient Telugu script (${teluguChars} Telugu chars found).`,
      );
    }
    if (englishSeqMatches.length > 0) {
      violations.push(
        `Detected unwanted English sentences inside Telugu text: "${englishSeqMatches[0]}"`,
      );
    }
    if (strictPure && filteredLatinWords.length > 1) {
      violations.push(
        `Strict Telugu mode detected ${filteredLatinWords.length} Latin words: ${filteredLatinWords.slice(0, 4).join(", ")}`,
      );
    }
  } else if (targetLang === "hi") {
    if (hindiChars < 10) {
      violations.push(
        `Hindi explanation lacks sufficient Devanagari script (${hindiChars} Devanagari chars found).`,
      );
    }
    if (englishSeqMatches.length > 0) {
      violations.push(
        `Detected unwanted English sentences inside Hindi text: "${englishSeqMatches[0]}"`,
      );
    }
  } else {
    // English target: primary prose must be English (should not silently switch to Telugu/Hindi prose)
    if (filteredLatinWords.length < 4 && (teluguChars > 20 || hindiChars > 20)) {
      violations.push(
        "English explanation was unexpectedly replaced by non-English text.",
      );
    }
  }

  return {
    isValid: violations.length === 0,
    targetLang,
    nativeCharCount:
      targetLang === "te" ? teluguChars : targetLang === "hi" ? hindiChars : filteredLatinWords.length,
    latinWordCount: filteredLatinWords.length,
    englishSentenceSequences: englishSeqMatches,
    violations,
  };
}

/**
 * Validates that an entire generated SyncedLessonPlan uses the expected language
 * consistently across explanations, narration, captions, and visual labels.
 */
export function validateSyncedPlanLanguage(
  plan: SyncedLessonPlan,
  options?: { strictPure?: boolean },
): { isValid: boolean; violations: string[] } {
  const violations: string[] = [];
  const lang = plan.teachingLanguage;

  for (const step of plan.steps) {
    const expCheck = validateLanguagePurity(step.explanationText, lang, options);
    if (!expCheck.isValid) {
      violations.push(`Step ${step.stepIndex + 1} explanation: ${expCheck.violations.join("; ")}`);
    }
    const narCheck = validateLanguagePurity(step.spokenNarration, lang, options);
    if (!narCheck.isValid) {
      violations.push(`Step ${step.stepIndex + 1} narration: ${narCheck.violations.join("; ")}`);
    }
    if (lang !== "en") {
      const capCheck = validateLanguagePurity(step.videoChapter.caption, lang, {
        strictPure: false,
      });
      if (!capCheck.isValid) {
        violations.push(
          `Step ${step.stepIndex + 1} video caption: ${capCheck.violations.join("; ")}`,
        );
      }
    }
  }

  return {
    isValid: violations.length === 0,
    violations,
  };
}

