"""Persistent FAISS vector store with metadata filtering.

On-disk layout (``index_dir``)::

    index.faiss     inner-product index over L2-normalised vectors (= cosine similarity)
    chunks.jsonl    one chunk's metadata per line, row ``i`` <-> FAISS id ``i``
    manifest.json   embedding model, dimension, counts, build time

Files are written to ``*.tmp`` and atomically renamed so a crash mid-write never leaves a
half-written index that the API would then load.
"""

from __future__ import annotations

import json
import os
import time
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

import faiss
import numpy as np

from .chunking import Chunk


@dataclass
class Hit:
    chunk: Chunk
    score: float

    def to_json(self) -> dict:
        return {"score": round(self.score, 4), **self.chunk.to_json()}


class VectorStore:
    INDEX = "index.faiss"
    CHUNKS = "chunks.jsonl"
    MANIFEST = "manifest.json"

    def __init__(self, index: faiss.Index, chunks: list[Chunk], manifest: dict) -> None:
        if index.ntotal != len(chunks):
            raise ValueError(f"index has {index.ntotal} vectors but {len(chunks)} chunk records")
        self.index = index
        self.chunks = chunks
        self.manifest = manifest
        self._facets: dict[tuple, np.ndarray] = {}

    # ---------- build / persist ----------
    @classmethod
    def build(cls, chunks: list[Chunk], vectors: np.ndarray, embed_model: str) -> "VectorStore":
        if len(chunks) != len(vectors):
            raise ValueError("chunks and vectors length mismatch")
        dim = int(vectors.shape[1])
        index = faiss.IndexFlatIP(dim)  # exact search: ~10^5 chunks is milliseconds on CPU
        index.add(np.ascontiguousarray(vectors, dtype=np.float32))
        manifest = {
            "embed_model": embed_model,
            "dim": dim,
            "count": len(chunks),
            "by_lang": _count(c.lang for c in chunks),
            "by_kind": _count(c.kind for c in chunks),
            "by_class": _count(str(c.class_grade) for c in chunks),
            "built_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        }
        return cls(index, chunks, manifest)

    def save(self, directory: Path) -> None:
        directory.mkdir(parents=True, exist_ok=True)
        tmp_index = directory / (self.INDEX + ".tmp")
        faiss.write_index(self.index, str(tmp_index))
        tmp_chunks = directory / (self.CHUNKS + ".tmp")
        with tmp_chunks.open("w", encoding="utf-8") as fh:
            for chunk in self.chunks:
                fh.write(json.dumps(chunk.to_json(), ensure_ascii=False) + "\n")
        tmp_manifest = directory / (self.MANIFEST + ".tmp")
        tmp_manifest.write_text(json.dumps(self.manifest, indent=2, ensure_ascii=False), encoding="utf-8")
        # Manifest last: its presence marks a complete index.
        os.replace(tmp_index, directory / self.INDEX)
        os.replace(tmp_chunks, directory / self.CHUNKS)
        os.replace(tmp_manifest, directory / self.MANIFEST)

    @classmethod
    def load(cls, directory: Path) -> "VectorStore":
        manifest = json.loads((directory / cls.MANIFEST).read_text(encoding="utf-8"))
        index = faiss.read_index(str(directory / cls.INDEX))
        chunks: list[Chunk] = []
        with (directory / cls.CHUNKS).open(encoding="utf-8") as fh:
            for line in fh:
                if line.strip():
                    chunks.append(Chunk(**json.loads(line)))
        return cls(index, chunks, manifest)

    @classmethod
    def exists(cls, directory: Path) -> bool:
        return all((directory / name).exists() for name in (cls.INDEX, cls.CHUNKS, cls.MANIFEST))

    # ---------- search ----------
    def _facet_ids(
        self, class_grade: int | None, subject: str | None, lang: str | None, kind: str | None = None
    ) -> np.ndarray | None:
        if class_grade is None and not subject and not lang and not kind:
            return None
        key = (class_grade, subject, lang, kind)
        ids = self._facets.get(key)
        if ids is None:
            ids = np.array(
                [
                    i
                    for i, c in enumerate(self.chunks)
                    if (class_grade is None or c.class_grade == class_grade)
                    and (not subject or c.subject == subject)
                    and (not lang or c.lang == lang)
                    and (not kind or c.kind == kind)
                ],
                dtype=np.int64,
            )
            self._facets[key] = ids
        return ids

    def search(
        self,
        query_vector: np.ndarray,
        k: int = 4,
        *,
        class_grade: int | None = None,
        subject: str | None = None,
        lang: str | None = None,
        kind: str | None = None,
    ) -> list[Hit]:
        if self.index.ntotal == 0:
            return []
        q = np.ascontiguousarray(query_vector.reshape(1, -1), dtype=np.float32)
        ids = self._facet_ids(class_grade, subject, lang, kind)
        if ids is not None:
            if ids.size == 0:
                return []
            params = faiss.SearchParameters(sel=faiss.IDSelectorBatch(ids))
            scores, idx = self.index.search(q, min(k, int(ids.size)), params=params)
        else:
            scores, idx = self.index.search(q, min(k, self.index.ntotal))
        return [
            Hit(self.chunks[int(i)], float(s))
            for s, i in zip(scores[0], idx[0])
            if int(i) >= 0
        ]


def _count(values: Iterable[str | None]) -> dict[str, int]:
    out: dict[str, int] = {}
    for v in values:
        key = str(v)
        out[key] = out.get(key, 0) + 1
    return dict(sorted(out.items()))
