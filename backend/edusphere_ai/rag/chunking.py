"""Sentence-aware document chunking for multilingual textbook text."""

from __future__ import annotations

import hashlib
import re
import unicodedata
from dataclasses import asdict, dataclass, field
from typing import Iterable, Iterator

# Sentence enders: Latin punctuation, Devanagari danda (।) / double danda (॥).
_SENTENCE_SPLIT = re.compile(r"(?<=[.!?।॥])\s+|\n{2,}")
_WS = re.compile(r"[ \t ]+")
_HYPHEN_BREAK = re.compile(r"(\w)-\n(\w)")


@dataclass
class Chunk:
    id: str
    text: str
    source: str
    lang: str
    class_grade: int | None = None
    subject: str | None = None
    page: int | None = None
    title: str | None = None
    topic_id: str | None = None
    kind: str = "textbook"  # textbook | curriculum | exercise | guideline
    extra: dict = field(default_factory=dict)

    def to_json(self) -> dict:
        return asdict(self)


def normalize_text(text: str) -> str:
    text = unicodedata.normalize("NFC", text)
    text = _HYPHEN_BREAK.sub(r"\1\2", text)
    # Single newlines inside a paragraph are layout artefacts; keep blank-line paragraph breaks.
    text = re.sub(r"(?<!\n)\n(?!\n)", " ", text)
    text = _WS.sub(" ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def split_sentences(text: str) -> list[str]:
    return [s.strip() for s in _SENTENCE_SPLIT.split(text) if s and s.strip()]


def chunk_text(text: str, max_chars: int = 900, overlap: int = 150) -> Iterator[str]:
    """Greedy sentence packing up to ``max_chars`` with roughly ``overlap`` chars carried over.

    Sentences longer than ``max_chars`` are hard-wrapped so no chunk exceeds the limit.
    """
    if max_chars <= 0:
        raise ValueError("max_chars must be positive")
    overlap = max(0, min(overlap, max_chars // 2))

    pieces: list[str] = []
    for sentence in split_sentences(text):
        while len(sentence) > max_chars:
            cut = sentence.rfind(" ", 0, max_chars)
            cut = cut if cut > max_chars // 2 else max_chars
            pieces.append(sentence[:cut].strip())
            sentence = sentence[cut:].strip()
        if sentence:
            pieces.append(sentence)

    current: list[str] = []
    size = 0
    for piece in pieces:
        added = len(piece) + (1 if current else 0)
        if current and size + added > max_chars:
            yield " ".join(current)
            # Carry trailing sentences forward as overlap context.
            carried: list[str] = []
            carried_size = 0
            for prev in reversed(current):
                if carried_size + len(prev) > overlap:
                    break
                carried.insert(0, prev)
                carried_size += len(prev) + 1
            current, size = carried, max(0, carried_size - 1)
            added = len(piece) + (1 if current else 0)
        current.append(piece)
        size += added
    if current:
        yield " ".join(current)


def stable_id(*parts: object) -> str:
    raw = "|".join("" if p is None else str(p) for p in parts)
    return hashlib.sha1(raw.encode("utf-8")).hexdigest()[:16]


def dedupe(chunks: Iterable[Chunk]) -> list[Chunk]:
    seen: set[str] = set()
    out: list[Chunk] = []
    for chunk in chunks:
        key = hashlib.sha1(re.sub(r"\s+", " ", chunk.text.lower()).encode("utf-8")).hexdigest()
        if key in seen:
            continue
        seen.add(key)
        out.append(chunk)
    return out
