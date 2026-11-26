# EduSphere — AI Visual Learning Platform (Classes 1–10)

EduSphere is a full-stack Next.js 16 educational platform built around the Telangana SCERT Classes 1–10 curriculum, featuring SQLite persistence (`node:sqlite`), scrypt + HMAC-SHA256 authentication & RBAC, multilingual concept-based AI tutoring (`en`, `te`, `hi`), interactive virtual science/math labs, SCERT digital textbook library, CMS review & rollback versioning, and CUDA-accelerated WebM + interactive scene visual video explanations.

---

## Key Platform Capabilities

- **Multi-Role Authentication & RBAC (`/`, `/api/auth/*`)**:
  - Salted `crypto.scryptSync` password hashing (`verifyPassword` with `crypto.timingSafeEqual`).
  - Signed HTTP-only `edusphere_session` cookies (`HMAC-SHA256`, 7-day TTL) enforced across API routes via `requireApiRole(...)`.
  - Role-separated Student (`/student/*`), Teacher (`/teacher/*`), and Master Admin (`/admin/*`) workspaces.
- **Multilingual Concept-Based AI Tutor (`/student/syllabus`, `/api/rag`)**:
  - Subject-language lock and language purity checks (`frontend/src/lib/language-intelligence.ts`) for Telugu (`te`), Hindi Devanagari (`hi`), and English (`en`).
  - 5-tier grade adaptation (`early-primary` Classes 1–2 through `secondary-exam` Classes 9–10).
  - Real SQLite response caching (`lesson_cache`) + latency/token/cost telemetry (`ai_usage_logs`) + custom teacher RAG chunks (`rag_chunks`).
  - Optional live generative synthesis via Google Gemini (`GEMINI_API_KEY`), OpenAI (`OPENAI_API_KEY`), or local LLM (`LOCAL_LLM_URL`), with honest integration status reporting in Admin Diagnostics.
- **Visual Video Explanations (`/student/videos`, `TopicVideoPlayer`, `VideoPlayer`)**:
  - 5–6 scene structured visual lessons (including the 6-scene Class 6 Water Cycle explainer with inline Scene 6 Quick Check and adaptive recovery).
  - Pre-generated WebM VP8 educational streams (`frontend/public/generated-videos/*.webm`) + WebVTT captions (`.vtt`) + interactive canvas scene player with Play/Pause, scrubbing, speed controls (`0.75x–1.5x`), captions toggle, and persisted watch progress.
- **SCERT Digital Library, Virtual Labs, Journals & Daily Challenges**:
  - Prescribed Class 1–10 books + teacher/admin custom library books stored in SQLite (`custom_library_books`).
  - Persisted reflection journals (`student_journals`), quest completions (`student_challenges`), quiz attempts (`quiz_attempts`), and sequential topic mastery (`student_progress`).
- **Master Admin & Teacher CMS (`/admin/*`, `/teacher/*`)**:
  - Student & Teacher account CRUD (`/api/admin/students`, `/api/admin/teachers`).
  - Curriculum subject & chapter builder (`/api/admin/curriculum`).
  - Lesson versioning, approval queue, and version rollback (`/api/content/lessons`).
  - Live analytics, AI telemetry, weak topics, and integration readiness (`/api/admin/analytics`).

---

## Project Layout

```text
edusphere/
├── frontend/            Next.js 16 app: UI, API routes, SQLite access (run every npm command from here)
│   ├── src/             app/ (pages + /api routes), components/, lib/ (+ lib/server), data/, labs/, types/
│   ├── public/          static assets: textbooks/ (scanned pages), generated-videos/, media/
│   ├── scripts/         Node tooling: scene/video generators, curriculum export, verify-*.ts, run-tests.mjs
│   ├── Dockerfile       web image (build context: ./frontend)
│   └── package.json, next.config.ts, tsconfig.json, eslint.config.mjs
├── backend/             Python services (AI + video): everything AI-related lives here
│   ├── ai_service.py    lean FastAPI tutor service (RAG + safety + Ollama), port 8765
│   ├── gpu_rag_service.py   optional GPU service (semantic rerank, WebM showcase renders)
│   ├── build_rag_index.py   builds the FAISS index from the PDFs + curriculum
│   ├── edusphere_ai/    package: api, config, rag/ (chunking, embedder, ingest, retriever, store), tutor/ (llm, prompts, safety, service)
│   ├── lesson_video/    headless-Chrome + TTS + ffmpeg renderer for narrated lesson videos
│   ├── pipelines/       one-off data pipelines (textbook PDF -> pages/headings/text, showcase videos)
│   ├── tests/           unittest suite (python -m unittest discover -s backend/tests)
│   └── Dockerfile, requirements*.txt
├── data/                runtime and generated data shared by both sides
│   ├── state-syllabus/  source SCERT textbook PDFs
│   ├── textbook-headings/, textbook-text/   extracted from the PDFs
│   ├── rag-source/, rag-index/              curriculum export + FAISS index (rebuildable)
│   ├── scene-scripts/, explanations/, lesson-videos/   cached AI output
│   └── edusphere.db     SQLite database (dev)
├── docs/                architecture and API notes
├── scripts/             repo-level helpers: local-ai-setup.ps1/.sh, start-dev.bat
└── docker-compose.yml, .env.example
```

The Next.js server finds `data/` and `backend/` through `EDUSPHERE_ROOT` (default: the parent of `frontend/`; the Docker image sets it to `/app`). Every `npm` command below runs from `frontend/`.

---

## Quick Start

### 1. Environment Setup

Copy `.env.example` to `frontend/.env.local` (Next.js) and configure secrets and optional providers:

```env
EDUSPHERE_DB_PATH=data/edusphere.db
EDUSPHERE_SESSION_SECRET=replace-with-32-plus-char-random-secret
NEXT_PUBLIC_ENABLE_DEMO_QUICK_LOGIN=true

# Optional AI Providers (at least one enables live generative tutoring)
# GEMINI_API_KEY=
# OPENAI_API_KEY=
# LOCAL_LLM_URL=http://127.0.0.1:11434
# LOCAL_LLM_MODEL=qwen2.5:7b-instruct

# Optional RTX 3060 GPU Python Microservice (backend/gpu_rag_service.py)
GPU_SERVICE_URL=http://127.0.0.1:8765
```

> Never prefix secret API keys with `NEXT_PUBLIC_`. When `GEMINI_API_KEY`, `OPENAI_API_KEY`, and `LOCAL_LLM_URL` are unset, EduSphere serves curated SCERT curriculum RAG explanations and surfaces honest setup instructions in `/admin/analytics` and `/api/health`.

### 2. Install & Run

Requires Node.js 24 (recommended; used by the Docker image) or 22.13+ (for built-in `node:sqlite` without a flag).

```bash
cd frontend
npm install
npm run dev                        # (from frontend/)
```

Visit `http://localhost:3000`.

### 3. Production Build & Start

```bash
npm run build
npm run start
```

### 4. Local AI (offline tutor)

The doubt-clearing tutor runs fully offline on one NVIDIA GPU (target: RTX 3060 12 GB). The lean FastAPI service `backend/ai_service.py` provides safety screening, `BAAI/bge-m3` + FAISS retrieval over the SCERT textbooks and curriculum, and grounded en/hi/te answers from Ollama (`gemma3:12b` by default). No API keys are needed. If the service is unreachable, `/api/rag` falls back to its built-in curriculum pipeline.

**Native Windows** (Python 3.11, Node 24, [Ollama](https://ollama.com/download/windows)):

```powershell
powershell -ExecutionPolicy Bypass -File scripts\local-ai-setup.ps1   # checks GPU/Ollama, pulls the model, venv + torch cu128, builds the index (idempotent)
.venv-ai\Scripts\python.exe -X utf8 backend\ai_service.py              # http://127.0.0.1:8765  (/health, /api/tutor/status)
cd frontend; npm run dev
```

**Docker** (NVIDIA Container Toolkit, or Docker Desktop with the WSL 2 GPU backend):

```bash
cp .env.example .env                                   # REPLACE EDUSPHERE_SESSION_SECRET; set EDUSPHERE_OFFLINE_SECRET, EDUSPHERE_AI_TOKEN
mkdir -p data/rag-index data/rag-source                # Linux: must be writable by UID 1000 (sudo chown -R 1000:1000 data/rag-*)
docker compose run --rm model-pull                     # ollama pull gemma3:12b
docker compose --profile index run --rm index-builder  # curriculum export + FAISS index into data/rag-index
docker compose up -d                                   # ollama + ai + web -> http://localhost:3000
```

Generate secrets with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. The web container refuses to start with the `.env.example` placeholder or a secret shorter than 32 characters. Demo quick-login is off in the Docker image (`EDUSPHERE_DOCKER_DEMO_LOGIN=true` turns it on; `NEXT_PUBLIC_ENABLE_DEMO_QUICK_LOGIN` from `.env` is ignored there). The container keeps its own SQLite database in the `web-data` volume, separate from the native `data/edusphere.db`; set `EDUSPHERE_DEMO_*_PASS` in `.env` before its first start to avoid the default seed passwords.

See [`docs/LOCAL_AI_ARCHITECTURE.md`](docs/LOCAL_AI_ARCHITECTURE.md) for the architecture diagrams, VRAM budget, every environment variable, the offline-textbook security model, and operations (index rebuild, `POST /api/rag/reload`, tests).

#### Picture lessons: the tutor explains with animated visuals

Opening a topic in the **Focus Tutor** (`/student/tutor/<subject>/<lesson>/<topic>`, the "Focus Tutor" button on any topic) plays an animated explanation like the Fractions sample video: a header band, a title, one animated picture per scene (pizza slices, number line, steps, flow diagram, quiz ...), live captions, and Vidya speaking in English, Hindi or Telugu. There is no video file per topic: the local model (Ollama, `gemma3:12b`) writes a short *scene script* for the topic, grounded in the textbook text, the browser draws it, and the script is cached in `data/scene-scripts/<lang>/<topicId>.json`. The first child to open a topic waits about half a minute (the page says so); everyone after gets it instantly, offline. After an answer in **Ask Doubt**, "Show me with pictures" turns the answer into a short animated explanation too.

```powershell
npm run scenes:generate -- --class 5 --lang en,te,hi            # pre-generate a whole class (resumable)
npm run scenes:generate -- --class 7 --subject science --lang en --limit 20
npm run scenes:generate -- --topic 5-math-l13-t3 --lang te --force   # redo one
```

Expect roughly 25-30 s per lesson per language on an RTX 3060 (about 3,100 topics x 3 languages in total, so generate the classes you teach first; unfinished topics are generated on demand). Format and validation rules: `frontend/src/lib/scene-script/`; see [`docs/LOCAL_AI_ARCHITECTURE.md`](docs/LOCAL_AI_ARCHITECTURE.md) section 13.

#### Explanation videos: a teacher at the board, made locally and kept

Next to the live picture lesson, a topic can have a real **video**: Vidya at a smart board in a classroom, narrating the same scenes with captions, in English, Telugu or Hindi (about 1-2 minutes, 1280x720 mp4). Nothing is sent to a cloud service: headless Chrome draws the board (so Telugu and Hindi are shaped correctly), a local voice model (Meta MMS-TTS) narrates, the teacher's mouth follows the loudness of the voice, and ffmpeg encodes H.264 + AAC.

- **Where they live:** `data/lesson-videos/<lang>/<topicId>.mp4` (plus `.jpg` poster, `.vtt` captions, `.json` details). That folder is the cache: a topic with a video is never rendered again, and the files are streamed from disk with HTTP Range support and one-year browser caching, so a whole class watching the same topic downloads it once per device.
- **On demand:** in the Focus Tutor, "Make video lesson" queues one render (one at a time; many students asking for the same topic share it). The first time takes a minute or two; the page shows progress. The script is made first if the topic has none.
- **Ahead of time:** with the app running (`npm run dev` / `npm start`), `npm run videos:generate -- --class 10 --subject biology --lang en,te,hi` (same flags as `scenes:generate`, plus `--base-url`).
- **Offline:** the topic's Download button also saves the video inside the app (Cache Storage), and it plays from there with no network.
- **Setup once:** `pip install -r backend/requirements-video.txt`. The first render downloads the three voice models (about 450 MB). Set `LESSON_VIDEO_PYTHON` if `python` on your PATH is not the one with these packages, `CHROME_PATH` for a non-standard Chrome, and `LESSON_VIDEO_BASE_URL` if the app is not on `http://127.0.0.1:3000`.
- **Honest limits:** the teacher is an illustrated character, not a photo-real person; the voices are clear but synthetic; each video narrates its scene script word for word, so it is only as good as that script.

#### Run it on this PC (Windows, three steps)

```powershell
# 1. Ollama starts with Windows (tray icon). Check the model is there:
ollama list                      # gemma3:12b

# 2. Local AI service (textbook retrieval + safety + tutor), http://127.0.0.1:8765
cd frontend; npm run ai:start    # leave this terminal open

# 3. The web app, http://localhost:3000
npm run dev                        # (from frontend/)
```

Sign in as `arjun5` / `pass123` (Class 5), open **My Subjects, Mathematics**, pick a chapter and topic, and press **Focus Tutor**. Without step 2 the app still runs (curriculum fallback; picture lessons are still authored through Ollama, just not grounded in textbook text). Without step 1 you get the textbook-page view and a notice that picture lessons need the local AI.

### 5. Seeded Development Accounts

On first database boot, `frontend/src/lib/server/seed.ts` initializes SQLite migrations and seeded accounts (configurable via `EDUSPHERE_DEMO_STUDENT_PASS`, `EDUSPHERE_DEMO_ADMIN_PASS`, `EDUSPHERE_DEMO_TEACHER_PASS`):

| Role | Username | Roll Number / Specialty | Default Password |
| :--- | :--- | :--- | :--- |
| Student (Class 2) | `diya2` | `TS-02-01` | `pass123` |
| Student (Class 3) | `ananya3` | `TS-03-01` (Telugu) | `pass123` |
| Student (Class 5) | `arjun5` | `TS-05-01` | `pass123` |
| Student (Class 6) | `vikram6` | `TS-06-01` | `pass123` |
| Student (Class 7) | `sahasra7` | `TS-07-01` | `pass123` |
| Student (Class 10) | `kabir10` | `TS-10-01` | `pass123` |
| Teacher | `teacher` | Physics & Science | `teach123` |
| Teacher | `kavya.rao` | Telugu & Mathematics | `teach123` |
| Master Admin | `admin` | Platform Governance | `admin123` |

> Disable `NEXT_PUBLIC_ENABLE_DEMO_QUICK_LOGIN=false` and set a strong `EDUSPHERE_SESSION_SECRET` + password overrides before production deployment.

---

## GPU Video & Semantic Search Service (RTX 3060)

EduSphere includes `backend/gpu_rag_service.py` for CUDA tensor semantic reranking (`POST /api/gpu/semantic-search`) and OpenCV VP8 WebM video rendering (`POST /api/gpu/render-video`):

```bash
python backend/gpu_rag_service.py
```

To regenerate the 7 showcase topic WebM videos, PNG thumbnails, and WebVTT captions in `frontend/public/generated-videos/`:

```bash
python backend/pipelines/generate_showcase_videos.py
```

---

## Verification & Testing

```bash
cd frontend
npx tsc --noEmit
npm run lint
npm test
python -m unittest discover -s backend/tests -v   # local AI package (no models or Ollama needed)
```

- `frontend/scripts/verify-ai-tutor.ts` verifies Telugu/Hindi/English language purity, grade adaptation, wrong-answer recovery, and speech synthesis checks.
- `frontend/scripts/verify-production.ts` runs against an isolated temporary SQLite database verifying migrations, foreign keys/WAL, scrypt & HMAC tamper checks, multi-role auth, CRUD lifecycle, CMS version rollback, student progress/journals/challenges, AI cache & rate limiting, WebVTT generation, and local `.webm` files on disk.

See [`docs/ARCHITECTURE_AND_API.md`](docs/ARCHITECTURE_AND_API.md) for the database schema, RBAC rules, and complete API reference.
