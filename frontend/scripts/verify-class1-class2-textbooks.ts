import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { getSubjectsForClass, findSubjectById, getAllSyllabusChunks } from "@/data/telangana-syllabus";
import { buildDynamicTopicScenes } from "@/lib/scene-teaching-engine";
import { retrieveChunks, synthesizeTeacherExplanation } from "@/lib/rag-engine";
import { buildSyncedLessonPlan } from "@/lib/visual-lesson-builder";
import { books } from "@/data/books";
import type { TeachingLanguage } from "@/types";
import type { SyllabusSubject, SyllabusLesson, SyllabusTopic, ClassGrade } from "@/types/rag";

function buildPlanFor(
  subject: SyllabusSubject,
  lesson: SyllabusLesson,
  topic: SyllabusTopic,
  grade: ClassGrade,
  lang: TeachingLanguage,
) {
  const chunks = getAllSyllabusChunks();
  const retrieved = retrieveChunks(`${lesson.title.en} ${topic.title.en}`, chunks, {
    classGrade: subject.classGrade,
    subjectId: subject.id,
    lessonId: lesson.id,
    topK: 4,
  });
  const teacher = synthesizeTeacherExplanation(topic, subject, lesson, retrieved, lang);
  const plan = buildSyncedLessonPlan(subject, lesson, topic, teacher, grade, lang);
  return { retrieved, teacher, plan };
}

console.log("=== Verifying Class 1 & Class 2 State Syllabus & Textbook Visuals ===");

// 1. Verify Class 1 subjects & textbooks
const c1 = getSubjectsForClass(1);
assert.equal(c1.isExactClass, true, "Class 1 must resolve to exact class");
assert.equal(c1.subjects.length, 4, "Class 1 must have 4 subjects (Maths, English, Telugu, Hindi)");
const expectedC1Subjects = ["1-mathematics", "1-english", "1-telugu", "1-hindi"];
for (const subId of expectedC1Subjects) {
  const sub = c1.subjects.find((s) => s.id === subId);
  assert.ok(sub, `Class 1 subject ${subId} must exist`);
  assert.ok(sub.textbookCoverImage, `${subId} must have textbookCoverImage`);
  assert.ok(
    fs.existsSync(path.join(process.cwd(), "public", sub.textbookCoverImage.replace(/^\//, ""))),
    `Textbook cover ${sub.textbookCoverImage} must exist on disk`,
  );
}
console.log("[PASS] 1. Class 1 subjects & textbook covers verified on disk");

// 2. Verify Class 2 subjects & textbooks
const c2 = getSubjectsForClass(2);
assert.equal(c2.isExactClass, true, "Class 2 must resolve to exact class");
assert.equal(c2.subjects.length, 4, "Class 2 must have 4 subjects (Maths, English, Telugu, Hindi)");
const expectedC2Subjects = ["2-mathematics", "2-english", "2-telugu", "2-hindi"];
for (const subId of expectedC2Subjects) {
  const sub = c2.subjects.find((s) => s.id === subId);
  assert.ok(sub, `Class 2 subject ${subId} must exist`);
  assert.ok(sub.textbookCoverImage, `${subId} must have textbookCoverImage`);
  assert.ok(
    fs.existsSync(path.join(process.cwd(), "public", sub.textbookCoverImage.replace(/^\//, ""))),
    `Textbook cover ${sub.textbookCoverImage} must exist on disk`,
  );
}
console.log("[PASS] 2. Class 2 subjects & textbook covers verified on disk");

// 3. Verify all Class 1 & 2 topic textbook pages exist on disk
let totalClass1and2Topics = 0;
let totalPagesReferenced = 0;
for (const sub of [...c1.subjects, ...c2.subjects]) {
  for (const lesson of sub.lessons) {
    for (const topic of lesson.topics) {
      totalClass1and2Topics++;
      assert.ok(
        topic.textbookPages && topic.textbookPages.length > 0,
        `Topic ${topic.id} must have textbookPages mapped`,
      );
      assert.ok(
        topic.primaryTextbookImage,
        `Topic ${topic.id} must have primaryTextbookImage mapped`,
      );
      for (const pagePath of topic.textbookPages) {
        totalPagesReferenced++;
        const diskPath = path.join(process.cwd(), "public", pagePath.replace(/^\//, ""));
        assert.ok(fs.existsSync(diskPath), `Textbook page ${pagePath} must exist on disk`);
      }
    }
  }
}
console.log(`[PASS] 3. All ${totalClass1and2Topics} topics verified with ${totalPagesReferenced} page references existing on disk`);

// 4. Verify Scene Engine generates textbook cues for Class 1 Telugu (తబల)
const telugu1 = findSubjectById("1-telugu")!;
const teluguLesson = telugu1.lessons[0];
const teluguTopic = teluguLesson.topics[0];
const { plan: teluguPlan } = buildPlanFor(telugu1, teluguLesson, teluguTopic, 1, "te");
const teluguScenes = buildDynamicTopicScenes({
  subject: telugu1,
  lesson: teluguLesson,
  topic: teluguTopic,
  theme: teluguPlan.theme,
  classGrade: 1,
  lang: "te",
  steps: teluguPlan.steps,
  hotspots: teluguPlan.hotspots,
  realWorldExamples: teluguPlan.realWorldExamples,
});
assert.ok(teluguScenes.length >= 3, "Class 1 Telugu must produce at least 3 scenes");
assert.ok(
  teluguScenes.some((s) => s.assetRef && s.assetRef.includes("/textbooks/class-1/telugu/")),
  "Class 1 Telugu scenes must reference official textbook page images",
);
assert.ok(
  teluguScenes.some((s) => s.visualCues?.some((c) => c.assetRef && c.assetRef.includes("/textbooks/class-1/telugu/"))),
  "Class 1 Telugu cues must carry textbook page assetRef",
);
console.log(`[PASS] 4. Class 1 Telugu topic '${teluguTopic.title.te}' generates ${teluguScenes.length} textbook-backed scenes`);

// 5. Verify Scene Engine generates textbook cues for Class 1 English (Ammu and Her Family)
const eng1 = findSubjectById("1-english")!;
const engLesson = eng1.lessons[0];
const engTopic = engLesson.topics[0];
const { plan: engPlan } = buildPlanFor(eng1, engLesson, engTopic, 1, "en");
const engScenes = buildDynamicTopicScenes({
  subject: eng1,
  lesson: engLesson,
  topic: engTopic,
  theme: engPlan.theme,
  classGrade: 1,
  lang: "en",
  steps: engPlan.steps,
  hotspots: engPlan.hotspots,
  realWorldExamples: engPlan.realWorldExamples,
});
assert.ok(engScenes.length >= 3, "Class 1 English must produce at least 3 scenes");
assert.ok(
  engScenes.some((s) => s.assetRef && s.assetRef.includes("/textbooks/class-1/english/")),
  "Class 1 English scenes must reference official textbook page images",
);
console.log(`[PASS] 5. Class 1 English topic '${engTopic.title.en}' generates ${engScenes.length} textbook-backed scenes`);

// 6. Verify Scene Engine generates textbook cues for Class 2 Maths
const math2 = findSubjectById("2-mathematics")!;
const mathLesson = math2.lessons[0];
const mathTopic = mathLesson.topics[0];
const { plan: mathPlan } = buildPlanFor(math2, mathLesson, mathTopic, 2, "en");
const mathScenes = buildDynamicTopicScenes({
  subject: math2,
  lesson: mathLesson,
  topic: mathTopic,
  theme: mathPlan.theme,
  classGrade: 2,
  lang: "en",
  steps: mathPlan.steps,
  hotspots: mathPlan.hotspots,
  realWorldExamples: mathPlan.realWorldExamples,
});
assert.ok(mathScenes.length >= 3, "Class 2 Maths must produce at least 3 scenes");
assert.ok(
  mathScenes.some((s) => s.assetRef && s.assetRef.includes("/textbooks/class-2/maths/")),
  "Class 2 Maths scenes must reference official textbook page images",
);
console.log(`[PASS] 6. Class 2 Maths topic '${mathTopic.title.en}' generates ${mathScenes.length} textbook-backed scenes`);

// 7. Verify All Parts in Class 2 English Unit 1 and Textbook-First Teaching Flow
const eng2 = findSubjectById("2-english")!;
assert.ok(eng2, "Class 2 English must exist");
const eng2Lesson1 = eng2.lessons[0];
assert.equal(eng2Lesson1.topics.length, 9, "Class 2 English Unit 1 must have 9 topics covering Part I to Part VI (including IV.A-G)");

const expectedParts = [
  "2-eng-l1-p1", // Part I: Picture Interaction
  "2-eng-l1-p2", // Part II.A & B: Listening & Speaking
  "2-eng-l1-p3", // Part III.A & B: Story - Ammu and Her Family
  "2-eng-l1-p4a", // Part IV.A & B: Phonics & Letter Tracing
  "2-eng-l1-p4c", // Part IV.C: Vocabulary
  "2-eng-l1-p4de", // Part IV.D & E: Self Introduction
  "2-eng-l1-p4fg", // Part IV.F & G: Writing
  "2-eng-l1-p5", // Part V: Action Song
  "2-eng-l1-p6", // Part VI: Picture Story
];
for (const pid of expectedParts) {
  const top = eng2Lesson1.topics.find((t) => t.id === pid);
  assert.ok(top, `Class 2 English Unit 1 must contain part ${pid}`);
  assert.ok(top.textbookPageText && (top.textbookPageText.en || top.textbookPageText.te), `Part ${pid} must have textbookPageText`);
  assert.ok(top.standardExplanation && (top.standardExplanation.en || top.standardExplanation.te), `Part ${pid} must have standardExplanation`);
}
console.log("[PASS] 7. All 9 parts of Class 2 English Unit 1 (Parts I, II.A-B, III, IV.A-G, V, VI) verified with full page text and standard explanations");

// 8. Verify AI Tutor: Reads the Page FIRST, then gives Simple Explanation
const testTopic = eng2Lesson1.topics[0]; // Part I
const { plan: part1Plan } = buildPlanFor(eng2, eng2Lesson1, testTopic, 2, "en");
const part1Scenes = buildDynamicTopicScenes({
  subject: eng2,
  lesson: eng2Lesson1,
  topic: testTopic,
  theme: part1Plan.theme,
  classGrade: 2,
  lang: "en",
  steps: part1Plan.steps,
  hotspots: part1Plan.hotspots,
  realWorldExamples: part1Plan.realWorldExamples,
});

assert.ok(part1Scenes.length >= 4, "Textbook topic must generate at least 4 scenes (Read, Explain, Practice, Check)");

// Scene 1: Read the Page FIRST
const s1 = part1Scenes[0];
assert.equal(s1.isReadingBeat, true, "Scene 1 MUST be a reading beat (tutor reads page first)");
assert.ok(s1.formatBadge?.includes("Read the Page"), `Scene 1 format badge must be 'Read the Page', got: ${s1.formatBadge}`);
assert.ok(s1.textbookText && s1.textbookText.length > 0, "Scene 1 must contain the printed textbook text");
assert.ok(s1.narration.includes("read this textbook page together"), "Scene 1 narration must invite the child to read along");
assert.ok(s1.visualCues?.[0]?.isReadingBeat, "Scene 1 cue must flag isReadingBeat for UI highlighting");

// Scene 2: Teacher's Simple Explanation
const s2 = part1Scenes[1];
assert.equal(s2.isReadingBeat, false, "Scene 2 must be teacher explanation beat");
assert.ok(s2.formatBadge?.includes("Teacher's Explanation"), `Scene 2 format badge must be 'Teacher's Explanation', got: ${s2.formatBadge}`);
assert.ok(s2.narration.includes("understand what this page teaches us"), "Scene 2 narration must explain standard meaning to child");
console.log("[PASS] 8. AI Tutor verified: Scene 1 reads textbook page first, Scene 2 delivers simple standard explanation");

// 9. Verify Digital Library books
const class1Books = books.filter((b) => b.classGrade === 1 && b.isScertTextbook);
const class2Books = books.filter((b) => b.classGrade === 2 && b.isScertTextbook);
assert.equal(class1Books.length, 4, "Must have 4 Class 1 SCERT textbooks in Digital Library");
assert.equal(class2Books.length, 4, "Must have 4 Class 2 SCERT textbooks in Digital Library");
for (const b of [...class1Books, ...class2Books]) {
  assert.ok(b.coverUrl, `Book ${b.id} must have coverUrl`);
  assert.ok(
    fs.existsSync(path.join(process.cwd(), "public", b.coverUrl.replace(/^\//, ""))),
    `Book cover ${b.coverUrl} must exist on disk`,
  );
  assert.ok(b.chapters && b.chapters.length > 0, `Book ${b.id} must have chapter navigation`);
}
console.log("[PASS] 9. Digital Library contains 8 official SCERT textbooks with valid covers & chapters");

console.log("\nALL CLASS 1 & 2 STATE SYLLABUS & TEXTBOOK TESTS PASSED!");
