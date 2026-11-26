#!/usr/bin/env bash
# One-time, idempotent setup of the EduSphere offline AI tutor on Linux / macOS / Git Bash
# (target: one NVIDIA RTX 3060 12 GB). Windows users: prefer scripts/local-ai-setup.ps1.
#
#   bash scripts/local-ai-setup.sh                 # normal run (skips finished steps)
#   bash scripts/local-ai-setup.sh --rebuild       # re-export curriculum + rebuild the index
#   bash scripts/local-ai-setup.sh --skip-index    # no curriculum export / index build
#   bash scripts/local-ai-setup.sh --ocr           # pass --ocr to the index builder (Tesseract tel+hin)
#   bash scripts/local-ai-setup.sh --model gemma3:4b
#
# Environment: TUTOR_MODEL (default gemma3:12b), OLLAMA_URL (default http://127.0.0.1:11434),
#              PYTHON (interpreter for the venv, default python3.11 -> python3 -> python),
#              VENV_DIR (default .venv-ai)
set -euo pipefail

REBUILD=0
SKIP_INDEX=0
OCR=0
MODEL="${TUTOR_MODEL:-gemma3:12b}"
VENV_DIR="${VENV_DIR:-.venv-ai}"
OLLAMA_URL="${OLLAMA_URL:-http://127.0.0.1:11434}"
OLLAMA_URL="${OLLAMA_URL%/}"
TORCH_INDEX="https://download.pytorch.org/whl/cu128"

while [ $# -gt 0 ]; do
  case "$1" in
    --rebuild) REBUILD=1 ;;
    --skip-index) SKIP_INDEX=1 ;;
    --ocr) OCR=1 ;;
    --model) shift; MODEL="${1:?--model needs a value}" ;;
    --model=*) MODEL="${1#--model=}" ;;
    -h|--help) sed -n '2,14p' "$0"; exit 0 ;;
    *) echo "unknown option: $1 (see --help)" >&2; exit 2 ;;
  esac
  shift
done

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_ROOT"
export PYTHONUTF8=1

step() { printf '\n\033[36m==> %s\033[0m\n' "$1"; }
ok()   { printf '    \033[32m[ok]\033[0m   %s\n' "$1"; }
skip() { printf '    \033[90m[skip]\033[0m %s\n' "$1"; }
warn() { printf '    \033[33m[warn]\033[0m %s\n' "$1"; }
have() { command -v "$1" >/dev/null 2>&1; }

http_get() {  # url -> body on stdout, non-zero on failure
  if have curl; then curl -fsS --max-time 5 "$1"
  elif have wget; then wget -q -T 5 -O - "$1"
  else return 1
  fi
}

echo "EduSphere local AI setup  (repo: $REPO_ROOT, model: $MODEL)"

# ------------------------------------------------------------------ 1. GPU
step "Checking NVIDIA GPU (nvidia-smi)"
HAS_GPU=0
if have nvidia-smi && GPU_INFO="$(nvidia-smi --query-gpu=name,memory.total,driver_version --format=csv,noheader 2>/dev/null)" && [ -n "$GPU_INFO" ]; then
  ok "$GPU_INFO"
  HAS_GPU=1
else
  warn "nvidia-smi not found or no GPU visible. Install the NVIDIA driver (>= 570 for CUDA 12.8)."
  warn "Continuing in CPU mode; Ollama and the embedder will be much slower."
fi

# ------------------------------------------------------------------ 2. Ollama
step "Checking Ollama"
if ! have ollama; then
  warn "Ollama is not installed. Install it, then re-run this script:"
  warn "  Linux:   see https://ollama.com/download/linux"
  warn "  macOS / Windows: https://ollama.com/download"
  warn "Without Ollama the tutor still answers with extractive textbook passages."
else
  ok "ollama: $(command -v ollama)"
  if VERSION_JSON="$(http_get "$OLLAMA_URL/api/version" 2>/dev/null)"; then
    ok "Ollama server at $OLLAMA_URL: $VERSION_JSON"
    WANTED="$MODEL"
    case "$WANTED" in *:*) ;; *) WANTED="$WANTED:latest" ;; esac
    PULLED="$(OLLAMA_HOST="$OLLAMA_URL" ollama list 2>/dev/null | awk 'NR>1 {print $1}' || true)"
    if printf '%s\n' "$PULLED" | grep -qxF "$WANTED"; then
      skip "model $MODEL already pulled"
    else
      echo "    pulling $MODEL (gemma3:12b is ~8.1 GB; this can take a while)..."
      OLLAMA_HOST="$OLLAMA_URL" ollama pull "$MODEL"
      ok "pulled $MODEL"
    fi
  else
    warn "Ollama server not reachable at $OLLAMA_URL. Start it with: ollama serve   (or: systemctl start ollama)"
  fi
fi

# ------------------------------------------------------------------ 3. Python venv + packages
step "Preparing Python virtual environment ($VENV_DIR)"
if [ -x "$VENV_DIR/bin/python" ]; then
  VENV_PY="$VENV_DIR/bin/python"
elif [ -x "$VENV_DIR/Scripts/python.exe" ]; then   # Git Bash on Windows
  VENV_PY="$VENV_DIR/Scripts/python.exe"
else
  VENV_PY=""
fi

if [ -n "$VENV_PY" ]; then
  skip "venv exists"
else
  BASE_PY="${PYTHON:-}"
  if [ -z "$BASE_PY" ]; then
    for candidate in python3.11 python3 python; do
      if have "$candidate"; then BASE_PY="$candidate"; break; fi
    done
  fi
  [ -n "$BASE_PY" ] || { echo "Python 3.11 not found. Install it or set PYTHON=/path/to/python3.11" >&2; exit 1; }
  PY_VER="$("$BASE_PY" -c 'import sys; print("%d.%d" % sys.version_info[:2])')"
  [ "$PY_VER" = "3.11" ] || warn "using Python $PY_VER; the stack is tested on 3.11"
  "$BASE_PY" -m venv "$VENV_DIR"
  if [ -x "$VENV_DIR/bin/python" ]; then VENV_PY="$VENV_DIR/bin/python"; else VENV_PY="$VENV_DIR/Scripts/python.exe"; fi
  ok "created $VENV_DIR with Python $PY_VER"
fi

"$VENV_PY" -m pip install --disable-pip-version-check --quiet --upgrade pip

TORCH_INFO="$("$VENV_PY" -c 'import torch; print(torch.__version__, torch.version.cuda or "cpu")' 2>/dev/null || true)"
if [ -n "$TORCH_INFO" ] && [ "${TORCH_INFO##* }" != "cpu" ]; then
  skip "torch $TORCH_INFO already installed"
else
  echo "    installing torch (CUDA 12.8 wheel, ~3 GB download)..."
  EXTRA=""
  [ "${TORCH_INFO##* }" = "cpu" ] && EXTRA="--force-reinstall"
  # shellcheck disable=SC2086
  "$VENV_PY" -m pip install --disable-pip-version-check torch --index-url "$TORCH_INDEX" $EXTRA
  ok "torch installed"
fi

echo "    installing backend/requirements-ai.txt..."
"$VENV_PY" -m pip install --disable-pip-version-check --quiet -r backend/requirements-ai.txt
if [ "$OCR" = 1 ]; then
  "$VENV_PY" -m pip install --disable-pip-version-check --quiet "pytesseract>=0.3.10" "pillow>=10.0"
  have tesseract || warn "tesseract not on PATH; --ocr needs it with the 'tel' and 'hin' traineddata"
fi
ok "packages ready; torch sees: $("$VENV_PY" -c 'import torch; print(torch.cuda.get_device_name(0) if torch.cuda.is_available() else "CPU only")')"

# ------------------------------------------------------------------ 4. Curriculum export + index
MANIFEST="data/rag-index/manifest.json"
step "RAG index"
if [ "$SKIP_INDEX" = 1 ]; then
  skip "--skip-index given"
elif [ -f "$MANIFEST" ] && [ "$REBUILD" = 0 ]; then
  SUMMARY="$("$VENV_PY" -c 'import json,sys; m=json.load(open(sys.argv[1],encoding="utf-8")); print(m.get("count"), "chunks,", m.get("embed_model"), ", built", m.get("built_at"))' "$MANIFEST")"
  skip "index exists: $SUMMARY. Use --rebuild to rebuild."
else
  have node || { echo "Node.js 24 not found. Install it from https://nodejs.org/" >&2; exit 1; }
  if [ ! -d frontend/node_modules/jiti ]; then
    echo "    node_modules missing; running npm ci..."
    (cd frontend && npm ci --no-audit --no-fund)
  fi
  echo "    exporting curriculum (node frontend/scripts/export-curriculum.mjs)..."
  (cd frontend && node scripts/export-curriculum.mjs)
  ok "data/rag-source/curriculum.json written"
  [ -d "data/state-syllabus" ] || warn "'data/state-syllabus' folder not found: indexing the curriculum only."
  [ "$HAS_GPU" = 1 ] || warn "no GPU detected: embedding ~30k chunks on CPU can take a long time"
  echo "    building index (python backend/build_rag_index.py)..."
  if [ "$OCR" = 1 ]; then
    "$VENV_PY" -X utf8 backend/build_rag_index.py --ocr
  else
    "$VENV_PY" -X utf8 backend/build_rag_index.py
  fi
  ok "index written to data/rag-index"
fi

# ------------------------------------------------------------------ 5. Next steps
step "Done. Start the stack (two terminals):"
cat <<EOF
    1) $VENV_PY -X utf8 backend/ai_service.py     # local AI service on http://127.0.0.1:8765
    2) cd frontend && npm run dev                 # web app on http://localhost:3000

  Verify:
    curl http://127.0.0.1:8765/health
    curl http://127.0.0.1:8765/api/tutor/status      # add -H "X-EduSphere-Token: \$EDUSPHERE_AI_TOKEN" if you set a token
    $VENV_PY -m unittest discover -s backend/tests -v

  After rebuilding the index while the service runs: curl -X POST http://127.0.0.1:8765/api/rag/reload
  Architecture and configuration: docs/LOCAL_AI_ARCHITECTURE.md
EOF
