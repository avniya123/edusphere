import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { beatCount } from "../src/lib/scene-script/beats";
import { EXAMPLE_PLAN } from "../src/lib/scene-script/example";
import { buildAuthorMessages, buildDoubtMessages } from "../src/lib/scene-script/prompt";
import { SCENE_JSON_SCHEMA } from "../src/lib/scene-script/schema";
import { VISUAL_KINDS, type SceneVisual } from "../src/lib/scene-script/types";
import { cleanText, normalizeScenePlan, parseStoredPlan } from "../src/lib/scene-script/validate";

console.log("=== Scene script (animated lesson) verification ===\n");

const ctx = (lang: "en" | "te" | "hi" = "en") => ({ topicId: "t1", lang, source: "llm" as const, grounded: false });
const scene = (visual: unknown, narration = "This sentence is spoken aloud by the tutor for the child, about 3 and 5 and 12 and 4.", title = "A title") => ({
  title,
  narration,
  visual,
});
const recap = { kind: "recap", points: ["First point here", "Second point here"] };
const hero = { kind: "hero", emoji: ["🍕"], caption: "Hello" };
const quiz = { kind: "quiz", question: "Pick one?", options: ["a", "b"], answer: 1 };

// 1. The reference lesson (the prompt's worked example) is itself valid.
const ex = normalizeScenePlan(EXAMPLE_PLAN, { ...ctx(), source: "reference" });
assert.ok(ex.ok, `example plan must validate: ${JSON.stringify(ex)}`);
assert.equal(ex.ok && ex.plan.scenes.length, 6);
console.log("[PASS] 1. reference lesson validates (6 scenes)");

// 2. Every one of the 16 templates validates and has at least one reveal beat.
const everyKind: Record<string, unknown> = {
  hero,
  definition: { kind: "definition", term: "Fraction", meaning: "A part of a whole", emoji: "🍕" },
  pie: { kind: "pie", parts: 4, shaded: 3, label: "3 of 4" },
  bars: { kind: "bars", items: [{ label: "A", value: 3 }, { label: "B", value: "5" }], unit: "kg" },
  numberline: { kind: "numberline", min: 0, max: 1, step: 0.25, marks: [{ at: 0.5, label: "1/2" }] },
  steps: { kind: "steps", lines: ["2 + 3 = 5", "5 x 2 = 10"] },
  flow: { kind: "flow", nodes: [{ label: "Sun", emoji: "☀️" }, { label: "Plant", emoji: "🌱" }], loop: true },
  compare: { kind: "compare", left: { title: "Living", points: ["grows"] }, right: { title: "Non-living", points: ["does not grow"] } },
  table: { kind: "table", headers: ["Unit", "Symbol"], rows: [["metre", "m"], ["gram"]] },
  grid: { kind: "grid", emoji: "🍎", count: 12, columns: 4, highlight: 3, label: "12 apples" },
  shape: { kind: "shape", shape: "triangle", labels: ["3 cm", "4 cm", "5 cm"], caption: "Triangle" },
  timeline: { kind: "timeline", events: [{ when: "1947", what: "Independence" }, { when: "1950", what: "Republic" }] },
  labelled: { kind: "labelled", emoji: "🌻", callouts: [{ label: "Petal" }, { label: "Stem", text: "holds the flower" }] },
  quiz,
  recap,
  word: { kind: "word", pieces: ["క", "మ", "లం"], word: "కమలం", meaning: "lotus", emoji: "🪷" },
};
assert.deepEqual(Object.keys(everyKind).sort(), [...VISUAL_KINDS].sort(), "fixture must cover every VISUAL_KIND");
const all = normalizeScenePlan({ scenes: Object.values(everyKind).map((v) => scene(v)) }, { ...ctx(), allowForeignScript: true });
assert.ok(all.ok, JSON.stringify(all));
if (all.ok) {
  assert.equal(all.plan.scenes.length, 9, "plans are capped at maxScenes");
}
for (const [kind, v] of Object.entries(everyKind)) {
  const r = normalizeScenePlan({ scenes: [scene(hero), scene(v), scene(recap)] }, { ...ctx(), allowForeignScript: true });
  assert.ok(r.ok, `${kind}: ${JSON.stringify(r)}`);
  if (r.ok) {
    const got = r.plan.scenes[1].visual;
    assert.equal(got.kind, kind, `${kind} must survive normalization unchanged in kind`);
    assert.ok(beatCount(got as SceneVisual) >= 1, `${kind} needs at least one beat`);
  }
}
console.log("[PASS] 2. all 16 visual templates normalize and have reveal beats");

// 3. Meaningful repairs: what the child reads must match what is drawn.
const repaired = normalizeScenePlan(
  {
    scenes: [
      scene(hero),
      scene({ kind: "pie", parts: 4, shaded: 1, label: "3 out of 8" }),
      scene({
        kind: "numberline",
        min: 0,
        max: 1,
        step: 0.25,
        marks: [
          { at: 0.1, label: "3/4" }, // wrong position, label wins
          { at: 0.75, label: "9/4" }, // outside the line: dropped
          { at: 0.75, label: "0.75" }, // duplicate of the first: dropped
        ],
      }),
      scene(recap),
    ],
  },
  ctx(),
);
assert.ok(repaired.ok);
if (repaired.ok) {
  const pie = repaired.plan.scenes[1].visual;
  assert.deepEqual(pie.kind === "pie" && [pie.parts, pie.shaded], [8, 3], "pie follows its own label");
  const nl = repaired.plan.scenes[2].visual;
  assert.ok(nl.kind === "numberline");
  assert.deepEqual(nl.kind === "numberline" && nl.marks, [{ at: 0.75, label: "3/4" }], "marks sit where their labels say, no duplicates");
}
console.log("[PASS] 3. pie and number-line visuals are repaired to agree with their labels");

// 3b. A chart whose figures the tutor never states is invented data: it is replaced, and flagged for a retry.
const invented = normalizeScenePlan(
  {
    scenes: [
      scene(hero),
      scene(
        { kind: "bars", items: [{ label: "Rice", value: 50 }, { label: "Roti", value: 40 }] },
        "Rice and roti give us energy to run and play every single day.",
      ),
      scene({ kind: "table", headers: ["Food", "Protein"], rows: [["Milk", "4"], ["Curd", "5"]] }, "Milk and curd are rich in protein for strong muscles."),
      scene(
        { kind: "bars", items: [{ label: "3/7", value: 3 }, { label: "5/7", value: 5 }] },
        "Rani ate 3 sevenths of a laddoo and Sita ate 5 sevenths.",
      ),
      scene(recap),
    ],
  },
  ctx(),
);
assert.ok(invented.ok);
if (invented.ok) {
  assert.equal(invented.plan.scenes[1].visual.kind, "hero", "bars with unstated figures are replaced");
  assert.equal(invented.plan.scenes[2].visual.kind, "hero", "tables with unstated figures are replaced");
  assert.equal(invented.plan.scenes[3].visual.kind, "bars", "bars whose figures the tutor says survive");
  assert.equal(invented.warnings.filter((w) => w.includes("never invent numbers")).length, 2);
}
console.log("[PASS] 3b. charts and tables with invented figures are replaced and flagged");

// 4. Language safety: no foreign script anywhere the child can see, no links, no markup.
const hiWithTelugu = normalizeScenePlan(
  {
    scenes: [
      scene(hero, "नमस्ते बच्चो आज हम भिन्न के बारे में सीखेंगे।", "भिन्न क्या है"),
      scene({ kind: "definition", term: "భిన్నం", meaning: "एक भाग" }, "भिन्न किसी पूरी चीज़ का एक भाग होता है।", "परिभाषा"), // Telugu term
      scene(quiz, "अब एक छोटा सवाल हल करते हैं बच्चो।", "प्रश्न"),
      scene(recap, "आज हमने भिन्न के बारे में सीखा बच्चो।", "सारांश"),
    ],
  },
  ctx("hi"),
);
assert.ok(hiWithTelugu.ok === false || hiWithTelugu.plan.scenes.length === 3, "a Hindi scene containing Telugu script must be dropped");
assert.ok(
  hiWithTelugu.ok === false || hiWithTelugu.warnings.some((w) => w.includes("another language")),
  "the drop is explained",
);
assert.equal(cleanText("Go to <b>https://evil.example/x</b> now **please**", 80), "Go to now please");
const english = normalizeScenePlan(
  { scenes: [scene(hero), scene(quiz, "కిరణజన్య సంయోగక్రియ అంటే ఏమిటో ఈ రోజు నేర్చుకుందాం పిల్లలూ."), scene(recap)] },
  ctx("en"),
);
assert.ok(english.ok === false, "English lesson with Telugu narration is rejected");
console.log("[PASS] 4. foreign scripts, links and markup are rejected or stripped");

// 5. Plans that would not teach anything are refused so the caller can retry.
assert.ok(!normalizeScenePlan({ scenes: [scene(hero), scene(hero)] }, ctx()).ok, "too few scenes");
assert.ok(!normalizeScenePlan({ scenes: [scene(hero), scene(hero), scene(hero)] }, ctx()).ok, "one template repeated");
assert.ok(!normalizeScenePlan({ nope: 1 }, ctx()).ok, "no scenes array");
const withBadVisual = normalizeScenePlan({ scenes: [scene(hero), scene({ kind: "pie", parts: 99, shaded: 1 }), scene(recap)] }, ctx());
assert.ok(withBadVisual.ok && withBadVisual.plan.scenes[1].visual.kind === "hero", "an invalid visual degrades to a picture card");
console.log("[PASS] 5. unusable plans are refused; an invalid visual degrades gracefully");

// 6. The JSON-Schema grammar offers exactly the templates the renderer can draw.
const kindEnum = (SCENE_JSON_SCHEMA.properties.scenes.items.properties.visual.properties.kind as unknown as { enum: readonly string[] }).enum;
assert.deepEqual([...kindEnum].sort(), [...VISUAL_KINDS].sort());
console.log("[PASS] 6. JSON schema and renderer agree on the template list");

// 7. Prompts carry the language rule, the grade tone and the worked example.
for (const [lang, marker] of [["te", "తెలుగు"], ["hi", "हिन्दी"], ["en", "simple English"]] as const) {
  const msgs = buildAuthorMessages({
    lang,
    classGrade: 2,
    subjectId: "2-maths",
    subjectName: "Mathematics",
    lessonTitle: "Shapes",
    topicTitle: "Circles",
    excerpts: ["A circle is round."],
  });
  assert.ok(msgs[0].content.includes(marker), `${lang} system prompt names its language`);
  assert.ok(msgs[0].content.includes("Children aged 6-7"), "grade tone is applied");
  assert.ok(msgs[0].content.includes('"kind":"quiz"'), "worked example is included");
  assert.ok(msgs[1].content.includes("A circle is round."), "textbook excerpt reaches the model");
}
const doubt = buildDoubtMessages({ lang: "en", classGrade: 6, subjectName: "Science", topicTitle: "Light", question: "Why is the sky blue?", answer: "Because of scattering of sunlight." });
assert.ok(doubt[1].content.includes("Why is the sky blue?") && doubt[0].content.includes("3 or 4 scenes"));
console.log("[PASS] 7. authoring prompts carry language, grade tone, example and textbook excerpt");

// 8. Every plan already generated on disk is still valid (guards against format drift).
const dir = path.join(process.cwd(), "..", "data", "scene-scripts");
let checked = 0;
for (const lang of ["en", "te", "hi"] as const) {
  const d = path.join(dir, lang);
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d).filter((n) => n.endsWith(".json"))) {
    const topicId = f.replace(/\.json$/, "");
    const parsed = parseStoredPlan(JSON.parse(fs.readFileSync(path.join(d, f), "utf8")), { topicId, lang });
    assert.ok(parsed, `stored plan ${lang}/${f} must re-validate`);
    checked += 1;
  }
}
console.log(`[PASS] 8. ${checked} generated lesson file(s) on disk re-validate`);

console.log("\nAll scene-script checks PASSED.");
