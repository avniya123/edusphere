"""Renders every page of every SCERT textbook PDF in `data/state-syllabus/` to `frontend/public/textbooks/`.

    python backend/pipelines/render-textbook-pages.py [--class 10] [--workers 6] [--dry]

Output is `frontend/public/textbooks/class-<n>/<subject>/page-<NNN>.webp`, where NNN is the PDF page
number. A page that already exists is skipped, so the script is safe to re-run and resumes after
an interruption. Scale matches the existing scans (a 595pt page becomes 992px wide).
"""

from __future__ import annotations

import argparse
import os
import re
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]  # repository root (this file: backend/pipelines/)
SRC = ROOT / "data" / "state-syllabus"
OUT = ROOT / "frontend" / "public" / "textbooks"
SCALE = 992 / 595
QUALITY = 80

SUBJECTS = [  # first match wins
    ("general-science", "science"),
    ("bio", "biology"),
    ("physics", "physics"),
    ("social", "social"),
    ("evs", "evs"),
    ("math", "maths"),
    ("english", "english"),
    ("telugu", "telugu"),
    ("hindi", "hindi"),
]


def subject_folder(pdf: Path) -> str | None:
    name = pdf.name.lower()
    for key, folder in SUBJECTS:
        if key in name:
            return folder
    return None


def class_number(pdf: Path) -> int | None:
    m = re.match(r"(\d+)", pdf.parent.name)
    return int(m.group(1)) if m else None


def render_book(job: tuple[str, str, list[int]]) -> tuple[str, int]:
    import pymupdf
    from PIL import Image

    pdf_path, out_dir, pages = job
    doc = pymupdf.open(pdf_path)
    os.makedirs(out_dir, exist_ok=True)
    done = 0
    for number in pages:
        target = Path(out_dir) / f"page-{number:03d}.webp"
        pix = doc[number - 1].get_pixmap(matrix=pymupdf.Matrix(SCALE, SCALE), alpha=False)
        image = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        tmp = target.with_suffix(".tmp")
        image.save(tmp, "WEBP", quality=QUALITY, method=4)
        os.replace(tmp, target)
        done += 1
    return (Path(pdf_path).name, done)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--class", dest="grade", type=int)
    parser.add_argument("--workers", type=int, default=max(2, (os.cpu_count() or 4) - 2))
    parser.add_argument("--dry", action="store_true")
    args = parser.parse_args()

    import pymupdf

    jobs: list[tuple[str, str, list[int]]] = []
    seen: dict[tuple[int, str], Path] = {}
    for pdf in sorted(SRC.glob("*/*.pdf")):
        grade, folder = class_number(pdf), subject_folder(pdf)
        if grade is None or folder is None or (args.grade and grade != args.grade):
            print(f"skip {pdf.name}", file=sys.stderr)
            continue
        if (grade, folder) in seen:
            print(f"duplicate {grade}/{folder}: {pdf.name} vs {seen[(grade, folder)].name}", file=sys.stderr)
            continue
        seen[(grade, folder)] = pdf
        out_dir = OUT / f"class-{grade}" / folder
        total = pymupdf.open(pdf).page_count
        missing = [n for n in range(1, total + 1) if not (out_dir / f"page-{n:03d}.webp").exists()]
        print(f"class {grade:>2} {folder:<8} {total:>3} pages, {len(missing):>3} missing")
        # split a book into chunks so workers stay busy
        for i in range(0, len(missing), 40):
            jobs.append((str(pdf), str(out_dir), missing[i : i + 40]))

    pages = sum(len(j[2]) for j in jobs)
    print(f"{pages} pages to render in {len(jobs)} jobs")
    if args.dry or not jobs:
        return 0
    finished = 0
    with ProcessPoolExecutor(max_workers=args.workers) as pool:
        for name, count in pool.map(render_book, jobs):
            finished += count
            print(f"  {finished}/{pages}  {name}", flush=True)
    print("done")
    return 0


if __name__ == "__main__":
    sys.exit(main())
