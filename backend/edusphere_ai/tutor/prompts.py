"""Grade-adaptive, language-locked prompts for the EduSphere tutor (English / Hindi / Telugu)."""

from __future__ import annotations

from dataclasses import dataclass

from ..rag.store import Hit
from .language import LANG_NAMES


@dataclass(frozen=True)
class GradeBand:
    key: str
    max_words: int
    style: str


def grade_band(class_grade: int | None) -> GradeBand:
    g = class_grade or 5
    if g <= 2:
        return GradeBand(
            "early-primary",
            60,
            "The student is 6-7 years old. Use very short sentences (5-8 words), only everyday words, "
            "and things a small child can touch: fruits, toys, fingers, rotis, sweets.",
        )
    if g <= 5:
        return GradeBand(
            "primary",
            110,
            "The student is 8-10 years old. Explain in 3 small steps with ONE everyday Indian analogy "
            "(sharing a pizza or dosa, cricket, a market, the kitchen). Introduce at most one new word.",
        )
    if g <= 8:
        return GradeBand(
            "middle",
            160,
            "The student is 11-13 years old. Use the correct textbook term, explain why it works, "
            "and show one short worked example or real-life case.",
        )
    return GradeBand(
        "secondary-exam",
        220,
        "The student is 14-16 and preparing for board exams. Give a precise definition, the key "
        "formula or law if there is one, a worked example, and one exam tip.",
    )


# Native-script tone anchors steer small models into the right language far more reliably
# than an English instruction alone.
_LANG_RULES = {
    "en": (
        "Reply ONLY in simple English.",
        "Example of the tone: \"Great question! Think of a pizza cut into 4 equal slices...\"",
    ),
    "hi": (
        "उत्तर केवल सरल हिन्दी (देवनागरी लिपि) में दीजिए। अंग्रेज़ी वाक्य मत लिखिए; "
        "ज़रूरी हो तो केवल पाठ्यपुस्तक का एक-आध तकनीकी शब्द कोष्ठक में लिखें।",
        "स्वर का उदाहरण: \"बहुत अच्छा सवाल! मान लो एक रोटी के 4 बराबर टुकड़े किए...\"",
    ),
    "te": (
        "సమాధానం పూర్తిగా సరళమైన తెలుగు లిపిలో మాత్రమే ఇవ్వండి. ఇంగ్లీష్ వాక్యాలు రాయవద్దు; "
        "అవసరమైతే పాఠ్యపుస్తక పదం ఒకటి బ్రాకెట్‌లో మాత్రమే.",
        "శైలికి ఉదాహరణ: \"చాలా మంచి ప్రశ్న! ఒక దోశను 4 సమాన ముక్కలుగా చేశామనుకోండి...\"",
    ),
}

_SAFETY = (
    "You are talking to a school child. Be warm, patient and encouraging; never shame mistakes. "
    "Never ask for or repeat personal details (name, address, phone, school). If the question is "
    "unsafe, unkind or not about learning, gently suggest asking a teacher or parent and offer to "
    "help with their lesson instead. Do not use markdown tables, links or emojis: the answer is "
    "also read aloud."
)


def system_prompt(lang: str, class_grade: int | None, mode: str = "doubt") -> str:
    band = grade_band(class_grade)
    rule, tone = _LANG_RULES.get(lang, _LANG_RULES["en"])
    task = (
        "Clear the student's doubt."
        if mode == "doubt"
        else "Explain the topic as a short spoken lesson."
    )
    return "\n".join(
        [
            f"You are Vidya, EduSphere's friendly AI tutor for Class {class_grade or 'school'} students "
            f"following the Telangana SCERT / NCERT syllabus. {task}",
            band.style,
            f"Keep the whole answer under {band.max_words} words. End with ONE short check question "
            "the child can answer.",
            f"Output language: {LANG_NAMES.get(lang, 'English')}. {rule}",
            tone,
            _SAFETY,
        ]
    )


def format_context(hits: list[Hit], max_chars: int = 3200) -> str:
    blocks: list[str] = []
    used = 0
    for i, hit in enumerate(hits, start=1):
        c = hit.chunk
        where = f"Class {c.class_grade} {c.subject or ''}".strip()
        if c.page:
            where += f", page {c.page}"
        block = f"[{i}] ({where})\n{c.text}"
        if used + len(block) > max_chars:
            break
        blocks.append(block)
        used += len(block)
    return "\n\n".join(blocks)


def user_prompt(question: str, hits: list[Hit], topic_title: str | None = None) -> str:
    topic = f"Current lesson: {topic_title}\n" if topic_title else ""
    if hits:
        return (
            f"{topic}TEXTBOOK CONTEXT (from the student's own textbooks):\n{format_context(hits)}\n\n"
            "Use ONLY the facts in the textbook context above. The context may be in a different "
            "language from your answer; translate the ideas, do not copy it.\n\n"
            f"STUDENT'S QUESTION: {question}"
        )
    return (
        f"{topic}No matching passage was found in the student's textbooks.\n"
        "Answer only if you are fully certain it is correct, basic school knowledge; keep it short. "
        "If you are not certain, say kindly that you will look into it together with their teacher.\n\n"
        f"STUDENT'S QUESTION: {question}"
    )


def stricter_language_reminder(lang: str) -> str:
    rule, _ = _LANG_RULES.get(lang, _LANG_RULES["en"])
    return f"Your previous reply was not in the required language. Rewrite it now. {rule}"
