"""EduSphere local AI service (lean): RAG search + multilingual tutor, no video rendering.

    python backend/ai_service.py            # http://127.0.0.1:8765
    EDUSPHERE_AI_HOST=0.0.0.0 python backend/ai_service.py   # inside Docker

``backend/gpu_rag_service.py`` mounts the same router, so run one or the other on the same port.
"""

from __future__ import annotations

import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from fastapi import FastAPI  # noqa: E402
from fastapi.middleware.cors import CORSMiddleware  # noqa: E402

from edusphere_ai import __version__  # noqa: E402
from edusphere_ai.api import router  # noqa: E402
from edusphere_ai.config import get_settings  # noqa: E402

app = FastAPI(title="EduSphere Local AI Service", version=__version__)
app.add_middleware(
    CORSMiddleware,
    allow_origins=list(get_settings().cors_origins),
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "X-EduSphere-Token"],
)
app.include_router(router)


@app.get("/health")
@app.get("/api/gpu/status")
def health() -> dict:
    import torch

    cuda = torch.cuda.is_available()
    return {
        "status": "ok",
        "service": "edusphere-ai",
        "cuda_available": cuda,
        "device": torch.cuda.get_device_name(0) if cuda else "CPU",
        "vram_mb": round(torch.cuda.get_device_properties(0).total_memory / 2**20) if cuda else 0,
        "torch_version": torch.__version__,
        "generated_video_count": 0,
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        app,
        host=os.environ.get("EDUSPHERE_AI_HOST", "127.0.0.1"),
        port=int(os.environ.get("EDUSPHERE_AI_PORT", "8765")),
        log_level="info",
    )
