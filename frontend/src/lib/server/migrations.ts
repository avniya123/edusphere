import type { DatabaseSync } from "node:sqlite";

export interface MigrationDef {
  id: string;
  description: string;
  sql: string;
}

export const MIGRATIONS: MigrationDef[] = [
  {
    id: "001_core_users_and_curriculum",
    description: "Create users, configured subjects/chapters, custom RAG chunks, and diagrams",
    sql: `
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        username TEXT NOT NULL UNIQUE COLLATE NOCASE,
        name TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('student', 'teacher', 'admin')),
        password_hash TEXT NOT NULL,
        class_grade INTEGER CHECK(class_grade BETWEEN 1 AND 10),
        roll_number TEXT,
        initials TEXT NOT NULL,
        tone TEXT NOT NULL DEFAULT 'indigo',
        preferred_language TEXT NOT NULL DEFAULT 'en' CHECK(preferred_language IN ('en', 'te', 'hi')),
        subject_specialty TEXT,
        is_demo INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'inactive')),
        created_at TEXT NOT NULL,
        created_by TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_users_role_grade ON users(role, class_grade);

      CREATE TABLE IF NOT EXISTS curriculum_subjects (
        id TEXT PRIMARY KEY,
        class_grade INTEGER NOT NULL CHECK(class_grade BETWEEN 1 AND 10),
        name_en TEXT NOT NULL,
        name_te TEXT NOT NULL,
        name_hi TEXT,
        medium TEXT NOT NULL DEFAULT 'en' CHECK(medium IN ('en', 'te', 'hi')),
        textbook_title TEXT NOT NULL,
        lesson_count INTEGER NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'draft')),
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS curriculum_chapters (
        id TEXT PRIMARY KEY,
        subject_id TEXT NOT NULL REFERENCES curriculum_subjects(id) ON DELETE CASCADE,
        chapter_order INTEGER NOT NULL,
        title_en TEXT NOT NULL,
        title_te TEXT NOT NULL,
        title_hi TEXT,
        summary_en TEXT NOT NULL,
        summary_te TEXT NOT NULL,
        summary_hi TEXT,
        status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'draft')),
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_chapters_subject ON curriculum_chapters(subject_id, chapter_order);

      CREATE TABLE IF NOT EXISTS rag_chunks (
        id TEXT PRIMARY KEY,
        class_grade INTEGER NOT NULL,
        subject_id TEXT NOT NULL,
        subject_name TEXT NOT NULL,
        lesson_id TEXT NOT NULL,
        lesson_order INTEGER NOT NULL DEFAULT 1,
        lesson_title TEXT NOT NULL,
        topic_id TEXT NOT NULL,
        topic_order INTEGER NOT NULL DEFAULT 1,
        topic_title TEXT NOT NULL,
        text TEXT NOT NULL,
        keywords_json TEXT NOT NULL,
        key_points_json TEXT NOT NULL,
        examples_json TEXT NOT NULL,
        is_custom INTEGER NOT NULL DEFAULT 1,
        author_id TEXT,
        created_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_rag_chunks_lookup ON rag_chunks(class_grade, subject_id, topic_id);

      CREATE TABLE IF NOT EXISTS diagrams (
        id TEXT PRIMARY KEY,
        subject_id TEXT NOT NULL,
        class_grade INTEGER NOT NULL,
        topic_id TEXT NOT NULL,
        title TEXT NOT NULL,
        theme_key TEXT NOT NULL,
        hotspots_json TEXT NOT NULL,
        svg_markup TEXT,
        review_status TEXT NOT NULL DEFAULT 'approved' CHECK(review_status IN ('draft', 'pending_review', 'approved', 'rejected')),
        created_by TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `,
  },
  {
    id: "002_content_review_and_videos",
    description: "Create versioned lesson contents, revision history, video assets, and custom library titles",
    sql: `
      CREATE TABLE IF NOT EXISTS lesson_contents (
        id TEXT PRIMARY KEY,
        topic_id TEXT NOT NULL,
        subject_id TEXT NOT NULL,
        lesson_id TEXT NOT NULL,
        class_grade INTEGER NOT NULL,
        teaching_language TEXT NOT NULL CHECK(teaching_language IN ('en', 'te', 'hi')),
        title TEXT NOT NULL,
        learning_objective TEXT NOT NULL,
        why_it_matters TEXT NOT NULL,
        steps_json TEXT NOT NULL,
        source_mode TEXT NOT NULL CHECK(source_mode IN ('pregenerated', 'live-ai', 'admin-authored', 'gpu-rendered')),
        review_status TEXT NOT NULL DEFAULT 'approved' CHECK(review_status IN ('draft', 'pending_review', 'approved', 'rejected')),
        version INTEGER NOT NULL DEFAULT 1,
        updated_by TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        approved_by TEXT,
        approved_at TEXT,
        UNIQUE(topic_id, teaching_language)
      );

      CREATE INDEX IF NOT EXISTS idx_lesson_contents_review ON lesson_contents(review_status, class_grade, subject_id);

      CREATE TABLE IF NOT EXISTS lesson_revisions (
        id TEXT PRIMARY KEY,
        lesson_content_id TEXT NOT NULL REFERENCES lesson_contents(id) ON DELETE CASCADE,
        version INTEGER NOT NULL,
        change_summary TEXT NOT NULL,
        author_id TEXT NOT NULL,
        snapshot_json TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_lesson_revisions_parent ON lesson_revisions(lesson_content_id, version DESC);

      CREATE TABLE IF NOT EXISTS video_assets (
        id TEXT PRIMARY KEY,
        subject_id TEXT NOT NULL,
        class_grade INTEGER NOT NULL,
        chapter_id TEXT NOT NULL,
        chapter_title TEXT NOT NULL,
        topic_id TEXT NOT NULL,
        language TEXT NOT NULL CHECK(language IN ('en', 'te', 'hi')),
        title TEXT NOT NULL,
        asset_kind TEXT NOT NULL CHECK(asset_kind IN ('generated-video', 'licensed-video', 'external-approved', 'interactive-animation', 'canvas-simulation')),
        scenes_json TEXT NOT NULL,
        duration_sec INTEGER NOT NULL,
        captions_vtt TEXT NOT NULL,
        thumbnail_url TEXT NOT NULL,
        media_url TEXT,
        source_info TEXT NOT NULL,
        license_info TEXT NOT NULL,
        review_status TEXT NOT NULL DEFAULT 'approved' CHECK(review_status IN ('draft', 'pending_review', 'approved', 'rejected')),
        version INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_video_assets_topic_lang ON video_assets(topic_id, language, review_status);

      CREATE TABLE IF NOT EXISTS custom_library_books (
        id TEXT PRIMARY KEY,
        title_en TEXT NOT NULL,
        title_te TEXT NOT NULL,
        author TEXT NOT NULL,
        subject TEXT NOT NULL,
        class_grade INTEGER NOT NULL,
        language TEXT NOT NULL CHECK(language IN ('en', 'te', 'hi')),
        description TEXT NOT NULL,
        chapters_json TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'active',
        created_at TEXT NOT NULL
      );
    `,
  },
  {
    id: "003_student_progress_and_assignments",
    description: "Persist student progress, quizzes, video watch positions, journals, challenges, and teacher assignments",
    sql: `
      CREATE TABLE IF NOT EXISTS student_progress (
        student_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        topic_id TEXT NOT NULL,
        lesson_id TEXT NOT NULL,
        subject_id TEXT NOT NULL,
        explanation_viewed INTEGER NOT NULL DEFAULT 0,
        assignment_passed INTEGER NOT NULL DEFAULT 0,
        best_score INTEGER NOT NULL DEFAULT 0,
        attempts INTEGER NOT NULL DEFAULT 0,
        completed_at TEXT,
        updated_at TEXT NOT NULL,
        PRIMARY KEY (student_id, topic_id)
      );

      CREATE TABLE IF NOT EXISTS quiz_attempts (
        id TEXT PRIMARY KEY,
        student_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        topic_id TEXT NOT NULL,
        lesson_id TEXT NOT NULL,
        subject_id TEXT NOT NULL,
        score INTEGER NOT NULL,
        correct INTEGER NOT NULL,
        total INTEGER NOT NULL,
        passed INTEGER NOT NULL,
        answers_json TEXT,
        submitted_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_quiz_attempts_student ON quiz_attempts(student_id, submitted_at DESC);

      CREATE TABLE IF NOT EXISTS learning_history (
        id TEXT PRIMARY KEY,
        student_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        event_type TEXT NOT NULL,
        subject_id TEXT,
        lesson_id TEXT,
        topic_id TEXT,
        video_id TEXT,
        details_json TEXT,
        created_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_learning_history_student ON learning_history(student_id, created_at DESC);

      CREATE TABLE IF NOT EXISTS video_progress (
        student_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        video_id TEXT NOT NULL,
        position_sec REAL NOT NULL DEFAULT 0,
        duration_sec REAL NOT NULL DEFAULT 0,
        completed INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL,
        PRIMARY KEY (student_id, video_id)
      );

      CREATE TABLE IF NOT EXISTS student_journals (
        id TEXT PRIMARY KEY,
        student_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        title TEXT NOT NULL,
        subject TEXT NOT NULL,
        content TEXT NOT NULL,
        takeaway TEXT NOT NULL,
        mood TEXT NOT NULL DEFAULT 'curious',
        starred INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS student_challenges (
        student_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        quest_id TEXT NOT NULL,
        xp_awarded INTEGER NOT NULL,
        completed_at TEXT NOT NULL,
        PRIMARY KEY (student_id, quest_id)
      );

      CREATE TABLE IF NOT EXISTS teacher_assignments (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        subject_id TEXT NOT NULL,
        class_grade INTEGER NOT NULL,
        topic_id TEXT,
        instructions TEXT NOT NULL,
        due_date TEXT NOT NULL,
        created_by TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS assignment_submissions (
        id TEXT PRIMARY KEY,
        assignment_id TEXT NOT NULL REFERENCES teacher_assignments(id) ON DELETE CASCADE,
        student_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        student_name TEXT NOT NULL,
        response_text TEXT NOT NULL,
        score INTEGER,
        feedback TEXT,
        status TEXT NOT NULL DEFAULT 'Needs review' CHECK(status IN ('Needs review', 'Graded')),
        submitted_at TEXT NOT NULL,
        graded_at TEXT
      );
    `,
  },
  {
    id: "004_ai_cache_and_telemetry",
    description: "Add cached AI explanations, AI cost/performance telemetry, and system notifications",
    sql: `
      CREATE TABLE IF NOT EXISTS lesson_cache (
        cache_key TEXT PRIMARY KEY,
        action TEXT NOT NULL,
        topic_id TEXT NOT NULL,
        language TEXT NOT NULL,
        payload_json TEXT NOT NULL,
        source_mode TEXT NOT NULL,
        hit_count INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        expires_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS ai_usage_logs (
        id TEXT PRIMARY KEY,
        action TEXT NOT NULL,
        topic_id TEXT,
        language TEXT NOT NULL,
        provider TEXT NOT NULL,
        cache_hit INTEGER NOT NULL DEFAULT 0,
        gpu_accelerated INTEGER NOT NULL DEFAULT 0,
        latency_ms INTEGER NOT NULL,
        estimated_tokens INTEGER NOT NULL DEFAULT 0,
        estimated_cost_usd REAL NOT NULL DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'ok',
        error_message TEXT,
        created_at TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_ai_usage_created ON ai_usage_logs(created_at DESC);

      CREATE TABLE IF NOT EXISTS notifications (
        id TEXT PRIMARY KEY,
        role TEXT NOT NULL CHECK(role IN ('student', 'teacher', 'admin')),
        message TEXT NOT NULL,
        href TEXT,
        created_at TEXT NOT NULL
      );
    `,
  },
];

export function runMigrations(db: DatabaseSync): string[] {
  db.exec(`
    CREATE TABLE IF NOT EXISTS _migrations (
      id TEXT PRIMARY KEY,
      description TEXT NOT NULL,
      applied_at TEXT NOT NULL
    );
  `);

  const appliedStmt = db.prepare("SELECT id FROM _migrations");
  const applied = new Set(
    (appliedStmt.all() as Array<{ id: string }>).map((row) => row.id),
  );

  const newlyApplied: string[] = [];
  const insertMigration = db.prepare(
    "INSERT INTO _migrations (id, description, applied_at) VALUES (?, ?, ?)",
  );

  for (const migration of MIGRATIONS) {
    if (applied.has(migration.id)) continue;
    db.exec("BEGIN");
    try {
      db.exec(migration.sql);
      insertMigration.run(migration.id, migration.description, new Date().toISOString());
      db.exec("COMMIT");
      newlyApplied.push(migration.id);
    } catch (err) {
      db.exec("ROLLBACK");
      throw err;
    }
  }

  return newlyApplied;
}

