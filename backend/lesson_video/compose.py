"""Draws the stills in Chrome, then plays them back in time with the voice and encodes an mp4.

Stills (a few dozen PNGs): the classroom board for every scene and reveal step, the teacher in each
pose, and a caption bar per sentence. Frames are made by cross-fading boards, laying the teacher on top
(mouth driven by the loudness of the voice, blinks, gestures when a picture appears) and the caption
over that. ffmpeg then encodes H.264 + AAC.
"""

from __future__ import annotations

import math
import random
import subprocess
from pathlib import Path

import cv2
import numpy as np
from scipy.io import wavfile

from . import speech
from .chrome import Chrome
from .timeline import FPS, Timeline

W, H = 1280, 720
PRESENTER_XY = (880, 60)
CAPTION_XY = (24, 574)
FADE_S = 0.45  # cross-fade between board states
POINT_S = 1.6  # how long the teacher points after a picture appears
ARMS = ("rest", "point", "open")


def _ffmpeg() -> str:
    import imageio_ffmpeg

    return imageio_ffmpeg.get_ffmpeg_exe()


# --------------------------------------------------------------------------- stills

class Stills:
    def __init__(self, chrome: Chrome, plan: dict, timeline: Timeline, meta: dict) -> None:
        self.boards: dict[tuple[int, int], np.ndarray] = {}
        self.sprites: dict[tuple[str, str, int], np.ndarray] = {}
        self.captions: dict[str, np.ndarray] = {}
        lang = meta["lang"]
        self.boards[(-1, 0)] = chrome.show(
            {"mode": "title", "title": meta["title"], "subtitle": meta["subtitle"], "chip": meta["chip"], "lang": lang}
        )
        for seg in timeline.segments:
            if seg.kind != "scene":
                continue
            for beat in range(0, seg.beats + 1):
                self.boards[(seg.index, beat)] = chrome.show(
                    {"mode": "board", "plan": plan, "scene": seg.index, "beat": beat, "header": meta["header"]}
                )
        for arm in ARMS:
            for eyes in ("open", "closed"):
                for mouth in (0, 1, 2):
                    self.sprites[(arm, eyes, mouth)] = chrome.show(
                        {"mode": "presenter", "pose": {"arm": arm, "eyes": eyes, "mouth": mouth}}
                    )
        for seg in timeline.segments:
            for s in seg.sentences:
                if s.text not in self.captions:
                    self.captions[s.text] = chrome.show({"mode": "caption", "text": s.text, "lang": lang})


# --------------------------------------------------------------------------- frame maths

def _paste(dst: np.ndarray, sprite: np.ndarray, x: int, y: int, opacity: float = 1.0) -> None:
    h, w = sprite.shape[:2]
    x0, y0 = max(0, x), max(0, y)
    x1, y1 = min(W, x + w), min(H, y + h)
    if x1 <= x0 or y1 <= y0:
        return
    part = sprite[y0 - y : y1 - y, x0 - x : x1 - x]
    alpha = (part[:, :, 3:4].astype(np.float32) / 255.0) * opacity
    region = dst[y0:y1, x0:x1].astype(np.float32)
    dst[y0:y1, x0:x1] = (region * (1.0 - alpha) + part[:, :, :3].astype(np.float32) * alpha).astype(np.uint8)


def _smooth(x: float) -> float:
    x = min(1.0, max(0.0, x))
    return x * x * (3 - 2 * x)


def _mouth_levels(audio: np.ndarray, frames: int) -> np.ndarray:
    """0 closed, 1 small, 2 wide per video frame, from how loud the voice is at that moment."""
    win = int(speech.SAMPLE_RATE / FPS)
    env = np.zeros(frames, dtype=np.float32)
    for i in range(frames):
        a = int(i * speech.SAMPLE_RATE / FPS)
        seg = audio[a : a + win]
        env[i] = float(np.sqrt(np.mean(seg**2))) if seg.size else 0.0
    voiced = env[env > 0.01]
    ref = float(np.percentile(voiced, 90)) if voiced.size else 1.0
    level = np.zeros(frames, dtype=np.int8)
    level[env > 0.14 * ref] = 1
    level[env > 0.5 * ref] = 2
    # a mouth does not flicker open and shut every single frame
    padded = np.pad(level, 1, mode="edge")
    return np.median(np.stack([padded[:-2], padded[1:-1], padded[2:]]), axis=0).astype(np.int8)


class Director:
    """Decides what the teacher and the board are doing at any moment."""

    def __init__(self, timeline: Timeline, seed: str) -> None:
        self.tl = timeline
        rng = random.Random(seed)
        self.frames = int(math.ceil(timeline.duration * FPS))
        self.mouth = _mouth_levels(timeline.audio, self.frames)
        # blinks every 2-4.5 s
        self.blinks: list[float] = []
        t = rng.uniform(1.0, 2.5)
        while t < timeline.duration:
            self.blinks.append(t)
            t += rng.uniform(2.0, 4.5)
        # a calm gesture per 2.6 s block while talking
        self.blocks = [rng.choice(["open", "rest", "open", "rest", "rest"]) for _ in range(int(timeline.duration / 2.6) + 2)]
        self.reveals = [r for s in timeline.segments for r in s.reveals]
        self.spans = [(s.t0, s.t1) for seg in timeline.segments for s in seg.sentences]
        # board changes: (time, board key)
        self.changes: list[tuple[float, tuple[int, int]]] = [(0.0, (-1, 0))]
        for seg in timeline.segments:
            if seg.kind != "scene":
                continue
            self.changes.append((seg.t0, (seg.index, 0)))
            for k, r in enumerate(seg.reveals):
                self.changes.append((r, (seg.index, k + 1)))
        self.changes.sort(key=lambda c: c[0])

    def speaking(self, t: float) -> bool:
        return any(a - 0.05 <= t <= b + 0.1 for a, b in self.spans)

    def arm(self, t: float) -> str:
        if any(r <= t < r + POINT_S for r in self.reveals):
            return "point"
        if self.speaking(t):
            return self.blocks[min(len(self.blocks) - 1, int(t / 2.6))]
        return "rest"

    def eyes(self, t: float) -> str:
        return "closed" if any(b <= t < b + 0.16 for b in self.blinks) else "open"

    def board(self, t: float) -> tuple[tuple[int, int], tuple[int, int] | None, float]:
        """(current board, previous board, how far the cross-fade has got)."""
        cur, prev, t_cur = self.changes[0][1], None, 0.0
        for when, key in self.changes:
            if when <= t:
                prev, cur, t_cur = cur, key, when
            else:
                break
        if prev is None or cur == prev:
            return cur, None, 1.0
        return cur, prev, _smooth((t - t_cur) / FADE_S)

    def caption(self, t: float) -> tuple[str | None, float]:
        """(caption text, opacity). A caption stays until the next sentence starts, so it never flickers."""
        flat = [(s.t0, s.t1, s.text) for seg in self.tl.segments for s in seg.sentences]
        shown: tuple[float, float, str] | None = None
        for i, (a, b, text) in enumerate(flat):
            nxt = flat[i + 1][0] if i + 1 < len(flat) else math.inf
            end = nxt if nxt - b < 0.8 else b + 0.45
            if a - 0.04 <= t < end:
                shown = (a, end, text)
        if not shown:
            return None, 0.0
        return shown[2], _smooth((t - (shown[0] - 0.04)) / 0.14)


def render_frame(t: float, i: int, stills: Stills, d: Director) -> np.ndarray:
    cur, prev, k = d.board(t)
    if prev is None:
        frame = stills.boards[cur].copy()
    else:
        frame = cv2.addWeighted(stills.boards[prev], 1.0 - k, stills.boards[cur], k, 0.0)
    # the teacher: a slow bob and sway so she never freezes
    bob = int(round(2.5 * math.sin(2 * math.pi * t / 3.6)))
    sway = int(round(1.5 * math.sin(2 * math.pi * t / 5.3)))
    mouth = int(d.mouth[min(i, d.frames - 1)]) if d.speaking(t) else 0
    sprite = stills.sprites[(d.arm(t), d.eyes(t), mouth)]
    _paste(frame, sprite, PRESENTER_XY[0] + sway, PRESENTER_XY[1] + bob)
    text, opacity = d.caption(t)
    if text:
        _paste(frame, stills.captions[text], CAPTION_XY[0], CAPTION_XY[1], opacity)
    return frame


# --------------------------------------------------------------------------- output

def _vtt_time(sec: float) -> str:
    ms = int(round(sec * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"


def write_vtt(timeline: Timeline, path: Path) -> None:
    lines = ["WEBVTT", ""]
    n = 0
    for seg in timeline.segments:
        for s in seg.sentences:
            n += 1
            lines += [str(n), f"{_vtt_time(s.t0)} --> {_vtt_time(s.t1 + 0.25)}", s.text, ""]
    path.write_text("\n".join(lines), encoding="utf-8")


def encode(stills: Stills, timeline: Timeline, director: Director, out_mp4: Path, wav_path: Path, progress=None) -> None:
    pcm = (np.clip(timeline.audio, -1, 1) * 32767).astype(np.int16)
    wavfile.write(str(wav_path), speech.SAMPLE_RATE, pcm)
    cmd = [
        _ffmpeg(), "-y", "-hide_banner", "-loglevel", "error",
        "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-i", str(wav_path),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-pix_fmt", "yuv420p", "-profile:v", "high",
        "-c:a", "aac", "-b:a", "128k", "-ar", "44100", "-ac", "2",
        "-af", "apad=pad_dur=0.2",
        "-movflags", "+faststart", "-shortest", "-f", "mp4", str(out_mp4),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    assert proc.stdin is not None
    try:
        for i in range(director.frames):
            proc.stdin.write(render_frame(i / FPS, i, stills, director).tobytes())
            if progress and i % 48 == 0:
                progress(i / director.frames)
        proc.stdin.close()
        err = proc.stderr.read().decode("utf-8", "replace") if proc.stderr else ""
        if proc.wait() != 0:
            raise RuntimeError(f"ffmpeg failed: {err[-400:]}")
    except BrokenPipeError:
        err = proc.stderr.read().decode("utf-8", "replace") if proc.stderr else ""
        raise RuntimeError(f"ffmpeg stopped early: {err[-400:]}") from None
    finally:
        if proc.poll() is None:
            proc.kill()
