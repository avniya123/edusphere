"""Doubt clarification: local RAG first, then the local LLM, with safe fallbacks.

Flow for ``TutorService.ask``::

    question --> language (explicit or detected) --> FAISS retrieval (class+subject -> class -> all)
             --> grounded prompt --> local LLM --> language-purity check (one strict retry)
             --> answer
    LLM offline / wrong language twice --> extractive answer from the best textbook passage
    nothing retrieved + LLM offline     --> reassuring "let's ask your teacher" reply
"""

from __future__ import annotations

import re
import time
from dataclasses import dataclass, field

from ..config import Settings, get_settings
from ..rag.retriever import Retriever
from ..rag.store import Hit
from ..rag.subjects import normalize_subject
from .language import detect_language, is_pure, normalize_lang
from .llm import LlmUnavailable, LocalLlm
from .prompts import grade_band, stricter_language_reminder, system_prompt, user_prompt
from .safety import screen

_FRAMES = {
    "found": {
        "en": "Here is what your textbook says:\n\n{body}\n\nRead it slowly once more. Which part would you like me to explain again?",
        "hi": "आपकी पाठ्यपुस्तक में यह लिखा है:\n\n{body}\n\nइसे एक बार फिर धीरे से पढ़ो। कौन-सा हिस्सा मैं दोबारा समझाऊँ?",
        "te": "మీ పాఠ్యపుస్తకంలో ఇలా ఉంది:\n\n{body}\n\nదీన్ని మరోసారి నెమ్మదిగా చదవండి. ఏ భాగాన్ని మళ్ళీ వివరించమంటారు?",
    },
    "found_other_lang": {
        "en": "I found this in your textbook:\n\n{body}",
        "hi": "मुझे यह उत्तर आपकी अंग्रेज़ी पाठ्यपुस्तक में मिला है। नीचे पाठ्यपुस्तक का अंश है; अपने शिक्षक से इसे हिन्दी में समझने में मदद लें।\n\n{body}",
        "te": "ఈ సమాధానం మీ ఇంగ్లీష్ పాఠ్యపుస్తకంలో దొరికింది. క్రింద ఆ భాగం ఉంది; దీన్ని తెలుగులో అర్థం చేసుకోవడానికి మీ ఉపాధ్యాయుల సహాయం తీసుకోండి.\n\n{body}",
    },
    "not_found": {
        "en": "That is a wonderful question! I could not find it in your textbooks yet. Let's ask your teacher together, and meanwhile try the activity for this lesson.",
        "hi": "बहुत बढ़िया सवाल! यह मुझे अभी आपकी पाठ्यपुस्तकों में नहीं मिला। चलो, इसे अपने शिक्षक से साथ में पूछते हैं, तब तक इस पाठ की गतिविधि करके देखो।",
        "te": "చాలా మంచి ప్రశ్న! ఇది ఇంకా మీ పాఠ్యపుస్తకాల్లో నాకు దొరకలేదు. మనం కలిసి మీ ఉపాధ్యాయుని అడుగుదాం, ఈలోగా ఈ పాఠంలోని కార్యాచరణ ప్రయత్నించండి.",
    },
}

_WORD = re.compile(r"[\wऀ-ॿఀ-౿]+", re.UNICODE)


@dataclass
class TutorAnswer:
    answer: str
    lang: str
    mode: str  # "llm" | "llm-ungrounded" | "extractive" | "not-found"
    grounded: bool
    model: str | None
    retrieval_scope: str
    sources: list[dict] = field(default_factory=list)
    latency_ms: float = 0.0
    llm_error: str | None = None

    def to_json(self) -> dict:
        return {
            "answer": self.answer,
            "lang": self.lang,
            "mode": self.mode,
            "grounded": self.grounded,
            "model": self.model,
            "retrievalScope": self.retrieval_scope,
            "sources": self.sources,
            "latencyMs": round(self.latency_ms, 1),
            "llmError": self.llm_error,
        }


def _sources(hits: list[Hit]) -> list[dict]:
    return [
        {
            "source": h.chunk.source,
            "page": h.chunk.page,
            "classGrade": h.chunk.class_grade,
            "subject": h.chunk.subject,
            "topicId": h.chunk.topic_id,
            "lang": h.chunk.lang,
            "score": round(h.score, 3),
            "excerpt": h.chunk.text[:240],
        }
        for h in hits
    ]


_MD_EMPHASIS = re.compile(r"(\*\*|__|\*|`+)")
_MD_HEADING = re.compile(r"(?m)^\s{0,3}#{1,6}\s*")
_MD_BULLET = re.compile(r"(?m)^\s*[*+-]\s+")


def plain_text(text: str) -> str:
    """Removes markdown (**bold**, *italic*, # headings, `code`, bullet stars) from a model reply.

    The reply is shown as plain text and read aloud by a voice, which would say "star star".
    Numbered lists ("1. ...") are kept: they read fine and help a child follow the steps.
    """
    text = _MD_HEADING.sub("", text)
    text = _MD_BULLET.sub("- ", text)
    text = _MD_EMPHASIS.sub("", text)
    return re.sub(r"\n{3,}", "\n\n", text).strip()


def _prose_ratio(text: str) -> float:
    tokens = text.split()
    if not tokens:
        return 0.0
    wordy = sum(1 for t in tokens if sum(1 for ch in t if ch.isalpha()) >= 3)
    return wordy / len(tokens)


def extractive_answer(question: str, hits: list[Hit], lang: str, max_sentences: int = 3) -> str:
    same_lang = [h for h in hits if h.chunk.lang == lang]
    pool = same_lang or hits
    # Prefer a passage that reads as sentences over a table or exercise grid ("1 1 2 3 , , 1 , 2 4").
    best = next((h.chunk.text for h in pool if _prose_ratio(h.chunk.text) >= 0.3), pool[0].chunk.text)
    q_terms = {w.lower() for w in _WORD.findall(question) if len(w) > 2}
    sentences = [s.strip() for s in re.split(r"(?<=[.!?।॥])\s+", best) if len(s.strip()) > 15]
    if q_terms and len(sentences) > max_sentences:
        ranked = sorted(
            range(len(sentences)),
            key=lambda i: -len(q_terms & {w.lower() for w in _WORD.findall(sentences[i])}),
        )
        keep = sorted(ranked[:max_sentences])
        sentences = [sentences[i] for i in keep]
    body = " ".join(sentences[:max_sentences]) or best[:500]
    frame = "found" if same_lang else "found_other_lang"
    return _FRAMES[frame][lang].format(body=body)


class TutorService:
    def __init__(
        self,
        settings: Settings | None = None,
        retriever: Retriever | None = None,
        llm: LocalLlm | None = None,
    ) -> None:
        self.settings = settings or get_settings()
        self.retriever = retriever or Retriever(self.settings)
        self.llm = llm or LocalLlm(self.settings)

    def ask(
        self,
        question: str,
        *,
        lang: str | None = None,
        class_grade: int | None = None,
        subject: str | None = None,
        topic_title: str | None = None,
        use_llm: bool = True,
    ) -> TutorAnswer:
        started = time.perf_counter()
        question = question.strip()
        resolved = normalize_lang(lang) or detect_language(question)

        blocked = screen(question, resolved)
        if blocked:
            return TutorAnswer(
                blocked, resolved, "safety", False, None, "skipped", [], (time.perf_counter() - started) * 1000
            )

        query = f"{topic_title}: {question}" if topic_title else question
        retrieval = self.retriever.search(query, class_grade=class_grade, subject=normalize_subject(subject))
        hits = retrieval.hits

        # Most SCERT textbook text that extracts cleanly is English. For Telugu/Hindi questions,
        # also search with an English rendering and merge, when the local LLM is up to translate.
        if use_llm and resolved != "en":
            english = self._translate_query(question, resolved)
            if english:
                extra = self.retriever.search(
                    f"{topic_title}: {english}" if topic_title else english,
                    class_grade=class_grade,
                    subject=normalize_subject(subject),
                )
                if extra.hits:
                    merged = {h.chunk.id: h for h in hits}
                    for h in extra.hits:
                        if h.chunk.id not in merged or merged[h.chunk.id].score < h.score:
                            merged[h.chunk.id] = h
                    hits = sorted(merged.values(), key=lambda h: -h.score)[: self.settings.top_k]
                    if not retrieval.found:
                        retrieval = extra

        llm_error: str | None = None
        if use_llm:
            try:
                text, model = self._generate(question, hits, resolved, class_grade, topic_title)
                if text:
                    return TutorAnswer(
                        text,
                        resolved,
                        "llm" if hits else "llm-ungrounded",
                        bool(hits),
                        model,
                        retrieval.scope,
                        _sources(hits),
                        (time.perf_counter() - started) * 1000,
                    )
                llm_error = "reply failed the language check twice"
            except LlmUnavailable as exc:
                llm_error = str(exc)

        if hits:
            return TutorAnswer(
                extractive_answer(question, hits, resolved),
                resolved,
                "extractive",
                True,
                None,
                retrieval.scope,
                _sources(hits),
                (time.perf_counter() - started) * 1000,
                llm_error,
            )
        return TutorAnswer(
            _FRAMES["not_found"][resolved],
            resolved,
            "not-found",
            False,
            None,
            retrieval.scope,
            [],
            (time.perf_counter() - started) * 1000,
            llm_error,
        )

    def _translate_query(self, question: str, lang: str) -> str | None:
        try:
            reply = self.llm.chat(
                [
                    {
                        "role": "system",
                        "content": "Translate the school student's question into simple English. "
                        "Reply with the English question only.",
                    },
                    {"role": "user", "content": question},
                ],
                model=self.settings.model_for("en"),
                temperature=0.0,
                max_tokens=60,
            )
        except LlmUnavailable:
            return None
        text = reply.text.strip().strip('"').splitlines()[0] if reply.text.strip() else ""
        return text if text and detect_language(text) == "en" else None

    def _generate(
        self,
        question: str,
        hits: list[Hit],
        lang: str,
        class_grade: int | None,
        topic_title: str | None,
    ) -> tuple[str | None, str]:
        model = self.settings.model_for(lang)
        band = grade_band(class_grade)
        # Indic scripts tokenise to ~3-4x more tokens per word than English.
        max_tokens = band.max_words * (4 if lang in ("te", "hi") else 2)
        messages = [
            {"role": "system", "content": system_prompt(lang, class_grade)},
            {"role": "user", "content": user_prompt(question, hits, topic_title)},
        ]
        reply = self.llm.chat(messages, model=model, max_tokens=max_tokens)
        if reply.text and is_pure(reply.text, lang):
            return plain_text(reply.text), model
        messages += [
            {"role": "assistant", "content": reply.text},
            {"role": "user", "content": stricter_language_reminder(lang)},
        ]
        retry = self.llm.chat(messages, model=model, max_tokens=max_tokens, temperature=0.2)
        if retry.text and is_pure(retry.text, lang):
            return plain_text(retry.text), model
        return None, model
