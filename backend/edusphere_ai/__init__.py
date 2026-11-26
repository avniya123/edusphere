"""EduSphere local AI package: offline RAG pipeline + multilingual (en/hi/te) tutor.

Layout
------
- ``config``        environment-driven settings (no secrets required)
- ``rag``           chunking, sentence-transformer embeddings, FAISS store, ingestion CLI
- ``tutor``         language detection/purity, grade-adaptive prompts, Ollama bridge, doubt service
- ``api``           FastAPI router mounted by ``backend/ai_service.py`` and ``backend/gpu_rag_service.py``
"""

__version__ = "1.0.0"
