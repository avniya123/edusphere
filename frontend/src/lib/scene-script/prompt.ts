import type { TeachingLanguage } from "@/types";
import { EXAMPLE_PLAN } from "./example";

/** Prompt construction for the local model. Pure functions: no I/O, easy to test. */

export interface ChatMessage {
  role: "system" | "user";
  content: string;
}

const LANGUAGE: Record<TeachingLanguage, { name: string; script: string; rule: string }> = {
  en: { name: "English", script: "Latin", rule: "Write every title, narration and label in simple English." },
  te: {
    name: "Telugu",
    script: "Telugu (తెలుగు)",
    rule:
      "Write EVERY title, narration, label, option and sentence in Telugu script (తెలుగు). Do not write English sentences. " +
      "Keep digits as digits (0-9). A technical word may be written in Telugu script (transliterated); do not leave English words in Latin letters.",
  },
  hi: {
    name: "Hindi",
    script: "Devanagari (हिन्दी)",
    rule:
      "Write EVERY title, narration, label, option and sentence in Hindi using Devanagari script (हिन्दी). Do not write English sentences. " +
      "Keep digits as digits (0-9). A technical word may be written in Devanagari (transliterated); do not leave English words in Latin letters.",
  },
};

export function gradeTone(classGrade: number): { sceneCount: string; style: string } {
  if (classGrade <= 2) {
    return {
      sceneCount: "5",
      style:
        "Children aged 6-7. One tiny idea per scene. Sentences of at most 10 words. Use things a small child sees every day (fruits, animals, family, toys). Very friendly and playful.",
    };
  }
  if (classGrade <= 5) {
    return {
      sceneCount: "5 or 6",
      style:
        "Children aged 8-10. Short, simple sentences (at most 14 words). Explain with a familiar example before the rule. Friendly tone.",
    };
  }
  if (classGrade <= 8) {
    return {
      sceneCount: "6 or 7",
      style:
        "Students aged 11-13. Clear sentences. Introduce the proper term, then explain it with a real-life example and one worked example.",
    };
  }
  return {
    sceneCount: "6 or 7",
    style:
      "Students aged 14-15 preparing for board exams. Precise, correct textbook terms, definitions, formulae and a worked example. Still friendly and clear.",
  };
}

/** Which templates suit the subject: steers a small model away from using the same picture everywhere. */
export function subjectVisualHint(subjectId: string, subjectName: string): string {
  const id = `${subjectId} ${subjectName}`.toLowerCase();
  if (/telugu|తెలుగు/.test(id)) return "Language lesson (Telugu). Prefer word (letters joining into a word), definition, grid and quiz. Use real Telugu words.";
  if (/hindi|हिन्दी/.test(id)) return "Language lesson (Hindi). Prefer word (letters and matras joining into a word), definition, grid and quiz. Use real Hindi words.";
  if (/english/.test(id)) return "Language lesson (English). Prefer word (phonics), definition, grid, steps (sentence building) and quiz.";
  if (/math/.test(id)) return "Mathematics. Prefer pie (fractions), numberline, grid (counting, multiplication arrays), shape (geometry), bars (data), steps (a worked example) and quiz.";
  if (/physic|chemi|science|evs|environment|bio/.test(id)) return "Science. Prefer flow (processes and cycles), labelled (parts), compare, table, steps (an experiment) and bars (measurements).";
  if (/social|history|civic|geograph/.test(id)) return "Social studies. Prefer timeline, compare, table, flow, labelled and bars.";
  return "Pick the template that shows the idea best.";
}

const VISUAL_GUIDE = `VISUAL TEMPLATES (set "kind" and fill ONLY that template's fields):
- hero: emoji (1-4 emoji written together in one string), caption. The opening picture.
- definition: term, meaning, emoji. One key word and what it means.
- pie: parts (2-12), shaded (0-parts), label. Fractions, percentages, probability.
- bars: items [{label, value}] (2-8), unit. Compare numbers, data handling, measurements.
- numberline: min, max, step, marks [{at, label}]. Counting, integers, decimals, fractions.
- steps: lines [string] (2-8). A worked example or a procedure, one step per line (numbers and equations welcome).
- flow: nodes [{label, emoji}] (2-7), loop (true for a cycle). A process, cycle or food chain in order.
- compare: left {title, points[], emoji}, right {title, points[], emoji}. Two things side by side.
- table: headers [string] (2-4), rows [[string]] (1-6). Facts in rows and columns.
- grid: emoji (ONE emoji), count (1-60), columns, highlight, label. Counting objects, arrays, sets, multiplication.
- shape: shape (triangle, square, rectangle, circle, pentagon, hexagon), labels [string], caption. Geometry.
- timeline: events [{when, what}] (2-6). History and ordered stages.
- labelled: emoji (ONE emoji), callouts [{label, text}] (2-6). Parts of something around one picture.
- quiz: question, options [string] (2-4), answer (index of the correct option, starting at 0), explain. A check question.
- recap: points [string] (2-6). The key points.
- word: pieces [string] (letters or syllables), word, meaning, emoji. Pieces joining into a word (language lessons).`;

export interface AuthorPromptInput {
  lang: TeachingLanguage;
  classGrade: number;
  subjectId: string;
  subjectName: string;
  lessonTitle: string;
  topicTitle: string;
  /** Textbook passages retrieved for this topic (may be empty). */
  excerpts: string[];
}

export function buildAuthorMessages(input: AuthorPromptInput): ChatMessage[] {
  const lang = LANGUAGE[input.lang];
  const tone = gradeTone(input.classGrade);
  const example = JSON.stringify({ scenes: EXAMPLE_PLAN.scenes.map(({ title, narration, visual }) => ({ title, narration, visual })) });

  const system = `You are Vidya, a warm and clever school teacher in Telangana, India. You write short animated video lessons for children. A lesson is a list of scenes. In each scene Vidya SPEAKS the narration while ONE animated picture (a "visual") appears on screen.

Return ONLY a JSON object: {"scenes": [...]} with ${tone.sceneCount} scenes. Each scene has:
- "title": at most 6 words, shown at the top of the screen.
- "narration": what Vidya says aloud, 1-3 short sentences (at most 40 words). It is read by a voice: no emoji, no markdown, no symbols such as = + / >, write them as words.
- "visual": exactly one template.

${VISUAL_GUIDE}

HOW TO TEACH
1. Scene 1 is a "hero" that shows the idea with a familiar everyday picture. The second-last scene is a "quiz". The last scene is a "recap".
2. The scenes in between teach the idea step by step. Give each scene a DIFFERENT template that fits what is being said: the picture must SHOW the idea, not repeat the sentence.
3. Be factually correct: children will trust this. Use the real numbers, terms and examples of the textbook excerpt when one is given. Never invent page numbers or quotes.
4. Use things Indian children know (roti, mango, cricket, auto-rickshaw, rangoli, rain in Telangana).
5. The quiz must have exactly one correct option and "answer" must be its index. Ask only about something this lesson clearly taught, so that no other option could also be right. Never use "all of the above" or opinion questions.
6. NEVER invent numbers. Use "bars", "table" or "numberline" with numbers only when the figures are real facts (from the textbook excerpt or universally true, such as 12 inches in a foot). If you have no real figures, show the idea with "labelled", "flow", "compare" or "definition" instead.
7. If you are not sure a fact is correct, leave it out and teach only what you are sure of.

AUDIENCE: ${tone.style}
SUBJECT: ${input.subjectName}. ${subjectVisualHint(input.subjectId, input.subjectName)}
LANGUAGE: ${lang.rule}

EXAMPLE (an English lesson on fractions, for the format only; do not copy its content):
${example}`;

  const excerpt = input.excerpts.length
    ? `Textbook excerpt (use its facts, terms and examples):\n${input.excerpts.map((e, i) => `[${i + 1}] ${e}`).join("\n")}`
    : "No textbook excerpt is available: teach from your own correct knowledge of the Class " + input.classGrade + " syllabus.";

  const user = `Class ${input.classGrade} · ${input.subjectName} · ${input.lessonTitle}
Topic: ${input.topicTitle}

${excerpt}

Write the video lesson now, in ${lang.name} (${lang.script}). Return only the JSON.`;

  return [
    { role: "system", content: system },
    { role: "user", content: user },
  ];
}

export interface DoubtPromptInput {
  lang: TeachingLanguage;
  classGrade: number;
  subjectName: string;
  topicTitle: string;
  question: string;
  answer: string;
}

/** A 3-4 scene "show me" lesson that explains a doubt that Vidya has just answered in text. */
export function buildDoubtMessages(input: DoubtPromptInput): ChatMessage[] {
  const lang = LANGUAGE[input.lang];
  const tone = gradeTone(input.classGrade);
  const example = JSON.stringify({
    scenes: [EXAMPLE_PLAN.scenes[1], EXAMPLE_PLAN.scenes[2], EXAMPLE_PLAN.scenes[5]].map(({ title, narration, visual }) => ({ title, narration, visual })),
  });
  const system = `You are Vidya, a warm and clever school teacher in Telangana, India. A child asked a doubt and you answered it in words. Now make a SHORT animated explanation (3 or 4 scenes) that SHOWS the answer with pictures. In each scene Vidya speaks the narration while ONE animated picture (a "visual") appears.

Return ONLY a JSON object: {"scenes": [...]}. Each scene has "title" (at most 6 words), "narration" (1-2 short sentences, at most 30 words, read aloud: no emoji, no symbols), and "visual" (exactly one template).

${VISUAL_GUIDE}

RULES: Explain only what the answer says; do not add new facts. Every scene uses a different template that fits the idea. The last scene is a "recap". Be factually correct.
AUDIENCE: ${tone.style}
LANGUAGE: ${lang.rule}

EXAMPLE (format only):
${example}`;
  const user = `Class ${input.classGrade} · ${input.subjectName} · ${input.topicTitle}
Child's doubt: ${input.question}
Your answer: ${input.answer}

Make the picture explanation now, in ${lang.name} (${lang.script}). Return only the JSON.`;
  return [
    { role: "system", content: system },
    { role: "user", content: user },
  ];
}

/** Appended after a rejected attempt so the model fixes exactly what was wrong. */
export function buildRetryMessage(issues: string[]): ChatMessage {
  return {
    role: "user",
    content: `Your script was rejected:\n- ${issues.slice(0, 6).join("\n- ")}\nWrite the whole lesson again, fixing these problems. Keep every title, narration and label in the required language. Return only the JSON.`,
  };
}
