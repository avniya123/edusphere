import { validateLanguagePurity } from "@/lib/language-intelligence";
import type { TeachingLanguage } from "@/types";
import {
  LIMITS,
  SCENE_SCRIPT_VERSION,
  SHAPES,
  VISUAL_KINDS,
  type CompareSide,
  type Scene,
  type ScenePlan,
  type SceneVisual,
  type ShapeName,
  type VisualKind,
} from "./types";

/**
 * Turns untrusted model output into a ScenePlan the renderer can draw without further checks.
 * Lenient on shape (coerces numbers, trims, clamps), strict on meaning: a scene whose narration
 * is the wrong language, empty or contains links is dropped, and a plan with too few good
 * scenes is rejected so the caller can retry or fall back.
 */

export interface NormalizeContext {
  topicId: string;
  lang: TeachingLanguage;
  source: ScenePlan["source"];
  grounded: boolean;
  model?: string;
  generatedAt?: string;
  /** Language-subject lessons (Telugu/Hindi) legitimately show another script. */
  allowForeignScript?: boolean;
}

export type NormalizeResult =
  | { ok: true; plan: ScenePlan; warnings: string[] }
  | { ok: false; issues: string[] };

const PICTOGRAPH = /\p{Extended_Pictographic}/u;
const URLISH = /(https?:\/\/|www\.)\S+/gi;

/** Strips markup, links and control characters; collapses whitespace. */
export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string" && typeof value !== "number") return "";
  let s = String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(URLISH, " ")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/[*_`#~]{1,}/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (s.length > max) {
    const cut = s.slice(0, max);
    const sentenceEnd = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("। "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
    s = sentenceEnd > max * 0.5 ? cut.slice(0, sentenceEnd + 1) : `${cut.replace(/\s+\S*$/, "")}…`;
  }
  return s;
}

function num(value: unknown): number | null {
  const n = typeof value === "string" ? Number(value.trim()) : typeof value === "number" ? value : NaN;
  return Number.isFinite(n) ? n : null;
}

function int(value: unknown): number | null {
  const n = num(value);
  return n === null ? null : Math.round(n);
}

function list(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function obj(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

/** One emoji picture (maybe a ZWJ sequence); words like "sun" are rejected. */
export function cleanEmoji(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const s = value.trim();
  if (!s || s.length > 16 || !PICTOGRAPH.test(s)) return null;
  // Keep the leading pictograph cluster only (drops stray text the model appended).
  const m = s.match(/^(?:\p{Extended_Pictographic}(?:️|‍|\p{Emoji_Modifier})*)+/u);
  return m ? m[0] : null;
}

function emojiList(value: unknown, max: number): string[] {
  const raw = Array.isArray(value) ? value : typeof value === "string" ? Array.from(value.matchAll(/\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic}|\p{Emoji_Modifier})*/gu)).map((m) => m[0]) : [];
  const out: string[] = [];
  for (const item of raw) {
    const e = cleanEmoji(item);
    if (e) out.push(e);
    if (out.length >= max) break;
  }
  return out;
}

function strings(value: unknown, max: number, each: number, min = 0): string[] | null {
  const out = list(value)
    .map((v) => cleanText(v, each))
    .filter(Boolean)
    .slice(0, max);
  return out.length >= min ? out : null;
}

function side(value: unknown): CompareSide | null {
  const o = obj(value);
  const title = cleanText(o.title, 28);
  const points = strings(o.points, 4, LIMITS.shortText, 1);
  if (!title || !points) return null;
  const emoji = cleanEmoji(o.emoji);
  return emoji ? { title, points, emoji } : { title, points };
}

function normalizeVisual(raw: unknown): SceneVisual | null {
  const o = obj(raw);
  const kind = typeof o.kind === "string" ? (o.kind.trim().toLowerCase() as VisualKind) : null;
  if (!kind || !VISUAL_KINDS.includes(kind)) return null;

  switch (kind) {
    case "hero": {
      const emoji = emojiList(o.emoji, 6);
      if (emoji.length === 0) return null;
      const caption = cleanText(o.caption, LIMITS.text);
      return caption ? { kind, emoji, caption } : { kind, emoji };
    }
    case "definition": {
      const term = cleanText(o.term, LIMITS.shortText);
      const meaning = cleanText(o.meaning, LIMITS.text);
      if (!term || !meaning) return null;
      const emoji = cleanEmoji(o.emoji);
      return emoji ? { kind, term, meaning, emoji } : { kind, term, meaning };
    }
    case "pie": {
      const parts = int(o.parts);
      const shaded = int(o.shaded);
      if (parts === null || shaded === null || parts < 2 || parts > LIMITS.maxPieParts || shaded < 0 || shaded > parts) return null;
      const label = cleanText(o.label, LIMITS.shortText);
      // A label like "3/8" or "3 out of 8" is what the child reads, so the slices must agree with it.
      const said = label.match(/(\d+)\s*(?:\/|out of|of)\s*(\d+)/);
      if (said) {
        const a = Number(said[1]);
        const b = Number(said[2]);
        if (b >= 2 && b <= LIMITS.maxPieParts && a <= b) {
          return label ? { kind, parts: b, shaded: a, label } : { kind, parts: b, shaded: a };
        }
      }
      return label ? { kind, parts, shaded, label } : { kind, parts, shaded };
    }
    case "bars": {
      const items = list(o.items)
        .map((it) => {
          const r = obj(it);
          const label = cleanText(r.label, 24);
          const value = num(r.value);
          return label && value !== null && value >= 0 && value <= 1e9 ? { label, value } : null;
        })
        .filter((v): v is { label: string; value: number } => v !== null)
        .slice(0, LIMITS.maxBars);
      if (items.length < 2) return null;
      const unit = cleanText(o.unit, 12);
      return unit && !unit.endsWith("…") ? { kind, items, unit } : { kind, items };
    }
    case "numberline": {
      const min = num(o.min);
      const max = num(o.max);
      const step = num(o.step);
      if (min === null || max === null || step === null || max <= min || step <= 0 || (max - min) / step > 40) return null;
      const seen = new Set<number>();
      const marks = list(o.marks)
        .map((m) => {
          const r = obj(m);
          let at = num(r.at);
          const label = cleanText(r.label, 16);
          // The label is what the child reads: a point must sit where its label says (9/4 on a 0-1 line cannot).
          const said = label ? labelValue(label) : null;
          if (said !== null) at = said;
          if (at === null || at < min || at > max) return null;
          const key = Math.round(at * 1e6);
          if (seen.has(key)) return null;
          seen.add(key);
          return label ? { at, label } : { at };
        })
        .filter((v): v is { at: number; label?: string } => v !== null)
        .slice(0, 6);
      return { kind, min, max, step, marks };
    }
    case "steps": {
      const lines = strings(o.lines, LIMITS.listItems, LIMITS.text, 2);
      return lines ? { kind, lines } : null;
    }
    case "flow": {
      const nodes = list(o.nodes)
        .map((n) => {
          const r = obj(n);
          const label = cleanText(r.label, 28);
          if (!label) return null;
          const emoji = cleanEmoji(r.emoji);
          return emoji ? { label, emoji } : { label };
        })
        .filter((v): v is { label: string; emoji?: string } => v !== null)
        .slice(0, LIMITS.maxNodes);
      if (nodes.length < 2) return null;
      return { kind, nodes, loop: o.loop === true || o.loop === "true" };
    }
    case "compare": {
      const left = side(o.left);
      const right = side(o.right);
      return left && right ? { kind, left, right } : null;
    }
    case "table": {
      const headers = strings(o.headers, LIMITS.maxTableCols, 20, 2);
      if (!headers) return null;
      const rows = list(o.rows)
        .map((r) => list(r).map((c) => cleanText(c, 28)))
        .filter((r) => r.length > 0)
        .slice(0, LIMITS.maxTableRows)
        .map((r) => headers.map((_, i) => r[i] ?? ""));
      return rows.length > 0 ? { kind, headers, rows } : null;
    }
    case "grid": {
      const emoji = cleanEmoji(o.emoji);
      const count = int(o.count);
      if (!emoji || count === null || count < 1 || count > LIMITS.maxGrid) return null;
      const columns = int(o.columns);
      const highlight = int(o.highlight);
      const label = cleanText(o.label, LIMITS.shortText);
      const v: Extract<SceneVisual, { kind: "grid" }> = { kind, emoji, count };
      if (columns !== null && columns >= 1 && columns <= 12) v.columns = columns;
      if (highlight !== null && highlight >= 0 && highlight <= count) v.highlight = highlight;
      if (label) v.label = label;
      return v;
    }
    case "shape": {
      const shape = typeof o.shape === "string" ? (o.shape.trim().toLowerCase() as ShapeName) : null;
      if (!shape || !SHAPES.includes(shape)) return null;
      const labels = strings(o.labels, 6, 16) ?? [];
      const caption = cleanText(o.caption, LIMITS.shortText);
      const v: Extract<SceneVisual, { kind: "shape" }> = { kind, shape };
      if (labels.length) v.labels = labels;
      if (caption) v.caption = caption;
      return v;
    }
    case "timeline": {
      const events = list(o.events)
        .map((e) => {
          const r = obj(e);
          const when = cleanText(r.when, 16);
          const what = cleanText(r.what, 60);
          return when && what ? { when, what } : null;
        })
        .filter((v): v is { when: string; what: string } => v !== null)
        .slice(0, LIMITS.maxTimeline);
      return events.length >= 2 ? { kind, events } : null;
    }
    case "labelled": {
      const emoji = cleanEmoji(o.emoji);
      const callouts = list(o.callouts)
        .map((c) => {
          const r = obj(c);
          const label = cleanText(r.label, 24);
          if (!label) return null;
          const text = cleanText(r.text, 60);
          return text ? { label, text } : { label };
        })
        .filter((v): v is { label: string; text?: string } => v !== null)
        .slice(0, LIMITS.maxCallouts);
      return emoji && callouts.length >= 2 ? { kind, emoji, callouts } : null;
    }
    case "quiz": {
      const question = cleanText(o.question, LIMITS.text);
      const options = strings(o.options, LIMITS.quizOptions, LIMITS.shortText, 2);
      const answer = int(o.answer);
      if (!question || !options || answer === null || answer < 0 || answer >= options.length) return null;
      const explain = cleanText(o.explain, LIMITS.text);
      return explain ? { kind, question, options, answer, explain } : { kind, question, options, answer };
    }
    case "recap": {
      const points = strings(o.points, 6, LIMITS.text, 2);
      return points ? { kind, points } : null;
    }
    case "word": {
      const pieces = strings(o.pieces, 8, 8, 1);
      const word = cleanText(o.word, 24);
      if (!pieces || !word) return null;
      const meaning = cleanText(o.meaning, LIMITS.shortText);
      const emoji = cleanEmoji(o.emoji);
      const v: Extract<SceneVisual, { kind: "word" }> = { kind, pieces, word };
      if (meaning) v.meaning = meaning;
      if (emoji) v.emoji = emoji;
      return v;
    }
  }
}

/** Value of a label such as "3/4", "0.5" or "-2"; null for anything else. */
function labelValue(label: string): number | null {
  const t = label.trim();
  const frac = t.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
  if (frac) {
    const d = Number(frac[2]);
    return d === 0 ? null : Number(frac[1]) / d;
  }
  return /^-?\d+(?:\.\d+)?$/.test(t) ? Number(t) : null;
}

/** Every string the child can see in a visual. */
export function visibleStrings(v: SceneVisual): string[] {
  switch (v.kind) {
    case "hero":
      return v.caption ? [v.caption] : [];
    case "definition":
      return [v.term, v.meaning];
    case "pie":
      return v.label ? [v.label] : [];
    case "bars":
      return [...v.items.map((i) => i.label), ...(v.unit ? [v.unit] : [])];
    case "numberline":
      return v.marks.flatMap((m) => (m.label ? [m.label] : []));
    case "steps":
      return v.lines;
    case "flow":
      return v.nodes.map((n) => n.label);
    case "compare":
      return [v.left.title, ...v.left.points, v.right.title, ...v.right.points];
    case "table":
      return [...v.headers, ...v.rows.flat()];
    case "grid":
      return v.label ? [v.label] : [];
    case "shape":
      return [...(v.labels ?? []), ...(v.caption ? [v.caption] : [])];
    case "timeline":
      return v.events.flatMap((e) => [e.when, e.what]);
    case "labelled":
      return v.callouts.flatMap((c) => (c.text ? [c.label, c.text] : [c.label]));
    case "quiz":
      return [v.question, ...v.options, ...(v.explain ? [v.explain] : [])];
    case "recap":
      return v.points;
    case "word":
      return [...v.pieces, v.word, ...(v.meaning ? [v.meaning] : [])];
  }
}

const TELUGU_SCRIPT = /[ఀ-౿]/;
const DEVANAGARI_SCRIPT = /[ऀ-ॿ]/;

/** True when `text` contains a script that does not belong in a lesson of `lang`. */
export function hasForeignScript(text: string, lang: TeachingLanguage): boolean {
  return (lang !== "te" && TELUGU_SCRIPT.test(text)) || (lang !== "hi" && DEVANAGARI_SCRIPT.test(text));
}

const NUMBER_WORDS: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17,
  eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, hundred: 100, thousand: 1000,
};

/** Numbers a child can read in `text`: digits (with thousands commas) and English number words. */
function numbersIn(text: string): Set<number> {
  const found = new Set<number>();
  for (const m of text.replace(/(\d),(?=\d{3}\b)/g, "$1").matchAll(/\d+(?:\.\d+)?/g)) found.add(Number(m[0]));
  for (const w of text.toLowerCase().match(/[a-z]+/g) ?? []) if (w in NUMBER_WORDS) found.add(NUMBER_WORDS[w]);
  return found;
}

/**
 * Figures in a bar chart or table that the tutor never says. A 12B model asked for "a chart" will
 * happily make up "Rice 50, Roti 40"; a child would take those as facts. Charts must be backed by
 * numbers in the narration (or in their own labels, e.g. "3/7").
 */
function inventedNumbers(v: SceneVisual, spoken: string): number[] {
  const allowed = numbersIn(spoken);
  const missing = (n: number) => !allowed.has(n);
  if (v.kind === "bars") {
    v.items.forEach((i) => numbersIn(i.label).forEach((n) => allowed.add(n)));
    return v.items.map((i) => i.value).filter(missing);
  }
  if (v.kind === "table") {
    [...v.headers, ...v.rows.map((r) => r[0] ?? "")].forEach((t) => numbersIn(t).forEach((n) => allowed.add(n)));
    return v.rows
      .flat()
      .filter((c) => /^\d+(?:\.\d+)?$/.test(c.trim()))
      .map(Number)
      .filter(missing);
  }
  return [];
}

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

export function normalizeScenePlan(raw: unknown, ctx: NormalizeContext): NormalizeResult {
  const root = obj(raw);
  const rawScenes = list(root.scenes);
  if (rawScenes.length === 0) return { ok: false, issues: ["No `scenes` array in the script."] };

  const warnings: string[] = [];
  const scenes: Scene[] = [];

  rawScenes.slice(0, LIMITS.maxScenes + 3).forEach((rs, i) => {
    const r = obj(rs);
    const title = cleanText(r.title, LIMITS.title);
    const narration = cleanText(r.narration, LIMITS.narration);
    const label = `scene ${i + 1}`;
    if (!title) return void warnings.push(`${label}: missing title, dropped`);
    if (countWords(narration) < LIMITS.minNarrationWords) return void warnings.push(`${label}: narration too short, dropped`);

    const purity = validateLanguagePurity(narration, ctx.lang);
    if (!purity.isValid) return void warnings.push(`${label}: narration is not ${ctx.lang} (${purity.violations[0]}), dropped`);

    let visual = normalizeVisual(r.visual);
    if (!visual) {
      warnings.push(`${label}: visual \`${String(obj(r.visual).kind)}\` invalid, replaced by a picture card`);
    } else {
      const invented = inventedNumbers(visual, `${title} ${narration}`);
      if (invented.length > 0) {
        warnings.push(`${label}: figures ${invented.slice(0, 4).join(", ")} are not stated in the narration; never invent numbers, replaced by a picture card`);
        visual = null;
      }
    }
    const finalVisual: SceneVisual = visual ?? { kind: "hero", emoji: ["✨"], caption: title };
    if (!ctx.allowForeignScript) {
      const leaked = [title, narration, ...visibleStrings(finalVisual)].find((t) => hasForeignScript(t, ctx.lang));
      if (leaked) return void warnings.push(`${label}: text in another language's script ("${leaked.slice(0, 24)}"), dropped`);
    }
    scenes.push({
      id: `${ctx.topicId}:${ctx.lang}:s${scenes.length + 1}`,
      title,
      narration,
      visual: finalVisual,
    });
  });

  const kept = scenes.slice(0, LIMITS.maxScenes);
  if (kept.length < LIMITS.minScenes) {
    return { ok: false, issues: [`Only ${kept.length} usable scenes (need ${LIMITS.minScenes}).`, ...warnings] };
  }
  // A lesson made only of picture cards means the model ignored the templates.
  const distinct = new Set(kept.map((s) => s.visual.kind));
  if (distinct.size < 2) {
    return { ok: false, issues: ["All scenes use the same visual template.", ...warnings] };
  }

  return {
    ok: true,
    warnings,
    plan: {
      version: SCENE_SCRIPT_VERSION,
      topicId: ctx.topicId,
      lang: ctx.lang,
      source: ctx.source,
      grounded: ctx.grounded,
      ...(ctx.allowForeignScript ? { mixedScript: true as const } : {}),
      ...(ctx.model ? { model: ctx.model } : {}),
      ...(ctx.generatedAt ? { generatedAt: ctx.generatedAt } : {}),
      scenes: kept,
    },
  };
}

/** Reads a cached/served plan with the same rules (defends against hand-edited or stale files). */
export function parseStoredPlan(raw: unknown, expect: { topicId: string; lang: TeachingLanguage }): ScenePlan | null {
  const o = obj(raw);
  if (o.version !== SCENE_SCRIPT_VERSION || o.topicId !== expect.topicId || o.lang !== expect.lang) return null;
  const result = normalizeScenePlan(o, {
    topicId: expect.topicId,
    lang: expect.lang,
    source: o.source === "reference" ? "reference" : "llm",
    grounded: o.grounded === true,
    allowForeignScript: o.mixedScript === true,
    model: typeof o.model === "string" ? o.model : undefined,
    generatedAt: typeof o.generatedAt === "string" ? o.generatedAt : undefined,
  });
  return result.ok ? result.plan : null;
}
