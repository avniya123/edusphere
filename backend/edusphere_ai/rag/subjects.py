"""Canonical subject keys shared by ingestion and query-time filtering.

The web app uses ids such as ``5-maths`` / ``6-mathematics`` / ``10-physics``; PDF file names use
``5-maths-em-2020-21.pdf`` or ``Telangana-Board-Class-5-EVS-Textbook-in-English.pdf``. Both map to the
same canonical key so a Class 5 maths doubt is scoped to Class 5 maths chunks.
"""

from __future__ import annotations

import re

_ALIASES = [
    ("mathematics", ("mathematics", "maths", "mathsem", "math")),
    ("physics", ("physics", "physical-science", "ps")),
    ("biology", ("biology", "bio", "biological")),
    ("chemistry", ("chemistry",)),
    ("science", ("science",)),
    ("evs", ("evs", "environmental")),
    ("social", ("social", "sst", "history", "geography", "civics")),
    ("english", ("english",)),
    ("hindi", ("hindi",)),
    ("telugu", ("telugu",)),
]

SUBJECT_LANG = {"telugu": "te", "hindi": "hi"}


def normalize_subject(value: str | None) -> str | None:
    if not value:
        return None
    text = re.sub(r"^\d+-", "", value.strip().lower())
    tokens = set(re.split(r"[^a-z]+", text))
    for canonical, aliases in _ALIASES:
        if any(a in tokens for a in aliases):
            return canonical
    # Substring pass for compound names like "mathsem".
    for canonical, aliases in _ALIASES:
        if any(len(a) > 3 and a in text for a in aliases):
            return canonical
    return text or None


def class_from_path(text: str) -> int | None:
    m = re.search(r"class[-_ ]?(\d{1,2})", text, re.I) or re.search(r"(?<!\d)(\d{1,2})(?:'?(?:st|nd|rd|th))?[ _-]", text)
    if not m:
        return None
    grade = int(m.group(1))
    return grade if 1 <= grade <= 12 else None
