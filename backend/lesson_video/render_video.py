"""Renders one topic's explanation video from its scene script.

    python backend/lesson_video/render_video.py --plan data/scene-scripts/en/10-bio-l1-t1.json \
        --meta meta.json --out data/lesson-videos/en --id 10-bio-l1-t1

`meta.json` carries what the scene plan does not know: {"lang", "title", "subtitle", "chip", "header"}.
The Next.js app (frontend/src/lib/server/lesson-video.ts) and `npm run videos:generate` both start this script.

Outputs next to each other in --out, named after --id:
    <id>.mp4          H.264 + AAC, 1280x720, 24 fps, faststart (plays while it downloads)
    <id>.jpg          poster frame
    <id>.vtt          captions
    <id>.json         metadata; written last, so its presence means "this video is complete"
    <id>.status.json  progress while rendering (queued / rendering / failed)

Needs the Next.js app running (it serves the drawing board page) and Chrome or Edge. Voices, ffmpeg and
the fonts are all local. Only one render runs at a time (lock file), the others wait their turn.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import sys
import time
import traceback
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import cv2  # noqa: E402

from lesson_video import compose, timeline  # noqa: E402
from lesson_video.chrome import Chrome  # noqa: E402

VERSION = 1  # bump when the look of the videos changes, so old files can be rebuilt

INTRO = {
    "en": "Hello children! Today we will learn about {title}.",
    "te": "నమస్కారం పిల్లలూ! ఈ రోజు మనం {title} గురించి నేర్చుకుందాం.",
    "hi": "नमस्ते बच्चों! आज हम {title} के बारे में सीखेंगे।",
}


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def write_json(path: Path, data: dict) -> None:
    tmp = path.with_suffix(path.suffix + f".{os.getpid()}.tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    os.replace(tmp, path)


class Status:
    """Progress file the app polls. `progress` is 0..1 over the whole job."""

    def __init__(self, path: Path) -> None:
        self.path = path
        self.started = now_iso()

    def set(self, state: str, progress: float, message: str = "") -> None:
        write_json(
            self.path,
            {
                "state": state,
                "progress": round(min(1.0, max(0.0, progress)), 3),
                "message": message,
                "pid": os.getpid(),
                "startedAt": self.started,
                "updatedAt": now_iso(),
            },
        )


def pid_alive(pid: int) -> bool:
    if pid <= 0:
        return False
    if os.name == "nt":
        import ctypes

        handle = ctypes.windll.kernel32.OpenProcess(0x1000, False, pid)  # PROCESS_QUERY_LIMITED_INFORMATION
        if not handle:
            return False
        code = ctypes.c_ulong()
        ctypes.windll.kernel32.GetExitCodeProcess(handle, ctypes.byref(code))
        ctypes.windll.kernel32.CloseHandle(handle)
        return code.value == 259  # STILL_ACTIVE
    try:
        os.kill(pid, 0)
        return True
    except OSError:
        return False


class Lock:
    """One render at a time on this PC (the GPU and Chrome are shared)."""

    def __init__(self, root: Path, status: Status) -> None:
        self.path = root / ".render.lock"
        self.status = status

    def __enter__(self) -> "Lock":
        while True:
            try:
                fd = os.open(self.path, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
                os.write(fd, str(os.getpid()).encode())
                os.close(fd)
                return self
            except FileExistsError:
                try:
                    holder = int(self.path.read_text().strip() or "0")
                except (OSError, ValueError):
                    holder = 0
                if not pid_alive(holder):
                    try:
                        self.path.unlink()
                    except OSError:
                        pass
                    continue
                self.status.set("queued", 0.0, "Waiting for the video that is being made")
                time.sleep(2.0)

    def __exit__(self, *exc) -> None:
        try:
            self.path.unlink()
        except OSError:
            pass


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--plan", required=True, help="scene plan JSON")
    ap.add_argument("--meta", required=True, help="JSON with lang, title, subtitle, chip, header")
    ap.add_argument("--out", required=True, help="output folder (one per language)")
    ap.add_argument("--id", required=True, help="file name stem, normally the topic id")
    ap.add_argument("--base-url", default=os.environ.get("LESSON_VIDEO_BASE_URL", "http://127.0.0.1:3000"))
    args = ap.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    stem = args.id
    status = Status(out_dir / f"{stem}.status.json")
    mp4, jpg, vtt, meta_path = (out_dir / f"{stem}{ext}" for ext in (".mp4", ".jpg", ".vtt", ".json"))
    tmp_mp4 = out_dir / f"{stem}.partial.mp4"
    wav = out_dir / f"{stem}.partial.wav"

    try:
        plan_bytes = Path(args.plan).read_bytes()
        plan = json.loads(plan_bytes)
        meta = json.loads(Path(args.meta).read_text(encoding="utf-8"))
        lang = meta["lang"]
        status.set("queued", 0.0, "Waiting to start")

        with Lock(out_dir.parent, status):
            t_start = time.time()
            cache = out_dir.parent / ".cache" / "tts"

            status.set("rendering", 0.02, "Loading the voice")
            intro = INTRO[lang].format(title=meta["title"])
            beats: list[int] = []
            with Chrome() as chrome:
                status.set("rendering", 0.03, "Opening the drawing board")
                chrome.open(args.base_url.rstrip("/") + "/render/harness")
                beats = chrome.evaluate(f"window.__harness.beats({json.dumps(plan, ensure_ascii=False)})")

                status.set("rendering", 0.05, "Recording the narration")
                tl = timeline.build(plan, beats, intro, lang, cache, progress=lambda p: status.set("rendering", 0.05 + 0.25 * p, "Recording the narration"))

                status.set("rendering", 0.32, "Drawing the pictures")
                stills = compose.Stills(chrome, plan, tl, meta)

            status.set("rendering", 0.4, "Making the video")
            director = compose.Director(tl, seed=f"{stem}:{lang}")
            compose.encode(
                stills, tl, director, tmp_mp4, wav,
                progress=lambda p: status.set("rendering", 0.4 + 0.58 * p, "Making the video"),
            )

            # poster: the title card with the teacher, a moment in
            t_poster = min(1.2, tl.duration / 2)
            cv2.imwrite(str(jpg), compose.render_frame(t_poster, int(t_poster * timeline.FPS), stills, director), [cv2.IMWRITE_JPEG_QUALITY, 88])
            compose.write_vtt(tl, vtt)
            os.replace(tmp_mp4, mp4)
            wav.unlink(missing_ok=True)

            write_json(
                meta_path,
                {
                    "version": VERSION,
                    "topicId": plan.get("topicId", stem),
                    "lang": lang,
                    "title": meta["title"],
                    "durationSec": round(tl.duration, 2),
                    "bytes": mp4.stat().st_size,
                    "width": compose.W,
                    "height": compose.H,
                    "fps": timeline.FPS,
                    "scenes": len(plan["scenes"]),
                    "planHash": hashlib.sha1(plan_bytes).hexdigest()[:12],
                    "generatedAt": now_iso(),
                    "renderSeconds": round(time.time() - t_start, 1),
                },
            )
            (out_dir / f"{stem}.status.json").unlink(missing_ok=True)
        print(json.dumps({"ok": True, "mp4": str(mp4)}), flush=True)
        return 0
    except Exception as exc:  # noqa: BLE001
        traceback.print_exc()
        tmp_mp4.unlink(missing_ok=True)
        wav.unlink(missing_ok=True)
        status.set("failed", 0.0, f"{type(exc).__name__}: {exc}"[:400])
        return 1


if __name__ == "__main__":
    sys.exit(main())
