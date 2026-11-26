"""Turns a scene plan into a timed script: when each sentence is spoken and when each picture appears.

Everything is derived from the length of the synthesised speech, so the pictures, the captions and the
teacher's gestures stay in step with the voice.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path

import numpy as np

from . import speech

FPS = 24
LEAD_S = 0.45  # silence at the start of a scene while the board changes
GAP_S = 0.30  # pause between sentences
TAIL_S = 0.90  # pause after the last sentence, before the next scene


@dataclass
class Sentence:
    text: str
    t0: float
    t1: float


@dataclass
class Segment:
    """One stretch of the video: the title card (kind 'title') or one scene (kind 'scene')."""

    kind: str
    index: int  # scene index (0 for the title card)
    t0: float
    t1: float
    sentences: list[Sentence] = field(default_factory=list)
    beats: int = 0
    reveals: list[float] = field(default_factory=list)  # absolute time at which beat k+1 appears


@dataclass
class Timeline:
    segments: list[Segment]
    audio: np.ndarray  # mono float32 at speech.SAMPLE_RATE
    duration: float


def _silence(seconds: float) -> np.ndarray:
    return np.zeros(int(round(seconds * speech.SAMPLE_RATE)), dtype=np.float32)


def build(
    plan: dict,
    beat_counts: list[int],
    intro_text: str,
    lang: str,
    cache_dir: Path,
    progress=None,
) -> Timeline:
    """Synthesises the narration and lays the whole video out on a clock."""
    jobs: list[tuple[str, int, str]] = [("title", 0, intro_text)]
    jobs += [("scene", i, str(sc["narration"])) for i, sc in enumerate(plan["scenes"])]

    chunks: list[np.ndarray] = []
    segments: list[Segment] = []
    t = 0.0
    for n, (kind, index, text) in enumerate(jobs):
        seg = Segment(kind=kind, index=index, t0=t, t1=t)
        parts: list[np.ndarray] = [_silence(LEAD_S)]
        cursor = t + LEAD_S
        for s in speech.split_sentences(text):
            wave = speech.speak(s, lang, cache_dir)
            dur = wave.size / speech.SAMPLE_RATE
            seg.sentences.append(Sentence(s, cursor, cursor + dur))
            parts.append(wave)
            parts.append(_silence(GAP_S))
            cursor += dur + GAP_S
        parts.append(_silence(max(0.0, TAIL_S - GAP_S)))
        audio = np.concatenate(parts)
        seg.t1 = t + audio.size / speech.SAMPLE_RATE
        if kind == "scene":
            seg.beats = max(1, beat_counts[index])
            speech_start = seg.sentences[0].t0 if seg.sentences else seg.t0 + LEAD_S
            speech_end = seg.sentences[-1].t1 if seg.sentences else seg.t1 - TAIL_S
            span = max(1.2, (speech_end - speech_start) * 0.9)
            step = span / seg.beats
            # the first picture lands as the scene opens, the rest follow the narration
            seg.reveals = [seg.t0 + LEAD_S * 0.6 + (k * step if k else 0.0) for k in range(seg.beats)]
            if seg.beats > 1:
                seg.reveals = [seg.reveals[0]] + [speech_start + k * step for k in range(1, seg.beats)]
        chunks.append(audio)
        segments.append(seg)
        t = seg.t1
        if progress:
            progress((n + 1) / len(jobs))
    return Timeline(segments=segments, audio=np.concatenate(chunks), duration=t)
