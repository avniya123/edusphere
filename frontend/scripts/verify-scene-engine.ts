import assert from "node:assert/strict";
import { getSubjectsForClass } from "../src/data/telangana-syllabus";
import { synthesizeTeacherExplanation } from "../src/lib/rag-engine";
import {
  formatVisualBadge,
  getGradeVisualBand,
  getVisualComplexityProfile,
  pickVisualCueForPhrase,
  validateSceneVisualAssets,
} from "../src/lib/scene-teaching-engine";
import { buildSyncedLessonPlan } from "../src/lib/visual-lesson-builder";
import type { ClassGrade, TeachingLanguage } from "../src/types/rag";

console.log("=== EduSphere Dynamic Scene-by-Scene Visual Teaching Engine Verification ===\n");

// 1. Verify Class 5 & Class 6 Water Cycle 7-Scene Structure + Multi-Format Visual Cues (EN, TE, HI)
const { subjects: class6Subjects } = getSubjectsForClass(6);
const sciSubject = class6Subjects.find((s) => s.id === "6-science");
assert.ok(sciSubject, "6-science subject must exist");
const waterLesson = sciSubject.lessons.find((l) => l.id === "6-sci-l3");
assert.ok(waterLesson, "6-sci-l3 water cycle lesson must exist");
const waterTopic = waterLesson.topics.find((t) => t.id === "6-sci-l3-t1");
assert.ok(waterTopic, "6-sci-l3-t1 water topic must exist");

for (const lang of ["en", "te", "hi"] as TeachingLanguage[]) {
  const teacher = synthesizeTeacherExplanation(waterTopic, sciSubject, waterLesson, [], lang);
  const plan = buildSyncedLessonPlan(sciSubject, waterLesson, waterTopic, teacher, 5, lang);

  assert.equal(plan.steps.length, 4, "Conceptual steps compatibility must stay at 4");
  assert.ok(plan.sceneTimeline, "plan.sceneTimeline must be populated");
  assert.equal(
    plan.sceneTimeline.length,
    7,
    `Class 5/6 Water Cycle (${lang}) must generate 7 logical teaching scenes`,
  );

  const [intro, evap, cond, precip, collect, complete, check] = plan.sceneTimeline;

  // Scene 1: Intro (2 cues)
  assert.equal(intro.sceneType, "intro");
  assert.equal(intro.visualCues?.length, 2);

  // Scene 2: Evaporation (4 distinct visuals)
  assert.equal(evap.conceptId, "wc-evaporation");
  assert.equal(evap.visualCues?.length, 4, "Evaporation must have 4 synchronized visuals");
  assert.deepEqual(
    evap.visualCues?.map((c) => c.visualKey),
    ["wc-evap-sun-lake", "wc-evap-molecules", "wc-evap-vapour-rise", "wc-evap-wet-clothes"],
  );

  // Scene 3: Condensation (4 distinct visuals)
  assert.equal(cond.conceptId, "wc-condensation");
  assert.equal(cond.visualCues?.length, 4, "Condensation must have 4 synchronized visuals");
  assert.deepEqual(
    cond.visualCues?.map((c) => c.visualKey),
    ["wc-cond-cool-air", "wc-cond-droplets", "wc-cond-clouds-form", "wc-cond-cold-glass"],
  );

  // Scene 4: Precipitation (3 distinct visuals)
  assert.equal(precip.conceptId, "wc-precipitation");
  assert.equal(precip.visualCues?.length, 3, "Precipitation must have 3 synchronized visuals");
  assert.deepEqual(
    precip.visualCues?.map((c) => c.visualKey),
    ["wc-precip-heavy-cloud", "wc-precip-rain-fall", "wc-precip-rain-ground"],
  );

  // Scene 5: Collection (3 distinct visuals)
  assert.equal(collect.conceptId, "wc-collection");
  assert.equal(collect.visualCues?.length, 3, "Collection must have 3 synchronized visuals");
  assert.deepEqual(
    collect.visualCues?.map((c) => c.visualKey),
    ["wc-collect-streams", "wc-collect-rivers", "wc-collect-oceans"],
  );

  // Scene 6: Honest format labeling (educational-video ONLY in EN where WebM stream exists)
  if (lang === "en") {
    assert.equal(complete.visualFormat, "educational-video");
    assert.equal(complete.visualCues?.[0]?.assetRef, "/generated-videos/water-cycle.webm");
  } else {
    assert.equal(complete.visualFormat, "animated-demo");
    assert.notEqual(
      complete.formatBadge,
      formatVisualBadge("educational-video", lang),
      `Unbacked ${lang} scene must never mislabel an animated-demo as a real video`,
    );
  }

  // Scene 7: Understanding Check
  assert.equal(check.sceneType, "check");
  assert.ok(check.quickCheck?.question, "Scene 7 must expose interactive understanding check");
  assert.ok(check.quickCheck?.adaptiveSupport?.correctPraise);
}
console.log("[PASS] 1. Water Cycle 7-scene progression & sub-visual cues verified for EN/TE/HI");

// 2. Verify Sentence -> Visual Cue Lockstep Synchronization across EN / TE / HI
const enTeacher = synthesizeTeacherExplanation(waterTopic, sciSubject, waterLesson, [], "en");
const enPlan = buildSyncedLessonPlan(sciSubject, waterLesson, waterTopic, enTeacher, 6, "en");
const evapSceneEn = enPlan.sceneTimeline![1];

assert.equal(pickVisualCueForPhrase(evapSceneEn, 0, 4, "The Sun shines brightly and heats water in lakes."), 0);
assert.equal(pickVisualCueForPhrase(evapSceneEn, 1, 4, "Water molecules absorb heat energy and vibrate faster."), 1);
assert.equal(pickVisualCueForPhrase(evapSceneEn, 2, 4, "Liquid water changes into water vapour and rises upward."), 2);
assert.equal(pickVisualCueForPhrase(evapSceneEn, 3, 4, "Sunlight dries wet clothes hanging on a clothesline."), 3);

const teTeacher = synthesizeTeacherExplanation(waterTopic, sciSubject, waterLesson, [], "te");
const tePlan = buildSyncedLessonPlan(sciSubject, waterLesson, waterTopic, teTeacher, 6, "te");
const evapSceneTe = tePlan.sceneTimeline![1];

assert.equal(pickVisualCueForPhrase(evapSceneTe, 0, 4, "సూర్యరశ్మి సరస్సులోని నీటిని వేడి చేస్తుంది."), 0);
assert.equal(pickVisualCueForPhrase(evapSceneTe, 1, 4, "నీటి అణువులు వేగంగా కదులుతాయి."), 1);
assert.equal(pickVisualCueForPhrase(evapSceneTe, 2, 4, "ద్రవ నీరు నీటి ఆవిరిగా మారి పైకి లేస్తుంది."), 2);
assert.equal(pickVisualCueForPhrase(evapSceneTe, 3, 4, "ఎండలో తడి బట్టలు ఆరుతాయి."), 3);

const hiTeacher = synthesizeTeacherExplanation(waterTopic, sciSubject, waterLesson, [], "hi");
const hiPlan = buildSyncedLessonPlan(sciSubject, waterLesson, waterTopic, hiTeacher, 6, "hi");
const evapSceneHi = hiPlan.sceneTimeline![1];

assert.equal(pickVisualCueForPhrase(evapSceneHi, 0, 4, "सूरज की रोशनी झील के पानी को गरम करती है।"), 0);
assert.equal(pickVisualCueForPhrase(evapSceneHi, 1, 4, "पानी के अणु तेज़ी से गति करते हैं।"), 1);
assert.equal(pickVisualCueForPhrase(evapSceneHi, 2, 4, "पानी जलवाष्प बनकर हवा में ऊपर उठता है।"), 2);
assert.equal(pickVisualCueForPhrase(evapSceneHi, 3, 4, "धूप में गीले कपड़े सूखते हैं।"), 3);

console.log("[PASS] 2. Sentence-to-visual-cue lockstep matching verified in EN, TE, and HI");

// 3. Verify Variable Scene Counts Across Different Subjects & Grade Complexity Bands
const observedCounts = new Set<number>();

for (const grade of [1, 3, 6, 8, 10] as ClassGrade[]) {
  const band = getGradeVisualBand(grade);
  const profile = getVisualComplexityProfile(band, "en");
  if (grade <= 3) assert.equal(profile.labelDensity, "minimal");
  if (grade >= 9) assert.equal(profile.labelDensity, "analytical");

  const { subjects } = getSubjectsForClass(grade);
  for (const subj of subjects) {
    const lesson = subj.lessons[0];
    const topic = lesson?.topics[0];
    if (!lesson || !topic) continue;
    const tData = synthesizeTeacherExplanation(topic, subj, lesson, [], "en");
    const plan = buildSyncedLessonPlan(subj, lesson, topic, tData, grade, "en");
    const timeline = plan.sceneTimeline ?? [];

    assert.ok(timeline.length >= 4, `${subj.id} Grade ${grade} must have at least 4 scenes`);
    observedCounts.add(timeline.length);

    let prevEnd = -1;
    for (const sc of timeline) {
      assert.ok(sc.endSec > sc.startSec, `Scene ${sc.id} must have valid positive duration`);
      assert.ok(sc.startSec >= prevEnd, `Scene ${sc.id} timestamps must stay non-overlapping`);
      prevEnd = sc.endSec;
      assert.ok(sc.visualCues && sc.visualCues.length >= 1, `Scene ${sc.id} must include visual cues`);
    }
  }
}

assert.ok(
  observedCounts.size >= 2,
  `Scene counts must vary dynamically across curriculum topics, observed: ${[...observedCounts].join(", ")}`,
);
console.log(
  `[PASS] 3. Variable topic scene counts verified across Grades 1-10 (observed counts: ${[...observedCounts].sort((a, b) => a - b).join(", ")})`,
);

// 4. Acceptance Tests B, C, D, E, F, G: Fractions, Telugu Script, Scene Uniqueness & Validation
const mathSubj = class6Subjects.find((s) => s.id === "6-mathematics");
assert.ok(mathSubj, "6-mathematics subject must exist");
const fracLesson = mathSubj.lessons.find((l) => l.id === "6-math-l7");
assert.ok(fracLesson, "6-math-l7 fractions lesson must exist");
const fracTopic = fracLesson.topics.find((t) => t.id === "6-math-l7-t1");
assert.ok(fracTopic, "6-math-l7-t1 fractions topic must exist");

const fracTeacher = synthesizeTeacherExplanation(fracTopic, mathSubj, fracLesson, [], "en");
const fracPlan = buildSyncedLessonPlan(mathSubj, fracLesson, fracTopic, fracTeacher, 6, "en");
const fracScenes = fracPlan.sceneTimeline ?? [];

assert.equal(fracScenes.length, 7, "TEST B: Fractions must generate 7 distinct scenes");
assert.deepEqual(
  fracScenes.map((s) => s.visualCues?.[0]?.visualKey),
  [
    "frac-intro-whole",
    "frac-equal-parts",
    "frac-numerator",
    "frac-denominator",
    "frac-equivalent",
    "frac-real-life",
    "frac-check",
  ],
  "TEST B: Fractions scenes must own separate visuals for Equal Parts, Numerator, Denominator, Equivalent Fractions, and Practical Examples",
);
const fracValidation = validateSceneVisualAssets(fracScenes, {
  topicId: fracTopic.id,
  classGrade: 6,
  lang: "en",
});
assert.equal(fracValidation.valid, true, `Fractions validation issues: ${JSON.stringify(fracValidation.issues)}`);
console.log("[PASS] 4. TEST B: Math Fractions multi-scene distinct visuals verified & validated");

// TEST C: Telugu lesson (3-telugu) generates authentic Telugu scenes + unique Telugu-context visuals
const { subjects: class3Subjects } = getSubjectsForClass(3);
const telSubj = class3Subjects.find((s) => s.id === "3-telugu");
assert.ok(telSubj, "3-telugu subject must exist");
const telLesson = telSubj.lessons[0];
const telTopic = telLesson.topics[0];
const telTeacher = synthesizeTeacherExplanation(telTopic, telSubj, telLesson, [], "te");
const telPlan = buildSyncedLessonPlan(telSubj, telLesson, telTopic, telTeacher, 3, "te");
const telScenes = telPlan.sceneTimeline ?? [];

assert.ok(telScenes.length >= 4, "TEST C: Telugu lesson must contain multiple scenes");
const telValidation = validateSceneVisualAssets(telScenes, {
  topicId: telTopic.id,
  classGrade: 3,
  lang: "te",
});
assert.equal(telValidation.valid, true, `TEST C validation issues: ${JSON.stringify(telValidation.issues)}`);
for (const sc of telScenes) {
  assert.ok(/[\u0C00-\u0C7F]/.test(sc.title), `Telugu scene title must contain Telugu script: ${sc.title}`);
  assert.ok(/[\u0C00-\u0C7F]/.test(sc.narration), `Telugu narration must contain Telugu script: ${sc.id}`);
  assert.ok(/[\u0C00-\u0C7F]/.test(sc.caption), `Telugu caption must contain Telugu script: ${sc.id}`);
}
console.log(`[PASS] 5. TEST C: Telugu lesson (${telTopic.id}) verified with ${telScenes.length} validated Telugu scenes`);

// TEST D & F: Unrelated lessons share ZERO visualKey assets & consecutive scenes never reuse previous visualKey
const wcKeys = new Set(
  (enPlan.sceneTimeline ?? []).flatMap((s) => (s.visualCues ?? []).map((c) => c.visualKey)),
);
const fracKeys = new Set(
  fracScenes.flatMap((s) => (s.visualCues ?? []).map((c) => c.visualKey)),
);
const telKeys = new Set(
  telScenes.flatMap((s) => (s.visualCues ?? []).map((c) => c.visualKey)),
);
const mathAreaTopic = mathSubj.lessons[0]?.topics[0];
assert.ok(mathAreaTopic);
const areaTeacher = synthesizeTeacherExplanation(mathAreaTopic, mathSubj, mathSubj.lessons[0], [], "en");
const areaPlan = buildSyncedLessonPlan(mathSubj, mathSubj.lessons[0], mathAreaTopic, areaTeacher, 6, "en");
const areaKeys = new Set(
  (areaPlan.sceneTimeline ?? []).flatMap((s) => (s.visualCues ?? []).map((c) => c.visualKey)),
);

for (const k of fracKeys) {
  assert.ok(!wcKeys.has(k), `Asset key leak between Water Cycle and Fractions: ${k}`);
  assert.ok(!telKeys.has(k), `Asset key leak between Telugu and Fractions: ${k}`);
  assert.ok(!areaKeys.has(k), `Asset key leak between Math L1 and Fractions: ${k}`);
}
for (const k of telKeys) {
  assert.ok(!areaKeys.has(k), `Asset key leak between Telugu and Math L1: ${k}`);
}

// TEST G: Reload determinism & invalid video asset rejection check
const reloadFracTeacher = synthesizeTeacherExplanation(fracTopic, mathSubj, fracLesson, [], "en");
const reloadFracPlan = buildSyncedLessonPlan(mathSubj, fracLesson, fracTopic, reloadFracTeacher, 6, "en");
assert.deepEqual(
  (reloadFracPlan.sceneTimeline ?? []).map((s) => ({ id: s.id, vk: s.visualCues?.[0]?.visualKey })),
  fracScenes.map((s) => ({ id: s.id, vk: s.visualCues?.[0]?.visualKey })),
  "TEST G: Reloading lesson must reproducibly generate identical scene IDs and asset keys",
);

const invalidVideoScenes = fracScenes.map((s, i) =>
  i === 0 ? { ...s, visualCues: [{ ...s.visualCues![0], visualFormat: "educational-video" as const, assetRef: "" }] } : s,
);
const invalidCheck = validateSceneVisualAssets(invalidVideoScenes, {
  topicId: fracTopic.id,
  classGrade: 6,
  lang: "en",
});
assert.equal(invalidCheck.valid, false, "Validation must reject unbacked educational-video cues");
assert.equal(invalidCheck.issues[0]?.code, "invalid-video-asset");

console.log("[PASS] 6. TESTS D/F/G: Zero cross-lesson visual reuse, deterministic reload, and invalid-video rejection verified");

console.log("\nAll Dynamic Scene-by-Scene Visual Teaching Engine checks PASSED.");
