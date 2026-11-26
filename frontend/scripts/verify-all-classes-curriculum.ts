import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  allSyllabusSubjects,
  getAllSyllabusChunks,
  getSubjectsForClass,
} from "@/data/telangana-syllabus";
import { books, collections, getBooksForClass } from "@/data/books";
import { buildSyncedLessonPlan } from "@/lib/visual-lesson-builder";
import type { ClassGrade } from "@/types/rag";

function checkFileExists(relPath: string): boolean {
  // relPath e.g. "/textbooks/class-3/evs/page-001.webp"
  const cleanPath = relPath.replace(/^\//, "");
  const fullPath = path.join(process.cwd(), "public", cleanPath);
  return fs.existsSync(fullPath);
}

function verifyAllClassesRegistered(): void {
  console.log("\n=== 1. Verifying All Classes 1 to 10 Registry ===");
  for (let grade = 1; grade <= 10; grade++) {
    const classInfo = getSubjectsForClass(grade as ClassGrade);
    assert.equal(classInfo.isExactClass, true, `Grade ${grade} must be an exact class`);
    assert.equal(classInfo.sourceClass, grade, `Grade ${grade} sourceClass must be ${grade}`);
    assert.ok(classInfo.subjects.length >= 4, `Grade ${grade} must have at least 4 subjects (has ${classInfo.subjects.length})`);
    console.log(`[PASS] Class ${grade}: ${classInfo.subjects.length} subjects registered (isExactClass=true)`);
  }
}

function verifyTextbookImagesOnDisk(): void {
  console.log("\n=== 2. Verifying Textbook Images & Covers on Disk ===");
  let checkedCovers = 0;
  let checkedPages = 0;

  for (const subject of allSyllabusSubjects) {
    if (subject.textbookCoverImage) {
      assert.ok(
        checkFileExists(subject.textbookCoverImage),
        `Cover image ${subject.textbookCoverImage} missing for ${subject.id}`,
      );
      checkedCovers++;
    }

    for (const lesson of subject.lessons) {
      for (const topic of lesson.topics) {
        if (topic.primaryTextbookImage) {
          assert.ok(
            checkFileExists(topic.primaryTextbookImage),
            `Primary image ${topic.primaryTextbookImage} missing for topic ${topic.id}`,
          );
          checkedPages++;
        }
        for (const p of topic.textbookPages ?? []) {
          assert.ok(
            checkFileExists(p),
            `Textbook page ${p} missing for topic ${topic.id}`,
          );
        }
      }
    }
  }
  console.log(`[PASS] Verified ${checkedCovers} textbook covers and ${checkedPages} topic page images on disk`);
}

function verifyCurriculumStructureAndCompleteness(): void {
  console.log("\n=== 3. Verifying Section Labels, Page Text & Standard Explanations ===");
  let totalTopics = 0;

  for (const subject of allSyllabusSubjects) {
    for (const lesson of subject.lessons) {
      for (const topic of lesson.topics) {
        totalTopics++;
        assert.ok(topic.sectionLabel && topic.sectionLabel.trim().length > 0, `Topic ${topic.id} missing sectionLabel`);
        assert.ok(topic.textbookPageText, `Topic ${topic.id} missing textbookPageText`);
        assert.ok(topic.standardExplanation, `Topic ${topic.id} missing standardExplanation`);
        assert.ok(topic.keyPoints && topic.keyPoints.length >= 1, `Topic ${topic.id} must have keyPoints`);
        assert.ok(topic.examples && topic.examples.length >= 1, `Topic ${topic.id} must have examples`);
        assert.ok(topic.concepts && topic.concepts.length >= 1, `Topic ${topic.id} must have concepts`);

        // Language purity checks
        if (subject.id.endsWith("-telugu")) {
          const teText = topic.textbookPageText.te || "";
          const teExpl = topic.standardExplanation.te || "";
          assert.ok(teText.trim().length > 0, `Telugu topic ${topic.id} missing Telugu page text`);
          assert.ok(teExpl.trim().length > 0, `Telugu topic ${topic.id} missing Telugu explanation`);
        }
        if (subject.id.endsWith("-hindi")) {
          const hiText = topic.textbookPageText.hi || "";
          const hiExpl = topic.standardExplanation.hi || "";
          assert.ok(hiText.trim().length > 0, `Hindi topic ${topic.id} missing Hindi page text`);
          assert.ok(hiExpl.trim().length > 0, `Hindi topic ${topic.id} missing Hindi explanation`);
        }
      }
    }
  }
  console.log(`[PASS] Verified ${totalTopics} curriculum topics across all 10 grades for structure, text, and language purity`);
}

function verifyAiTutorTeachingEngineAllGrades(): void {
  console.log("\n=== 4. Verifying AI Tutor: Reading Page First + Detailed Explanation ===");
  for (let grade = 1; grade <= 10; grade++) {
    const classInfo = getSubjectsForClass(grade as ClassGrade);
    const sampleSubject = classInfo.subjects[0];
    const sampleLesson = sampleSubject.lessons[0];
    const sampleTopic = sampleLesson.topics[0];

    const lang = sampleSubject.id.endsWith("-telugu") ? "te" : sampleSubject.id.endsWith("-hindi") ? "hi" : "en";
    const plan = buildSyncedLessonPlan(
      sampleSubject,
      sampleLesson,
      sampleTopic,
      null,
      grade as ClassGrade,
      lang,
    );

    const scenes = plan.sceneTimeline ?? [];

    assert.ok(scenes.length >= 3, `Class ${grade} topic ${sampleTopic.id} must generate at least 3 scenes (got ${scenes.length})`);
    
    // Scene 1: Must be Read the Page
    const s1 = scenes[0];
    assert.equal(s1.isReadingBeat, true, `Class ${grade} Scene 1 must be Reading Beat (isReadingBeat=true)`);
    assert.ok(
      s1.narration.includes("చదువుదాం") || s1.narration.includes("पढ़ते हैं") || s1.narration.includes("together") || s1.narration.includes("read"),
      `Class ${grade} Scene 1 narration must invite student to read the page`,
    );

    // Scene 2: Teacher's Explanation
    const s2 = scenes[1];
    assert.ok(
      s2.title.includes("వివరణ") || s2.title.includes("व्याख्या") || s2.title.includes("Explanation") || s2.title.includes("భావం"),
      `Class ${grade} Scene 2 title must be teacher's explanation`,
    );

    console.log(`[PASS] Class ${grade} (${sampleSubject.id} -> ${sampleTopic.id}): ${scenes.length} dynamic scenes generated with Read Beat & Teacher Explanation`);
  }
}

function verifyRagKnowledgeIngestion(): void {
  console.log("\n=== 5. Verifying RAG Knowledge Store & Indexing ===");
  const chunks = getAllSyllabusChunks();
  assert.ok(chunks.length >= 60, `RAG store must contain indexed chunks (has ${chunks.length})`);
  for (let grade = 1; grade <= 10; grade++) {
    const gradeChunks = chunks.filter((c) => c.classGrade === grade);
    assert.ok(gradeChunks.length >= 1, `RAG store must contain chunks for Grade ${grade}`);
  }
  console.log(`[PASS] RAG store successfully indexed ${chunks.length} knowledge chunks across all 10 grades`);
}

function verifyDigitalLibraryCoverage(): void {
  console.log("\n=== 6. Verifying Digital Library Coverage Across All 10 Classes ===");
  const scertBooks = books.filter((b) => b.isScertTextbook);
  assert.equal(scertBooks.length, 56, `Digital Library must contain all 56 SCERT textbooks (found ${scertBooks.length})`);
  
  for (let grade = 1; grade <= 10; grade++) {
    const classBooks = getBooksForClass(grade);
    assert.ok(classBooks.length >= 4, `Class ${grade} must have at least 4 textbooks (found ${classBooks.length})`);
    
    // Verify collection exists
    const coll = collections.find((c) => c.id === `c-scert-class${grade}`);
    assert.ok(coll, `Class ${grade} must have an official collection c-scert-class${grade}`);
    assert.ok(coll.bookIds.length >= 4, `Class ${grade} collection must list textbooks`);
  }
  console.log(`[PASS] Digital Library verified with all 56 official SCERT textbooks and 10 class collections`);
}

function main(): void {
  console.log("Starting Full Curriculum Verification for Classes 1 to 10...");
  verifyAllClassesRegistered();
  verifyTextbookImagesOnDisk();
  verifyCurriculumStructureAndCompleteness();
  verifyAiTutorTeachingEngineAllGrades();
  verifyRagKnowledgeIngestion();
  verifyDigitalLibraryCoverage();
  console.log("\n=======================================================");
  console.log("ALL TELANGANA SCERT CLASSES 1-10 CURRICULUM CHECKS PASSED!");
  console.log("=======================================================\n");
}

main();
