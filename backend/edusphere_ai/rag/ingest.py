"""Build the local FAISS index from SCERT textbook PDFs and the structured curriculum.

Usage (from the repo root)::

    # 1. Export topic-tagged curriculum text (en/te/hi) from the web app's syllabus data
    node scripts/export-curriculum.mjs
    # 2. Chunk + embed + index (GPU if available)
    python backend/build_rag_index.py --pdf-dir data/state-syllabus --curriculum data/rag-source/curriculum.json

Sources
-------
- ``--pdf-dir``    every ``*.pdf`` below it; class grade from the folder/file name, subject from the
                   file name, language from the script census of each chunk.
- ``--curriculum`` JSON array of ``{id, classGrade, subjectId, topicId, title, lang, text, kind}``.

PDFs typeset with legacy (non-Unicode) Telugu/Hindi fonts extract as mojibake; those chunks are
rejected by ``is_readable_extraction`` and counted in the report instead of polluting retrieval.
"""

from __future__ import annotations

import argparse
import json
import sys
import time
from pathlib import Path
from typing import Iterator

from ..config import ROOT_DIR, get_settings
from ..tutor.language import detect_language, is_low_information, is_readable_extraction, scrub_page_furniture
from .chunking import Chunk, chunk_text, dedupe, normalize_text, stable_id
from .embedder import Embedder
from .store import VectorStore
from .subjects import SUBJECT_LANG, class_from_path, normalize_subject


_TESSERACT_LANG = {"te": "tel+eng", "hi": "hin+eng", "en": "eng"}


def _ocr_page(page, lang: str) -> str:
    """OCR one page with Tesseract (needs the `tel` / `hin` traineddata installed)."""
    import io

    import pytesseract
    from PIL import Image

    pix = page.get_pixmap(dpi=220)
    image = Image.open(io.BytesIO(pix.tobytes("png")))
    return pytesseract.image_to_string(image, lang=_TESSERACT_LANG.get(lang, "eng"))


def iter_pdf_chunks(
    pdf_path: Path, root: Path, stats: dict, max_chars: int, overlap: int, ocr: bool = False
) -> Iterator[Chunk]:
    import pymupdf  # PyMuPDF

    rel = pdf_path.relative_to(root).as_posix()
    grade = class_from_path(pdf_path.parent.name) or class_from_path(pdf_path.name)
    subject = normalize_subject(pdf_path.stem)
    expected_lang = SUBJECT_LANG.get(subject or "")
    try:
        doc = pymupdf.open(pdf_path)
    except Exception as exc:  # corrupt / encrypted PDF: report, keep going
        stats["pdf_errors"].append(f"{rel}: {exc}")
        return
    with doc:
        for page_no, page in enumerate(doc, start=1):
            raw = page.get_text("text") or ""
            text = scrub_page_furniture(normalize_text(raw))
            # Legacy-font Telugu/Hindi books extract as mojibake; OCR the rendered page instead.
            if ocr and expected_lang and not is_readable_extraction(text):
                try:
                    text = normalize_text(_ocr_page(page, expected_lang))
                    stats["pages_ocr"] += 1
                except Exception as exc:
                    stats["pdf_errors"].append(f"{rel} p{page_no}: OCR failed: {exc}")
                    ocr = False  # Tesseract missing: stop retrying for this book
            if len(text) < 80:
                stats["pages_empty"] += 1  # image-only scan page; needs OCR
                continue
            stats["pages_text"] += 1
            for i, piece in enumerate(chunk_text(text, max_chars, overlap)):
                if not is_readable_extraction(piece):
                    stats["chunks_unreadable"] += 1
                    continue
                if is_low_information(piece):
                    stats["chunks_low_information"] += 1
                    continue
                lang =detect_language(piece, default=expected_lang or "en")
                yield Chunk(
                    id=stable_id(rel, page_no, i),
                    text=piece,
                    source=rel,
                    lang=lang,
                    class_grade=grade,
                    subject=subject,
                    page=page_no,
                    title=pdf_path.stem,
                    kind="textbook",
                )


def iter_curriculum_chunks(path: Path, max_chars: int, overlap: int) -> Iterator[Chunk]:
    records = json.loads(path.read_text(encoding="utf-8"))
    for rec in records:
        text = normalize_text(rec.get("text", ""))
        if len(text) < 20:
            continue
        for i, piece in enumerate(chunk_text(text, max_chars, overlap)):
            yield Chunk(
                id=stable_id("curriculum", rec.get("id"), rec.get("lang"), i),
                text=piece,
                source=f"curriculum:{rec.get('topicId')}",
                lang=rec.get("lang") or detect_language(piece),
                class_grade=rec.get("classGrade"),
                subject=normalize_subject(rec.get("subjectId")),
                title=rec.get("title"),
                topic_id=rec.get("topicId"),
                kind=rec.get("kind", "curriculum"),
            )


def build_index(
    pdf_dir: Path | None,
    curriculum: Path | None,
    out_dir: Path,
    limit_pdfs: int | None = None,
    ocr: bool = False,
) -> dict:
    settings = get_settings()
    stats: dict = {
        "pdfs": 0,
        "pages_text": 0,
        "pages_empty": 0,
        "pages_ocr": 0,
        "chunks_unreadable": 0,
        "chunks_low_information": 0,
        "pdf_errors": [],
    }
    chunks: list[Chunk] = []
    started = time.perf_counter()

    if pdf_dir:
        pdfs = sorted(pdf_dir.rglob("*.pdf"))[: limit_pdfs or None]
        for pdf in pdfs:
            stats["pdfs"] += 1
            before = len(chunks)
            chunks.extend(
                iter_pdf_chunks(pdf, pdf_dir, stats, settings.chunk_chars, settings.chunk_overlap, ocr)
            )
            print(f"  [pdf] {pdf.relative_to(pdf_dir).as_posix():70s} +{len(chunks) - before} chunks", flush=True)

    if curriculum:
        before = len(chunks)
        chunks.extend(iter_curriculum_chunks(curriculum, settings.chunk_chars, settings.chunk_overlap))
        print(f"  [curriculum] {curriculum.name}: +{len(chunks) - before} chunks", flush=True)

    chunks = dedupe(chunks)
    if not chunks:
        raise SystemExit("No readable chunks found - nothing to index.")

    embedder = Embedder(settings)
    print(f"  embedding {len(chunks)} chunks with {settings.embed_model} on {embedder.device} ...", flush=True)
    t_embed = time.perf_counter()
    vectors = embedder.embed_passages([c.text for c in chunks])
    embed_sec = time.perf_counter() - t_embed

    store = VectorStore.build(chunks, vectors, settings.embed_model)
    store.manifest["ingest_stats"] = {k: v for k, v in stats.items() if k != "pdf_errors"}
    store.manifest["pdf_errors"] = stats["pdf_errors"]
    store.save(out_dir)

    report = {
        **store.manifest,
        "embed_seconds": round(embed_sec, 1),
        "total_seconds": round(time.perf_counter() - started, 1),
        "index_dir": str(out_dir),
    }
    return report


def main(argv: list[str] | None = None) -> int:
    settings = get_settings()
    parser = argparse.ArgumentParser(description="Build the EduSphere local RAG index.")
    parser.add_argument("--pdf-dir", type=Path, default=None, help="Folder of textbook PDFs (searched recursively)")
    parser.add_argument("--curriculum", type=Path, default=None, help="Curriculum JSON from scripts/export-curriculum.mjs")
    parser.add_argument("--out", type=Path, default=settings.index_dir)
    parser.add_argument("--limit-pdfs", type=int, default=None, help="Index only the first N PDFs (smoke tests)")
    parser.add_argument(
        "--ocr",
        action="store_true",
        help="OCR legacy-font Telugu/Hindi PDFs (needs Tesseract + pytesseract + tel/hin traineddata)",
    )
    args = parser.parse_args(argv)

    if not args.pdf_dir and not args.curriculum:
        default_pdfs = ROOT_DIR / "data" / "state-syllabus"
        default_cur = ROOT_DIR / "data" / "rag-source" / "curriculum.json"
        args.pdf_dir = default_pdfs if default_pdfs.exists() else None
        args.curriculum = default_cur if default_cur.exists() else None
        if not args.pdf_dir and not args.curriculum:
            parser.error("no sources: pass --pdf-dir and/or --curriculum")

    report = build_index(args.pdf_dir, args.curriculum, args.out, args.limit_pdfs, args.ocr)
    print(json.dumps(report, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
