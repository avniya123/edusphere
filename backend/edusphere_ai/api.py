"""FastAPI router: local RAG search + multilingual doubt clarification.

Mounted by ``backend/ai_service.py`` (lean, Docker) and ``backend/gpu_rag_service.py`` (full GPU
service with video rendering), so the Next.js app reaches it through ``GPU_SERVICE_URL`` either way.

If ``EDUSPHERE_AI_TOKEN`` is set, every request must carry ``X-EduSphere-Token``; the Next.js
server adds it. Browsers never call this service directly.
"""

from __future__ import annotations

import hmac
import os
from functools import lru_cache
from typing import Optional

from fastapi import APIRouter, Depends, Header, HTTPException
from fastapi.concurrency import run_in_threadpool
from pydantic import BaseModel, Field

from .config import get_settings
from .tutor.service import TutorService


def require_token(x_edusphere_token: Optional[str] = Header(default=None)) -> None:
    expected = os.environ.get("EDUSPHERE_AI_TOKEN", "").strip()
    if expected and not hmac.compare_digest(expected, (x_edusphere_token or "").strip()):
        raise HTTPException(status_code=401, detail="invalid service token")


router = APIRouter(prefix="/api", dependencies=[Depends(require_token)], tags=["local-ai"])


@lru_cache(maxsize=1)
def get_tutor() -> TutorService:
    return TutorService(get_settings())


class AskRequest(BaseModel):
    question: str = Field(min_length=1, max_length=1000)
    lang: Optional[str] = Field(default=None, description="en | hi | te; detected from the question if omitted")
    classGrade: Optional[int] = Field(default=None, ge=1, le=12)
    subjectId: Optional[str] = Field(default=None, max_length=64)
    topicTitle: Optional[str] = Field(default=None, max_length=200)
    useLlm: bool = True


class SearchRequest(BaseModel):
    query: str = Field(min_length=1, max_length=1000)
    classGrade: Optional[int] = Field(default=None, ge=1, le=12)
    subjectId: Optional[str] = Field(default=None, max_length=64)
    k: int = Field(default=4, ge=1, le=20)
    minScore: Optional[float] = Field(default=None, ge=0, le=1)
    lang: Optional[str] = Field(default=None, pattern="^(en|hi|te)$")
    kind: Optional[str] = Field(default=None, pattern="^(textbook|curriculum)$")


@router.get("/tutor/status")
def tutor_status() -> dict:
    tutor = get_tutor()
    s = tutor.settings
    return {
        "rag": tutor.retriever.status(),
        "llm": tutor.llm.health(),
        "models": {"en": s.model_for("en"), "hi": s.model_for("hi"), "te": s.model_for("te")},
    }


@router.post("/tutor/ask")
async def tutor_ask(req: AskRequest) -> dict:
    tutor = get_tutor()
    # Embedding + LLM calls block; keep the event loop free for other requests.
    answer = await run_in_threadpool(
        tutor.ask,
        req.question,
        lang=req.lang,
        class_grade=req.classGrade,
        subject=req.subjectId,
        topic_title=req.topicTitle,
        use_llm=req.useLlm,
    )
    return answer.to_json()


@router.post("/rag/search")
async def rag_search(req: SearchRequest) -> dict:
    from .rag.subjects import normalize_subject

    tutor = get_tutor()
    result = await run_in_threadpool(
        tutor.retriever.search,
        req.query,
        k=req.k,
        class_grade=req.classGrade,
        subject=normalize_subject(req.subjectId),
        min_score=req.minScore,
        lang=req.lang,
        kind=req.kind,
    )
    return result.to_json()


@router.post("/rag/reload")
def rag_reload() -> dict:
    tutor = get_tutor()
    tutor.retriever.reload()
    return tutor.retriever.status()
