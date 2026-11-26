"""Local LLM bridge.

``LLM_API_STYLE=ollama`` (default) talks to Ollama's native ``/api/chat``.
``LLM_API_STYLE=openai`` talks to any OpenAI-compatible local server: vLLM
(``vllm serve <model> --quantization awq``), llama.cpp ``llama-server``, or LM Studio.
No request ever leaves the machine unless OLLAMA_URL is pointed elsewhere.
"""

from __future__ import annotations

import os
import time
from dataclasses import dataclass

import httpx

from ..config import Settings, get_settings


class LlmUnavailable(RuntimeError):
    """The local inference server is not reachable or the model is not pulled."""


@dataclass
class LlmReply:
    text: str
    model: str
    latency_ms: float
    prompt_tokens: int | None = None
    output_tokens: int | None = None


class LocalLlm:
    BREAKER_SECONDS = 10.0

    def __init__(self, settings: Settings | None = None) -> None:
        self.settings = settings or get_settings()
        self.style = os.environ.get("LLM_API_STYLE", "ollama").strip().lower() or "ollama"
        self._client = httpx.Client(
            base_url=self.settings.ollama_url,
            timeout=httpx.Timeout(self.settings.llm_timeout_sec, connect=3.0),
        )
        # Circuit breaker: a refused connection costs ~2 s on Windows, and every tutor answer makes up to
        # two LLM calls. After a connect failure, fail fast for a few seconds so the extractive
        # fallback answers instantly instead of making the child wait on a server that is not there.
        self._down_until = 0.0
        self._down_reason = ""

    def health(self) -> dict:
        try:
            if self.style == "openai":
                res = self._client.get("/v1/models", timeout=2.0)
                res.raise_for_status()
                models = [m.get("id") for m in res.json().get("data", [])]
            else:
                res = self._client.get("/api/tags", timeout=2.0)
                res.raise_for_status()
                models = [m.get("name") for m in res.json().get("models", [])]
            return {"online": True, "style": self.style, "url": self.settings.ollama_url, "models": models}
        except Exception as exc:
            return {"online": False, "style": self.style, "url": self.settings.ollama_url, "error": str(exc)}

    def chat(
        self,
        messages: list[dict],
        *,
        model: str,
        temperature: float = 0.3,
        max_tokens: int = 400,
    ) -> LlmReply:
        started = time.perf_counter()
        if time.monotonic() < self._down_until:
            raise LlmUnavailable(self._down_reason)
        try:
            if self.style == "openai":
                res = self._client.post(
                    "/v1/chat/completions",
                    json={"model": model, "messages": messages, "temperature": temperature, "max_tokens": max_tokens},
                )
                res.raise_for_status()
                data = res.json()
                text = data["choices"][0]["message"]["content"]
                usage = data.get("usage") or {}
                return LlmReply(
                    text.strip(),
                    model,
                    (time.perf_counter() - started) * 1000,
                    usage.get("prompt_tokens"),
                    usage.get("completion_tokens"),
                )

            res = self._client.post(
                "/api/chat",
                json={
                    "model": model,
                    "messages": messages,
                    "stream": False,
                    "keep_alive": self.settings.keep_alive,
                    "options": {
                        "temperature": temperature,
                        "num_ctx": self.settings.num_ctx,
                        "num_predict": max_tokens,
                    },
                },
            )
            if res.status_code == 404:
                raise LlmUnavailable(f"model '{model}' is not pulled; run: ollama pull {model}")
            res.raise_for_status()
            data = res.json()
            return LlmReply(
                (data.get("message") or {}).get("content", "").strip(),
                model,
                (time.perf_counter() - started) * 1000,
                data.get("prompt_eval_count"),
                data.get("eval_count"),
            )
        except LlmUnavailable:
            raise
        except (httpx.ConnectError, httpx.ConnectTimeout) as exc:
            self._down_reason = f"local LLM at {self.settings.ollama_url} is not reachable: {exc}"
            self._down_until = time.monotonic() + self.BREAKER_SECONDS
            raise LlmUnavailable(self._down_reason) from exc
        except (httpx.HTTPError, KeyError, ValueError) as exc:
            raise LlmUnavailable(str(exc)) from exc
