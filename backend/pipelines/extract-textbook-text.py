"""Extracts the readable text of every page of every textbook PDF (for the "Read with tutor" mode).

    python backend/pipelines/extract-textbook-text.py [--class 10] [--subject biology]

Writes `data/textbook-text/class-<n>-<subject>.json`:  { "pages": { "13": "Food is needed by ...", ... } }

Page furniture (running heads, page numbers, watermarks, "Free distribution" footers) is removed.
Telugu and Hindi books use legacy font encodings whose text does not extract as Unicode; pages whose
text is mostly garbage are written as empty strings so the reader knows to fall back to the picture.
"""

from __future__ import annotations

import argparse
import collections
import json
import re
import sys
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parents[2]  # repository root (this file: backend/pipelines/)
SRC = ROOT / "data" / "state-syllabus"
OUT = ROOT / "data" / "textbook-text"
SUBJECTS = [
    ("general-science", "science"), ("bio", "biology"), ("physics", "physics"), ("social", "social"),
    ("evs", "evs"), ("math", "maths"), ("english", "english"), ("telugu", "telugu"), ("hindi", "hindi"),
]
FURNITURE = re.compile(r"scert|free distribution|telangana|government of|^\d{1,3}$", re.I)


def folder_for(pdf: Path) -> str | None:
    name = pdf.name.lower()
    return next((f for k, f in SUBJECTS if k in name), None)


def good(text: str) -> bool:
    """True when the text is real words in a script we can speak (Latin, Telugu or Devanagari)."""
    letters = re.findall(r"[A-Za-zऀ-ॿఀ-౿]", text)
    if len(letters) < 40:
        return False
    return len(letters) / max(1, len(re.sub(r"\s", "", text))) > 0.7


def page_text(page: "pymupdf.Page", furniture: set[str]) -> str:
    lines: list[tuple[float, float, str]] = []
    for block in page.get_text("dict")["blocks"]:
        for line in block.get("lines", []):
            spans = [s for s in line["spans"] if s["text"].strip()]
            if not spans or any(s["color"] == 0xFFFFFF for s in spans):
                continue
            text = re.sub(r"\s+", " ", "".join(s["text"] for s in spans)).strip()
            if not text or text.lower() in furniture or FURNITURE.search(text):
                continue
            lines.append((round(line["bbox"][1] / 4), line["bbox"][0], text))
    lines.sort()
    out = " ".join(t for _, _, t in lines)
    out = re.sub(r"[­�]", "", out)
    return re.sub(r"\s+", " ", out).strip()


def extract(pdf: Path) -> dict:
    doc = pymupdf.open(pdf)
    seen: collections.Counter[str] = collections.Counter()
    for page in doc:
        for t in {re.sub(r"\s+", " ", l.strip()).lower() for l in page.get_text("text").splitlines() if l.strip()}:
            seen[t] += 1
    furniture = {t for t, c in seen.items() if c >= max(6, len(doc) // 12)}
    pages: dict[str, str] = {}
    for i, page in enumerate(doc, start=1):
        text = page_text(page, furniture)
        pages[str(i)] = text if good(text) else ""
    return {"pages": pages}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--class", dest="grade", type=int)
    ap.add_argument("--subject")
    args = ap.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    for pdf in sorted(SRC.glob("*/*.pdf")):
        m = re.match(r"(\d+)", pdf.parent.name)
        folder = folder_for(pdf)
        if not m or not folder:
            continue
        grade = int(m.group(1))
        if (args.grade and grade != args.grade) or (args.subject and folder != args.subject):
            continue
        data = extract(pdf)
        (OUT / f"class-{grade}-{folder}.json").write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
        have = sum(1 for v in data["pages"].values() if v)
        print(f"class {grade:>2} {folder:<8} pages {len(data['pages']):>3} with text {have:>3}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
