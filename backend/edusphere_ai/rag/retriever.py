"""Query-time retrieval with grade/subject scoping and graceful widening."""

from __future__ import annotations

import threading
import time
from dataclasses import dataclass

from ..config import Settings, get_settings
from .embedder import Embedder
from .store import Hit, VectorStore
from .subjects import normalize_subject


@dataclass
class RetrievalResult:
    hits: list[Hit]
    found: bool
    scope: str  # "class+subject" | "class" | "all" | "empty-index"
    latency_ms: float

    def to_json(self) -> dict:
        return {
            "found": self.found,
            "scope": self.scope,
            "latencyMs": round(self.latency_ms, 1),
            "hits": [h.to_json() for h in self.hits],
        }


class Retriever:
    def __init__(self, settings: Settings | None = None, embedder: Embedder | None = None) -> None:
        self.settings = settings or get_settings()
        self.embedder = embedder or Embedder(self.settings)
        self._store: VectorStore | None = None
        self._lock = threading.Lock()

    @property
    def ready(self) -> bool:
        return self._store is not None or VectorStore.exists(self.settings.index_dir)

    @property
    def store(self) -> VectorStore | None:
        if self._store is None and VectorStore.exists(self.settings.index_dir):
            with self._lock:
                if self._store is None:
                    self._store = VectorStore.load(self.settings.index_dir)
        return self._store

    def reload(self) -> None:
        with self._lock:
            self._store = None

    def status(self) -> dict:
        store = self.store
        return {
            "ready": store is not None,
            "indexDir": str(self.settings.index_dir),
            "embedModel": self.settings.embed_model,
            "manifest": store.manifest if store else None,
        }

    def search(
        self,
        query: str,
        *,
        k: int | None = None,
        class_grade: int | None = None,
        subject: str | None = None,
        min_score: float | None = None,
        lang: str | None = None,
        kind: str | None = None,
    ) -> RetrievalResult:
        started = time.perf_counter()
        subject = normalize_subject(subject)  # accept app ids like "5-maths" / "10-physics"
        store = self.store
        k = k or self.settings.top_k
        threshold = self.settings.min_score if min_score is None else min_score
        if store is None:
            return RetrievalResult([], False, "empty-index", 0.0)

        qv = self.embedder.embed_query(query)
        # Widen scope step by step: the student's own class+subject first, then their class,
        # then the whole library (e.g. a Class 5 student asking about a Class 6 concept).
        # `lang` / `kind` (e.g. kind="textbook" to skip the curriculum outline records) apply to every attempt.
        extra = {name: value for name, value in (("lang", lang), ("kind", kind)) if value}
        attempts: list[tuple[str, dict]] = []
        if class_grade is not None and subject:
            attempts.append(("class+subject", {"class_grade": class_grade, "subject": subject, **extra}))
        if class_grade is not None:
            attempts.append(("class", {"class_grade": class_grade, **extra}))
        attempts.append(("all", dict(extra)))

        best: list[Hit] = []
        scope = "all"
        for name, filters in attempts:
            hits = [h for h in store.search(qv, k, **filters) if h.score >= threshold]
            if hits:
                best, scope = hits, name
                break
        return RetrievalResult(best, bool(best), scope, (time.perf_counter() - started) * 1000)
