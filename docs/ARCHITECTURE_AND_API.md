# EduSphere Architecture & REST API Reference

## 1. Architecture Overview

EduSphere separates browser presentation cleanly from persistence, authentication, and external AI/GPU execution:

- **Database Layer (`frontend/src/lib/server/db.ts`, `frontend/src/lib/server/migrations.ts`)**:
  - Uses Node.js built-in `node:sqlite` (`DatabaseSync`) with `PRAGMA journal_mode = WAL;` and `PRAGMA foreign_keys = ON;`.
  - Versioned idempotent schema migrations tracked in `_migrations`.
- **Authentication & RBAC (`frontend/src/lib/server/auth-core.ts`, `frontend/src/lib/server/next-session.ts`)**:
  - Passwords hashed with `16`-byte random salt + `crypto.scryptSync(password, salt, 64)` (`salt:hashHex`), verified via `crypto.timingSafeEqual`.
  - Session tokens are Base64URL-encoded JSON payloads (`userId`, `username`, `role`, `name`, `classGrade`, `exp`) signed via `HMAC-SHA256` with `EDUSPHERE_SESSION_SECRET`.
  - Cookies are stored in `edusphere_session` (`httpOnly: true`, `sameSite: "lax"`, `maxAge: 7 days`).
  - Route handlers enforce roles with `requireApiRole(allowedRoles)` returning `401` when unauthenticated and `403` when unauthorized.
- **Rate Limiting (`frontend/src/lib/server/rate-limit.ts`)**:
  - Sliding-window in-memory limiter (`checkRateLimit`) protecting `/api/auth/login` (`30` req/min) and `/api/rag` (`45` req/min).
- **AI RAG, Caching & Telemetry (`frontend/src/app/api/rag/route.ts`, `frontend/src/lib/server/repository.ts`)**:
  - Combines static Telangana SCERT curriculum chunks with admin/teacher SQLite `rag_chunks`.
  - Optionally reranks retrieval results using CUDA `POST /api/gpu/semantic-search` when `GPU_SERVICE_URL` is reachable.
  - Checks approved teacher/admin overrides in `lesson_contents` before optional LLM generation (`GEMINI_API_KEY`, `OPENAI_API_KEY`, or `LOCAL_LLM_URL`).
  - Enforces Telugu/Hindi/English purity (`validateLanguagePurity`) and falls back safely to concept-synthesis RAG if an LLM output mixes scripts.
  - Caches responses in `lesson_cache` (with `hit_count` increment) and logs latency, cache hits, GPU usage, tokens, and estimated cost to `ai_usage_logs`.
- **Video Pipeline (`frontend/src/lib/video-pipeline.ts`, `backend/gpu_rag_service.py`)**:
  - Generates 5–6 structured `VideoSceneItem` scenes per topic, WebVTT caption tracks (`WEBVTT`), inline Scene Quick Check quizzes, and plays local WebM VP8 streams from `frontend/public/generated-videos/`.

---

## 2. SQLite Schema & Migrations (`_migrations`)

| Migration ID | Tables Created |
| :--- | :--- |
| `001_core_users_and_curriculum` | `users`, `curriculum_subjects`, `curriculum_chapters`, `rag_chunks`, `diagrams` |
| `002_cms_versions_and_videos` | `lesson_contents`, `lesson_revisions`, `video_assets`, `custom_library_books` |
| `003_student_learning_and_teacher` | `student_progress`, `quiz_attempts`, `video_progress`, `learning_history`, `student_journals`, `student_challenges`, `teacher_assignments`, `assignment_submissions` |
| `004_ai_cache_and_telemetry` | `lesson_cache`, `ai_usage_logs`, `notifications` |

---

## 3. REST API Reference

### Health & Diagnostics
- **`GET /api/health`** *(public status, admin-gated setup details)*
  - Returns SQLite migration count, non-secret AI provider configuration flags (`geminiConfigured`, `openaiConfigured`, `localLlmConfigured`, `sessionSecretConfigured`), optional GPU worker health, and admin-only `gpuDevice` + `setupInstructions`.

### Authentication & Session
- **`POST /api/auth/login`** *(public, rate-limited)*
  - Body: `{ username, password, role? }` (`username` also matches student `rollNumber`).
  - Sets `edusphere_session` HTTP-only cookie and returns `{ user, progress, videoProgress, completedChallenges, notifications }`.
- **`GET /api/auth/session`** *(public check)*
  - Validates session cookie; returns `{ authenticated, user, progress, videoProgress, completedChallenges, notifications, demoQuickLoginEnabled, demoRoster }` without exposing password hashes or secrets.
- **`POST /api/auth/logout`**
  - Clears `edusphere_session` cookie.

### Student Learning & Progress
- **`GET /api/students`** *(roles: `student`, `teacher`, `admin`)*
  - `?scope=all` (teacher/admin only) returns `progressByStudent`.
  - Otherwise returns `progress`, `videoProgress`, `history`, `journals`, `completedChallenges`, class `assignments`, and `notifications` (students locked to own `userId`).
- **`POST /api/students`** *(roles: `student`, `teacher`, `admin`)*
  - Actions via `{ action, ... }`:
    - `view-topic`: marks topic explanation viewed & logs `learning_history`.
    - `submit-assignment`: records quiz score/pass (`passingScore: 60`), attempts, and `quiz_attempts`.
    - `video-progress`: upserts `video_progress` (`positionSec`, `durationSec`, `completed`).
    - `create-journal`, `toggle-journal-star`, `delete-journal`: manages `student_journals`.
    - `complete-challenge`: records quest completion in `student_challenges` and returns updated `completedChallenges`.

### RAG AI Tutor
- **`POST /api/rag`** *(rate-limited, `45` req/min)*
  - Body: `{ action: "explain" | "ask" | "assignment" | "search", classGrade, subjectId, lessonId?, topicId?, question?, language?, teachingLanguage? }`
  - Returns grounded explanation segments, Q&A answers, 4-question assessments, or ranked chunks along with `mode`, `contentSource`, and `cacheHit` metadata.

### Content Management, Review & Versioning
- **`GET /api/content/lessons`** *(roles: `student`, `teacher`, `admin`)*
  - Supports `?revisionsOf=<lessonContentId>` (teacher/admin only), `?reviewStatus=`, `?subjectId=`. Students receive `approved` items only.
- **`POST /api/content/lessons`** *(roles: `teacher`, `admin`)*
  - Actions: `save` (creates new incremented revision), `review` (`approved` | `rejected` | `pending_review`), `restore` (rolls back target version into a new revision).
- **`GET / POST /api/content/videos`** *(GET: all signed-in roles; POST: `teacher`, `admin`)*
  - Upserts `VideoAssetMetadata`, updates `reviewStatus`, or triggers `action: "render-gpu"` against `GPU_SERVICE_URL/api/gpu/render-video`.
- **`GET / POST /api/content/diagrams`** *(GET: all signed-in roles; POST: `teacher`, `admin`)*
  - Lists or stores interactive diagram hotspots and optional custom SVG markup.
- **`GET / POST / DELETE /api/content/rag-chunks`** *(GET: all signed-in roles; POST/DELETE: `teacher`, `admin`)*
  - Manages supplementary curriculum RAG chunks persisted in SQLite.

### Admin & Teacher Operations
- **`GET / POST / PATCH / DELETE /api/admin/students`** *(GET: `teacher`, `admin`; mutations: `admin`)*
  - Full student lifecycle management with scrypt password hashing/reset and duplicate username guard.
- **`GET / POST / PATCH / DELETE /api/admin/teachers`** *(roles: `admin`)*
  - Full teacher account CRUD and specialty configuration.
- **`GET / POST /api/admin/curriculum`** *(GET: all signed-in roles; POST: `teacher`, `admin`)*
  - Actions: `upsert-subject`, `add-chapter`.
- **`GET / POST /api/admin/library`** *(GET: all signed-in roles; POST: `teacher`, `admin`)*
  - Lists or adds custom Grade 1–10 library books alongside built-in SCERT books.
- **`GET /api/admin/analytics`** *(roles: `teacher`, `admin`)*
  - Returns live DB counts (`students`, `teachers`, `videoAssets`, `approvedLessons`, `ragChunksTotal`, `quizAttemptsTotal`), `aiTelemetry` (`totalRequests`, `cacheHitRatePct`, `avgLatencyMs`, `totalCostUsd`, `recentLogs`), `weakTopics`, `classDistribution`, `contentCoverageByGrade`, and integration/GPU diagnostics.
- **`GET / POST /api/teacher/workspace`** *(roles: `teacher`, `admin`)*
  - Fetches assignments, submissions, student roster progress, and handles `create-assignment` / `grade-submission`.

