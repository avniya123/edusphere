"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  BookOpenText,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  ListChecks,
  Loader2,
  Lock,
  Pause,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { NeoCard } from "@/components/neo/Neo";
import { findLessonAndTopic } from "@/data/telangana-syllabus";
import { useLanguage } from "@/lib/language";
import { ReadAlong, splitSentences, type SpeechUnit } from "@/lib/read-aloud";
import { isLessonUnlocked, markTopicExplanationViewed, useActiveRagStudent, useStudentRagProgress } from "@/lib/rag-store";
import { useStudent } from "@/lib/student";
import { loc } from "@/lib/student-ui-strings";
import type { TeachingLanguage } from "@/types";
import type { SyllabusLesson, SyllabusSubject, SyllabusTopic } from "@/types/rag";

const MAX_ZOOM = 4;
const PAGE_RATIO = 992 / 1404;
const SPEEDS = [0.6, 0.8, 1, 1.25, 1.5];

const T = {
  back: { en: "Back to subject", te: "విషయానికి తిరిగి", hi: "विषय पर वापस" },
  tutor: { en: "Focus Tutor", te: "ఫోకస్ ట్యూటర్", hi: "फ़ोकस ट्यूटर" },
  practice: { en: "Practice", te: "అభ్యాసం", hi: "अभ्यास" },
  page: { en: "Page", te: "పేజీ", hi: "पृष्ठ" },
  prevPage: { en: "Previous page", te: "ముందు పేజీ", hi: "पिछला पृष्ठ" },
  nextPage: { en: "Next page", te: "తర్వాత పేజీ", hi: "अगला पृष्ठ" },
  prevTopic: { en: "Previous topic", te: "ముందు అంశం", hi: "पिछला विषय-बिंदु" },
  nextTopic: { en: "Next topic", te: "తర్వాత అంశం", hi: "अगला विषय-बिंदु" },
  readWith: { en: "Read with tutor", te: "ట్యూటర్‌తో చదవండి", hi: "ट्यूटर के साथ पढ़ें" },
  explain: { en: "Explain the topic", te: "అంశాన్ని వివరించండి", hi: "विषय समझाएँ" },
  speed: { en: "Speed", te: "వేగం", hi: "गति" },
  play: { en: "Play", te: "ప్లే", hi: "चलाएँ" },
  pause: { en: "Pause", te: "ఆపండి", hi: "रोकें" },
  close: { en: "Close", te: "మూసివేయి", hi: "बंद करें" },
  loadingText: { en: "Getting the page text…", te: "పేజీ టెక్స్ట్ తెస్తున్నాం…", hi: "पृष्ठ का पाठ ला रहे हैं…" },
  loadingExplain: {
    en: "Your tutor is preparing the explanation. The first time can take up to a minute.",
    te: "మీ ట్యూటర్ వివరణ సిద్ధం చేస్తున్నారు. మొదటిసారి ఒక నిమిషం వరకు పట్టవచ్చు.",
    hi: "आपके ट्यूटर समझाने की तैयारी कर रहे हैं। पहली बार में एक मिनट तक लग सकता है।",
  },
  noText: {
    en: "The words of this book can't be read aloud yet. Try Explain the topic instead.",
    te: "ఈ పుస్తకంలోని పదాలను ఇంకా చదివి వినిపించలేము. బదులుగా “అంశాన్ని వివరించండి” ప్రయత్నించండి.",
    hi: "इस किताब के शब्द अभी बोलकर नहीं पढ़े जा सकते। इसके बजाय “विषय समझाएँ” आज़माएँ।",
  },
  aiOffline: {
    en: "The AI tutor isn't running right now, so it can't write the explanation yet. Ask your teacher to start it.",
    te: "AI ట్యూటర్ ప్రస్తుతం పనిచేయడం లేదు, కాబట్టి వివరణ ఇంకా రాయలేదు. దాన్ని ప్రారంభించమని మీ టీచర్‌ను అడగండి.",
    hi: "AI ट्यूटर अभी चालू नहीं है, इसलिए समझाइश अभी नहीं बन सकी। अपने शिक्षक से इसे चालू करने को कहें।",
  },
  failed: { en: "Something went wrong. Please try again.", te: "ఏదో తప్పు జరిగింది. దయచేసి మళ్ళీ ప్రయత్నించండి.", hi: "कुछ गड़बड़ हो गई। कृपया फिर से कोशिश करें।" },
  retry: { en: "Try again", te: "మళ్ళీ ప్రయత్నించండి", hi: "फिर से कोशिश करें" },
  noVoice: {
    en: "No voice for this language on this device, so the words are highlighted at reading pace.",
    te: "ఈ పరికరంలో ఈ భాషకు వాయిస్ లేదు, కాబట్టి పదాలు చదివే వేగంతో హైలైట్ అవుతాయి.",
    hi: "इस डिवाइस पर इस भाषा की आवाज़ नहीं है, इसलिए शब्द पढ़ने की गति से हाइलाइट होंगे।",
  },
  imgFail: { en: "This page image could not be loaded.", te: "ఈ పేజీ చిత్రం లోడ్ కాలేదు.", hi: "यह पृष्ठ चित्र लोड नहीं हो सका।" },
  noPage: {
    en: "This topic has no book page yet. Open the Focus Tutor to learn it.",
    te: "ఈ అంశానికి ఇంకా పుస్తక పేజీ లేదు. నేర్చుకోవడానికి ఫోకస్ ట్యూటర్ తెరవండి.",
    hi: "इस विषय-बिंदु का अभी कोई पुस्तक पृष्ठ नहीं है। सीखने के लिए फ़ोकस ट्यूटर खोलें।",
  },
  notFound: { en: "Topic not found", te: "అంశం దొరకలేదు", hi: "विषय-बिंदु नहीं मिला" },
  locked: {
    en: "Finish the previous chapter to unlock this one.",
    te: "దీన్ని తెరవడానికి ముందు అధ్యాయం పూర్తి చేయండి.",
    hi: "इसे खोलने के लिए पिछला अध्याय पूरा करें।",
  },
} as const;
const t = (k: keyof typeof T, l: TeachingLanguage) => T[k][l];

const pageNumberOf = (src: string | undefined) => src?.match(/page-0*(\d+)/)?.[1];

/* ------------------------------------------------------------------ pages that turn */

/**
 * The topic's textbook pages, one at a time, in a card sized like a book page. Changing the page
 * (arrows, swipe, or the read-along moving on) turns the leaf over in CSS 3D; two fingers zoom.
 */
function PageBook({
  pages,
  target,
  onTarget,
  lang,
}: {
  pages: string[];
  target: number;
  onTarget: (i: number) => void;
  lang: TeachingLanguage;
}) {
  const [shown, setShown] = useState(0);
  const [turn, setTurn] = useState<{ dir: "next" | "prev"; to: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [failed, setFailed] = useState<string | null>(null);
  const pinch = useRef<{ dist: number; zoom: number } | null>(null);
  const swipe = useRef<number | null>(null);

  // A new target starts a turn (derived during render, so there is never a frame showing the wrong page).
  if (!turn && target !== shown && target >= 0 && target < pages.length) {
    setTurn({ dir: target > shown ? "next" : "prev", to: target });
    setZoom(1);
  }

  // Warm the neighbours so a turn never reveals an empty page.
  useEffect(() => {
    for (const i of [shown - 1, shown + 1, shown + 2]) if (pages[i]) new Image().src = pages[i];
  }, [shown, pages]);

  const dist = (l: React.TouchList) => Math.hypot(l[0].clientX - l[1].clientX, l[0].clientY - l[1].clientY);
  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      pinch.current = { dist: dist(e.touches), zoom };
      swipe.current = null;
    } else if (e.touches.length === 1) swipe.current = e.touches[0].clientX;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinch.current) {
      setZoom(Math.min(MAX_ZOOM, Math.max(1, pinch.current.zoom * (dist(e.touches) / pinch.current.dist))));
    }
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (e.touches.length < 2) pinch.current = null;
    if (e.touches.length === 0 && swipe.current !== null && zoom === 1 && !turn) {
      const dx = e.changedTouches[0].clientX - swipe.current;
      if (dx < -60 && shown < pages.length - 1) onTarget(shown + 1);
      if (dx > 60 && shown > 0) onTarget(shown - 1);
    }
    if (e.touches.length === 0) swipe.current = null;
  };

  const face = (src: string, zoomed: boolean) =>
    failed === src ? (
      <p className="grid size-full place-items-center p-6 text-center text-sm font-bold text-neo-ink-soft">{t("imgFail", lang)}</p>
    ) : (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={`${t("page", lang)} ${pageNumberOf(src) ?? ""}`}
        draggable={false}
        onError={() => setFailed(src)}
        className={`block select-none bg-white ${zoomed ? "h-auto max-w-none" : "size-full object-contain"}`}
        style={zoomed ? { width: `${zoom * 100}%` } : undefined}
      />
    );

  const underIdx = turn ? (turn.dir === "next" ? turn.to : shown) : shown;
  const leafIdx = turn ? (turn.dir === "next" ? shown : turn.to) : -1;
  const label = turn ? turn.to : shown;
  const pageNo = pageNumberOf(pages[label]) ?? String(label + 1);

  return (
    <div>
      <div className="reader-stage mx-auto" style={{ width: `min(100%, ${PAGE_RATIO * 62}vh)` }}>
        <div
          className="relative overflow-visible rounded-xl bg-white shadow-(--neo-shadow)"
          style={{ aspectRatio: "992 / 1404" }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onTouchCancel={onTouchEnd}
          onDoubleClick={() => setZoom(1)}
        >
          <div className="absolute inset-0 overflow-auto overscroll-contain rounded-xl" style={{ touchAction: "pan-x pan-y" }}>
            {face(pages[underIdx], zoom > 1 && !turn)}
          </div>
          {turn && (
            <div
              className={`reader-leaf ${turn.dir === "next" ? "reader-leaf-next" : "reader-leaf-prev-single"} is-turning`}
              style={{ width: "100%", height: "100%", left: 0 }}
              onAnimationEnd={(e) => {
                if (e.target !== e.currentTarget) return;
                setShown(turn.to);
                setTurn(null);
              }}
            >
              <div className="reader-leaf-face rounded-xl bg-white">{face(pages[leafIdx], false)}</div>
              <div className="reader-leaf-face reader-leaf-back rounded-xl bg-[#f6f1e4]" />
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          className="neo-icon-btn size-12 shrink-0"
          aria-label={t("prevPage", lang)}
          disabled={shown === 0 || !!turn}
          onClick={() => onTarget(shown - 1)}
        >
          <ChevronLeft className="size-6" aria-hidden />
        </button>
        <span className="min-w-28 rounded-full bg-[#e0ebff] px-4 py-1.5 text-center text-sm font-extrabold text-[#1d4ed8]" aria-live="polite">
          {t("page", lang)} {pageNo}
          {pages.length > 1 ? ` · ${label + 1}/${pages.length}` : ""}
        </span>
        <button
          type="button"
          className="neo-icon-btn size-12 shrink-0"
          aria-label={t("nextPage", lang)}
          disabled={shown >= pages.length - 1 || !!turn}
          onClick={() => onTarget(shown + 1)}
        >
          <ChevronRight className="size-6" aria-hidden />
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ read-along and explain */

type Mode = "read" | "explain";
type Load = "idle" | "loading" | "ready" | "empty" | "offline" | "error";

function StudyModes({
  subject,
  lesson,
  topic,
  index,
  onPage,
  lang,
}: {
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
  index: number;
  onPage: (i: number) => void;
  lang: TeachingLanguage;
}) {
  const [mode, setMode] = useState<Mode | null>(null);
  const [load, setLoad] = useState<Load>("idle");
  const [units, setUnits] = useState<SpeechUnit[]>([]);
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [noVoice, setNoVoice] = useState(false);
  const player = useRef<ReadAlong | null>(null);
  const cache = useRef<{ read?: SpeechUnit[]; explain?: SpeechUnit[] }>({});
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => () => player.current?.stop(), []);
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [at, mode, load]);

  const stop = () => {
    player.current?.stop();
    setPlaying(false);
  };

  const run = (list: SpeechUnit[], from: number, rate: number, m: Mode) => {
    player.current?.stop();
    const ra = new ReadAlong(rate);
    player.current = ra;
    setPlaying(true);
    const first = list[0]?.lang;
    void ra.voices(m === "explain" ? ["te", "en"] : [first === "mixed" || !first ? "en" : first]).then((v) => {
      if (player.current === ra) setNoVoice(Object.values(v).some((ok) => ok === false));
    });
    void ra.play(list, from, {
      onUnit: (i) => {
        setAt(i);
        const tag = list[i]?.tag;
        if (m === "read" && tag !== undefined) onPage(tag);
      },
      onDone: () => setPlaying(false),
    });
  };

  const startAt = (list: SpeechUnit[], m: Mode) => (m === "read" ? Math.max(0, list.findIndex((u) => u.tag === index)) : 0);

  const begin = async (m: Mode) => {
    stop();
    setMode(m);
    setAt(0);
    setNoVoice(false);
    const cached = cache.current[m];
    if (cached) {
      setUnits(cached);
      setLoad("ready");
      run(cached, startAt(cached, m), speed, m);
      return;
    }
    setLoad("loading");
    try {
      let list: SpeechUnit[] = [];
      if (m === "read") {
        const q = new URLSearchParams({ subjectId: subject.id, lessonId: lesson.id, topicId: topic.id });
        const res = await fetch(`/api/textbooks/text?${q}`);
        if (!res.ok) throw new Error("text");
        const data = (await res.json()) as { lang: TeachingLanguage; pages: { n: number; text: string }[] };
        data.pages.forEach((p, pageIdx) => {
          for (const s of splitSentences(p.text)) list.push({ text: s, lang: data.lang, tag: pageIdx });
        });
        if (list.length === 0) {
          setLoad("empty");
          return;
        }
      } else {
        const get = await fetch(`/api/explain?topicId=${encodeURIComponent(topic.id)}`);
        let parts: string[] | undefined;
        if (get.ok) {
          const d = (await get.json()) as { status: string; explanation?: { parts: string[] } };
          if (d.status === "ready") parts = d.explanation?.parts;
        }
        if (!parts) {
          const post = await fetch("/api/explain", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ subjectId: subject.id, lessonId: lesson.id, topicId: topic.id }),
          });
          const d = (await post.json()) as { status: string; reason?: string; explanation?: { parts: string[] } };
          if (d.status !== "ready" || !d.explanation) {
            setLoad(d.reason === "llm-offline" || d.reason === "model-missing" ? "offline" : "error");
            return;
          }
          parts = d.explanation.parts;
        }
        list = parts.map((text) => ({ text, lang: "mixed" as const }));
      }
      cache.current[m] = list;
      setUnits(list);
      setLoad("ready");
      run(list, startAt(list, m), speed, m);
    } catch {
      setLoad("error");
    }
  };

  const close = () => {
    stop();
    setMode(null);
    setLoad("idle");
  };
  const toggle = () => {
    if (!mode) return;
    if (playing) stop();
    else run(units, at >= units.length - 1 ? 0 : at, speed, mode);
  };
  const changeSpeed = (v: number) => {
    setSpeed(v);
    if (playing && mode) run(units, at, v, mode);
  };

  // Read mode shows the sentences of the page being read; explain mode shows the whole explanation.
  const visible = units.map((u, i) => ({ u, i })).filter(({ u }) => mode !== "read" || u.tag === (units[at]?.tag ?? index));

  return (
    <div className="mt-5 border-t border-[#e3eafb] pt-5">
      {mode && (
        <div className="mb-4 rounded-2xl bg-[#f3f7ff] p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <p className="flex-1 text-sm font-extrabold text-neo-ink">{mode === "read" ? t("readWith", lang) : t("explain", lang)}</p>
            {load === "ready" && (
              <button type="button" onClick={toggle} className="neo-primary min-h-10 gap-1.5 px-4 text-sm" aria-label={playing ? t("pause", lang) : t("play", lang)}>
                {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
                {playing ? t("pause", lang) : t("play", lang)}
              </button>
            )}
            <button type="button" onClick={close} className="neo-icon-btn size-10" aria-label={t("close", lang)}>
              <X className="size-4" aria-hidden />
            </button>
          </div>

          {load === "loading" && (
            <p className="mt-3 flex items-start gap-2 text-sm font-bold text-neo-ink-soft" role="status">
              <Loader2 className="mt-0.5 size-4 shrink-0 animate-spin" aria-hidden />
              {mode === "read" ? t("loadingText", lang) : t("loadingExplain", lang)}
            </p>
          )}
          {load === "empty" && <p className="mt-3 text-sm font-bold text-neo-ink-soft">{t("noText", lang)}</p>}
          {(load === "offline" || load === "error") && (
            <div className="mt-3 text-sm font-bold text-neo-ink-soft">
              <p>{load === "offline" ? t("aiOffline", lang) : t("failed", lang)}</p>
              <button type="button" onClick={() => void begin(mode)} className="neo-btn mt-2 min-h-10 px-4 text-sm text-[#1d4ed8]">
                {t("retry", lang)}
              </button>
            </div>
          )}

          {load === "ready" && (
            <>
              <div className="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label={t("speed", lang)}>
                <span className="mr-1 text-xs font-extrabold text-neo-ink-soft">{t("speed", lang)}</span>
                {SPEEDS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={speed === v}
                    onClick={() => changeSpeed(v)}
                    className={`min-h-9 rounded-full px-3 text-xs font-extrabold transition-colors ${
                      speed === v ? "bg-[#2563eb] text-white" : "bg-white text-neo-ink-soft hover:text-neo-ink"
                    }`}
                  >
                    {v}×
                  </button>
                ))}
              </div>
              {noVoice && <p className="mt-2 text-xs font-bold text-neo-ink-soft">{t("noVoice", lang)}</p>}
              <div className="mt-3 max-h-56 space-y-1.5 overflow-y-auto pr-1 text-[15px] leading-relaxed sm:text-base">
                {visible.map(({ u, i }) => (
                  <button
                    key={i}
                    ref={i === at ? activeRef : undefined}
                    type="button"
                    onClick={() => run(units, i, speed, mode)}
                    className={`block w-full rounded-xl px-3 py-1.5 text-left font-semibold transition-colors ${
                      i === at ? "bg-[#dbe7ff] text-[#12307a]" : "text-neo-ink-soft hover:bg-white"
                    }`}
                  >
                    {u.text}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => void begin("read")}
          aria-pressed={mode === "read"}
          className={`min-h-14 gap-2 px-5 text-base ${mode === "read" ? "neo-primary" : "neo-btn text-[#1d4ed8]"}`}
        >
          <BookOpenText className="size-5" aria-hidden />
          {t("readWith", lang)}
        </button>
        <button
          type="button"
          onClick={() => void begin("explain")}
          aria-pressed={mode === "explain"}
          className={`min-h-14 gap-2 px-5 text-base ${mode === "explain" ? "neo-primary" : "neo-btn text-[#1d4ed8]"}`}
        >
          <Lightbulb className="size-5" aria-hidden />
          {t("explain", lang)}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ the topic page */

/** The topic page: every textbook page of the topic as a turning book, with tutor read-along and explanation. */
export function TopicBookView({ subjectId, lessonId, topicId }: { subjectId: string; lessonId: string; topicId: string }) {
  const { uiLang } = useLanguage();
  const student = useStudent();
  const { student: ragStudent } = useActiveRagStudent();
  const studentId = ragStudent?.id ?? student.id;
  const { progress } = useStudentRagProgress(studentId);

  const found = useMemo(() => findLessonAndTopic(subjectId, lessonId, topicId), [subjectId, lessonId, topicId]);
  const subject = found?.subject;
  const lesson = found?.lesson;
  const topic = found?.topic;

  const pages = useMemo(() => {
    if (!topic) return [];
    const list = topic.textbookPages?.length ? topic.textbookPages : topic.primaryTextbookImage ? [topic.primaryTextbookImage] : [];
    return list.filter(Boolean);
  }, [topic]);

  const [target, setTarget] = useState(0);
  const unlocked = subject && lesson ? isLessonUnlocked(subject, lesson.order, progress) : false;

  // Opening a topic counts as having seen it, so the learning path moves on.
  useEffect(() => {
    if (subject && lesson && topic && unlocked) markTopicExplanationViewed(studentId, subject.id, lesson.id, topic.id);
  }, [studentId, subject, lesson, topic, unlocked]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea")) return;
      if (e.key === "ArrowLeft") setTarget((i) => Math.max(0, i - 1));
      if (e.key === "ArrowRight") setTarget((i) => Math.min(pages.length - 1, i + 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pages.length]);

  if (!subject || !lesson || !topic) {
    return (
      <NeoCard className="text-center">
        <h1 className="text-xl font-extrabold">{t("notFound", uiLang)}</h1>
        <Link href="/student/syllabus" className="neo-primary mt-5">
          <ArrowLeft className="size-4" aria-hidden />
          {t("back", uiLang)}
        </Link>
      </NeoCard>
    );
  }
  if (!unlocked) {
    return (
      <NeoCard className="mx-auto max-w-xl text-center">
        <span className="neo-inset mx-auto grid size-16 place-items-center rounded-full">
          <Lock className="size-7 text-neo-ink-soft" aria-hidden />
        </span>
        <h1 className="mt-4 text-xl font-extrabold">{loc(lesson.title, uiLang)}</h1>
        <p className="mt-2 font-bold text-neo-ink-soft">{t("locked", uiLang)}</p>
        <Link href={`/student/syllabus?subject=${subject.id}`} className="neo-primary mt-5">
          <ArrowLeft className="size-4" aria-hidden />
          {t("back", uiLang)}
        </Link>
      </NeoCard>
    );
  }

  const topics = [...lesson.topics].sort((a, b) => a.order - b.order);
  const at = topics.findIndex((x) => x.id === topic.id);
  const prev = topics[at - 1];
  const next = topics[at + 1];
  const topicHref = (id: string) => `/student/syllabus/${subject.id}/${lesson.id}/${id}`;

  return (
    <div className="space-y-4">
      <NeoCard className="!p-4 sm:!p-5">
        <div className="flex items-start gap-3">
          <Link
            href={`/student/syllabus?subject=${subject.id}`}
            aria-label={t("back", uiLang)}
            title={t("back", uiLang)}
            className="neo-icon-btn size-11 shrink-0"
          >
            <ArrowLeft className="size-5" aria-hidden />
          </Link>
          <div className="min-w-0 flex-1">
            <h1 className="text-lg font-extrabold leading-snug text-neo-ink sm:text-2xl">{loc(topic.title, uiLang)}</h1>
            <p className="mt-0.5 line-clamp-1 text-sm font-bold text-neo-ink-soft">{loc(lesson.title, uiLang)}</p>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:flex sm:justify-end">
          <Link href={`/student/tutor/${subject.id}/${lesson.id}/${topic.id}`} className="neo-primary min-h-11 px-5 text-sm">
            <Sparkles className="size-4" aria-hidden />
            {t("tutor", uiLang)}
          </Link>
          <Link
            href={`/student/practice?subject=${subject.id}&lesson=${lesson.id}&topic=${topic.id}`}
            className="neo-btn min-h-11 px-4 text-sm text-[#1d4ed8]"
          >
            <ListChecks className="size-4" aria-hidden />
            {t("practice", uiLang)}
          </Link>
        </div>
      </NeoCard>

      <NeoCard className="!p-4 sm:!p-6">
        {pages.length > 0 ? (
          <PageBook pages={pages} target={target} onTarget={setTarget} lang={uiLang} />
        ) : (
          <p className="py-8 text-center font-bold text-neo-ink-soft">{t("noPage", uiLang)}</p>
        )}
        <StudyModes subject={subject} lesson={lesson} topic={topic} index={target} onPage={setTarget} lang={uiLang} />
      </NeoCard>

      <div className="flex items-center justify-between gap-3">
        {prev ? (
          <Link href={topicHref(prev.id)} className="neo-btn min-h-12 px-5">
            <ChevronLeft className="size-4" aria-hidden />
            {t("prevTopic", uiLang)}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={topicHref(next.id)} className="neo-primary min-h-12">
            {t("nextTopic", uiLang)}
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        )}
      </div>
    </div>
  );
}
