import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { findLessonAndTopic } from "@/data/telangana-syllabus";
import { videos } from "@/data/videos";
import { synthesizeTeacherExplanation } from "@/lib/rag-engine";
import {
  createSessionToken,
  hashPassword,
  verifyPassword,
  verifySessionToken,
} from "@/lib/server/auth-core";
import { closeDbForPath, getDb } from "@/lib/server/db";
import { getIntegrationReadiness } from "@/lib/server/env";
import { MIGRATIONS } from "@/lib/server/migrations";
import { checkRateLimit } from "@/lib/server/rate-limit";
import {
  authenticateUserCredential,
  completeChallengeDb,
  createJournalDb,
  createUserAccount,
  deleteJournalDb,
  deleteUserAccount,
  getCachedLessonResponseDb,
  getPlatformAnalyticsDb,
  getStudentProgressRecord,
  getVideoProgressMapDb,
  listCompletedChallengesDb,
  listJournalsDb,
  listLessonRevisionsDb,
  listStudentAccounts,
  listUsersByRole,
  listVideoAssetsDb,
  logAiUsageDb,
  recordQuizAttemptDb,
  recordTopicViewedDb,
  restoreLessonRevisionDb,
  reviewLessonContentDb,
  saveLessonContentVersionDb,
  saveVideoWatchProgressDb,
  setCachedLessonResponseDb,
  toggleJournalStarDb,
  updateUserAccount,
} from "@/lib/server/repository";
import {
  PREGENERATED_VIDEO_REGISTRY,
  buildCaptionsVtt,
  buildCatalogVideoAsset,
  buildTopicVideoAsset,
} from "@/lib/video-pipeline";
import { buildSyncedLessonPlan } from "@/lib/visual-lesson-builder";

async function runTests(): Promise<void> {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "edusphere-prod-test-"));
  const tempDbPath = path.join(tmpDir, "edusphere-test.db");
  const prevDbEnv = process.env.EDUSPHERE_DB_PATH;
  process.env.EDUSPHERE_DB_PATH = tempDbPath;

  try {
    const db = getDb(tempDbPath);

    // 1. Migrations & Pragmas
    const appliedMigrations = db
      .prepare("SELECT id FROM _migrations ORDER BY id ASC")
      .all() as unknown as Array<{ id: string }>;
    assert.equal(appliedMigrations.length, MIGRATIONS.length);
    const fkPragma = db.prepare("PRAGMA foreign_keys").get() as { foreign_keys?: number };
    assert.equal(fkPragma.foreign_keys, 1);
    const journalPragma = db.prepare("PRAGMA journal_mode").get() as { journal_mode?: string };
    assert.equal(String(journalPragma.journal_mode).toLowerCase(), "wal");
    console.log("[PASS] 1. SQLite migrations, foreign keys & WAL journal active");

    // 2. Password scrypt hashing & HMAC session signing / tamper rejection
    const hashed = hashPassword("StrongPass!42");
    assert.ok(hashed.includes(":"));
    assert.notEqual(hashed, "StrongPass!42");
    assert.equal(verifyPassword("StrongPass!42", hashed), true);
    assert.equal(verifyPassword("WrongPass", hashed), false);

    const token = createSessionToken({
      userId: "adm-001",
      username: "admin",
      role: "admin",
      name: "Lakshmi Prasad",
      classGrade: null,
    });
    const verified = verifySessionToken(token);
    assert.ok(verified);
    assert.equal(verified?.userId, "adm-001");
    assert.equal(verified?.role, "admin");

    const tampered = `${token.slice(0, -3)}xxx`;
    assert.equal(verifySessionToken(tampered), null, "Tampered HMAC token must be rejected");
    const expiredToken = createSessionToken(
      { userId: "adm-001", username: "admin", role: "admin", name: "Lakshmi Prasad", classGrade: null },
      -1000,
    );
    assert.equal(verifySessionToken(expiredToken), null, "Expired token must be rejected");
    console.log("[PASS] 2. Scrypt password verification & HMAC tamper/expiry checks");

    // 3. Seeded authentication across student (username + rollNumber), teacher, admin
    const studentAuth = authenticateUserCredential("diya2", "pass123", "student", db);
    assert.ok(studentAuth);
    assert.equal(studentAuth?.classGrade, 2);
    const rollAuth = authenticateUserCredential("TS-03-01", "pass123", "student", db);
    assert.ok(rollAuth);
    assert.equal(rollAuth?.username, "ananya3");
    const teacherAuth = authenticateUserCredential("teacher", "teach123", "teacher", db);
    assert.ok(teacherAuth);
    assert.equal(teacherAuth?.role, "teacher");
    const adminAuth = authenticateUserCredential("admin", "admin123", "admin", db);
    assert.ok(adminAuth);
    assert.equal(adminAuth?.role, "admin");
    assert.equal(authenticateUserCredential("admin", "wrong", "admin", db), null);
    assert.equal(authenticateUserCredential("diya2", "pass123", "admin", db), null);
    console.log("[PASS] 3. Multi-role authentication & roll-number login isolation");

    // 4. Student & Teacher CRUD
    const createdStudent = createUserAccount(
      {
        name: "Rohan Mehta",
        username: "rohan6",
        password: "rohanPass99",
        role: "student",
        classGrade: 6,
        rollNumber: "TS-06-99",
        preferredLanguage: "en",
        createdBy: "adm-001",
      },
      db,
    );
    assert.equal(createdStudent.ok, true);
    if (!createdStudent.ok) throw new Error("Student creation failed");
    const duplicate = createUserAccount(
      {
        name: "Dup User",
        username: "ROHAN6",
        password: "pass1234",
        role: "student",
        classGrade: 6,
        createdBy: "adm-001",
      },
      db,
    );
    assert.equal(duplicate.ok, false, "Duplicate case-insensitive username must be rejected");
    const updatedStudent = updateUserAccount(
      createdStudent.user.id,
      { name: "Rohan K. Mehta", classGrade: 7 },
      db,
    );
    assert.equal(updatedStudent.ok, true);
    if (updatedStudent.ok) {
      assert.equal(updatedStudent.user.name, "Rohan K. Mehta");
      assert.equal(updatedStudent.user.classGrade, 7);
    }
    assert.ok(listStudentAccounts(db).some((s) => s.id === createdStudent.user.id));

    const createdTeacher = createUserAccount(
      {
        name: "Dr. Meena Nair",
        username: "meena.nair",
        password: "teachStrong1",
        role: "teacher",
        subjectSpecialty: "Biology & Chemistry",
        createdBy: "adm-001",
      },
      db,
    );
    assert.equal(createdTeacher.ok, true);
    assert.ok(listUsersByRole("teacher", db).some((t) => t.username === "meena.nair"));
    assert.equal(deleteUserAccount(createdStudent.user.id, db), true);
    console.log("[PASS] 4. Student & Teacher CRUD lifecycle with duplicate guards");

    // 5. CMS Content Versioning, Review Approval & Rollback
    const { subject, lesson, topic } = findLessonAndTopic("6-science", "6-sci-l3", "6-sci-l3-t1");
    assert.ok(subject && lesson && topic);
    const v1 = saveLessonContentVersionDb(
      {
        topicId: topic.id,
        subjectId: subject.id,
        lessonId: lesson.id,
        classGrade: 6,
        teachingLanguage: "en",
        title: "Water Cycle v1 Title",
        learningObjective: "Understand evaporation and condensation in v1",
        whyItMatters: "Helps predict rain.",
        steps: [],
        sourceMode: "admin-authored",
        reviewStatus: "pending_review",
        changeSummary: "Initial draft v1",
        authorId: "tch-207",
      },
      db,
    );
    assert.ok(v1.version >= 1);

    const v2 = saveLessonContentVersionDb(
      {
        topicId: topic.id,
        subjectId: subject.id,
        lessonId: lesson.id,
        classGrade: 6,
        teachingLanguage: "en",
        title: "Water Cycle v2 Revised",
        learningObjective: "Understand full precipitation cycle in v2",
        whyItMatters: "Explains groundwater recharge.",
        steps: [],
        sourceMode: "admin-authored",
        reviewStatus: "pending_review",
        changeSummary: "Updated learning objective",
        authorId: "tch-207",
      },
      db,
    );
    assert.equal(v2.version, v1.version + 1);

    const approved = reviewLessonContentDb(v2.id, "approved", "adm-001", db);
    assert.equal(approved?.reviewStatus, "approved");

    const revisions = listLessonRevisionsDb(v2.id, db);
    assert.ok(revisions.length >= 2);

    const restored = restoreLessonRevisionDb(v2.id, v1.version, "adm-001", db);
    assert.ok(restored);
    assert.equal(restored?.version, v2.version + 1);
    assert.equal(restored?.title, "Water Cycle v1 Title");
    console.log("[PASS] 5. Lesson CMS versioning, review approval & rollback to previous version");

    // 6. Student Progress, Quiz Persistence, Video Progress, Journals & Challenges
    const stuId = "rag-stu-vikram";
    recordTopicViewedDb(
      { studentId: stuId, subjectId: subject.id, lessonId: lesson.id, topicId: topic.id },
      db,
    );
    const quizRes = recordQuizAttemptDb(
      {
        studentId: stuId,
        subjectId: subject.id,
        lessonId: lesson.id,
        topicId: topic.id,
        score: 100,
        correct: 4,
        total: 4,
        passingScore: 60,
        answers: [0, 1, 0, 2],
      },
      db,
    );
    assert.equal(quizRes.passed, true);
    const prog = getStudentProgressRecord(stuId, db);
    assert.equal(prog.topics[topic.id]?.assignmentPassed, true);
    assert.equal(prog.topics[topic.id]?.bestScore, 100);

    saveVideoWatchProgressDb(
      {
        studentId: stuId,
        videoId: "vid-6-sci-water-cycle",
        positionSec: 42,
        durationSec: 112,
        completed: false,
      },
      db,
    );
    const vpMap = getVideoProgressMapDb(stuId, db);
    assert.equal(vpMap["vid-6-sci-water-cycle"]?.positionSec, 42);

    const journal = createJournalDb(
      {
        studentId: stuId,
        title: "Morning Dew Observation",
        subject: "Science",
        content: "Noticed cool droplets on grass leaves caused by condensation.",
        takeaway: "Cooling water vapour creates condensation droplets.",
        mood: "curious",
      },
      db,
    );
    assert.ok(listJournalsDb(stuId, db).some((j) => j.id === journal.id));
    toggleJournalStarDb(journal.id, stuId, true, db);
    assert.equal(listJournalsDb(stuId, db).find((j) => j.id === journal.id)?.starred, true);
    deleteJournalDb(journal.id, stuId, db);
    assert.equal(listJournalsDb(stuId, db).some((j) => j.id === journal.id), false);

    const chOutcome = completeChallengeDb(stuId, "quest-water-lab", 50, db);
    assert.equal(chOutcome.newlyAwarded, true);
    assert.equal(completeChallengeDb(stuId, "quest-water-lab", 50, db).newlyAwarded, false);
    assert.ok(listCompletedChallengesDb(stuId, db).some((c) => c.questId === "quest-water-lab"));
    console.log("[PASS] 6. Student progress, quiz scoring, video watch, journals & challenges");

    // 7. AI Cache, Telemetry Aggregation, Rate Limit & Integration Readiness
    setCachedLessonResponseDb(
      {
        cacheKey: "explain:test:water-cycle:en",
        action: "explain",
        topicId: topic.id,
        language: "en",
        payloadJson: JSON.stringify({ ok: true, mode: "pregenerated" }),
        sourceMode: "pregenerated",
        ttlMs: 60_000,
      },
      db,
    );
    const cacheFirst = getCachedLessonResponseDb("explain:test:water-cycle:en", db);
    assert.ok(cacheFirst);
    const cacheSecond = getCachedLessonResponseDb("explain:test:water-cycle:en", db);
    assert.equal(cacheSecond?.sourceMode, "pregenerated");
    const hitRow = db
      .prepare("SELECT hit_count FROM lesson_cache WHERE cache_key = ?")
      .get("explain:test:water-cycle:en") as { hit_count?: number } | undefined;
    assert.equal(hitRow?.hit_count, 2);

    logAiUsageDb(
      {
        action: "explain",
        topicId: topic.id,
        language: "en",
        provider: "curriculum-rag",
        cacheHit: true,
        gpuAccelerated: true,
        latencyMs: 14,
        estimatedTokens: 320,
        estimatedCostUsd: 0.0004,
      },
      db,
    );
    const analytics = getPlatformAnalyticsDb(db);
    assert.ok(analytics.counts.students >= 6);
    assert.ok(analytics.counts.teachers >= 3);
    assert.ok(analytics.aiTelemetry.totalRequests >= 1);
    assert.ok(analytics.aiTelemetry.cacheHits >= 1);
    assert.ok(analytics.aiTelemetry.recentLogs.some((l) => l.gpuAccelerated));

    const rlKey = `test-rl-${Date.now()}`;
    assert.equal(checkRateLimit(rlKey, 2, 10_000).allowed, true);
    assert.equal(checkRateLimit(rlKey, 2, 10_000).allowed, true);
    const rlBlocked = checkRateLimit(rlKey, 2, 10_000);
    assert.equal(rlBlocked.allowed, false);
    assert.ok(rlBlocked.retryAfterSec >= 1);

    const readiness = getIntegrationReadiness();
    assert.equal(typeof readiness.geminiConfigured, "boolean");
    assert.equal(typeof readiness.openaiConfigured, "boolean");
    assert.ok(Array.isArray(readiness.setupInstructions));
    console.log("[PASS] 7. AI cache hit tracking, telemetry analytics, rate limiting & readiness");

    // 8. 7-scene Water Cycle Dynamic Visual Engine + WebVTT + Pre-Generated GPU Media Files on Disk
    const teacherData = synthesizeTeacherExplanation(topic, subject, lesson, [], "en");
    const plan = buildSyncedLessonPlan(subject, lesson, topic, teacherData, 6, "en");
    const waterAsset = buildTopicVideoAsset({
      subject,
      lesson,
      topic,
      classGrade: 6,
      plan,
    });
    assert.equal(waterAsset.scenes.length, 7, "Water cycle must build 7 structured scenes");
    assert.equal(waterAsset.scenes[1]?.visualCues?.length, 4, "Evaporation scene must have 4 synchronized cues");
    assert.equal(waterAsset.scenes[2]?.visualCues?.length, 4, "Condensation scene must have 4 synchronized cues");
    assert.equal(waterAsset.scenes[3]?.visualCues?.length, 3, "Precipitation scene must have 3 synchronized cues");
    assert.equal(waterAsset.scenes[4]?.visualCues?.length, 3, "Collection scene must have 3 synchronized cues");
    const vtt = buildCaptionsVtt(waterAsset.scenes);
    assert.ok(vtt.startsWith("WEBVTT"));
    assert.ok(vtt.toLowerCase().includes("evaporation"));
    assert.ok(vtt.toLowerCase().includes("condensation"));
    assert.ok(waterAsset.scenes[1]?.realLifeExample.toLowerCase().includes("wet"));
    assert.ok(waterAsset.scenes[2]?.realLifeExample.toLowerCase().includes("cold glass"));
    assert.ok(waterAsset.scenes[6]?.quickCheck?.adaptiveSupport?.correctPraise);

    const publicDir = path.join(process.cwd(), "public");
    for (const [key, entry] of Object.entries(PREGENERATED_VIDEO_REGISTRY)) {
      const cleanRel = entry.mediaUrl.replace(/^\/+/, "");
      const mediaFile = path.join(publicDir, cleanRel);
      assert.ok(
        fs.existsSync(mediaFile),
        `Registered video file missing for ${key}: ${mediaFile}`,
      );
      assert.ok(
        fs.statSync(mediaFile).size > 10_000,
        `Video file unexpectedly tiny for ${key}: ${mediaFile}`,
      );
    }

    const seededVideos = listVideoAssetsDb({}, db);
    assert.ok(seededVideos.length >= 6, "Seeded approved showcase video assets must exist");

    for (const catalogVid of videos) {
      const built = buildCatalogVideoAsset(catalogVid, "en");
      assert.ok(built.scenes.length >= 1, `Catalog video ${catalogVid.id} must produce scenes`);
      assert.ok(built.captionsVtt.startsWith("WEBVTT"));
    }
    console.log(
      `[PASS] 8. 7-scene Water Cycle dynamic visuals, WebVTT, ${Object.keys(PREGENERATED_VIDEO_REGISTRY).length} WebM/media assets on disk & ${videos.length} catalog players`,
    );

    console.log("\nAll 8 EduSphere production architecture & integration tests passed.");
  } finally {
    closeDbForPath(tempDbPath);
    if (prevDbEnv === undefined) {
      delete process.env.EDUSPHERE_DB_PATH;
    } else {
      process.env.EDUSPHERE_DB_PATH = prevDbEnv;
    }
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

void runTests().catch((err) => {
  console.error("[FAIL] Production suite failed:", err);
  process.exit(1);
});
