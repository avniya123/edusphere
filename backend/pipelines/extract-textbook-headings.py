"""Finds the real section headings and activities in every SCERT textbook PDF.

    python backend/pipelines/extract-textbook-headings.py [--class 10] [--subject biology]

Writes `data/textbook-headings/class-<n>-<subject>.json`:

    { "pages": 242, "bodySize": 13.0, "scriptOk": true,
      "headings": [ { "p": 13, "title": "Autotrophic Nutrition", "kind": "heading", "size": 14.0 }, ... ] }

How: a heading is a short line that is bold (or clearly larger) and bigger than the book's body
text, merged across wrapped lines. Page furniture (running heads, page numbers, watermarks, figure
captions) is removed. An "Activity" badge (white text on a coloured shape) is joined with the
title that follows it. Telugu and Hindi books are listed with `scriptOk: false` when their text
does not extract as Unicode (they need OCR), and the caller falls back to page ranges.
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
OUT = ROOT / "data" / "textbook-headings"

SUBJECTS = [
    ("general-science", "science"), ("bio", "biology"), ("physics", "physics"), ("social", "social"),
    ("evs", "evs"), ("math", "maths"), ("english", "english"), ("telugu", "telugu"), ("hindi", "hindi"),
]
ACTIVITY = re.compile(r"^(lab activity|activity|experiment|project|project work|let us do|try this|do this|think and discuss|do you know\??)\b[\s\-–:]*\d*", re.I)
FIGURE = re.compile(r"^(fig|figure|table|chart|graph|diagram|source|note)\b", re.I)
WHITE = 0xFFFFFF


def folder_for(pdf: Path) -> str | None:
    name = pdf.name.lower()
    return next((f for k, f in SUBJECTS if k in name), None)


def clean(text: str) -> str:
    text = text.replace(" ", " ").replace("�", "'")
    return re.sub(r"\s+", " ", text).strip(" :-–")


def page_lines(page: "pymupdf.Page") -> list[dict]:
    lines = []
    for block in page.get_text("dict")["blocks"]:
        for line in block.get("lines", []):
            spans = [s for s in line["spans"] if s["text"].strip()]
            if not spans:
                continue
            first = max(spans, key=lambda s: len(s["text"]))
            text = clean("".join(s["text"] for s in spans))
            if not text:
                continue
            lines.append({
                "text": text,
                "size": round(first["size"], 1),
                "bold": bool(first["flags"] & 16) or "bold" in first["font"].lower(),
                "color": first["color"],
                "y0": line["bbox"][1],
                "y1": line["bbox"][3],
                "x0": line["bbox"][0],
                "chars": sum(len(s["text"]) for s in spans),
            })
    return lines


def snippet_after(lines: list[dict], heading: dict, body: float) -> str:
    """The first ~220 characters of ordinary text under a heading, from the same page."""
    y = heading["y1"]
    parts: list[str] = []
    for ln in sorted(lines, key=lambda l: (l["y0"], l["x0"])):
        if ln["y0"] < y - 1 or ln["size"] > body + 0.5 or len(ln["text"]) < 25 or ln["color"] == WHITE:
            continue
        low = ln["text"].lower()
        if FIGURE.match(ln["text"]) or "scert" in low or "free distribution" in low or "government" in low:
            continue
        parts.append(ln["text"])
        if sum(len(x) for x in parts) > 220:
            break
    text = " ".join(parts)
    return re.sub(r"[^ -~]", "", text)[:240].strip()


def extract(pdf: Path) -> dict:
    doc = pymupdf.open(pdf)
    pages = [page_lines(p) for p in doc]

    sizes = collections.Counter()
    for lines in pages:
        for ln in lines:
            sizes[ln["size"]] += ln["chars"]
    body = sizes.most_common(1)[0][0] if sizes else 10.0

    # unicode sanity: Telugu/Hindi books must contain real Telugu/Devanagari letters
    sample = " ".join(ln["text"] for lines in pages[10:30] for ln in lines)[:4000]
    indic = len(re.findall(r"[ऀ-ॿఀ-౿]", sample))
    latin = len(re.findall(r"[A-Za-z]", sample))
    script_ok = latin > 200 or indic > 200

    # running heads/feet: the same text on many pages
    seen = collections.Counter()
    for lines in pages:
        for t in {ln["text"].lower() for ln in lines}:
            seen[t] += 1
    furniture = {t for t, c in seen.items() if c >= max(6, len(pages) // 12)}

    headings: list[dict] = []
    for pno, lines in enumerate(pages, start=1):
        cands = []
        for ln in lines:
            t = ln["text"]
            low = t.lower()
            if low in furniture or len(t) < 4 or len(t) > 95 or FIGURE.match(t) or "scert" in low or "telangana" in low:
                continue
            if re.fullmatch(r"[\d\W_]+", t) or ln["size"] > 40:
                continue
            is_activity = bool(ACTIVITY.match(t)) and ln["bold"]
            white = ln["color"] == WHITE
            if white and not is_activity:
                continue  # white text is a banner or page furniture, except the Activity badge
            big = ln["size"] >= body + 0.9
            numbered = bool(re.match(r"^\d{1,2}(\.\d{1,2}){1,2}\.?\s+[A-Za-z]", t)) and ln["bold"]
            if not (is_activity or numbered or (ln["bold"] and big) or ln["size"] >= body + 4):
                continue
            cands.append({**ln, "kind": "activity" if is_activity else "heading"})
        # join wrapped titles and an Activity badge with the title under it
        merged: list[dict] = []
        for c in sorted(cands, key=lambda c: (c["y0"], c["x0"])):
            prev = merged[-1] if merged else None
            if prev and abs(prev["size"] - c["size"]) < 0.6 and prev["color"] == c["color"] and 0 <= c["y0"] - prev["y1"] < c["size"] * 0.9 and prev["kind"] == c["kind"] == "heading":
                prev["text"] = clean(prev["text"] + " " + c["text"])
                prev["y1"] = c["y1"]
            else:
                merged.append(dict(c))
        # attach the title following an activity badge
        out: list[dict] = []
        i = 0
        while i < len(merged):
            m = merged[i]
            if m["kind"] == "activity" and i + 1 < len(merged) and merged[i + 1]["kind"] == "heading" and merged[i + 1]["y0"] - m["y1"] < 60:
                out.append({"p": pno, "title": clean(f"{m['text']}: {merged[i + 1]['text']}"), "kind": "activity", "size": m["size"], "y1": merged[i + 1]["y1"]})
                i += 2
                continue
            out.append({"p": pno, "title": m["text"], "kind": m["kind"], "size": m["size"], "y1": m["y1"]})
            i += 1
        for h in out:
            h["snippet"] = snippet_after(lines, h, body)
            h.pop("y1", None)
        headings.extend(out)

    # drop immediate repeats
    dedup: list[dict] = []
    for h in headings:
        if dedup and dedup[-1]["title"].lower() == h["title"].lower():
            continue
        dedup.append(h)
    return {"pages": len(pages), "bodySize": body, "scriptOk": script_ok, "headings": dedup}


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
        result = extract(pdf)
        (OUT / f"class-{grade}-{folder}.json").write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"class {grade:>2} {folder:<8} pages {result['pages']:>3} body {result['bodySize']:>4} script_ok={result['scriptOk']!s:<5} headings {len(result['headings'])}", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
