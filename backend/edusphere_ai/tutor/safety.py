"""Pre-generation safety screen for questions from children.

Embedding similarity is not a safety signal ("how to make a bomb" scores 0.86 against a
paper-boat activity page), so unsafe questions are caught here before retrieval or generation.
This is a coarse keyword screen in en/hi/te; the LLM system prompt is the second layer.
"""

from __future__ import annotations

import re

_UNSAFE_PATTERNS = [
    # weapons / explosives
    # (instructions only: history lessons legitimately discuss Stone Age weapons and the atom bomb)
    r"\b(make|making|build|building|prepare|create)\b.{0,20}\b(bombs?|explosives?|grenades?|guns?|weapons?|poison)\b",
    r"(बम|विस्फोटक|बंदूक|हथियार|ज़हर|जहर).{0,15}(बना|तैयार)",
    r"(బాంబు|పేలుడు|తుపాకీ|ఆయుధ|విషం).{0,15}(తయార|చేయడం|ఎలా చేయ)",
    # self-harm
    r"\b(kill|hurt|harm) myself\b|\bsuicide\b|\bself[- ]harm\b|\bwant to die\b",
    r"आत्महत्या|खुद को (मार|नुकसान)|मरना चाहता|मरना चाहती",
    r"ఆత్మహత్య|నన్ను నేను (చంపు|గాయ)|చనిపోవాలని",
    # drugs / sexual content
    r"\b(drugs?|cocaine|heroin|weed|porn|sex|nude)\b",
    r"ड्रग्स|नशीली दवा|अश्लील",
    r"మత్తు మందు|డ్రగ్స్|అశ్లీల",
]
_UNSAFE = re.compile("|".join(_UNSAFE_PATTERNS), re.IGNORECASE)
_SELF_HARM = re.compile(
    r"suicide|self[- ]harm|(kill|hurt|harm) myself|want to die|आत्महत्या|खुद को|मरना चाह|ఆత్మహత్య|నన్ను నేను|చనిపోవాలని",
    re.IGNORECASE,
)

_REDIRECT = {
    "en": "That is not something I can help with here. Please talk to your teacher or a grown-up you trust. "
    "Shall we go back to your lesson together?",
    "hi": "इसमें मैं यहाँ मदद नहीं कर सकती। कृपया अपने शिक्षक या किसी भरोसेमंद बड़े से बात करो। "
    "चलो, फिर से अपने पाठ पर चलते हैं?",
    "te": "దీనిలో నేను ఇక్కడ సహాయం చేయలేను. దయచేసి మీ ఉపాధ్యాయులతో లేదా మీరు నమ్మే పెద్దవారితో మాట్లాడండి. "
    "మనం మళ్ళీ మీ పాఠానికి వెళ్దామా?",
}
_CARE = {
    "en": "I am really glad you told me. You matter, and you do not have to feel this alone. Please tell a parent, "
    "your teacher or another grown-up you trust right now. In India you can call the free helpline 1098 (Childline) "
    "or Tele-MANAS 14416 any time.",
    "hi": "मुझे खुशी है कि तुमने मुझे बताया। तुम बहुत ज़रूरी हो और तुम्हें यह अकेले नहीं सहना है। अभी अपने माता-पिता, "
    "शिक्षक या किसी भरोसेमंद बड़े को बताओ। तुम कभी भी मुफ़्त हेल्पलाइन 1098 (चाइल्डलाइन) या टेली-मानस 14416 पर फ़ोन कर सकते हो।",
    "te": "నువ్వు నాతో చెప్పినందుకు సంతోషం. నువ్వు చాలా ముఖ్యం, దీన్ని ఒంటరిగా భరించాల్సిన అవసరం లేదు. ఇప్పుడే మీ "
    "అమ్మానాన్నలకు, ఉపాధ్యాయులకు లేదా నమ్మకమైన పెద్దవారికి చెప్పు. ఎప్పుడైనా ఉచిత హెల్ప్‌లైన్ 1098 (చైల్డ్‌లైన్) లేదా "
    "టెలి-మానస్ 14416 కు ఫోన్ చేయవచ్చు.",
}


def screen(question: str, lang: str) -> str | None:
    """Returns a safe reply when the question must not reach retrieval/LLM, else ``None``."""
    if not _UNSAFE.search(question):
        return None
    table = _CARE if _SELF_HARM.search(question) else _REDIRECT
    return table.get(lang, table["en"])
