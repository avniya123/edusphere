<#
.SYNOPSIS
  One-time, idempotent setup of the EduSphere offline AI tutor on a Windows workstation
  (target: one NVIDIA RTX 3060 12 GB). Safe to re-run: finished steps are detected and skipped.

.DESCRIPTION
  1. Checks the NVIDIA driver (nvidia-smi).
  2. Checks Ollama (prints an install hint; never installs silently) and pulls the tutor model.
  3. Creates a Python virtual environment, installs PyTorch (CUDA 12.8 wheel) and
     backend/requirements-ai.txt.
  4. Exports the curriculum (node scripts/export-curriculum.mjs) and builds the FAISS index
     (python backend/build_rag_index.py) unless data/rag-index/manifest.json already exists.
  5. Prints how to start and verify the stack.

.PARAMETER Rebuild
  Re-export the curriculum and rebuild the RAG index even if data/rag-index/manifest.json exists.

.PARAMETER SkipIndex
  Do not export the curriculum or build the index.

.PARAMETER Ocr
  Pass --ocr to the index builder (needs Tesseract with tel + hin traineddata on PATH).

.PARAMETER Model
  Ollama model to pull. Default: $env:TUTOR_MODEL, else gemma3:12b.

.PARAMETER Python
  Python 3.11 interpreter used to create the venv. Default: "py -3.11", then "python".

.PARAMETER VenvDir
  Virtual environment folder, relative to the repo root. Default: .venv-ai

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts\local-ai-setup.ps1
  powershell -ExecutionPolicy Bypass -File scripts\local-ai-setup.ps1 -Rebuild
  powershell -ExecutionPolicy Bypass -File scripts\local-ai-setup.ps1 -Model gemma3:4b
#>
[CmdletBinding()]
param(
    [switch]$Rebuild,
    [switch]$SkipIndex,
    [switch]$Ocr,
    [string]$Model = "",
    [string]$Python = "",
    [string]$VenvDir = ".venv-ai"
)

$ErrorActionPreference = "Stop"
Set-StrictMode -Version Latest

$RepoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $RepoRoot
$env:PYTHONUTF8 = "1"

if (-not $Model) {
    if ($env:TUTOR_MODEL) { $Model = $env:TUTOR_MODEL } else { $Model = "gemma3:12b" }
}
$TorchIndex = "https://download.pytorch.org/whl/cu128"
$OllamaUrl = "http://127.0.0.1:11434"
if ($env:OLLAMA_URL) { $OllamaUrl = $env:OLLAMA_URL.TrimEnd("/") }

function Write-Step([string]$Text) { Write-Host ""; Write-Host "==> $Text" -ForegroundColor Cyan }
function Write-Ok([string]$Text) { Write-Host "    [ok]   $Text" -ForegroundColor Green }
function Write-Skip([string]$Text) { Write-Host "    [skip] $Text" -ForegroundColor DarkGray }
function Write-Warn([string]$Text) { Write-Host "    [warn] $Text" -ForegroundColor Yellow }
function Write-Fail([string]$Text) { Write-Host "    [fail] $Text" -ForegroundColor Red }

# Runs a native command and stops the script if it exits non-zero.
function Invoke-Native {
    param([string]$Exe, [string[]]$Arguments)
    & $Exe @Arguments
    if ($LASTEXITCODE -ne 0) { throw "'$Exe $($Arguments -join ' ')' exited with code $LASTEXITCODE" }
}

# Runs a native command whose failure is expected and handled by the caller (stdout is returned,
# stderr discarded, exit code left in $LASTEXITCODE). Windows PowerShell 5.1 turns redirected
# stderr into a terminating error under ErrorActionPreference=Stop, hence the local override.
function Invoke-Probe {
    param([string]$Exe, [string[]]$Arguments)
    $prev = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    try {
        & $Exe @Arguments 2>$null
    } catch {
        $global:LASTEXITCODE = 1
    } finally {
        $ErrorActionPreference = $prev
    }
}

Write-Host "EduSphere local AI setup  (repo: $RepoRoot, model: $Model)"

# ------------------------------------------------------------------ 1. GPU
Write-Step "Checking NVIDIA GPU (nvidia-smi)"
$hasGpu = $false
if (Get-Command nvidia-smi -ErrorAction SilentlyContinue) {
    $gpu = & nvidia-smi --query-gpu=name,memory.total,driver_version --format=csv,noheader
    if ($LASTEXITCODE -eq 0 -and $gpu) {
        Write-Ok "$gpu"
        $hasGpu = $true
    } else {
        Write-Warn "nvidia-smi is present but returned no GPU. The embedder will run on CPU (slow index build)."
    }
} else {
    Write-Warn "nvidia-smi not found. Install the NVIDIA driver (>= 570 for CUDA 12.8): https://www.nvidia.com/Download/index.aspx"
    Write-Warn "Continuing in CPU mode; Ollama and the embedder will be much slower."
}

# ------------------------------------------------------------------ 2. Ollama
Write-Step "Checking Ollama"
$ollama = $null
$cmd = Get-Command ollama -ErrorAction SilentlyContinue
if ($cmd) {
    $ollama = $cmd.Source
} elseif (Test-Path (Join-Path $env:LOCALAPPDATA "Programs\Ollama\ollama.exe")) {
    $ollama = Join-Path $env:LOCALAPPDATA "Programs\Ollama\ollama.exe"
}

if (-not $ollama) {
    Write-Warn "Ollama is not installed. Install it, then re-run this script:"
    Write-Warn "  winget install Ollama.Ollama      (or download from https://ollama.com/download/windows)"
    Write-Warn "Without Ollama the tutor still answers with extractive textbook passages."
} else {
    Write-Ok "ollama: $ollama"
    $serverUp = $false
    try {
        $version = Invoke-RestMethod -Uri "$OllamaUrl/api/version" -TimeoutSec 3
        Write-Ok "Ollama server $($version.version) at $OllamaUrl"
        $serverUp = $true
    } catch {
        Write-Warn "Ollama server not reachable at $OllamaUrl. Start the Ollama app (tray icon) or run: ollama serve"
    }
    if ($serverUp) {
        $tags = Invoke-RestMethod -Uri "$OllamaUrl/api/tags" -TimeoutSec 5
        $names = @($tags.models | ForEach-Object { $_.name })
        $wanted = $Model
        if ($wanted -notmatch ":") { $wanted = "$wanted`:latest" }
        if ($names -contains $wanted) {
            Write-Skip "model $Model already pulled"
        } else {
            Write-Host "    pulling $Model (gemma3:12b is ~8.1 GB; this can take a while)..."
            # Point the CLI at the same server that was just queried (the CLI reads OLLAMA_HOST,
            # not OLLAMA_URL), then restore the caller's value.
            $prevOllamaHost = $env:OLLAMA_HOST
            $env:OLLAMA_HOST = $OllamaUrl
            try {
                Invoke-Native $ollama @("pull", $Model)
            } finally {
                $env:OLLAMA_HOST = $prevOllamaHost
            }
            Write-Ok "pulled $Model into $OllamaUrl"
        }
    }
}

# ------------------------------------------------------------------ 3. Python venv + packages
Write-Step "Preparing Python virtual environment ($VenvDir)"
$venvPython = Join-Path $RepoRoot "$VenvDir\Scripts\python.exe"
if (Test-Path $venvPython) {
    Write-Skip "venv exists"
} else {
    $base = @()
    if ($Python) {
        $base = @($Python)
    } elseif (Get-Command py -ErrorAction SilentlyContinue) {
        Invoke-Probe "py" @("-3.11", "-c", "import sys") | Out-Null
        if ($LASTEXITCODE -eq 0) { $base = @("py", "-3.11") }
    }
    if ($base.Count -eq 0) {
        if (Get-Command python -ErrorAction SilentlyContinue) { $base = @("python") }
        else { throw "Python 3.11 not found. Install it from https://www.python.org/downloads/ or pass -Python <path>." }
    }
    $exe = $base[0]
    $preArgs = @()
    if ($base.Count -gt 1) { $preArgs = @($base[1..($base.Count - 1)]) }
    $ver = Invoke-Probe $exe ($preArgs + @("-c", "import sys; print('%d.%d' % sys.version_info[:2])"))
    if ($LASTEXITCODE -ne 0 -or -not $ver) { throw "'$($base -join ' ')' is not a working Python interpreter." }
    if ($ver -ne "3.11") { Write-Warn "using Python $ver; the stack is tested on 3.11" }
    Invoke-Native $exe ($preArgs + @("-m", "venv", (Join-Path $RepoRoot $VenvDir)))
    Write-Ok "created $VenvDir with Python $ver"
}

Invoke-Native $venvPython @("-m", "pip", "install", "--disable-pip-version-check", "--quiet", "--upgrade", "pip")

$torchInfo = Invoke-Probe $venvPython @("-c", "import torch; print(torch.__version__, torch.version.cuda or 'cpu')")
if ($LASTEXITCODE -eq 0 -and $torchInfo -and ($torchInfo -notmatch " cpu$")) {
    Write-Skip "torch $torchInfo already installed"
} else {
    Write-Host "    installing torch (CUDA 12.8 wheel, ~3 GB download)..."
    $torchArgs = @("-m", "pip", "install", "--disable-pip-version-check", "torch", "--index-url", $TorchIndex)
    if ($torchInfo -match " cpu$") { $torchArgs += "--force-reinstall" }
    Invoke-Native $venvPython $torchArgs
    Write-Ok "torch installed"
}

Write-Host "    installing backend/requirements-ai.txt..."
Invoke-Native $venvPython @("-m", "pip", "install", "--disable-pip-version-check", "--quiet", "-r", "backend/requirements-ai.txt")
if ($Ocr) {
    Invoke-Native $venvPython @("-m", "pip", "install", "--disable-pip-version-check", "--quiet", "pytesseract>=0.3.10", "pillow>=10.0")
    if (-not (Get-Command tesseract -ErrorAction SilentlyContinue)) {
        Write-Warn "tesseract.exe not on PATH; --ocr needs it with the 'tel' and 'hin' traineddata (https://github.com/UB-Mannheim/tesseract/wiki)"
    }
}
$cudaCheck = & $venvPython -c "import torch; print(torch.cuda.get_device_name(0) if torch.cuda.is_available() else 'CPU only')"
Write-Ok "packages ready; torch sees: $cudaCheck"

# ------------------------------------------------------------------ 4. Curriculum export + index
$manifest = Join-Path $RepoRoot "data\rag-index\manifest.json"
if ($SkipIndex) {
    Write-Step "RAG index"
    Write-Skip "-SkipIndex given"
} elseif ((Test-Path $manifest) -and -not $Rebuild) {
    Write-Step "RAG index"
    $m = Get-Content $manifest -Raw -Encoding UTF8 | ConvertFrom-Json
    Write-Skip "index exists: $($m.count) chunks, $($m.embed_model), built $($m.built_at). Use -Rebuild to rebuild."
} else {
    Write-Step "Exporting curriculum (node frontend/scripts/export-curriculum.mjs)"
    if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw "Node.js 24 not found. Install it from https://nodejs.org/" }
    Push-Location (Join-Path $RepoRoot "frontend")
    try {
        if (-not (Test-Path "node_modules\jiti")) {
            Write-Host "    node_modules missing; running npm ci..."
            Invoke-Native "npm" @("ci", "--no-audit", "--no-fund")
        }
        Invoke-Native "node" @("scripts/export-curriculum.mjs")
    } finally {
        Pop-Location
    }
    Write-Ok "data/rag-source/curriculum.json written"

    Write-Step "Building RAG index (python backend/build_rag_index.py)"
    if (-not (Test-Path (Join-Path $RepoRoot "data\state-syllabus"))) {
        Write-Warn "'data\state-syllabus' folder not found: indexing the curriculum only."
    }
    if (-not $hasGpu) { Write-Warn "no GPU detected: embedding ~30k chunks on CPU can take a long time" }
    $buildArgs = @("-X", "utf8", "backend/build_rag_index.py")
    if ($Ocr) { $buildArgs += "--ocr" }
    Invoke-Native $venvPython $buildArgs
    Write-Ok "index written to data/rag-index"
}

# ------------------------------------------------------------------ 5. Next steps
$relPy = "$VenvDir\Scripts\python.exe"
Write-Step "Done. Start the stack (two terminals):"
Write-Host "    1) $relPy -X utf8 backend\ai_service.py        # local AI service on http://127.0.0.1:8765"
Write-Host "    2) cd frontend; npm run dev                      # web app on http://localhost:3000"
Write-Host ""
Write-Host "  Verify:"
Write-Host "    Invoke-RestMethod http://127.0.0.1:8765/health"
Write-Host "    Invoke-RestMethod http://127.0.0.1:8765/api/tutor/status"
Write-Host "    (add -Headers @{ 'X-EduSphere-Token' = `$env:EDUSPHERE_AI_TOKEN } to the second call if you set a token)"
Write-Host "    $relPy -m unittest discover -s backend/tests -v"
Write-Host ""
Write-Host "  After rebuilding the index while the service runs: Invoke-RestMethod -Method Post http://127.0.0.1:8765/api/rag/reload"
Write-Host "  Architecture and configuration: docs\LOCAL_AI_ARCHITECTURE.md"
