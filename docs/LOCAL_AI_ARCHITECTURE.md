# EduSphere Local AI Architecture (fully offline tutor)

EduSphere's doubt-clearing tutor runs entirely on one workstation: a Next.js web app, a Python
FastAPI service for retrieval and generation, and Ollama serving an open-weight LLM on a single
NVIDIA RTX 3060 (12 GB). No cloud API key is needed. With `GEMINI_API_KEY` and `OPENAI_API_KEY`
unset, nothing leaves the machine. Those optional providers are only consulted after the local
paths, and only if you set them.

This document is the reference for deployment (Docker or native Windows), configuration, and
the behaviour you can and cannot rely on. Every endpoint, flag and default below is taken from
the code. Where a value is an estimate, it is labelled as one.

- Compose stack: [`docker-compose.yml`](../docker-compose.yml), [`Dockerfile`](../Dockerfile) (web),
  [`backend/Dockerfile`](../server/Dockerfile) (AI service)
- Native setup: [`scripts/local-ai-setup.ps1`](../scripts/local-ai-setup.ps1) (Windows),
  [`scripts/local-ai-setup.sh`](../scripts/local-ai-setup.sh)
- Variables: [`.env.example`](../.env.example)

---

## 1. Component diagram

```mermaid
flowchart LR
  subgraph BR["Browser (student device)"]
    LIB["Library page"]
    TFV["Tutor Focus View - DoubtPanel"]
    SR["Secure Reader - canvas"]
    IDB[("IndexedDB - AES-256-GCM page ciphertext")]
  end

  subgraph NX["Next.js 16 server - port 3000"]
    RAG["POST /api/rag"]
    OFF["/api/offline/grant and /api/offline/books/*"]
    TTS["POST /api/tts"]
    AUTH["/api/auth/* - HMAC session cookie"]
    FB["Fallback pipeline - curriculum chunks"]
    DB[("SQLite - data/edusphere.db")]
    TB[("frontend/public/textbooks - scanned pages")]
  end

  subgraph PY["Python ai_service - FastAPI, port 8765"]
    API["/api/tutor/ask, /api/rag/search, /api/rag/reload"]
    SAFE["Safety pre-screen - en, hi, te"]
    RET["Retriever - bge-m3 fp16 plus FAISS IndexFlatIP"]
    TS["TutorService - grounding and language check"]
    IDX[("data/rag-index - index.faiss, chunks.jsonl, manifest.json")]
  end

  subgraph GPU["Ollama - port 11434"]
    LLM["gemma3:12b Q4_K_M"]
  end

  HW["NVIDIA RTX 3060 12 GB"]

  TFV -->|"fetch"| RAG
  LIB -->|"Download for offline"| OFF
  OFF -->|"pages, no-store"| LIB
  LIB --> IDB
  SR -->|"decrypt in memory"| IDB
  TFV --> TTS
  RAG -->|"askLocalTutor - X-EduSphere-Token"| API
  RAG --> FB
  RAG --> DB
  AUTH --> DB
  OFF --> TB
  API --> SAFE --> RET --> TS
  RET --> IDX
  TS -->|"/api/chat"| LLM
  RET -.->|"CUDA"| HW
  LLM -.->|"CUDA"| HW
```

Browsers only ever talk to Next.js. The Python service and Ollama are not published by
`docker-compose.yml`. Natively they bind to `127.0.0.1`.

| Process | Code | Listens on |
| :--- | :--- | :--- |
| Web app | `next start` / `next dev` | `:3000` |
| Local AI service (lean) | `backend/ai_service.py` | `EDUSPHERE_AI_HOST:EDUSPHERE_AI_PORT`, default `127.0.0.1:8765` |
| Full GPU service (alternative, not offline-pure) | `backend/gpu_rag_service.py` | `EDUSPHERE_AI_HOST:EDUSPHERE_AI_PORT`, default `127.0.0.1:8765` |
| LLM server | Ollama | `:11434` |

`gpu_rag_service.py` mounts the same tutor router as `ai_service.py`. It also adds `/api/gpu/semantic-search`,
`/api/gpu/render-video`, `/api/gpu/synthesize-speech` (edge-tts, which needs the internet) and
`/api/gpu/resolve-doubt`. Run one of the two on the same port, not both. Docker uses `ai_service.py`.

---

## 2. Ask Doubt sequence

```mermaid
sequenceDiagram
  autonumber
  actor S as Student
  participant UI as DoubtPanel - TutorFocusView.tsx
  participant N as Next.js /api/rag
  participant P as ai_service /api/tutor/ask
  participant R as Retriever - bge-m3 + FAISS
  participant O as Ollama gemma3:12b

  S->>UI: types or speaks a doubt
  UI->>N: POST action ask, question, subjectId, lessonId, topicId, classGrade, teachingLanguage
  N->>N: rate limit, resolve language, keyword-retrieve curriculum chunks as fallback
  N->>P: askLocalTutor - question, lang, classGrade, subjectId, topicTitle
  Note over N,P: timeout LOCAL_TUTOR_TIMEOUT_MS, default 45000
  P->>P: safety.screen - unsafe question returns a kind refusal, mode safety
  P->>R: search scoped class+subject, then class, then all
  R-->>P: hits with cosine score at or above EDUSPHERE_RAG_MIN_SCORE
  opt lang is te or hi and the LLM is up
    P->>O: translate the question to English
    O-->>P: English question
    P->>R: second search with the English query, merge by best score
  end
  P->>O: grounded prompt - system prompt in target language plus textbook context
  O-->>P: answer
  alt script purity check fails
    P->>O: stricter language reminder, one retry
    O-->>P: answer
  end
  alt LLM answered in the right language
    P-->>N: mode llm or llm-ungrounded, sources
  else LLM offline or wrong language twice
    P-->>N: mode extractive - best textbook passage, or not-found
  end
  alt mode llm, llm-ungrounded or safety and Next purity check passes
    N-->>UI: answer, mode local-rag, localTutor sources
  else extractive, not-found, or Python unreachable
    N->>N: optional LOCAL_LLM_URL, then Gemini or OpenAI only if keys are set
    N-->>UI: best available answer - extractive passage or curriculum synthesis
  end
  UI->>S: shows and reads the answer aloud
```

---

## 3. Download for Offline (in-app) sequence

```mermaid
sequenceDiagram
  autonumber
  actor S as Student
  participant B as Browser - secure-offline manager.ts
  participant N as Next.js /api/offline
  participant K as offline-keys.ts
  participant D as IndexedDB

  S->>B: Download for offline
  B->>N: POST /api/offline/grant with deviceId - session cookie
  N->>K: issueOfflineGrant userId, deviceId
  K-->>N: secret = HMAC of master, user and device, plus signed 30-day lease
  N-->>B: grant, Cache-Control no-store
  B->>B: HKDF-SHA256 with random 128-bit salt gives a non-extractable AES-256-GCM key
  B->>D: store device record - key handle, salt, lease, expiresAt - then drop the secret
  B->>N: GET /api/offline/books/bookId/manifest
  N-->>B: page list and sizes
  B->>B: check navigator.storage quota, request persistent storage
  loop 4 parallel workers, one page at a time
    B->>N: GET /api/offline/books/bookId/pages/n
    N-->>B: page bytes, no-store, inline
    B->>B: AES-GCM encrypt, random 96-bit IV, AAD = userId, bookId, page
    B->>D: put ciphertext
  end
  B->>D: mark book complete
  Note over S,D: Reading offline decrypts one page at a time into an ImageBitmap painted on a canvas
```

---

## 4. VRAM budget (12 GB RTX 3060)

The numbers below are estimates for planning. Measure on your machine with `nvidia-smi` and `ollama ps`.
If `ollama ps` shows a CPU/GPU split such as `25%/75% CPU/GPU`, the model spilled out of VRAM and replies
get several times slower.

| Consumer | Default setting | Approx. VRAM | Notes |
| :--- | :--- | ---: | :--- |
| LLM weights | `TUTOR_MODEL=gemma3:12b` (Q4_K_M) | ~8.1 GB | Ollama download size, including the vision projector |
| LLM KV cache | `TUTOR_NUM_CTX=6144`, f16, `OLLAMA_NUM_PARALLEL=1` | ~0.9 - 2.25 GB | Gemma 3 12B: 48 layers x 8 KV heads x 256 dims x K+V x 2 bytes = 384 KiB per token, so 2.25 GiB for 6144 tokens if every layer caches the full context. Most layers use a 1024-token sliding window, so the real figure is often nearer ~0.9 GB. 6144 (not 4096) because the animated-lesson prompt (schema example + textbook excerpt) plus its JSON reply needs the room; keeping the tutor and the lesson author on the same value means Ollama never reloads the model between them. |
| Ollama compute buffers + CUDA context | - | ~0.5 - 0.8 GB | |
| Embedder | `EDUSPHERE_EMBED_MODEL=BAAI/bge-m3`, fp16 on CUDA | ~1.1 GB | 568M params. Loaded lazily on the first query. |
| PyTorch CUDA context (Python process) | - | ~0.3 - 0.5 GB | |
| Windows desktop / display | - | ~0.3 - 0.8 GB | 0 on a headless Linux box |
| **Total** | | **~10.9 - 12.8 GB** | It fits, but with little headroom |

If it does not fit, apply these in order:

1. Turn on `OLLAMA_FLASH_ATTENTION=1` with `OLLAMA_KV_CACHE_TYPE=q8_0` (Ollama server variables). This roughly halves the KV cache.
2. Lower `TUTOR_NUM_CTX` to `3072` or `2048`. The prompt holds at most about 3,200 characters of textbook context plus the system prompt.
3. Run the embedder on the CPU with `EDUSPHERE_EMBED_DEVICE=cpu`. This frees about 1.1 GB of VRAM. Embedding one query on the CPU is fast enough; building the index on the CPU is slow.
4. Use a smaller model:

| Model | Download | KV cache at 4096, f16 | Trade-off |
| :--- | ---: | ---: | :--- |
| `gemma3:12b` (default) | 8.1 GB | ~0.6 - 1.5 GB | Strongest Telugu/Hindi output that fits alongside the embedder (rationale in `config.py`) |
| `gemma3:4b` | 3.3 GB | ~0.2 - 0.5 GB | Leaves about 6 GB free. Weaker reasoning, so the purity retry and extractive fallback trigger more often. |
| `qwen2.5:7b` | 4.7 GB | ~0.2 GB (28 layers x 4 KV heads x 128 dims) | Good English and maths. Telugu output is weaker. Consider `TUTOR_MODEL_EN=qwen2.5:7b` with `TUTOR_MODEL_TE`/`TUTOR_MODEL_HI` left on Gemma, but only if both models fit together, or Ollama will swap them per request. |

`OLLAMA_MAX_LOADED_MODELS=1` (set in compose) stops two models from being resident at the same time.
Compose also sets the web app's own fallback model `LOCAL_LLM_MODEL` to `TUTOR_MODEL`, so only one model is ever loaded.

---

## 5. Technology stack

| Layer | Technology | Where |
| :--- | :--- | :--- |
| Web UI and API | Next.js 16.4.5 (App Router, `cacheComponents: true`), React 19, Tailwind CSS v4, TypeScript | `src/` |
| Web runtime | Node.js 24 (22.13+ also has unflagged `node:sqlite`), built-in `node:sqlite` (`serverExternalPackages: ["node:sqlite"]`) | `frontend/src/lib/server/db.ts` |
| Persistence | SQLite in WAL mode, versioned migrations | `data/edusphere.db` |
| AI service | Python 3.11, FastAPI, uvicorn, pydantic v2, httpx | `backend/ai_service.py`, `backend/edusphere_ai/` |
| Embeddings | `BAAI/bge-m3` via sentence-transformers, fp16 on CUDA, 1024-dim, L2-normalised | `backend/edusphere_ai/rag/embedder.py` |
| Vector search | FAISS `IndexFlatIP` (exact cosine) with class/subject/lang ID-selector filtering | `backend/edusphere_ai/rag/store.py` |
| PDF text | PyMuPDF; optional Tesseract OCR (`tel+eng`, `hin+eng`) | `backend/edusphere_ai/rag/ingest.py` |
| GPU runtime | PyTorch 2.11 cu128 wheel (CUDA 12.8, driver >= 570) | `backend/Dockerfile` |
| LLM serving | Ollama (`/api/chat`), or any OpenAI-compatible local server (vLLM, llama.cpp `llama-server`, LM Studio) via `LLM_API_STYLE=openai` | `backend/edusphere_ai/tutor/llm.py` |
| LLM | `gemma3:12b` Q4_K_M (default), per-language overrides | `backend/edusphere_ai/config.py` |
| Offline crypto | Web Crypto: HKDF-SHA256, AES-256-GCM, IndexedDB | `frontend/src/lib/secure-offline/`, `frontend/src/lib/server/offline-keys.ts` |
| Containers | Docker Compose, NVIDIA Container Toolkit, `ollama/ollama:0.40.13`, `python:3.11.17-slim-bookworm`, `node:24.22.1-bookworm-slim` | repo root |

---

## 6. Environment variable reference

Unset or empty values fall back to the default shown. Python reads its variables once, when the
first request (or the CLI) builds `Settings`, so restart the service after changing them.
Next.js loads `.env` / `.env.local` itself. The Python service reads only real process environment
variables and does not load `.env` files, so set them in the shell when running natively
(PowerShell: `$env:TUTOR_MODEL = "gemma3:4b"`). In Docker, compose passes them in.

### 6.1 Python AI service (`backend/edusphere_ai/config.py`, `tutor/llm.py`, `api.py`, `ai_service.py`)

| Variable | Default | Used for |
| :--- | :--- | :--- |
| `EDUSPHERE_AI_HOST` | `127.0.0.1` | Bind address of `ai_service.py`. Use `0.0.0.0` in Docker (set by `backend/Dockerfile` and compose). |
| `EDUSPHERE_AI_PORT` | `8765` | Bind port of `ai_service.py` |
| `EDUSPHERE_AI_TOKEN` | *(unset = no check)* | If set, every `/api/tutor/*` and `/api/rag/*` request must send `X-EduSphere-Token` with this value (constant-time compare). Set the same value for Next.js. `/health` and `/api/gpu/status` are not token-protected. |
| `EDUSPHERE_CORS_ORIGINS` | `http://localhost:3000,http://127.0.0.1:3000` | Comma-separated CORS allow-list. Browsers never call the service directly, so this is defence in depth. |
| `EDUSPHERE_RAG_INDEX_DIR` | `<repo>/data/rag-index` | Index folder (read by the service, default `--out` of the builder) |
| `EDUSPHERE_EMBED_MODEL` | `BAAI/bge-m3` | sentence-transformers model. Must match the model that built the index (`manifest.json` field `embed_model`). Low-VRAM option: `intfloat/multilingual-e5-small` (needs a rebuild and its own min score; see the comment in `config.py`). |
| `EDUSPHERE_EMBED_DEVICE` | `auto` | `auto` = `cuda` if available, else `cpu`. fp16 is applied on CUDA. |
| `EDUSPHERE_EMBED_BATCH` | `64` | Encode batch size (index build and queries) |
| `EDUSPHERE_CHUNK_CHARS` | `900` | Chunk size in characters (index build only) |
| `EDUSPHERE_CHUNK_OVERLAP` | `150` | Chunk overlap in characters (index build only) |
| `EDUSPHERE_RAG_MIN_SCORE` | default tuned for bge-m3 in `backend/edusphere_ai/config.py` | Cosine similarity below which a hit counts as "not in the textbooks". Re-tune it whenever you change the embedder. |
| `EDUSPHERE_RAG_TOP_K` | `4` | Hits per search, and passages merged into the prompt |
| `OLLAMA_URL` | `http://127.0.0.1:11434` | Base URL of the LLM server (Ollama or an OpenAI-compatible server). In compose: `http://ollama:11434`. |
| `LLM_API_STYLE` | `ollama` | `ollama` uses `POST /api/chat` and `GET /api/tags`. `openai` uses `POST /v1/chat/completions` and `GET /v1/models`. |
| `TUTOR_MODEL` | `gemma3:12b` | Default model for every language |
| `TUTOR_MODEL_EN` | *(empty, uses `TUTOR_MODEL`)* | English answers. Also used to translate te/hi questions into English for the second retrieval. |
| `TUTOR_MODEL_HI` | *(empty, uses `TUTOR_MODEL`)* | Hindi answers |
| `TUTOR_MODEL_TE` | *(empty, uses `TUTOR_MODEL`)* | Telugu answers |
| `TUTOR_NUM_CTX` | `6144` | Ollama `options.num_ctx` (context window, and therefore KV-cache size) |
| `TUTOR_LLM_TIMEOUT_SEC` | `60` | httpx timeout for each LLM call |
| `TUTOR_KEEP_ALIVE` | `30m` | Ollama `keep_alive` sent with every chat, which keeps the model resident between doubts |

Standard third-party variables used by the stack:

| Variable | Set where | Purpose |
| :--- | :--- | :--- |
| `HF_HOME` | `backend/Dockerfile` (`/home/app/.cache/huggingface`, volume `hf-cache`) | HuggingFace model cache for bge-m3 (~2.3 GB on disk) |
| `HF_HUB_OFFLINE` | compose, default `0` | Set to `1` after the embedder is cached so the hub is never contacted (air-gapped) |
| `OLLAMA_KEEP_ALIVE`, `OLLAMA_MAX_LOADED_MODELS`, `OLLAMA_NUM_PARALLEL` | compose `ollama` service (`30m`, `1`, `1`) | Ollama server residency and slots |
| `OLLAMA_FLASH_ATTENTION`, `OLLAMA_KV_CACHE_TYPE` | not set (Ollama defaults) | Optional KV-cache reduction (section 4) |
| `OLLAMA_HOST` | `model-pull` job; the setup scripts set it from `OLLAMA_URL` for `ollama pull` | Points the `ollama` CLI at the right server |

### 6.2 Next.js server (`frontend/src/lib/server/env.ts`, `local-ai.ts`, `offline-keys.ts`)

| Variable | Default | Used for |
| :--- | :--- | :--- |
| `GPU_SERVICE_URL` | `http://127.0.0.1:8765` | Base URL of the Python service (`ai_service.py` or `gpu_rag_service.py`). In compose: `http://ai:8000`. |
| `EDUSPHERE_AI_TOKEN` | *(unset)* | Sent as `X-EduSphere-Token` on `/api/tutor/ask` and `/api/tutor/status` |
| `LOCAL_TUTOR_TIMEOUT_MS` | `45000` | Abort timeout for `POST /api/tutor/ask`. A cold model load plus a Telugu answer can take tens of seconds. |
| `LOCAL_LLM_URL` | *(unset = disabled)* | Next.js' own fallback generation path (`/api/rag` explain, assignment, and ask fallback). It calls `<url>/v1/chat/completions` with a JSON response format, which works against Ollama's OpenAI-compatible endpoint. In compose: `http://ollama:11434`. |
| `LOCAL_LLM_MODEL` | `qwen2.5:7b-instruct` | Model for `LOCAL_LLM_URL`. Compose sets it to `TUTOR_MODEL` so a second model is not loaded. |
| `EDUSPHERE_DB_PATH` | `<cwd>/data/edusphere.db` | SQLite file. A relative path resolves against the working directory. Compose: `/app/data/edusphere.db` inside the `web-data` named volume, so the container never shares the native dev database (SQLite WAL locking is not reliable across the Docker Desktop file-sharing layer). |
| `EDUSPHERE_SESSION_SECRET` | dev: derived from the working directory. prod: random per process (sessions reset on restart). | HMAC key for session cookies. The code uses it if it is at least 16 characters; use 32+ random characters. The value in `.env.example` is a public placeholder: replace it. Compose's `:?` guard only catches an empty value; the web image's entrypoint (`frontend/Dockerfile`) also refuses to start with the placeholder or with fewer than 32 characters. Native `npm run start` has no such check. |
| `EDUSPHERE_OFFLINE_SECRET` | *(falls back to the session secret)* | Master key for offline grants and leases. Used only if it is at least 32 characters; otherwise the session secret is used (domain-separated via HMAC). The Docker entrypoint rejects a value that is set but shorter than 32 characters, since the code would silently ignore it. |
| `NEXT_PUBLIC_ENABLE_DEMO_QUICK_LOGIN` | enabled unless `"false"` | Demo quick-fill logins, including the seeded Master Admin. `NEXT_PUBLIC_*` values are inlined at build time. `.env.example` sets `true` for local dev; compose ignores that and builds the image with `EDUSPHERE_DOCKER_DEMO_LOGIN` (default `false`, section 6.3). |
| `EDUSPHERE_DEMO_STUDENT_PASS`, `EDUSPHERE_DEMO_TEACHER_PASS`, `EDUSPHERE_DEMO_ADMIN_PASS` | `pass123`, `teach123`, `admin123` | Seed passwords (`frontend/src/lib/server/seed.ts`, first boot only) |
| `GEMINI_API_KEY`, `OPENAI_API_KEY` | *(unset)* | Optional cloud fallbacks. Leave them unset for zero-API operation. |
| `OLLAMA_URL`, `TUTOR_MODEL`, `TUTOR_NUM_CTX`, `TUTOR_KEEP_ALIVE`, `SCENE_MODEL`, `SCENE_LLM_TIMEOUT_SEC`, `EDUSPHERE_SCENES_DIR` | see section 13 | Picture-lesson author (`scene-author.ts`). Same names and defaults as the Python service. |

### 6.3 Compose-only

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `EDUSPHERE_WEB_PORT` | `3000` | Host port published for `web` |
| `INSTALL_OCR` | `0` | `1` builds the AI image with Tesseract `tel` + `hin` and pytesseract, for `--ocr` |
| `EDUSPHERE_DOCKER_DEMO_LOGIN` | `false` | Build arg that becomes `NEXT_PUBLIC_ENABLE_DEMO_QUICK_LOGIN` in the web image (and its runtime env). Rebuild `web` after changing it. |

---

## 7. RAG pipeline

**Sources.** `node scripts/export-curriculum.mjs [outFile]` writes every syllabus topic for Classes 1-10
as en/te/hi records to `data/rag-source/curriculum.json`. It loads `frontend/src/data/telangana-syllabus.ts`
through `jiti`, so it needs `node_modules`. The SCERT textbook PDFs live under `data/state-syllabus/`.

**Build.** `python backend/build_rag_index.py` (wrapper for `edusphere_ai.rag.ingest.main`):

| Flag | Default | Meaning |
| :--- | :--- | :--- |
| `--pdf-dir PATH` | `data/state-syllabus/` if neither source flag is given | PDFs, searched recursively. Class comes from the folder or file name, subject from the file name. |
| `--curriculum PATH` | `data/rag-source/curriculum.json` if neither source flag is given | Curriculum JSON |
| `--out PATH` | `EDUSPHERE_RAG_INDEX_DIR` | Output folder |
| `--limit-pdfs N` | all | Index only the first N PDFs (smoke test) |
| `--ocr` | off | OCR pages of legacy-font Telugu/Hindi PDFs with Tesseract (`pytesseract`, `tel`/`hin` traineddata) |

The steps are:

1. PyMuPDF extracts text, which is then normalised and stripped of page furniture.
2. Text is cut into sentence-aware chunks of `EDUSPHERE_CHUNK_CHARS` with `EDUSPHERE_CHUNK_OVERLAP`.
3. Low-information chunks (number tables, filler) are dropped. Mojibake from legacy non-Unicode fonts is rejected by a Private-Use-Area and script census, and counted as `chunks_unreadable`.
4. Chunks are deduplicated, embedded in batches with bge-m3, and stored in a FAISS `IndexFlatIP`.
5. Files are written as `*.tmp` and renamed atomically. The result is `index.faiss`, `chunks.jsonl` (row *i* is FAISS id *i*) and `manifest.json`.

`manifest.json` records the build: `count`, `by_lang`, `by_kind` (textbook / curriculum), `by_class`,
`built_at` and `ingest_stats` (PDFs, OCR pages, `chunks_unreadable`, `chunks_low_information`). Read the
live numbers there or from `GET /api/tutor/status` (`rag.manifest`); the ingest filters are still being
tuned, so counts change between builds (roughly 29-30 thousand chunks from 56 PDFs at the time of writing).
`IndexFlatIP` is exact search. At this size, search on the CPU takes milliseconds, so `faiss-cpu` is enough.

**Query** (`rag/retriever.py`). The steps are:

1. Embed the query.
2. Search with the student's class and subject. If no hit passes `EDUSPHERE_RAG_MIN_SCORE`, widen to class, then to the whole library.
3. The result reports `scope`: `class+subject`, `class`, `all`, or `empty-index`.
4. App subject ids such as `5-maths` are normalised with `normalize_subject`.

---

## 8. Multilingual design (en / hi / te)

- **Language.** Next.js resolves the teaching language (subject lock, student preference,
  explicit override) and sends it as `lang`. The Python service detects the language only when
  `lang` is omitted. Detection counts Unicode-block characters: Telugu U+0C00-0C7F, Devanagari
  U+0900-097F. It is deterministic and needs no model.
- **Cross-lingual retrieval.** bge-m3 maps Telugu and Hindi questions close to English textbook
  passages. Most cleanly extracted SCERT text is English, so for `te`/`hi` the tutor also asks the
  LLM to translate the question into English, runs a second search, and merges both hit lists by
  best score.
- **Grade-adaptive prompts** (`tutor/prompts.py`):

  | Band | Classes | Word cap |
  | :--- | :--- | ---: |
  | early-primary | 1-2 | 60 |
  | primary | 3-5 | 110 |
  | middle | 6-8 | 160 |
  | secondary-exam | 9-10 | 220 |

  Each band has a style instruction and ends with one check question. The system prompt includes
  native-script tone examples. The output-token budget is doubled for te/hi because Indic scripts
  produce more tokens per word.
- **Purity check.** `is_pure` requires at least 70% of letters in the target script for te/hi,
  and at least 90% Latin for en. One stricter retry follows, then an extractive fallback.
  Next.js runs its own `validateLanguagePurity` before accepting the answer.
- **Extractive fallback.** Selects up to three sentences of the best passage that overlap most
  with the question, in a localised frame. If the best passage is in another language, the frame
  says so honestly and suggests asking the teacher.
- **Safety.** A keyword and regex pre-screen in en/hi/te (weapons, self-harm, drugs, sexual
  content) runs before retrieval, because embedding similarity is not a safety signal. The
  system prompt is the second layer.

---

## 9. Security model

### Guaranteed by the code

- **No cloud calls on the tutor path.** Questions go browser -> Next.js -> Python ->
  Ollama, all on the same machine or compose network. Cloud providers are used only if their
  keys are set.
- **Service isolation.** Compose publishes only `web:3000`. With `EDUSPHERE_AI_TOKEN` set, the
  tutor and RAG endpoints reject calls without the shared header.
- **Sessions.** HTTP-only, HMAC-SHA256-signed cookies (`secure` when `NODE_ENV=production`),
  and role checks via `requireApiRole` on the offline endpoints.
- **Offline textbooks** (`frontend/src/lib/server/offline-keys.ts`, `frontend/src/lib/secure-offline/`):
  - The server derives a per-(user, device) secret: HMAC of the master key over
    `secret|v1|user|device`. The master key is an HMAC of `EDUSPHERE_OFFLINE_SECRET` (or the
    session secret), domain-separated. The server returns the secret with a signed 30-day lease.
  - The browser runs HKDF-SHA256 (random 128-bit salt, info `edusphere-offline-aes256gcm-v1|<userId>`)
    to get a non-extractable AES-256-GCM key, stores only the `CryptoKey` handle, and drops the secret.
  - Each page is encrypted with a fresh 96-bit IV. The AAD is `userId|bookId|page`, so a swapped
    or edited ciphertext fails authentication (reported as `tampered`).
  - Ciphertext lives only in the origin-private IndexedDB: no Downloads-folder file, blob URL,
    `<img>` or share target. The reader decrypts one page into an `ImageBitmap` for a `<canvas>`.
  - The page and grant APIs send `Cache-Control: no-store, private`, `nosniff`, and pages are
    `Content-Disposition: inline` with `Cross-Origin-Resource-Policy: same-origin`.
  - All offline data is wiped when a different user's grant or session appears on the device.
    On sign-out, `frontend/src/lib/session.ts` clears the IndexedDB store directly (`clearAll` from
    `secure-offline/idb`, which works offline) and then calls `wipeAllOfflineData()` from the
    manager to abort in-flight downloads and reset on-screen book status.
  - UI: `frontend/src/components/library/SecureOfflineButton.tsx` (`useSecureBook`) downloads,
    `frontend/src/components/offline/SecureBookViewer.tsx` decrypts with `decryptPageBitmap` onto a
    `<canvas>`, and `frontend/src/components/offline/OfflinePage.tsx` lists and removes downloaded books.

### Not guaranteed (deterrence, not DRM)

- **Screen capture.** Browsers cannot block screenshots, screen recording, or a phone camera
  pointed at the screen.
- **Devtools.** Someone with devtools on an unlocked, signed-in device can run code in the page
  origin and ask the stored key to decrypt pages. Non-extractable only stops the raw key bytes
  from being exported.
- **Client-enforced lease.** Expiry is checked by the client against `expiresAt`. The server
  only re-checks a lease when `/api/offline/grant` is called with one.
- **The same scans are static files.** The page API reads them from `frontend/public/textbooks/`, and Next.js
  also serves that folder publicly at `/textbooks/...` without authentication. Anyone who knows a
  path can fetch a plaintext page. To restrict this, move the scans outside `public/` (and adapt
  `listBookPages`) or block `/textbooks/*/page-*` at a reverse proxy.
- **Secure context is required.** Web Crypto and `secure` cookies need HTTPS, or `localhost`.
  Classroom devices reaching the server over plain `http://<lan-ip>:3000` cannot sign in to a
  production build or derive keys. Put a TLS reverse proxy (for example Caddy with an internal CA)
  in front of `web` for LAN use.

---

## 10. Offline behaviour

| Situation | Behaviour |
| :--- | :--- |
| No internet, all services up | Fully functional. Tutor answers come from local RAG and Ollama. Set `HF_HUB_OFFLINE=1` once the embedder is cached. |
| Ollama down or model not pulled | Python returns `mode: "extractive"`: the textbook passage in a localised frame, with `llmError` saying e.g. `model 'gemma3:12b' is not pulled; run: ollama pull gemma3:12b`. Next.js then tries `LOCAL_LLM_URL` and keeps the passage if that fails too. |
| Index missing | `/api/tutor/status` shows `rag.ready: false`. Retrieval returns `empty-index`, and the LLM answers ungrounded (`llm-ungrounded`) with a cautious "not certain" instruction. |
| Python service down | `askLocalTutor` returns `null`. Next.js then tries `LOCAL_LLM_URL` (Ollama directly in compose, 15 s timeout) with its keyword-retrieved curriculum context, then Gemini/OpenAI only if their keys are set, and finally its built-in pipeline: keyword retrieval over curriculum chunks plus SQLite teacher chunks, then `synthesizeDoubtAnswer`. |
| Student device offline | Downloaded books open from IndexedDB while the lease is valid. The lease renews automatically when online within 24 h of expiry. After 30 days without going online, reading stops with `lease-expired`. |
| TTS / voice input | `ai_service.py` has no `/api/gpu/synthesize-speech`, so `/api/tts` tells the client to use browser speech synthesis. Telugu/Hindi voices depend on the OS. Browser speech recognition (Web Speech API) may use a cloud service in some browsers, so it is not guaranteed offline. Typing always works. |

---

## 11. Operations

### Native Windows (primary)

```powershell
powershell -ExecutionPolicy Bypass -File scripts\local-ai-setup.ps1            # idempotent
.venv-ai\Scripts\python.exe -X utf8 backend\ai_service.py                        # terminal 1
cd frontend; npm run dev                                                         # terminal 2
```

The script installs nothing silently. It prints an install hint if Ollama is missing, and skips
the index build when `data/rag-index/manifest.json` exists. Pass `-Rebuild` to force a rebuild,
`-Ocr` to OCR legacy-font PDFs, or `-Model gemma3:4b` for a smaller model. The Bash version
(`scripts/local-ai-setup.sh`) takes `--rebuild`, `--skip-index`, `--ocr` and `--model`.

### Docker (Linux with NVIDIA Container Toolkit, or Docker Desktop with WSL 2 GPU)

```bash
cp .env.example .env            # REPLACE EDUSPHERE_SESSION_SECRET; set EDUSPHERE_OFFLINE_SECRET, EDUSPHERE_AI_TOKEN
mkdir -p data/rag-index data/rag-source                # Linux: writable by UID 1000 (see below)
docker compose run --rm model-pull                     # ollama pull ${TUTOR_MODEL:-gemma3:12b}
docker compose --profile index run --rm index-builder  # curriculum-export, then build_rag_index.py on the GPU
docker compose up -d                                   # ollama -> ai -> web
docker compose ps                                      # all three should become healthy
```

- If you copy in a pre-built `data/rag-index`, skip `index-builder`. Run
  `docker compose run --rm embedder-pull` instead to cache bge-m3 in the `hf-cache` volume.
- To OCR legacy-font PDFs:
  `INSTALL_OCR=1 docker compose build ai`, then
  `docker compose --profile index run --rm index-builder python backend/build_rag_index.py --ocr`.
  Passing a command replaces the default arguments, and the default source paths match the mounts.
- Secrets: generate each with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
  The `web` entrypoint exits with an explanation if `EDUSPHERE_SESSION_SECRET` is the `.env.example` /
  README placeholder or shorter than 32 characters, or if `EDUSPHERE_OFFLINE_SECRET` is set but shorter
  than 32. Set `EDUSPHERE_DEMO_STUDENT_PASS` / `_TEACHER_PASS` / `_ADMIN_PASS` before the first start,
  or the new database is seeded with the default passwords.
- Demo quick-login is off in the image. `NEXT_PUBLIC_ENABLE_DEMO_QUICK_LOGIN=true` in `.env` has no
  effect on it; set `EDUSPHERE_DOCKER_DEMO_LOGIN=true` and `docker compose build web` for a demo box.
- Containers run as UID 1000 (`app` / `node`, and `curriculum-export` via `user: "1000:1000"`).
  `index-builder` writes `./data/rag-index` and `curriculum-export` writes `./data/rag-source`. If those
  folders are missing, the Docker daemon creates them owned by root and the jobs fail with a permission
  error, so create them first. On Linux, if your UID is not 1000:
  `sudo chown -R 1000:1000 data/rag-index data/rag-source`. Docker Desktop is not affected.
- The web database lives in the `web-data` named volume, not in `./data`, so the Docker app and a native
  `npm run dev` never open the same SQLite file. Back it up with
  `docker compose cp web:/app/data/edusphere.db ./edusphere-backup.db`.
- `frontend/public/textbooks` is bind-mounted read-only into `web`, not baked into the image.

### Verify

```bash
curl http://127.0.0.1:8765/health              # cuda_available, device, vram_mb, torch_version
curl -H "X-EduSphere-Token: $EDUSPHERE_AI_TOKEN" http://127.0.0.1:8765/api/tutor/status
curl -H "Content-Type: application/json" -H "X-EduSphere-Token: $EDUSPHERE_AI_TOKEN" \
     -d '{"question":"What is a fraction?","lang":"en","classGrade":5,"subjectId":"5-maths"}' \
     http://127.0.0.1:8765/api/tutor/ask
curl http://localhost:3000/api/health          # web: database + gpuServiceOnline
```

In Docker, ports 8000 and 11434 are not published. Use
`docker compose exec ai python -c "import urllib.request;print(urllib.request.urlopen('http://127.0.0.1:8000/api/tutor/status').read().decode())"`.
Add a token header there if you set one.

`/api/tutor/status` returns `rag` (ready, indexDir, embedModel, manifest), `llm` (online, style, url,
models) and the resolved per-language `models`.

### Rebuild the index without downtime

```bash
node scripts/export-curriculum.mjs
python backend/build_rag_index.py                  # writes *.tmp, then renames atomically
curl -X POST -H "X-EduSphere-Token: $EDUSPHERE_AI_TOKEN" http://127.0.0.1:8765/api/rag/reload
```

`POST /api/rag/reload` drops the cached index and immediately loads the new files; the response is the
new retriever status, including the manifest. In Docker, `ai` mounts `data/rag-index` read-only and
still sees the files that `index-builder` wrote.

**VRAM during a live rebuild.** The builder loads its own bge-m3 fp16 copy and encodes in batches of
`EDUSPHERE_EMBED_BATCH`, on top of the running service's embedder and the resident LLM. With the
budget in section 4 that can run out of memory or push Ollama layers to the CPU. Either stop the
LLM first (`docker compose stop ai ollama`, or quit Ollama natively), or build on the CPU
(`EDUSPHERE_EMBED_DEVICE=cpu`, slow) or with a smaller batch (`EDUSPHERE_EMBED_BATCH=16`). In compose,
both variables are passed through to `index-builder` from `.env` or the shell.

### Tests

```bash
python -m unittest discover -s backend/tests -v   # Python: chunking, subjects, language, safety, prompts, service (no models, no Ollama)
npm test                                         # node scripts/run-tests.mjs: verify-ai-tutor, verify-production, scene engine, textbook/curriculum checks
```

`backend/tests/test_local_ai.py` uses `unittest`, with fake embedder and LLM classes, and needs numpy,
faiss-cpu and httpx (all in `backend/requirements-ai.txt`).
`pytest` is not a dependency.

---

## 12. Known limitations

- **Single GPU, single slot.** `OLLAMA_NUM_PARALLEL=1` queues concurrent doubts. A 12B Q4 model
  on an RTX 3060 needs roughly 5-15 s for a 150-word Telugu answer (estimate in `local-ai.ts`),
  plus cold-load time after `TUTOR_KEEP_ALIVE` expires. A full classroom asking at once will wait.
- **Lazy embedder load.** bge-m3 loads on the first query, not at startup, so the first doubt
  after a restart is slow. In Docker, the `ai` healthcheck hits `/health`, which does not warm it.
- **Legacy-font PDFs.** Some Telugu/Hindi SCERT PDFs extract as mojibake and are skipped
  (`chunks_unreadable` in the manifest) unless the index is built with `--ocr`. Most indexed
  textbook text is English, and cross-lingual retrieval and query translation compensate.
- **Keyword safety screen.** The screen is coarse. It is not a trained classifier.
- **The lean service lacks some `gpu_rag_service.py` endpoints.** `ai_service.py` has no
  `/api/gpu/semantic-search`, `/api/gpu/render-video` or `/api/gpu/synthesize-speech`. Next.js
  degrades gracefully: no rerank, pre-rendered videos only, and browser TTS.
- **Index and embedder must match.** Changing `EDUSPHERE_EMBED_MODEL` without a rebuild gives
  wrong-dimension or meaningless scores. Check `manifest.json` `embed_model`.
- **Offline speech depends on the PC.** The tutor speaks through an installed OS/browser voice
  (`speechSynthesis`). If none exists for a language, it tries `/api/tts`, which needs
  `gpu_rag_service.py` and edge-tts (an online service), and otherwise falls back to a reading-pace
  timer with large captions ("reading mode" in the player). For fully offline Telugu/Hindi narration,
  install those voices in Windows (Settings, Time & language, Speech). A local neural TTS endpoint
  (for example Meta MMS) would remove this dependency and is not built yet. Voice input in Ask Doubt
  uses the browser's SpeechRecognition, which Chrome serves online.
- **No streaming.** `/api/tutor/ask` returns the whole answer at once.
- **`/api/rag` is not role-gated.** It is rate-limited per client, but not restricted by role.

---

## 13. Picture lessons (animated visual explanations)

The sample video (`Fractions_Class5_Maths_EN_pilot.mp4`) shows what a good explanation looks like: a
header band, a title, one picture per idea, a speaking tutor. Pre-rendering that for ~3,100 topics x 3
languages would need ~9,300 video files, and text-to-video models cannot be trusted with labelled
diagrams or arithmetic. So EduSphere does not render videos. It separates *what to teach* from *how to
draw it*:

- **Scene script** (`frontend/src/lib/scene-script/types.ts`): a lesson is 4-8 scenes. Each scene has a title,
  the narration Vidya speaks, and ONE visual from a closed set of 16 templates: `hero`, `definition`,
  `pie`, `bars`, `numberline`, `steps`, `flow`, `compare`, `table`, `grid`, `shape`, `timeline`,
  `labelled`, `quiz`, `recap`, `word`.
- **Renderer** (`frontend/src/components/tutor/scenes/`): draws any scene as HTML + SVG in a 16:9 frame that
  scales with its width, revealing the picture beat by beat while the tutor talks. Telugu and Devanagari
  text is real HTML text, so it shapes and wraps correctly. Nothing is stored per topic except a JSON
  file of a few KB.
- **Author** (`frontend/src/lib/server/scene-author.ts`): the local model fills in the template fields. The
  curriculum data for most topics is placeholder text, so the author first retrieves the real textbook
  passages for the topic from the RAG service (`kind=textbook`) and gives them to the model.

```mermaid
sequenceDiagram
    participant B as "Browser: Focus Tutor"
    participant N as "Next.js: /api/scenes"
    participant R as "ai_service: RAG search"
    participant O as "Ollama: gemma3 12b"
    participant F as "data/scene-scripts"
    B->>N: "GET topicId and lang"
    N->>F: "read cached script"
    alt "cached"
        F-->>B: "script (instant, works offline)"
    else "first time"
        B->>N: "POST subject, lesson, topic, lang"
        N->>R: "search topic title, kind textbook"
        R-->>N: "textbook excerpts (may be empty)"
        N->>O: "prompt + worked example, format = JSON schema"
        O-->>N: "scenes JSON, decoded under the schema"
        N->>N: "normalizeScenePlan: repair, language and script checks"
        N->>F: "write script"
        N-->>B: "script"
    end
    B->>B: "Narrator speaks each scene while SceneStage draws it"
```

**Why the output can be trusted.** Ollama decodes under a JSON Schema (`schema.ts`), so the reply is
always well-formed and uses only known templates. `normalizeScenePlan` (`validate.ts`) then checks what
a schema cannot: narration must be in the lesson's language and every visible string must be free of
the other language's script (a Hindi lesson with Telugu words is dropped), links and markup are
stripped, number-line marks and pie slices are repaired to agree with their own labels (a `3/4` label
sits at 0.75, "3 out of 8" is 3 of 8 slices), and a plan that lost scenes or whole templates is
re-requested once with the problems listed. The lesson is labelled "Made by AI" in the player. It has
**not** been reviewed by a teacher: spot-check generated lessons before relying on them.

**Doubts.** After Vidya answers a question in text, "Show me with pictures" calls
`POST /api/scenes/doubt` with the question and answer and plays a 3-4 scene explanation of *that
answer* (not cached; the model is told to add no new facts).

**Capacity.** One generation at a time (single GPU). Measured on an RTX 3060 with `gemma3:12b`
(Q4): about 20-25 s for an English lesson and 25-30 s for Telugu or Hindi once the model is loaded, plus
a one-off load of tens of seconds. Pre-generate with `npm run scenes:generate` (flags: `--class`,
`--subject`, `--lang`, `--topic`, `--limit`, `--force`, `--dry`; resumable; failures go to
`data/scene-scripts/_failures.log`). All 3,091 topics in 3 languages is roughly 70 hours of GPU time,
so start with the classes you teach; anything not generated is authored on first open.

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `SCENE_MODEL` | `TUTOR_MODEL`, else `gemma3:12b` | Model for lessons (same model as the tutor avoids reloads) |
| `SCENE_LLM_TIMEOUT_SEC` | `300` | Per-lesson model timeout |
| `EDUSPHERE_SCENES_DIR` | `data/scene-scripts` | Where scripts are cached (`<lang>/<topicId>.json`) |
| `OLLAMA_URL`, `TUTOR_MODEL`, `TUTOR_NUM_CTX` | see 6.1 | Read by the Next.js server too. `TUTOR_NUM_CTX` defaults to `6144` for both, because the lesson prompt plus its JSON reply does not fit 4096. |

**Limits.** Lessons are only as good as the model: facts about topics without English textbook text
(Telugu and Hindi language classes, Classes 1-2 scans) come from the model's own knowledge. Visuals
are a fixed vocabulary, so a topic needing a bespoke diagram (a circuit, a map) is explained with the
nearest template. Narration needs a voice: see section 12 on offline speech.
