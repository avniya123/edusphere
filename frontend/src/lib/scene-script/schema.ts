import { SHAPES, VISUAL_KINDS } from "./types";

/**
 * JSON Schema handed to Ollama as `format`. The server decodes under this grammar, so the model
 * cannot produce malformed JSON or an unknown `kind`; normalizeScenePlan then checks the meaning.
 *
 * `visual` is one flat object whose field names are unique per template (that is why the word
 * template uses `pieces` and the pie uses `parts`): a flat schema keeps the grammar small enough
 * for a 12 GB GPU to decode quickly. Fields that do not belong to the chosen `kind` are ignored.
 */

const str = { type: "string" } as const;
const int = { type: "integer" } as const;
const numberType = { type: "number" } as const;
const strArr = { type: "array", items: str } as const;

const side = {
  type: "object",
  properties: { title: str, points: strArr, emoji: str },
  required: ["title", "points"],
} as const;

export const SCENE_JSON_SCHEMA = {
  type: "object",
  properties: {
    scenes: {
      type: "array",
      minItems: 4,
      maxItems: 8,
      items: {
        type: "object",
        properties: {
          title: str,
          narration: str,
          visual: {
            type: "object",
            properties: {
              kind: { type: "string", enum: [...VISUAL_KINDS] },
              emoji: str,
              caption: str,
              term: str,
              meaning: str,
              parts: int,
              shaded: int,
              label: str,
              items: {
                type: "array",
                items: { type: "object", properties: { label: str, value: numberType }, required: ["label", "value"] },
              },
              unit: str,
              min: numberType,
              max: numberType,
              step: numberType,
              marks: {
                type: "array",
                items: { type: "object", properties: { at: numberType, label: str }, required: ["at"] },
              },
              lines: strArr,
              nodes: {
                type: "array",
                items: { type: "object", properties: { label: str, emoji: str }, required: ["label"] },
              },
              loop: { type: "boolean" },
              left: side,
              right: side,
              headers: strArr,
              rows: { type: "array", items: strArr },
              count: int,
              columns: int,
              highlight: int,
              shape: { type: "string", enum: [...SHAPES] },
              labels: strArr,
              events: {
                type: "array",
                items: { type: "object", properties: { when: str, what: str }, required: ["when", "what"] },
              },
              callouts: {
                type: "array",
                items: { type: "object", properties: { label: str, text: str }, required: ["label"] },
              },
              question: str,
              options: strArr,
              answer: int,
              explain: str,
              points: strArr,
              pieces: strArr,
              word: str,
            },
            required: ["kind"],
          },
        },
        required: ["title", "narration", "visual"],
      },
    },
  },
  required: ["scenes"],
} as const;
