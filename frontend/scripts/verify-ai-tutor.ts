import assert from "node:assert/strict";
import {
  allSyllabusSubjects,
  findSubjectById,
  getAllSyllabusChunks,
} from "@/data/telangana-syllabus";
import { studentProfiles } from "@/data/students";
import { getGradeAdaptationProfile } from "@/lib/grade-adapter";
import { checkNativeVoiceAvailability } from "@/lib/human-speech";
import {
  resolveLessonLanguage,
  validateLanguagePurity,
  validateSyncedPlanLanguage,
} from "@/lib/language-intelligence";
import {
  generateTopicAssignment,
  retrieveChunks,
  synthesizeDoubtAnswer,
  synthesizeTeacherExplanation,
} from "@/lib/rag-engine";
import { buildSyncedLessonPlan } from "@/lib/visual-lesson-builder";
import type { TeachingLanguage } from "@/types";
import type { ClassGrade, SyllabusLesson, SyllabusSubject, SyllabusTopic } from "@/types/rag";

interface MockVoice {
  name: string;
  lang: string;
  default: boolean;
  localService: boolean;
  voiceURI: string;
}

function asVoices(items: MockVoice[]): SpeechSynthesisVoice[] {
  return items as unknown as SpeechSynthesisVoice[];
}

function findTopicMatching(
  subject: SyllabusSubject,
  keyword: string,
): { lesson: SyllabusLesson; topic: SyllabusTopic } {
  const lower = keyword.toLowerCase();
  for (const lesson of subject.lessons) {
    for (const topic of lesson.topics) {
      const hay = `${lesson.id} ${lesson.title.en} ${topic.id} ${topic.title.en} ${topic.concepts.join(" ")}`.toLowerCase();
      if (hay.includes(lower)) {
        return { lesson, topic };
      }
    }
  }
  const fallbackLesson = subject.lessons[0];
  return { lesson: fallbackLesson, topic: fallbackLesson.topics[0] };
}

let cachedChunks: ReturnType<typeof getAllSyllabusChunks> | null = null;
function getCachedChunks() {
  if (!cachedChunks) {
    cachedChunks = getAllSyllabusChunks();
  }
  return cachedChunks;
}

function buildPlanFor(
  subject: SyllabusSubject,
  lesson: SyllabusLesson,
  topic: SyllabusTopic,
  grade: ClassGrade,
  lang: TeachingLanguage,
) {
  const chunks = getCachedChunks();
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

function testTeluguSubjectLanguageIntelligence(): void {
  const teluguSubject = findSubjectById("3-telugu");
  assert.ok(teluguSubject, "3-telugu subject must exist");

  const resolved = resolveLessonLanguage({ subject: teluguSubject, uiLang: "en" });
  assert.equal(resolved.activeLang, "te", "Telugu subject must default to 'te' even when UI is 'en'");
  assert.equal(resolved.subjectDefaultLang, "te");
  assert.ok(resolved.allowedLanguages.includes("te"));

  for (const lesson of teluguSubject.lessons) {
    for (const topic of lesson.topics) {
      const { retrieved, teacher, plan } = buildPlanFor(teluguSubject, lesson, topic, 3, "te");
      assert.equal(plan.teachingLanguage, "te");
      assert.equal(plan.steps.length, 4, `Expected 4 synced steps for ${topic.id}`);
      assert.ok(teacher.segments.length >= 1);

      const introCheck = validateLanguagePurity(teacher.segments[0].spokenText, "te");
      assert.ok(
        introCheck.isValid,
        `Telugu segment[0] leaked non-Telugu prose in ${topic.id}: ${introCheck.violations.join("; ")}`,
      );

      const planCheck = validateSyncedPlanLanguage(plan);
      assert.ok(
        planCheck.isValid,
        `Telugu plan failed purity check in ${topic.id}: ${planCheck.violations.join("; ")}`,
      );

      const doubt = synthesizeDoubtAnswer(
        "ఈ పాఠంలోని ముఖ్య విషయం ఏమిటి?",
        retrieved,
        topic.title.te,
        "te",
        topic,
      );
      const doubtCheck = validateLanguagePurity(doubt.answer, "te");
      assert.ok(
        doubtCheck.isValid,
        `Telugu Ask AI leaked non-Telugu prose in ${topic.id}: ${doubtCheck.violations.join("; ")}`,
      );

      const assignment = generateTopicAssignment(topic, teluguSubject, lesson, retrieved, "te");
      assert.ok(assignment.questions.length >= 2, `Expected questions for ${topic.id}`);
      const qCheck = validateLanguagePurity(assignment.questions[0].question, "te");
      assert.ok(
        qCheck.isValid,
        `Telugu assignment question failed purity in ${topic.id}: ${qCheck.violations.join("; ")}`,
      );
    }
  }
}

function testHindiSubjectLanguageIntelligence(): void {
  for (const subjectId of ["6-hindi", "10-hindi"]) {
    const hindiSubject = findSubjectById(subjectId);
    assert.ok(hindiSubject, `${subjectId} subject must exist`);

    const resolved = resolveLessonLanguage({ subject: hindiSubject, uiLang: "en" });
    assert.equal(resolved.activeLang, "hi", `${subjectId} must default to 'hi'`);

    const grade: ClassGrade = subjectId.startsWith("10") ? 10 : 6;
    for (const lesson of hindiSubject.lessons) {
      for (const topic of lesson.topics) {
        const { retrieved, teacher, plan } = buildPlanFor(hindiSubject, lesson, topic, grade, "hi");
        assert.equal(plan.teachingLanguage, "hi");
        assert.ok(teacher.segments.length >= 1);

        const introCheck = validateLanguagePurity(teacher.segments[0].spokenText, "hi");
        assert.ok(
          introCheck.isValid,
          `Hindi segment[0] failed purity in ${topic.id}: ${introCheck.violations.join("; ")}`,
        );

        const planCheck = validateSyncedPlanLanguage(plan);
        assert.ok(
          planCheck.isValid,
          `Hindi plan failed purity in ${topic.id}: ${planCheck.violations.join("; ")}`,
        );

        const doubt = synthesizeDoubtAnswer(
          "इस विषय को सरल शब्दों में समझाइए।",
          retrieved,
          topic.title.en,
          "hi",
          topic,
        );
        const doubtCheck = validateLanguagePurity(doubt.answer, "hi");
        assert.ok(
          doubtCheck.isValid,
          `Hindi doubt answer failed purity in ${topic.id}: ${doubtCheck.violations.join("; ")}`,
        );
        assert.ok(!/[&()]/.test(doubt.answer.split(":")[0]), `Stray punctuation leaked into Hindi title in ${topic.id}`);

        const assignment = generateTopicAssignment(topic, hindiSubject, lesson, retrieved, "hi");
        assert.ok(assignment.questions.length >= 2, `Expected questions for ${topic.id}`);
        const qCheck = validateLanguagePurity(assignment.questions[0].question, "hi");
        assert.ok(
          qCheck.isValid,
          `Hindi assignment question failed purity in ${topic.id}: ${qCheck.violations.join("; ")}`,
        );
        assert.ok(!assignment.questions[0].question.includes("& ("), `Stray '& (' leaked into Hindi quiz title in ${topic.id}`);
      }
    }
  }
}

function testEnglishSubjectAndOptionalHelper(): void {
  for (const subjectId of ["3-english", "6-english", "10-english"]) {
    const englishSubject = findSubjectById(subjectId);
    assert.ok(englishSubject, `${subjectId} must exist`);

    const resolved = resolveLessonLanguage({ subject: englishSubject, uiLang: "te" });
    assert.equal(
      resolved.activeLang,
      "en",
      `${subjectId} must remain English primary even if student UI is 'te'`,
    );

    const lesson = englishSubject.lessons[0];
    const topic = lesson.topics[0];
    const grade: ClassGrade = subjectId.startsWith("3") ? 3 : subjectId.startsWith("6") ? 6 : 10;
    const { plan } = buildPlanFor(englishSubject, lesson, topic, grade, "en");
    const check = validateSyncedPlanLanguage(plan);
    assert.ok(check.isValid, `English plan failed purity in ${topic.id}: ${check.violations.join("; ")}`);
    assert.ok(
      plan.steps.some((step) => Boolean(step.bilingualHelperNote && step.bilingualHelperNote.trim().length > 0)),
      `${subjectId} should include optional bilingual helper note for clarification`,
    );
  }
}

function testConceptBasedScienceAndTopicSwitching(): void {
  const arjun = studentProfiles.find((s) => s.id === "stu-arjun");
  assert.ok(arjun && arjun.grade === 5, "Arjun Class 5 profile must exist");

  const science = findSubjectById("6-science");
  assert.ok(science, "6-science must exist in the syllabus");

  const { lesson, topic } = findTopicMatching(science, "water");
  const { plan } = buildPlanFor(science, lesson, topic, arjun.grade, "en");

  assert.equal(plan.steps.length, 4);
  assert.ok(
    plan.steps.some((s) => Boolean(s.learningObjective && s.learningObjective.trim().length > 10)),
    "Lesson plan must define a Learning Objective on teaching steps",
  );
  assert.ok(
    plan.steps.some((s) => Boolean(s.whyItMatters && s.whyItMatters.trim().length > 10)),
    "Lesson plan must explain Why It Matters on teaching steps",
  );
  assert.ok(plan.realWorldExamples.length >= 2, "Concept teaching must include real-life examples");
  assert.ok(plan.hotspots.length >= 3, "Visual diagram must expose synchronized hotspots");

  const fullExplanation = plan.steps.map((s) => s.explanationText).join(" ").trim();
  assert.notEqual(
    fullExplanation,
    topic.ragContent.trim(),
    "AI Tutor must synthesize conceptual steps instead of reciting raw ragContent verbatim",
  );
  assert.ok(
    plan.steps.every((step) => step.explanationText.trim().length > 20 && step.spokenNarration.trim().length > 20),
    "Every step should have substantive explanationText and spokenNarration",
  );

  // Switch topic inside 6-science and verify plan + theme/captions update dynamically
  const otherTopic = science.lessons
    .flatMap((l) => l.topics.map((t) => ({ l, t })))
    .find((pair) => pair.t.id !== topic.id);
  assert.ok(otherTopic, "6-science must contain multiple topics for switching test");
  const switched = buildPlanFor(science, otherTopic.l, otherTopic.t, arjun.grade, "en");
  assert.notEqual(switched.plan.topicId, plan.topicId);
  assert.notEqual(switched.plan.steps[0].spokenNarration, plan.steps[0].spokenNarration);

  // Verify explicit Telugu language override on Science also produces pure Telugu output
  const resolvedOverride = resolveLessonLanguage({
    subject: science,
    uiLang: "en",
    explicitOverride: "te",
  });
  assert.equal(resolvedOverride.activeLang, "te");
  const switchedTelugu = buildPlanFor(science, lesson, topic, arjun.grade, "te");
  const teluguScienceCheck = validateSyncedPlanLanguage(switchedTelugu.plan);
  assert.ok(
    teluguScienceCheck.isValid,
    `Science explained in Telugu failed purity check: ${teluguScienceCheck.violations.join("; ")}`,
  );
}

function testGradeAdaptiveProfilesAndClass10Physics(): void {
  const class2 = getGradeAdaptationProfile(2, "en");
  assert.equal(class2.bandTier, "early-primary");
  assert.equal(class2.features.lessonNavigationMode, "linear-simple");
  assert.equal(class2.features.practiceMode, "picture-single");
  assert.equal(class2.features.showSimplifiedDashboard, true);
  assert.equal(class2.features.showAnalyticsCharts, false);
  assert.equal(class2.features.showExamSuite, false);
  assert.equal(class2.features.showMockTests, false);
  assert.equal(class2.features.showWeakTopicAnalytics, false);
  assert.equal(class2.features.showSimulationControls, false);
  assert.equal(class2.features.showStepBoardTab, false);
  assert.equal(class2.features.showMindMap, false);
  assert.equal(class2.features.showTextbookCitations, false);

  const class3 = getGradeAdaptationProfile(3, "en");
  assert.equal(class3.bandTier, "upper-primary");
  assert.equal(class3.features.lessonNavigationMode, "learn-practice");

  const class6 = getGradeAdaptationProfile(6, "en");
  assert.equal(class6.bandTier, "middle");
  assert.equal(class6.features.lessonNavigationMode, "four-phase");

  const class10 = getGradeAdaptationProfile(10, "en");
  assert.equal(class10.bandTier, "secondary-exam");
  assert.equal(class10.features.lessonNavigationMode, "four-phase");
  assert.equal(class10.features.practiceMode, "exam-workspace");
  assert.equal(class10.features.showExamSuite, true);
  assert.equal(class10.features.showFormulasAndNotes, true);
  assert.equal(class10.features.showExamTips, true);
  assert.equal(class10.features.showMockTests, true);
  assert.equal(class10.features.showWeakTopicAnalytics, true);
  assert.equal(class10.features.showSimulationControls, true);
  assert.equal(class10.features.showTextbookCitations, true);

  const physics = findSubjectById("10-physics");
  assert.ok(physics, "10-physics subject must exist for Class 10");

  for (const keyword of ["ohm", "mirror"]) {
    const { lesson, topic } = findTopicMatching(physics, keyword);
    const { plan } = buildPlanFor(physics, lesson, topic, 10, "en");
    assert.ok(plan.formulaSheet && plan.formulaSheet.length > 0, `Class 10 Physics (${keyword}) must include formulaSheet`);
    assert.ok(plan.examBank && plan.examBank.length > 0, `Class 10 Physics (${keyword}) must include examBank`);
    const hasMcq = plan.examBank.some((q) => q.kind === "mcq");
    const hasDescriptive = plan.examBank.some((q) => q.kind === "descriptive");
    assert.ok(
      hasMcq && hasDescriptive,
      `Class 10 Physics (${keyword}) examBank must include both MCQ and descriptive questions`,
    );
  }
}

function testAdaptiveQuickCheckCoverageAcrossCurriculum(): void {
  let checkedSteps = 0;

  for (const subject of allSyllabusSubjects) {
    const lang = resolveLessonLanguage({ subject, uiLang: "en" }).activeLang;
    for (const lesson of subject.lessons) {
      const topic = lesson.topics[0];
      if (!topic) continue;
      const { plan } = buildPlanFor(subject, lesson, topic, subject.classGrade, lang);
      for (const step of plan.steps) {
        if (!step.quickCheck) continue;
        checkedSteps += 1;
        const adaptive = step.quickCheck.adaptiveSupport;
        assert.ok(adaptive, `Missing adaptiveSupport for ${topic.id} step ${step.stepIndex + 1}`);
        assert.ok(adaptive.misconceptionNote.trim().length > 5, `Empty misconceptionNote in ${topic.id}`);
        assert.ok(
          adaptive.alternateSimpleExplanation.trim().length > 8,
          `Empty alternateSimpleExplanation in ${topic.id}`,
        );
        assert.ok(adaptive.alternateExample.trim().length > 8, `Empty alternateExample in ${topic.id}`);
        assert.ok(adaptive.gentlerCheckQuestion.trim().length > 5, `Empty gentlerCheckQuestion in ${topic.id}`);
        assert.ok(adaptive.gentlerOptions.length >= 2, `Need >=2 gentlerOptions in ${topic.id}`);
        assert.ok(
          adaptive.gentlerCorrectIndex >= 0 && adaptive.gentlerCorrectIndex < adaptive.gentlerOptions.length,
          `Out-of-bounds gentlerCorrectIndex in ${topic.id}`,
        );
      }
    }
  }

  assert.ok(checkedSteps > 20, `Expected comprehensive Quick Check coverage across curriculum, saw ${checkedSteps}`);
}

function testNativeSpeechAvailabilityNoFakeFallback(): void {
  const englishOnly = asVoices([
    {
      name: "Microsoft Zira - English (United States)",
      lang: "en-US",
      default: true,
      localService: true,
      voiceURI: "en-US",
    },
    {
      name: "Google English (India)",
      lang: "en-IN",
      default: false,
      localService: false,
      voiceURI: "en-IN",
    },
  ]);

  const teMissing = checkNativeVoiceAvailability(englishOnly, "te", "female");
  assert.equal(teMissing.available, false, "Must NOT silently select English voice when Telugu voice is absent");
  assert.equal(teMissing.voice, undefined);
  assert.ok(teMissing.unavailableMessage && teMissing.unavailableMessage.length > 10);

  const hiMissing = checkNativeVoiceAvailability(englishOnly, "hi", "female");
  assert.equal(hiMissing.available, false, "Must NOT silently select English voice when Hindi voice is absent");
  assert.equal(hiMissing.voice, undefined);
  assert.ok(hiMissing.unavailableMessage && hiMissing.unavailableMessage.length > 10);

  const enFound = checkNativeVoiceAvailability(englishOnly, "en", "female");
  assert.equal(enFound.available, true);
  assert.ok(enFound.voice?.lang.startsWith("en"), "Expected English voice for English lesson");

  const multilingual = asVoices([
    ...englishOnly,
    {
      name: "Microsoft Shruti - Telugu (India)",
      lang: "te-IN",
      default: false,
      localService: true,
      voiceURI: "te-IN-Shruti",
    },
    {
      name: "Microsoft Mohan - Telugu (India)",
      lang: "te-IN",
      default: false,
      localService: true,
      voiceURI: "te-IN-Mohan",
    },
    {
      name: "Microsoft Swara - Hindi (India)",
      lang: "hi-IN",
      default: false,
      localService: true,
      voiceURI: "hi-IN-Swara",
    },
  ]);

  const teMale = checkNativeVoiceAvailability(multilingual, "te", "male");
  assert.equal(teMale.available, true);
  assert.equal(teMale.voice?.lang, "te-IN");
  assert.ok(teMale.voice?.name.toLowerCase().includes("mohan"));

  const hiFemale = checkNativeVoiceAvailability(multilingual, "hi", "female");
  assert.equal(hiFemale.available, true);
  assert.equal(hiFemale.voice?.lang, "hi-IN");
  assert.ok(hiFemale.voice?.name.toLowerCase().includes("swara"));
}

function main(): void {
  const checks: Array<{ name: string; fn: () => void }> = [
    { name: "1. Class 3 Telugu language purity & concept teaching", fn: testTeluguSubjectLanguageIntelligence },
    { name: "2. Class 6 & 10 Hindi Devanagari teaching purity", fn: testHindiSubjectLanguageIntelligence },
    { name: "3. Class 3/6/10 English instructional lock & helper notes", fn: testEnglishSubjectAndOptionalHelper },
    { name: "4. Class 5 Science Water Cycle conceptual teaching & switching", fn: testConceptBasedScienceAndTopicSwitching },
    { name: "5. Grade-adaptive UI profiles (Class 2 vs 10) & Physics mastery", fn: testGradeAdaptiveProfilesAndClass10Physics },
    { name: "6. Adaptive wrong-answer re-teaching across curriculum", fn: testAdaptiveQuickCheckCoverageAcrossCurriculum },
    { name: "7. Native voice availability check (no silent English fallback)", fn: testNativeSpeechAvailabilityNoFakeFallback },
  ];

  for (const check of checks) {
    check.fn();
    console.log(`[PASS] ${check.name}`);
  }
  console.log(`\nAll ${checks.length} EduSphere AI Tutor acceptance test suites passed.`);
}

main();
