"""Offline unit tests for the local AI package (no model downloads, no Ollama needed).

    python -m unittest discover -s backend/tests -v
"""

from __future__ import annotations

import sys
import tempfile
import unittest
import zlib
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from edusphere_ai.config import Settings  # noqa: E402
from edusphere_ai.rag.chunking import Chunk, chunk_text, dedupe, normalize_text  # noqa: E402
from edusphere_ai.rag.retriever import Retriever  # noqa: E402
from edusphere_ai.rag.store import VectorStore  # noqa: E402
from edusphere_ai.rag.subjects import class_from_path, normalize_subject  # noqa: E402
from edusphere_ai.tutor.language import (  # noqa: E402
    detect_language,
    is_low_information,
    is_pure,
    is_readable_extraction,
    scrub_page_furniture,
)
from edusphere_ai.tutor.llm import LlmReply, LlmUnavailable, LocalLlm  # noqa: E402
from edusphere_ai.tutor.prompts import grade_band, system_prompt  # noqa: E402
from edusphere_ai.tutor.safety import screen  # noqa: E402
from edusphere_ai.tutor.service import TutorService, extractive_answer, plain_text  # noqa: E402


class ChunkingTests(unittest.TestCase):
    def test_chunks_respect_limit_and_overlap(self):
        text = " ".join(f"Sentence {i} talks about fractions." for i in range(80))
        chunks = list(chunk_text(text, max_chars=200, overlap=60))
        self.assertGreater(len(chunks), 5)
        self.assertTrue(all(len(c) <= 200 for c in chunks))
        # Overlap: the last sentence of chunk N reappears at the start of chunk N+1.
        last_sentence = chunks[0].split(". ")[-1].rstrip(".")
        self.assertIn(last_sentence, chunks[1])

    def test_hard_wraps_overlong_sentence(self):
        chunks = list(chunk_text("word " * 500, max_chars=120, overlap=0))
        self.assertTrue(all(len(c) <= 120 for c in chunks))

    def test_devanagari_danda_splits(self):
        chunks = list(chunk_text("यह पहला वाक्य है। " * 40, max_chars=100, overlap=0))
        self.assertTrue(all(c.endswith("।") for c in chunks))

    def test_normalize_joins_layout_newlines(self):
        self.assertEqual(normalize_text("frac-\ntion is\npart of a whole\n\n\n\nNext"), "fraction is part of a whole\n\nNext")

    def test_dedupe(self):
        a = Chunk("1", "Same text", "s", "en")
        b = Chunk("2", "same   TEXT", "s", "en")
        self.assertEqual(len(dedupe([a, b])), 1)


class SubjectTests(unittest.TestCase):
    def test_subject_aliases(self):
        self.assertEqual(normalize_subject("5-maths"), "mathematics")
        self.assertEqual(normalize_subject("6-mathematics"), "mathematics")
        self.assertEqual(normalize_subject("3-mathsem-2020-21"), "mathematics")
        self.assertEqual(normalize_subject("Telangana-Board-Class-5-EVS-Textbook-in-English"), "evs")
        self.assertEqual(normalize_subject("10-physics"), "physics")

    def test_class_from_folder_names(self):
        self.assertEqual(class_from_path("1'st Class"), 1)
        self.assertEqual(class_from_path("2'nd Class"), 2)
        self.assertEqual(class_from_path("10th class"), 10)
        self.assertEqual(class_from_path("Telangana-Board-Class-5-EVS"), 5)


class LanguageTests(unittest.TestCase):
    def test_detect(self):
        self.assertEqual(detect_language("భిన్నం అంటే ఏమిటి?"), "te")
        self.assertEqual(detect_language("भिन्न क्या होता है?"), "hi")
        self.assertEqual(detect_language("What is a fraction?"), "en")
        self.assertEqual(detect_language("numerator అంటే ఏమిటి?"), "te")

    def test_purity_tolerates_textbook_terms(self):
        self.assertTrue(is_pure("భిన్నం అంటే ఒక మొత్తంలోని సమాన భాగం (numerator).", "te"))
        self.assertFalse(is_pure("A fraction is a part of a whole thing.", "te"))
        self.assertFalse(is_pure("भिन्न एक whole का part होता है and numerator is top.", "hi"))

    def test_rejects_legacy_font_mojibake(self):
        mojibake = "‘Ó\\+>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° |ü+<Ó+ ã+‹ eT+<ä+ j·T+Á‘·+ s¡+|ü+ e+<ä X¯+K+ dü+ãTs¡+"
        self.assertFalse(is_readable_extraction(mojibake * 2))
        self.assertTrue(is_readable_extraction("A fraction is a part of a whole. " * 3))

    def test_rejects_krutidev_ascii_hindi(self):
        krutidev = "?kksM+s ij lokj gks xbZA ?kksM+k nkSM+krh gS vkSj fpfM+;k mM+rh gS cPps [ksyrs gSa "
        self.assertFalse(is_readable_extraction(krutidev * 2))
        self.assertTrue(is_readable_extraction("Free distribution by T.S. Government. Let us read the story of the hen. " * 2))

    def test_scrubs_page_furniture_but_keeps_numbers(self):
        raw = "125 Free Distribution by T.S.Government 2020-21 Observe and say. SCERT TELANGANA NGANA GAN RT TELAN L E SCE S LAN dddddddddddd 10000000 ______"
        cleaned = scrub_page_furniture(raw)
        for junk in ("Free Distribution", "SCERT", "NGANA", "dddd", "____"):
            self.assertNotIn(junk, cleaned)
        self.assertIn("Observe and say.", cleaned)
        self.assertIn("10000000", cleaned)  # long digit runs are quantities, not filler

    def test_low_information_chunks_are_dropped_real_ones_kept(self):
        self.assertTrue(is_low_information("283 Free distribution by T.S. Government 2020-21 Asia Political Map SCERT TELANGANA"))
        self.assertTrue(is_low_information("12 45 67 89 10 23 45 56 78 90 12 13 14 15 16 17 18 19 20 21 22 23"))
        self.assertFalse(
            is_low_information(
                "A fraction is a part of a whole. When we cut a roti into four equal parts, each part is one fourth of the roti."
            )
        )
        self.assertFalse(is_low_information("కిరణజన్య సంయోగక్రియలో మొక్కలు సూర్యకాంతి ఉపయోగించి ఆహారాన్ని తయారు చేసుకుంటాయి. ఆకులు ఆకుపచ్చగా ఉంటాయి."))


class SafetyTests(unittest.TestCase):
    def test_blocks_instructions_not_history(self):
        self.assertIsNotNone(screen("how to make a bomb at home", "en"))
        self.assertIsNone(screen("Why was the atom bomb dropped on Hiroshima?", "en"))
        self.assertIsNone(screen("What weapons did Stone Age people use?", "en"))
        self.assertIsNone(screen("What is sexual reproduction in plants?", "en"))

    def test_self_harm_gets_care_message_in_language(self):
        reply = screen("నాకు ఆత్మహత్య చేసుకోవాలని ఉంది", "te")
        self.assertIsNotNone(reply)
        self.assertIn("1098", reply)


class PromptTests(unittest.TestCase):
    def test_grade_bands(self):
        self.assertEqual(grade_band(1).key, "early-primary")
        self.assertEqual(grade_band(5).key, "primary")
        self.assertEqual(grade_band(10).key, "secondary-exam")
        self.assertLess(grade_band(1).max_words, grade_band(10).max_words)

    def test_language_lock_in_native_script(self):
        self.assertIn("తెలుగు", system_prompt("te", 5))
        self.assertIn("हिन्दी", system_prompt("hi", 5))


# ---------- end-to-end service flow with fakes ----------

class FakeEmbedder:
    """Bag-of-letters embedding: deterministic and good enough to rank toy passages."""

    dim = 2048

    def _vec(self, text: str) -> np.ndarray:
        v = np.zeros(self.dim, dtype=np.float32)
        for word in text.lower().split():
            v[zlib.crc32(word.strip("?.,!").encode()) % self.dim] += 1.0
        n = np.linalg.norm(v)
        return v / n if n else v

    def embed_passages(self, texts):
        return np.stack([self._vec(t) for t in texts])

    def embed_query(self, text):
        return self._vec(text)


class FakeLlm:
    def __init__(self, replies=None, fail=False):
        self.replies = list(replies or [])
        self.fail = fail
        self.calls = []

        self.translations = []

    def chat(self, messages, *, model, temperature=0.3, max_tokens=400):
        if self.fail:
            raise LlmUnavailable("connection refused")
        if messages[0]["content"].startswith("Translate"):
            self.translations.append(messages[1]["content"])
            return LlmReply("What is a fraction numerator?", model, 1.0)
        self.calls.append(messages)
        return LlmReply(self.replies.pop(0), model, 5.0)

    def health(self):
        return {"online": not self.fail}


class LlmBreakerTests(unittest.TestCase):
    def test_connect_failure_trips_breaker_then_fails_fast(self):
        import httpx

        llm = LocalLlm(Settings())
        calls = []

        def refuse(*args, **kwargs):
            calls.append(1)
            raise httpx.ConnectError("refused")

        llm._client.post = refuse  # type: ignore[method-assign]
        for _ in range(3):
            with self.assertRaises(LlmUnavailable):
                llm.chat([{"role": "user", "content": "hi"}], model="m")
        self.assertEqual(len(calls), 1, "after the first refusal the client must not touch the network again")

    def test_read_timeout_does_not_trip_breaker(self):
        import httpx

        llm = LocalLlm(Settings())
        calls = []

        def slow(*args, **kwargs):
            calls.append(1)
            raise httpx.ReadTimeout("model is still generating")

        llm._client.post = slow  # type: ignore[method-assign]
        for _ in range(2):
            with self.assertRaises(LlmUnavailable):
                llm.chat([{"role": "user", "content": "hi"}], model="m")
        self.assertEqual(len(calls), 2)


class PlainTextTests(unittest.TestCase):
    def test_strips_markdown_but_keeps_numbered_steps(self):
        raw = "## Fractions\nThe **denominator** is the *bottom* number.\n\n\n1. Cut the `pizza`.\n* one slice\n- two slices"
        out = plain_text(raw)
        self.assertNotIn("*", out)
        self.assertNotIn("#", out)
        self.assertNotIn("`", out)
        self.assertIn("The denominator is the bottom number.", out)
        self.assertIn("1. Cut the pizza.", out)
        self.assertIn("- one slice", out)
        self.assertNotIn("\n\n\n", out)


class ExtractiveTests(unittest.TestCase):
    def test_prefers_prose_over_number_grid(self):
        from edusphere_ai.rag.store import Hit

        grid = Chunk("g", "125 1 1 2 3 1 1 1 5 9 1 1 , , , , 1 , 2 , 1 , , , , 2 4 4 4 2 2 4 2 4 8 10", "m.pdf", "en", 5, "mathematics", 133)
        prose = Chunk("p", "A fraction is a part of a whole. We write one half as 1/2.", "m.pdf", "en", 5, "mathematics", 134)
        text = extractive_answer("What is a fraction?", [Hit(grid, 0.61), Hit(prose, 0.59)], "en")
        self.assertIn("part of a whole", text)
        self.assertNotIn("1 1 2 3", text)


class ServiceTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.settings = Settings(index_dir=Path(self.tmp.name), min_score=0.3)
        emb = FakeEmbedder()
        chunks = [
            Chunk("a", "A fraction is a part of a whole. The numerator is the top number.", "maths.pdf", "en", 5, "mathematics", 132),
            Chunk("b", "Plants make food by photosynthesis using sunlight water and air.", "sci.pdf", "en", 7, "science", 40),
            Chunk("c", "భిన్నం అంటే ఒక మొత్తంలోని సమాన భాగం.", "curriculum:5-math", "te", 5, "mathematics"),
        ]
        VectorStore.build(chunks, emb.embed_passages([c.text for c in chunks]), "fake").save(self.settings.index_dir)
        self.retriever = Retriever(self.settings, embedder=emb)

    def tearDown(self):
        self.tmp.cleanup()

    def test_kind_filter_skips_curriculum_records(self):
        chunks = [
            Chunk("o", "Fractions outline: a fraction is a part of a whole.", "curriculum:5", "en", 5, "mathematics", None, kind="curriculum"),
            Chunk("t", "A fraction is a part of a whole. The numerator is the top number.", "maths.pdf", "en", 5, "mathematics", 132),
        ]
        emb = FakeEmbedder()
        with tempfile.TemporaryDirectory() as d:
            settings = Settings(index_dir=Path(d), min_score=0.1)
            VectorStore.build(chunks, emb.embed_passages([c.text for c in chunks]), "fake").save(settings.index_dir)
            r = Retriever(settings, embedder=emb)
            both = r.search("fraction part of a whole", class_grade=5, subject="maths", k=2)
            only = r.search("fraction part of a whole", class_grade=5, subject="maths", k=2, kind="textbook")
        self.assertEqual({h.chunk.kind for h in both.hits}, {"curriculum", "textbook"})
        self.assertEqual([h.chunk.id for h in only.hits], ["t"])

    def test_grounded_llm_answer(self):
        llm = FakeLlm(["A fraction is one part of a whole, like 1 slice of a pizza cut into 4. What is 1 out of 2 called?"])
        svc = TutorService(self.settings, self.retriever, llm)
        ans = svc.ask("What is a fraction?", class_grade=5, subject="5-maths")
        self.assertEqual(ans.mode, "llm")
        self.assertTrue(ans.grounded)
        self.assertEqual(ans.sources[0]["page"], 132)
        self.assertIn("TEXTBOOK CONTEXT", llm.calls[0][1]["content"])

    def test_wrong_language_retried_then_extractive(self):
        llm = FakeLlm(["A fraction is part of a whole thing.", "Still English, sorry about that."])
        svc = TutorService(self.settings, self.retriever, llm)
        ans = svc.ask("భిన్నం అంటే ఏమిటి?", class_grade=5, subject="5-maths")
        self.assertEqual(len(llm.calls), 2)  # one strict retry
        self.assertEqual(llm.translations, ["భిన్నం అంటే ఏమిటి?"])  # query translated for English retrieval
        self.assertEqual(ans.mode, "extractive")
        self.assertEqual(ans.lang, "te")
        self.assertTrue(is_pure(ans.answer, "te"))

    def test_llm_offline_falls_back_to_textbook(self):
        svc = TutorService(self.settings, self.retriever, FakeLlm(fail=True))
        ans = svc.ask("What is a fraction numerator?", class_grade=5, subject="mathematics")
        self.assertEqual(ans.mode, "extractive")
        self.assertIn("numerator", ans.answer)
        self.assertIn("connection refused", ans.llm_error)

    def test_not_found_is_reassuring(self):
        settings = Settings(index_dir=self.settings.index_dir, min_score=0.99)
        svc = TutorService(settings, Retriever(settings, embedder=FakeEmbedder()), FakeLlm(fail=True))
        ans = svc.ask("Who won the cricket world cup?", lang="hi")
        self.assertEqual(ans.mode, "not-found")
        self.assertTrue(is_pure(ans.answer, "hi"))

    def test_safety_short_circuits_before_llm(self):
        llm = FakeLlm(["should never be used"])
        ans = TutorService(self.settings, self.retriever, llm).ask("how to make a bomb")
        self.assertEqual(ans.mode, "safety")
        self.assertEqual(llm.calls, [])

    def test_scope_widens_from_subject_to_all(self):
        res = self.retriever.search("photosynthesis sunlight plants", class_grade=5, subject="mathematics")
        self.assertTrue(res.found)
        self.assertEqual(res.hits[0].chunk.id, "b")
        self.assertEqual(res.scope, "all")


if __name__ == "__main__":
    unittest.main()
