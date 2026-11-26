import type { DatabaseSync } from "node:sqlite";
import { allSyllabusSubjects, findLessonAndTopic } from "@/data/telangana-syllabus";
import { videos } from "@/data/videos";
import { buildConceptTeachingSteps } from "@/lib/concept-teacher-engine";
import { getSubjectDefaultLanguage } from "@/lib/language-intelligence";
import { synthesizeTeacherExplanation } from "@/lib/rag-engine";
import { buildTopicVideoAsset, buildCatalogVideoAsset } from "@/lib/video-pipeline";
import { buildSyncedLessonPlan, detectVisualTheme, getThemeHotspots } from "@/lib/visual-lesson-builder";
import type { TeachingLanguage } from "@/types";
import { hashPassword } from "./auth-core";

export function ensureSeeded(db: DatabaseSync): void {
  const existingUsers = db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number };
  if (existingUsers.c === 0) {
    const studentPass = process.env.EDUSPHERE_DEMO_STUDENT_PASS || "pass123";
    const adminPass = process.env.EDUSPHERE_DEMO_ADMIN_PASS || "admin123";
    const teacherPass = process.env.EDUSPHERE_DEMO_TEACHER_PASS || "teach123";

    const studentHash = hashPassword(studentPass);
    const adminHash = hashPassword(adminPass);
    const teacherHash = hashPassword(teacherPass);

    const insertUser = db.prepare(`
      INSERT INTO users (
        id, username, name, role, password_hash, class_grade, roll_number,
        initials, tone, preferred_language, subject_specialty, is_demo, status, created_at, created_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'active', ?, ?)
    `);

    const seedUsers = [
      ["rag-stu-diya", "diya2", "Diya Sharma", "student", studentHash, 2, "TS-02-01", "DS", "indigo", "en", null, "2026-01-10T07:55:00.000Z", "System Seed"],
      ["rag-stu-ananya", "ananya3", "Ananya Reddy", "student", studentHash, 3, "TS-03-01", "AR", "rose", "te", null, "2026-01-10T08:00:00.000Z", "System Seed"],
      ["rag-stu-arjun", "arjun5", "Arjun Naidu", "student", studentHash, 5, "TS-05-01", "AN", "sky", "en", null, "2026-01-10T08:02:00.000Z", "System Seed"],
      ["rag-stu-vikram", "vikram6", "Vikram Rao", "student", studentHash, 6, "TS-06-01", "VR", "teal", "en", null, "2026-01-10T08:05:00.000Z", "System Seed"],
      ["rag-stu-sahasra", "sahasra7", "Sahasra Varma", "student", studentHash, 7, "TS-07-01", "SV", "amber", "en", null, "2026-01-10T08:07:00.000Z", "System Seed"],
      ["rag-stu-kabir", "kabir10", "Kabir Verma", "student", studentHash, 10, "TS-10-01", "KV", "amber", "en", null, "2026-01-10T08:10:00.000Z", "System Seed"],
      ["tch-207", "teacher", "Dr. Suresh Varma", "teacher", teacherHash, null, null, "SV", "teal", "en", "Physics & Science", "2026-01-05T08:00:00.000Z", "System Seed"],
      ["tch-208", "kavya.rao", "Ms. Kavya Rao", "teacher", teacherHash, null, null, "KR", "indigo", "te", "Telugu & Mathematics", "2026-01-05T08:05:00.000Z", "System Seed"],
      ["adm-001", "admin", "Lakshmi Prasad", "admin", adminHash, null, null, "LP", "indigo", "en", "Platform Governance", "2026-01-01T00:00:00.000Z", "System Seed"],
    ] as const;

    for (const u of seedUsers) {
      insertUser.run(...u);
    }
  }

  const existingSubjects = db.prepare("SELECT COUNT(*) as c FROM curriculum_subjects").get() as { c: number };
  if (existingSubjects.c === 0) {
    const now = new Date().toISOString();
    const insertSubj = db.prepare(`
      INSERT INTO curriculum_subjects (id, class_grade, name_en, name_te, name_hi, medium, textbook_title, lesson_count, status, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'active', ?)
    `);
    const insertChap = db.prepare(`
      INSERT INTO curriculum_chapters (id, subject_id, chapter_order, title_en, title_te, title_hi, summary_en, summary_te, summary_hi, status, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', ?)
    `);

    for (const subj of allSyllabusSubjects) {
      const medium = getSubjectDefaultLanguage(subj);
      insertSubj.run(
        subj.id,
        subj.classGrade,
        subj.name.en,
        subj.name.te,
        subj.name.hi ?? null,
        medium,
        subj.textbookTitle,
        subj.lessons.length,
        now,
      );
      for (const lesson of subj.lessons) {
        insertChap.run(
          lesson.id,
          subj.id,
          lesson.order,
          lesson.title.en,
          lesson.title.te,
          lesson.title.hi ?? null,
          lesson.description.en,
          lesson.description.te,
          lesson.description.hi ?? null,
          now,
        );
      }
    }
  }

  const existingVideos = db.prepare("SELECT COUNT(*) as c FROM video_assets").get() as { c: number };
  if (existingVideos.c === 0) {
    const insertVideo = db.prepare(`
      INSERT INTO video_assets (
        id, subject_id, class_grade, chapter_id, chapter_title, topic_id, language,
        title, asset_kind, scenes_json, duration_sec, captions_vtt, thumbnail_url,
        media_url, source_info, license_info, review_status, version, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const showcaseTargets: Array<{ subjectId: string; lessonId: string; topicId: string; lang: TeachingLanguage }> = [
      { subjectId: "6-science", lessonId: "6-sci-l3", topicId: "6-sci-l3-t1", lang: "en" },
      { subjectId: "6-science", lessonId: "6-sci-l3", topicId: "6-sci-l3-t1", lang: "te" },
      { subjectId: "3-telugu", lessonId: "3-tel-l1", topicId: "3-tel-l1-t1", lang: "te" },
      { subjectId: "6-hindi", lessonId: "6-hin-l1", topicId: "6-hin-l1-t1", lang: "hi" },
      { subjectId: "10-physics", lessonId: "10-phy-l2", topicId: "10-phy-l2-t1", lang: "en" },
      { subjectId: "10-physics", lessonId: "10-phy-l1", topicId: "10-phy-l1-t1", lang: "en" },
      { subjectId: "6-mathematics", lessonId: "6-mat-l1", topicId: "6-mat-l1-t1", lang: "en" },
      { subjectId: "5-maths", lessonId: "5-math-l13", topicId: "5-math-l13-p1", lang: "en" },
    ];

    const seenIds = new Set<string>();
    const now = new Date().toISOString();

    for (const target of showcaseTargets) {
      const { subject, lesson, topic } = findLessonAndTopic(target.subjectId, target.lessonId, target.topicId);
      if (!subject || !lesson || !topic) continue;
      const teacherData = synthesizeTeacherExplanation(topic, subject, lesson, [], target.lang);
      const plan = buildSyncedLessonPlan(subject, lesson, topic, teacherData, subject.classGrade, target.lang);
      const asset = buildTopicVideoAsset({ subject, lesson, topic, plan, classGrade: subject.classGrade });
      if (seenIds.has(asset.id)) continue;
      seenIds.add(asset.id);
      insertVideo.run(
        asset.id,
        asset.subjectId,
        asset.classGrade,
        asset.chapterId,
        asset.chapterTitle,
        asset.topicId,
        asset.language,
        asset.title,
        asset.assetKind,
        JSON.stringify(asset.scenes),
        asset.durationSec,
        asset.captionsVtt,
        asset.thumbnailUrl,
        asset.mediaUrl ?? null,
        asset.sourceInfo,
        asset.licenseInfo,
        "approved",
        1,
        now,
        now,
      );
    }

    for (const catVideo of videos.slice(0, 6)) {
      const asset = buildCatalogVideoAsset(catVideo, "en");
      if (seenIds.has(asset.id)) continue;
      seenIds.add(asset.id);
      insertVideo.run(
        asset.id,
        asset.subjectId,
        asset.classGrade,
        asset.chapterId,
        asset.chapterTitle,
        asset.topicId,
        asset.language,
        asset.title,
        asset.assetKind,
        JSON.stringify(asset.scenes),
        asset.durationSec,
        asset.captionsVtt,
        asset.thumbnailUrl,
        asset.mediaUrl ?? null,
        asset.sourceInfo,
        asset.licenseInfo,
        "approved",
        1,
        now,
        now,
      );
    }
  }

  const existingLessons = db.prepare("SELECT COUNT(*) as c FROM lesson_contents").get() as { c: number };
  if (existingLessons.c === 0) {
    const insertContent = db.prepare(`
      INSERT INTO lesson_contents (
        id, topic_id, subject_id, lesson_id, class_grade, teaching_language,
        title, learning_objective, why_it_matters, steps_json, source_mode,
        review_status, version, updated_by, updated_at, approved_by, approved_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?)
    `);
    const insertRev = db.prepare(`
      INSERT INTO lesson_revisions (id, lesson_content_id, version, change_summary, author_id, snapshot_json, created_at)
      VALUES (?, ?, 1, ?, ?, ?, ?)
    `);

    const seedTargets: Array<{
      subjectId: string;
      lessonId: string;
      topicId: string;
      lang: TeachingLanguage;
      reviewStatus: "approved" | "pending_review";
      sourceMode: "pregenerated" | "live-ai";
    }> = [
      { subjectId: "6-science", lessonId: "6-sci-l3", topicId: "6-sci-l3-t1", lang: "en", reviewStatus: "approved", sourceMode: "pregenerated" },
      { subjectId: "3-telugu", lessonId: "3-tel-l1", topicId: "3-tel-l1-t1", lang: "te", reviewStatus: "approved", sourceMode: "pregenerated" },
      { subjectId: "6-hindi", lessonId: "6-hin-l1", topicId: "6-hin-l1-t1", lang: "hi", reviewStatus: "approved", sourceMode: "pregenerated" },
      { subjectId: "10-physics", lessonId: "10-phy-l2", topicId: "10-phy-l2-t1", lang: "en", reviewStatus: "approved", sourceMode: "pregenerated" },
      { subjectId: "10-physics", lessonId: "10-phy-l1", topicId: "10-phy-l1-t1", lang: "en", reviewStatus: "pending_review", sourceMode: "live-ai" },
    ];

    const now = new Date().toISOString();
    for (const target of seedTargets) {
      const { subject, lesson, topic } = findLessonAndTopic(target.subjectId, target.lessonId, target.topicId);
      if (!subject || !lesson || !topic) continue;
      const theme = detectVisualTheme(subject, lesson, topic);
      const hotspots = getThemeHotspots(theme, topic, target.lang);
      const rawSteps = buildConceptTeachingSteps({
        subject,
        lesson,
        topic,
        theme,
        classGrade: subject.classGrade,
        lang: target.lang,
        hotspots,
      });
      const plan = buildSyncedLessonPlan(subject, lesson, topic, null, subject.classGrade, target.lang);
      const contentId = `lc-${topic.id}-${target.lang}`;
      const title =
        target.lang === "te"
          ? topic.title.te
          : target.lang === "hi"
            ? topic.title.hi ?? topic.title.en
            : topic.title.en;
      const learningObj = rawSteps[0]?.learningObjective ?? topic.summary.en;
      const whyItMatters = rawSteps[0]?.whyItMatters ?? topic.summary.en;

      insertContent.run(
        contentId,
        topic.id,
        subject.id,
        lesson.id,
        subject.classGrade,
        target.lang,
        title,
        learningObj,
        whyItMatters,
        JSON.stringify(plan.steps),
        target.sourceMode,
        target.reviewStatus,
        "tch-207",
        now,
        target.reviewStatus === "approved" ? "adm-001" : null,
        target.reviewStatus === "approved" ? now : null,
      );

      insertRev.run(
        `rev-${contentId}-v1`,
        contentId,
        target.reviewStatus === "approved"
          ? "Verified pre-generated conceptual lesson v1"
          : "AI-synthesized draft awaiting faculty/admin review",
        "tch-207",
        JSON.stringify({
          title,
          learningObjective: learningObj,
          whyItMatters,
          steps: plan.steps,
        }),
        now,
      );
    }
  }

  const existingAssignments = db.prepare("SELECT COUNT(*) as c FROM teacher_assignments").get() as { c: number };
  if (existingAssignments.c === 0) {
    const now = new Date().toISOString();
    const insertAsg = db.prepare(`
      INSERT INTO teacher_assignments (id, title, subject_id, class_grade, topic_id, instructions, due_date, created_by, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertAsg.run(
      "tasg-water-cycle",
      "Draw & Label the 4 Stages of the Water Cycle",
      "6-science",
      6,
      "6-sci-l3-t1",
      "Explain evaporation, condensation, precipitation, and collection using one real-life home example.",
      "2026-11-18",
      "tch-207",
      now,
    );
    insertAsg.run(
      "tasg-ohms-law",
      "Ohm's Law Circuit Numericals & V-I Graph",
      "10-physics",
      10,
      "10-phy-l2-t1",
      "Compute current I for 6V across 12Ω and 24Ω resistors and explain the linear slope.",
      "2026-11-20",
      "tch-207",
      now,
    );

    const insertSub = db.prepare(`
      INSERT INTO assignment_submissions (id, assignment_id, student_id, student_name, response_text, score, feedback, status, submitted_at, graded_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertSub.run(
      "sub-1",
      "tasg-water-cycle",
      "rag-stu-arjun",
      "Arjun Naidu",
      "Sunlight warms lake water (evaporation like drying wet clothes), vapour cools into clouds (condensation like cold glass droplets), falls as rain, and returns to lakes.",
      null,
      null,
      "Needs review",
      now,
      null,
    );
    insertSub.run(
      "sub-2",
      "tasg-ohms-law",
      "rag-stu-kabir",
      "Kabir Verma",
      "Using V = I * R: I = 6/12 = 0.5 A, and for 24 ohms I = 0.25 A. The straight line V-I plot shows constant ohmic resistance.",
      95,
      "Clear derivation and accurate units!",
      "Graded",
      now,
      now,
    );
  }

  const existingNotifs = db.prepare("SELECT COUNT(*) as c FROM notifications").get() as { c: number };
  if (existingNotifs.c === 0) {
    const now = new Date().toISOString();
    const insertN = db.prepare("INSERT INTO notifications (id, role, message, href, created_at) VALUES (?, ?, ?, ?, ?)");
    insertN.run("n-s1", "student", "6-scene Water Cycle visual lesson is ready in Science.", "/student/syllabus/6-science/6-sci-l3/6-sci-l3-t1", now);
    insertN.run("n-s2", "student", "New Teacher Assignment: Draw & Label the 4 Stages of the Water Cycle.", "/student/challenges", now);
    insertN.run("n-t1", "teacher", "1 student submission is awaiting faculty review.", "/teacher/assignments", now);
    insertN.run("n-a1", "admin", "1 AI-generated lesson draft is waiting in Content Review queue.", "/admin/content", now);
  }
}
