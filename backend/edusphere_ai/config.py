"""Environment-driven settings for the local AI stack.

Every value has a default that works on a single RTX 3060 (12 GB) workstation with
Ollama on its default port, so the service runs with zero configuration and zero API keys.
"""

from __future__ import annotations

import os
from dataclasses import dataclass, field
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parents[2]


def _env(name: str, default: str) -> str:
    value = os.environ.get(name, "").strip()
    return value or default


def _env_float(name: str, default: float) -> float:
    try:
        return float(_env(name, str(default)))
    except ValueError:
        return default


def _env_int(name: str, default: int) -> int:
    try:
        return int(_env(name, str(default)))
    except ValueError:
        return default


@dataclass(frozen=True)
class Settings:
    # --- RAG ---
    index_dir: Path = field(
        default_factory=lambda: Path(_env("EDUSPHERE_RAG_INDEX_DIR", str(ROOT_DIR / "data" / "rag-index")))
    )
    # BAAI/bge-m3: 568M params, 1024-dim, ~1.1 GB VRAM in fp16. Chosen over multilingual-e5-small after
    # measuring on the SCERT corpus: e5-small matched Telugu questions to unrelated Telugu-script chunks,
    # bge-m3 retrieves the right English textbook passage cross-lingually and separates on/off-topic
    # questions by a wider margin. Low-VRAM option: intfloat/multilingual-e5-small (set
    # EDUSPHERE_RAG_MIN_SCORE=0.80 with it; its scores sit in a narrow 0.78-0.90 band).
    embed_model: str = field(default_factory=lambda: _env("EDUSPHERE_EMBED_MODEL", "BAAI/bge-m3"))
    embed_device: str = field(default_factory=lambda: _env("EDUSPHERE_EMBED_DEVICE", "auto"))
    embed_batch_size: int = field(default_factory=lambda: _env_int("EDUSPHERE_EMBED_BATCH", 64))
    chunk_chars: int = field(default_factory=lambda: _env_int("EDUSPHERE_CHUNK_CHARS", 900))
    chunk_overlap: int = field(default_factory=lambda: _env_int("EDUSPHERE_CHUNK_OVERLAP", 150))
    # Cosine similarity below which a hit is treated as "not found in the textbooks".
    # Calibrated for bge-m3 on 25 en/hi/te questions: on-topic top hits 0.40-0.73 (median 0.585),
    # off-topic 0.25-0.52 (median 0.43). The ranges overlap, so this is a pre-filter only: the LLM
    # prompt separately instructs "say so if the context does not answer". Embedders differ a lot
    # (e5-small needs ~0.80), so re-measure after changing EDUSPHERE_EMBED_MODEL.
    min_score: float = field(default_factory=lambda: _env_float("EDUSPHERE_RAG_MIN_SCORE", 0.45))
    top_k: int = field(default_factory=lambda: _env_int("EDUSPHERE_RAG_TOP_K", 4))

    # --- Local LLM (Ollama) ---
    ollama_url: str = field(default_factory=lambda: _env("OLLAMA_URL", "http://127.0.0.1:11434").rstrip("/"))
    # gemma3:12b (Q4_K_M, ~8.1 GB) is the default: strongest Telugu/Hindi generation that fits 12 GB
    # alongside the embedder. Use gemma3:4b (~3.3 GB) on smaller GPUs.
    tutor_model: str = field(default_factory=lambda: _env("TUTOR_MODEL", "gemma3:12b"))
    tutor_model_en: str = field(default_factory=lambda: _env("TUTOR_MODEL_EN", ""))
    tutor_model_hi: str = field(default_factory=lambda: _env("TUTOR_MODEL_HI", ""))
    tutor_model_te: str = field(default_factory=lambda: _env("TUTOR_MODEL_TE", ""))
    num_ctx: int = field(default_factory=lambda: _env_int("TUTOR_NUM_CTX", 6144))
    llm_timeout_sec: float = field(default_factory=lambda: _env_float("TUTOR_LLM_TIMEOUT_SEC", 60.0))
    keep_alive: str = field(default_factory=lambda: _env("TUTOR_KEEP_ALIVE", "30m"))

    # --- HTTP ---
    cors_origins: tuple[str, ...] = field(
        default_factory=lambda: tuple(
            o.strip()
            for o in _env("EDUSPHERE_CORS_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000").split(",")
            if o.strip()
        )
    )

    def model_for(self, lang: str) -> str:
        override = {"en": self.tutor_model_en, "hi": self.tutor_model_hi, "te": self.tutor_model_te}.get(lang, "")
        return override or self.tutor_model


_settings: Settings | None = None


def get_settings() -> Settings:
    global _settings
    if _settings is None:
        _settings = Settings()
    return _settings
