"""Sentence-transformer embeddings on the local GPU (CPU fallback)."""

from __future__ import annotations

import threading
from typing import Sequence

import numpy as np

from ..config import Settings, get_settings


class Embedder:
    """Thin wrapper that applies model-family query/passage prefixes and L2 normalisation.

    E5 models are trained with ``"query: "`` / ``"passage: "`` prefixes and lose noticeable
    recall without them; BGE-M3 and MiniLM-style models take raw text.
    """

    def __init__(self, settings: Settings | None = None) -> None:
        self.settings = settings or get_settings()
        self._model = None
        self._lock = threading.Lock()
        name = self.settings.embed_model.lower()
        self._prefix = "e5" in name

    @property
    def model(self):
        if self._model is None:
            with self._lock:
                if self._model is None:
                    import torch
                    from sentence_transformers import SentenceTransformer

                    device = self.settings.embed_device
                    if device == "auto":
                        device = "cuda" if torch.cuda.is_available() else "cpu"
                    model = SentenceTransformer(self.settings.embed_model, device=device)
                    if device == "cuda":
                        model = model.half()  # halves VRAM; leaves room for the LLM on 12 GB
                    self._model = model
        return self._model

    @property
    def device(self) -> str:
        return str(self.model.device)

    @property
    def dim(self) -> int:
        getter = getattr(self.model, "get_embedding_dimension", None) or self.model.get_sentence_embedding_dimension
        return int(getter())

    def _encode(self, texts: Sequence[str]) -> np.ndarray:
        vectors = self.model.encode(
            list(texts),
            batch_size=self.settings.embed_batch_size,
            normalize_embeddings=True,
            convert_to_numpy=True,
            show_progress_bar=len(texts) > 512,
        )
        return np.ascontiguousarray(vectors, dtype=np.float32)

    def embed_passages(self, texts: Sequence[str]) -> np.ndarray:
        return self._encode([f"passage: {t}" if self._prefix else t for t in texts])

    def embed_query(self, text: str) -> np.ndarray:
        return self._encode([f"query: {text}" if self._prefix else text])[0]
