/**
 * Scene script: the language-neutral "video lesson" format.
 *
 * A lesson is a list of scenes. Each scene has narration (spoken by the tutor) and ONE visual
 * chosen from a closed set of animated templates (pie, number line, steps, flow ...). The
 * browser draws the templates, so every topic in every language gets a sample-video-style
 * visual explanation without rendering or storing a single video file, and a local LLM can
 * author the scripts because it only has to fill in small JSON objects, never draw anything.
 */

import type { TeachingLanguage } from "@/types";

export const SCENE_SCRIPT_VERSION = 1;

export const VISUAL_KINDS = [
  "hero",
  "definition",
  "pie",
  "bars",
  "numberline",
  "steps",
  "flow",
  "compare",
  "table",
  "grid",
  "shape",
  "timeline",
  "labelled",
  "quiz",
  "recap",
  "word",
] as const;
export type VisualKind = (typeof VISUAL_KINDS)[number];

export const SHAPES = ["triangle", "square", "rectangle", "circle", "pentagon", "hexagon"] as const;
export type ShapeName = (typeof SHAPES)[number];

export interface CompareSide {
  title: string;
  points: string[];
  emoji?: string;
}

export type SceneVisual =
  /** Big picture made of emoji; the opening "what are we learning" shot. */
  | { kind: "hero"; emoji: string[]; caption?: string }
  /** A term and its meaning in a speech-bubble card (the sample video's "A fraction is a part of a whole"). */
  | { kind: "definition"; term: string; meaning: string; emoji?: string }
  /** A circle cut into `parts` equal slices with `shaded` of them highlighted (fractions, percentages, probability). */
  | { kind: "pie"; parts: number; shaded: number; label?: string }
  /** Labelled bar chart (comparisons, data handling, measurements). */
  | { kind: "bars"; items: { label: string; value: number }[]; unit?: string }
  /** A number line with marked points (counting, integers, decimals, fractions). */
  | { kind: "numberline"; min: number; max: number; step: number; marks: { at: number; label?: string }[] }
  /** Lines revealed one by one: a worked example, a procedure, an equation derivation. */
  | { kind: "steps"; lines: string[] }
  /** Boxes joined by arrows: a process, a food chain, a water cycle (`loop` closes the circle). */
  | { kind: "flow"; nodes: { label: string; emoji?: string }[]; loop?: boolean }
  /** Two columns side by side (living / non-living, solid / liquid ...). */
  | { kind: "compare"; left: CompareSide; right: CompareSide }
  /** A small table (properties, units, conjugations). */
  | { kind: "table"; headers: string[]; rows: string[][] }
  /** `count` copies of an emoji in a grid with the first `highlight` marked (counting, arrays, sets, multiplication). */
  | { kind: "grid"; emoji: string; count: number; columns?: number; highlight?: number; label?: string }
  /** A drawn geometric shape with labels on its sides or corners. */
  | { kind: "shape"; shape: ShapeName; labels?: string[]; caption?: string }
  /** Events in order (history, civics, stages of a life cycle). */
  | { kind: "timeline"; events: { when: string; what: string }[] }
  /** One emoji "picture" in the middle with labelled callouts around it (parts of a plant, the human heart). */
  | { kind: "labelled"; emoji: string; callouts: { label: string; text?: string }[] }
  /** A question with options; the answer is revealed with an explanation. */
  | { kind: "quiz"; question: string; options: string[]; answer: number; explain?: string }
  /** The key points, tick by tick. */
  | { kind: "recap"; points: string[] }
  /** Letters/syllables joining into a word, for language lessons (Telugu aksharas, Hindi matras, English phonics). */
  | { kind: "word"; pieces: string[]; word: string; meaning?: string; emoji?: string };

export interface Scene {
  id: string;
  title: string;
  /** What Vidya says. 1-3 short sentences, in the plan's language. */
  narration: string;
  visual: SceneVisual;
}

export interface ScenePlan {
  version: typeof SCENE_SCRIPT_VERSION;
  topicId: string;
  lang: TeachingLanguage;
  /** "llm": authored by the local model. "reference": hand-written. */
  source: "llm" | "reference";
  /** Whether textbook passages were retrieved and given to the model. */
  grounded: boolean;
  /** Language-subject lesson that deliberately shows a second script (Telugu letters in an English lesson). */
  mixedScript?: true;
  model?: string;
  generatedAt?: string;
  scenes: Scene[];
}

export const LIMITS = {
  minScenes: 3,
  maxScenes: 9,
  title: 70,
  narration: 420,
  minNarrationWords: 4,
  text: 140,
  shortText: 48,
  listItems: 8,
  maxPieParts: 12,
  maxGrid: 60,
  maxBars: 8,
  maxNodes: 7,
  maxTableRows: 6,
  maxTableCols: 4,
  maxTimeline: 6,
  maxCallouts: 6,
  quizOptions: 4,
} as const;
