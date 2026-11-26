"""Build the local RAG index.

    node scripts/export-curriculum.mjs                       # writes data/rag-source/curriculum.json
    python backend/build_rag_index.py                         # PDFs in "data/state-syllabus/" + curriculum
    python backend/build_rag_index.py --limit-pdfs 3          # quick smoke build
    python backend/build_rag_index.py --pdf-dir path/to/pdfs --curriculum data/rag-source/curriculum.json

A running service picks up a rebuilt index after ``POST /api/rag/reload`` (or a restart).
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from edusphere_ai.rag.ingest import main  # noqa: E402

if __name__ == "__main__":
    sys.exit(main())
