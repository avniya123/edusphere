"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  ImagePlay,
  LoaderCircle,
  Mic,
  MessageCircleQuestion,
  Pause,
  Play,
  Send,
  Sparkles,
  Type,
  X,
} from "lucide-react";
import { NeoButton, NeoCard, NeoChip, NeoIconButton, NeoInset, NeoSegmented, NeoSurface } from "@/components/neo/Neo";
import { findLessonAndTopic } from "@/data/telangana-syllabus";
import { VIDEO_TRANSCRIPTS, type VideoCue } from "@/data/video-transcripts";
import { readStored, writeStored } from "@/lib/local-store";
import { useLessonVideo } from "@/lib/lesson-video-client";
import { useScenePlan, type ScenePlanState } from "@/lib/scene-script/client";
import type { Scene, ScenePlan } from "@/lib/scene-script/types";
import { Narrator, type NarrationBackend, type SpeakHandle } from "@/lib/tutor-narration";
import { PREGENERATED_VIDEO_REGISTRY } from "@/lib/video-pipeline";
import type { TeachingLanguage } from "@/types";
import type { RagAskResponse, SyllabusLesson, SyllabusSubject, SyllabusTopic } from "@/types/rag";
import { ActivityDeck } from "./ActivityDeck";
import { LessonVideoBar, type WatchMode } from "./LessonVideoBar";
import { MiniScenePlayer } from "./MiniScenePlayer";
import { SceneStage } from "./scenes/SceneStage";
import { TutorAvatar, type TutorMood } from "./TutorAvatar";

type L = TeachingLanguage;

const UI = {
  back: { en: "Back", hi: "वापस", te: "వెనుకకు" },
  play: { en: "Play", hi: "चलाओ", te: "ప్లే" },
  pause: { en: "Pause", hi: "रोको", te: "ఆపు" },
  ask: { en: "Ask Doubt", hi: "सवाल पूछो", te: "సందేహం అడగండి" },
  next: { en: "Next Activity", hi: "अगली गतिविधि", te: "తదుపరి కార్యాచరణ" },
  lesson: { en: "Back to Lesson", hi: "पाठ पर वापस", te: "పాఠానికి తిరిగి" },
  askTitle: { en: "Ask Vidya your doubt", hi: "विद्या से अपना सवाल पूछो", te: "విద్యను మీ సందేహం అడగండి" },
  askPlaceholder: {
    en: "Type your question here...",
    hi: "अपना सवाल यहाँ लिखो...",
    te: "మీ ప్రశ్నను ఇక్కడ రాయండి...",
  },
  send: { en: "Ask", hi: "पूछो", te: "అడగండి" },
  speakQ: { en: "Speak your question", hi: "बोलकर पूछो", te: "మాట్లాడి అడగండి" },
  fromBook: { en: "From your textbook", hi: "आपकी पाठ्यपुस्तक से", te: "మీ పాఠ్యపుస్తకం నుండి" },
  page: { en: "page", hi: "पृष्ठ", te: "పేజీ" },
  close: { en: "Close", hi: "बंद करो", te: "మూసివేయి" },
  error: {
    en: "Vidya could not answer right now. Please try again.",
    hi: "विद्या अभी जवाब नहीं दे पाई। फिर से कोशिश करो।",
    te: "విద్య ఇప్పుడు సమాధానం ఇవ్వలేకపోయింది. మళ్ళీ ప్రయత్నించండి.",
  },
  captionsOnly: {
    en: "No voice installed for this language: reading mode",
    hi: "इस भाषा की आवाज़ इंस्टॉल नहीं है: पढ़ने वाला मोड",
    te: "ఈ భాషకు స్వరం లేదు: చదివే మోడ్",
  },
  smaller: { en: "Smaller text", hi: "छोटे अक्षर", te: "చిన్న అక్షరాలు" },
  bigger: { en: "Bigger text", hi: "बड़े अक्षर", te: "పెద్ద అక్షరాలు" },
  dyslexia: { en: "Easy-read font", hi: "आसान फ़ॉन्ट", te: "సులభ ఫాంట్" },
  textbook: { en: "Textbook page", hi: "पाठ्यपुस्तक पृष्ठ", te: "పాఠ్యపుస్తక పేజీ" },
  notFound: { en: "This lesson was not found.", hi: "यह पाठ नहीं मिला।", te: "ఈ పాఠం దొరకలేదు." },
  wrap: {
    en: "Well done! Now let's try an activity.",
    hi: "शाबाश! अब एक गतिविधि करते हैं।",
    te: "భేష్! ఇప్పుడు ఒక కార్యాచరణ చేద్దాం.",
  },
  preparing: {
    en: "Vidya is drawing your picture lesson. This takes about half a minute.",
    hi: "विद्या आपका चित्रों वाला पाठ बना रही है। इसमें लगभग आधा मिनट लगता है।",
    te: "విద్య మీ చిత్రాల పాఠాన్ని తయారు చేస్తోంది. దీనికి అరనిమిషం పడుతుంది.",
  },
  makeLesson: { en: "Make my picture lesson", hi: "मेरा चित्र पाठ बनाओ", te: "నా చిత్రాల పాఠం తయారు చేయి" },
  needsAi: {
    en: "Picture lessons need the local AI (Ollama). Start it, then try again. Meanwhile you can read the textbook page.",
    hi: "चित्र पाठ के लिए लोकल AI (Ollama) चाहिए। उसे चालू करके फिर कोशिश करो। तब तक पाठ्यपुस्तक का पृष्ठ पढ़ो।",
    te: "చిత్రాల పాఠానికి లోకల్ AI (Ollama) కావాలి. దాన్ని ప్రారంభించి మళ్ళీ ప్రయత్నించండి. అప్పటి వరకు పాఠ్యపుస్తక పేజీ చదవండి.",
  },
  signIn: {
    en: "Please sign in to make a picture lesson.",
    hi: "चित्र पाठ बनाने के लिए साइन इन करो।",
    te: "చిత్రాల పాఠం తయారు చేయడానికి సైన్ ఇన్ అవ్వండి.",
  },
  modelMissing: {
    en: "The AI model is not installed yet. Run: ollama pull gemma3:12b",
    hi: "AI मॉडल अभी इंस्टॉल नहीं है। चलाओ: ollama pull gemma3:12b",
    te: "AI మోడల్ ఇంకా ఇన్‌స్టాల్ కాలేదు. ఇది నడపండి: ollama pull gemma3:12b",
  },
  failed: {
    en: "Vidya could not draw this lesson this time. Please try again.",
    hi: "विद्या इस बार यह पाठ नहीं बना पाई। फिर से कोशिश करो।",
    te: "విద్య ఈసారి ఈ పాఠాన్ని తయారు చేయలేకపోయింది. మళ్ళీ ప్రయత్నించండి.",
  },
  retry: { en: "Try again", hi: "फिर कोशिश करो", te: "మళ్ళీ ప్రయత్నించండి" },
  showMe: { en: "Show me with pictures", hi: "तस्वीरों से दिखाओ", te: "చిత్రాలతో చూపించు" },
  drawing: { en: "Vidya is drawing...", hi: "विद्या बना रही है...", te: "విద్య గీస్తోంది..." },
  aiMade: {
    en: "Made by AI from your syllabus. Ask your teacher if something looks wrong.",
    hi: "आपके पाठ्यक्रम से AI ने बनाया है। कुछ गलत लगे तो शिक्षक से पूछो।",
    te: "మీ సిలబస్ ఆధారంగా AI తయారు చేసింది. ఏదైనా తప్పుగా అనిపిస్తే ఉపాధ్యాయులను అడగండి.",
  },
} satisfies Record<string, Record<L, string>>;

/** A scene of an animated lesson as a narration cue (the plan is already in the chosen language). */
function sceneToCue(scene: Scene): VideoCue {
  return {
    start: 0,
    end: 0,
    title: { en: scene.title, hi: scene.title, te: scene.title },
    text: { en: scene.narration, hi: scene.narration, te: scene.narration },
  };
}

const PREFS_KEY = "edusphere.tutor.focus.prefs";
const SCALES = [0.9, 1, 1.15, 1.3, 1.5, 1.75];

interface Prefs {
  lang: L;
  scaleIdx: number;
  dyslexia: boolean;
}

function readPrefs(fallbackLang: L): Prefs {
  try {
    const raw = readStored(PREFS_KEY);
    if (raw) {
      const p = JSON.parse(raw) as Partial<Prefs>;
      return {
        lang: p.lang === "hi" || p.lang === "te" || p.lang === "en" ? p.lang : fallbackLang,
        scaleIdx: typeof p.scaleIdx === "number" ? Math.max(0, Math.min(SCALES.length - 1, p.scaleIdx)) : 1,
        dyslexia: Boolean(p.dyslexia),
      };
    }
  } catch {
    // fall through to defaults
  }
  return { lang: fallbackLang, scaleIdx: 1, dyslexia: false };
}

function loc(value: { en: string; te: string; hi?: string } | undefined, lang: L): string {
  if (!value) return "";
  return (lang === "hi" ? value.hi : value[lang]) || value.en;
}

/** Narration cues for topics without a hand-timed video transcript. */
function buildCues(topic: SyllabusTopic, lang: L, videoDuration: number | null): VideoCue[] {
  const lines = [
    `${loc(topic.title, lang)}. ${loc(topic.summary, lang)}`,
    loc(topic.standardExplanation, lang),
    ...topic.keyPoints.map((k) => loc(k, lang)),
    ...topic.examples.slice(0, 2).map((e) => loc(e, lang)),
    UI.wrap[lang],
  ].filter((s, i, arr) => s && s.trim().length > 3 && arr.indexOf(s) === i);

  const weights = lines.map((l) => Math.max(20, l.length));
  const total = weights.reduce((a, b) => a + b, 0);
  const span = videoDuration ?? total / (lang === "en" ? 14 : 10);
  let t = 0;
  return lines.map((text, i) => {
    const start = t;
    t += (weights[i] / total) * span;
    const label = text.length > 42 ? `${text.slice(0, 40)}…` : text;
    return {
      start,
      end: t,
      title: { en: label, hi: label, te: label },
      text: { en: text, hi: text, te: text },
    };
  });
}

function langOptionsFor(subject: SyllabusSubject): L[] {
  const id = subject.id.toLowerCase();
  if (id.includes("telugu")) return ["te", "en"];
  if (id.includes("hindi")) return ["hi", "en", "te"];
  return ["en", "hi", "te"];
}

const LANG_LABEL: Record<L, string> = { en: "English", hi: "हिन्दी", te: "తెలుగు" };
const SPEECH_TAG: Record<L, string> = { en: "en-IN", hi: "hi-IN", te: "te-IN" };

/* ================================================================== */

export function TutorFocusView({
  subjectId,
  lessonId,
  topicId,
}: {
  subjectId: string;
  lessonId: string;
  topicId: string;
}) {
  const { subject, lesson, topic } = useMemo(
    () => findLessonAndTopic(subjectId, lessonId, topicId),
    [subjectId, lessonId, topicId],
  );
  const backHref = `/student/syllabus/${subjectId}/${lessonId}/${topicId}`;

  if (!subject || !lesson || !topic) {
    return (
      <NeoSurface className="grid min-h-[60vh] place-items-center p-6">
        <NeoCard className="max-w-md text-center">
          <TutorAvatar mood="thinking" lang="en" size={160} className="mx-auto" />
          <p className="reading-text mt-4 font-bold">{UI.notFound.en}</p>
          <Link href="/student/syllabus" className="neo-btn mt-4">
            <ArrowLeft className="size-4" aria-hidden /> {UI.back.en}
          </Link>
        </NeoCard>
      </NeoSurface>
    );
  }
  return <FocusLesson subject={subject} lesson={lesson} topic={topic} backHref={backHref} />;
}

function FocusLesson({
  subject,
  lesson,
  topic,
  backHref,
}: {
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
  backHref: string;
}) {
  const lessonId = lesson.id;
  const langOptions = langOptionsFor(subject);
  const defaultLang: L = langOptions[0];
  const [prefs, setPrefsState] = useState<Prefs>({ lang: defaultLang, scaleIdx: 1, dyslexia: false });
  useEffect(() => {
    // Client-only read so server and first client render match.
    const stored = readPrefs(defaultLang);
    setPrefsState({ ...stored, lang: langOptions.includes(stored.lang) ? stored.lang : defaultLang });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultLang]);
  const setPrefs = (patch: Partial<Prefs>) =>
    setPrefsState((p) => {
      const next = { ...p, ...patch };
      writeStored(PREFS_KEY, JSON.stringify(next));
      return next;
    });
  const lang = prefs.lang;

  const media = PREGENERATED_VIDEO_REGISTRY[topic.id];
  const transcript = VIDEO_TRANSCRIPTS[topic.id];

  // Topics without a hand-made video get an animated lesson drawn from a scene script that the local
  // model authored (and cached) for this topic and language.
  const { state: sceneState, generate: generateScenes } = useScenePlan(
    { subjectId: subject.id, lessonId, topicId: topic.id, lang },
    { enabled: !media, auto: true },
  );
  const plan: ScenePlan | null = sceneState.status === "ready" ? sceneState.plan : null;

  const cues = useMemo<VideoCue[]>(
    () => transcript?.cues ?? (plan ? plan.scenes.map(sceneToCue) : buildCues(topic, lang, media ? media.durationSec : null)),
    [transcript, plan, topic, lang, media],
  );
  const stageImage = topic.primaryTextbookImage ?? topic.textbookPages?.[0] ?? subject.textbookCoverImage;

  const [view, setView] = useState<"lesson" | "activity">("lesson");
  const [cueIndex, setCueIndex] = useState(0);
  /** Bumped whenever a scene (re)starts so its pictures animate from the beginning. */
  const [runId, setRunId] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const [backend, setBackend] = useState<NarrationBackend | null>(null);
  const [doubtOpen, setDoubtOpen] = useState(false);
  const [doubtMood, setDoubtMood] = useState<TutorMood | null>(null);

  // The explanation video (made once on the server, shared by every student). When it exists it is
  // what the stage shows; the live, drawn-as-you-go lesson stays one tap away.
  const lessonVideo = useLessonVideo({ subjectId: subject.id, lessonId, topicId: topic.id, lang });
  const [watch, setWatch] = useState<WatchMode>("video");
  const [videoPlaying, setVideoPlaying] = useState(false);
  const lessonVideoRef = useRef<HTMLVideoElement | null>(null);
  const readyVideo = lessonVideo.state.status === "ready" ? lessonVideo.state : null;
  const showVideo = !media && !!readyVideo && watch === "video";

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const narratorRef = useRef<Narrator | null>(null);
  const handleRef = useRef<SpeakHandle | null>(null);
  const cueRef = useRef(0);
  const playingRef = useRef(false);
  const narrationDoneRef = useRef(false);

  // (Re)create the narrator whenever the language changes.
  useEffect(() => {
    let alive = true;
    const narrator = new Narrator(lang);
    narratorRef.current = narrator;
    void narrator.init().then((b) => alive && setBackend(b));
    return () => {
      alive = false;
      handleRef.current?.cancel();
      narrator.stopAll();
    };
  }, [lang]);

  const stopAll = useCallback(() => {
    playingRef.current = false;
    setPlaying(false);
    handleRef.current?.cancel();
    handleRef.current = null;
    videoRef.current?.pause();
  }, []);

  // Language switch restarts the lesson from the current scene, silently.
  useEffect(() => {
    stopAll();
  }, [lang, stopAll]);

  // The picture lesson arriving replaces the stand-in cues: start again from its first scene.
  const planKey = plan ? `${plan.topicId}:${plan.lang}:${plan.generatedAt ?? ""}` : "";
  useEffect(() => {
    if (!planKey) return;
    stopAll();
    cueRef.current = 0;
    setCueIndex(0);
    setFinished(false);
  }, [planKey, stopAll]);

  const finish = useCallback(() => {
    playingRef.current = false;
    setPlaying(false);
    setFinished(true);
    videoRef.current?.pause();
  }, []);

  const playCue = useCallback(
    function play(index: number) {
      const cue = cues[index];
      const narrator = narratorRef.current;
      if (!cue || !narrator) return;
      handleRef.current?.cancel();
      cueRef.current = index;
      setCueIndex(index);
      setRunId((r) => r + 1);
      setFinished(false);
      narrationDoneRef.current = false;
      playingRef.current = true;
      setPlaying(true);

      const video = videoRef.current;
      if (video) {
        if (Math.abs(video.currentTime - cue.start) > 0.4 || video.currentTime >= cue.end - 0.1) {
          video.currentTime = cue.start;
        }
        void video.play().catch(() => undefined);
      }

      const handle = narrator.speak(cue.text[lang]);
      handleRef.current = handle;
      void handle.done.then((result) => {
        if (result === "cancelled" || handleRef.current !== handle || !playingRef.current) return;
        narrationDoneRef.current = true;
        const v = videoRef.current;
        // Advance now if there is no video or the scene's pictures are already done;
        // otherwise `onTimeUpdate` advances when the video reaches the scene end.
        if (!v || v.ended || v.paused || v.currentTime >= cue.end - 0.15) {
          if (index + 1 < cues.length) play(index + 1);
          else finish();
        }
      });
    },
    [cues, lang, finish],
  );

  const onTimeUpdate = useCallback(() => {
    const v = videoRef.current;
    const cue = cues[cueRef.current];
    if (!v || !cue || !playingRef.current) return;
    if (v.currentTime >= cue.end - 0.05) {
      if (narrationDoneRef.current) {
        if (cueRef.current + 1 < cues.length) playCue(cueRef.current + 1);
        else finish();
      } else {
        // Hold on the scene's last frame until the tutor finishes talking.
        v.pause();
      }
    }
  }, [cues, playCue, finish]);

  /** Pauses the narrator and the explanation video (the stage is about to change or lose focus). */
  const stopEverything = () => {
    stopAll();
    lessonVideoRef.current?.pause();
  };

  const togglePlay = () => {
    if (showVideo) {
      const v = lessonVideoRef.current;
      if (!v) return;
      if (v.paused) {
        stopAll();
        void v.play().catch(() => undefined);
      } else v.pause();
      return;
    }
    if (playing) stopAll();
    else playCue(finished ? 0 : cueRef.current);
  };

  // Stop narration when leaving the page.
  useEffect(() => () => handleRef.current?.cancel(), []);

  const mood: TutorMood = doubtMood ?? (playing ? "speaking" : finished ? "cheering" : "idle");
  const currentCue = cues[cueIndex];
  const scale = SCALES[prefs.scaleIdx];
  const subjectName = loc(subject.name, lang);
  const topicTitle = loc(topic.title, lang);

  return (
    <NeoSurface
      className={`min-h-screen px-3 pb-28 pt-4 sm:px-6 ${prefs.dyslexia ? "dyslexia-friendly" : ""}`}
      style={
        {
          "--reading-scale": scale,
          fontFamily: "var(--font-reading), var(--font-telugu-reading), var(--font-deva-reading), system-ui, sans-serif",
        } as React.CSSProperties
      }
    >
      {/* ---------- top bar: back + title + reading controls ---------- */}
      <header className="mx-auto flex max-w-6xl flex-wrap items-center gap-3">
        <Link href={backHref} className="neo-btn" aria-label={UI.back[lang]}>
          <ArrowLeft className="size-5" aria-hidden />
          <span className="hidden sm:inline">{UI.back[lang]}</span>
        </Link>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-neo-ink-soft">
            Class {subject.classGrade} · {subjectName}
          </p>
          <h1 lang={lang} className="truncate text-xl font-extrabold sm:text-2xl">
            {topicTitle}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <NeoSegmented
            label="Language"
            value={lang}
            onChange={(v) => setPrefs({ lang: v })}
            options={langOptions.map((l) => ({ value: l, label: LANG_LABEL[l], lang: l }))}
          />
          <NeoIconButton
            label={UI.smaller[lang]}
            disabled={prefs.scaleIdx === 0}
            onClick={() => setPrefs({ scaleIdx: prefs.scaleIdx - 1 })}
          >
            <span className="text-sm font-extrabold">A-</span>
          </NeoIconButton>
          <NeoIconButton
            label={UI.bigger[lang]}
            disabled={prefs.scaleIdx === SCALES.length - 1}
            onClick={() => setPrefs({ scaleIdx: prefs.scaleIdx + 1 })}
          >
            <span className="text-lg font-extrabold">A+</span>
          </NeoIconButton>
          <NeoIconButton
            label={UI.dyslexia[lang]}
            aria-pressed={prefs.dyslexia}
            onClick={() => setPrefs({ dyslexia: !prefs.dyslexia })}
          >
            <Type className="size-5" aria-hidden />
          </NeoIconButton>
        </div>
      </header>

      {view === "activity" ? (
        <main className="mx-auto mt-6 max-w-4xl">
          <ActivityDeck
            subject={subject}
            topic={topic}
            lang={lang}
            lessonSteps={transcript ? transcript.cues.map((c) => c.title[lang]) : undefined}
          />
        </main>
      ) : (
        <main className="mx-auto mt-6 grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          {/* ---------- stage ---------- */}
          <NeoCard className="!p-3 sm:!p-4" aria-label={topicTitle}>
            {!media && !plan && !showVideo && (
              <SceneLessonBanner state={sceneState} lang={lang} onMake={() => void generateScenes()} />
            )}
            {!media && (
              <LessonVideoBar
                state={lessonVideo.state}
                lang={lang}
                watch={watch}
                onWatch={(mode) => {
                  if (mode === "live") lessonVideoRef.current?.pause();
                  else stopAll();
                  setWatch(mode);
                }}
                onMake={() => void lessonVideo.make()}
                target={{ subjectId: subject.id, lessonId, topicId: topic.id, lang, title: topicTitle }}
              />
            )}
            <div className="relative overflow-hidden rounded-[18px] bg-[#fff8e7]">
              {showVideo && readyVideo ? (
                <video
                  key={readyVideo.mp4}
                  ref={lessonVideoRef}
                  src={readyVideo.mp4}
                  poster={readyVideo.poster ?? undefined}
                  controls
                  playsInline
                  preload="metadata"
                  controlsList="nodownload noremoteplayback"
                  disablePictureInPicture
                  onContextMenu={(e) => e.preventDefault()}
                  onPlay={() => {
                    stopAll();
                    setVideoPlaying(true);
                  }}
                  onPause={() => setVideoPlaying(false)}
                  onEnded={() => setVideoPlaying(false)}
                  aria-label={topicTitle}
                  className="aspect-video w-full bg-black"
                />
              ) : media ? (
                <>
                  <video
                    ref={videoRef}
                    src={media.mediaUrl}
                    poster={media.thumbnailUrl}
                    muted
                    playsInline
                    preload="auto"
                    controlsList="nodownload noplaybackrate noremoteplayback"
                    disablePictureInPicture
                    onContextMenu={(e) => e.preventDefault()}
                    onTimeUpdate={onTimeUpdate}
                    onEnded={() => {
                      if (narrationDoneRef.current) finish();
                    }}
                    className="aspect-video w-full"
                  />
                  {transcript?.avatarSlot && (
                    // The pre-rendered video has a static "teacher avatar" box here;
                    // paint the live, animated tutor over it.
                    <div
                      className="absolute grid place-items-center rounded-[14px] bg-[#e9eef6]/95 shadow-inner"
                      style={{
                        left: `${transcript.avatarSlot.left}%`,
                        top: `${transcript.avatarSlot.top}%`,
                        width: `${transcript.avatarSlot.width}%`,
                        height: `${transcript.avatarSlot.height}%`,
                      }}
                      aria-hidden
                    >
                      <TutorAvatar mood={mood} lang={lang} size={150} className="w-[85%] [&_figcaption]:hidden [&_svg]:h-auto [&_svg]:w-full" />
                    </div>
                  )}
                </>
              ) : plan ? (
                <SceneStage
                  plan={plan}
                  index={Math.min(cueIndex, plan.scenes.length - 1)}
                  runId={runId}
                  playing={playing}
                  finished={finished}
                  mood={mood}
                  header={`Class ${subject.classGrade} • ${subjectName} • ${loc(lesson.title, lang)}`}
                />
              ) : stageImage ? (
                <figure className="relative aspect-video w-full">
                  {/* Textbook page as the visual when no explanation video exists for this topic. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={stageImage}
                    alt={`${UI.textbook[lang]}: ${topicTitle}`}
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    className={`h-full w-full object-contain transition-transform duration-[8000ms] ease-linear ${playing ? "scale-110" : "scale-100"}`}
                  />
                  <figcaption className="absolute left-3 top-3">
                    <NeoChip tone="butter">
                      <BookOpen className="size-4" aria-hidden /> {UI.textbook[lang]}
                    </NeoChip>
                  </figcaption>
                </figure>
              ) : (
                <div className="grid aspect-video place-items-center">
                  <Sparkles className="size-16 text-neo-lavender-ink" aria-hidden />
                </div>
              )}
            </div>

            {/* live caption synced with narration (the video has its captions drawn in) */}
            {!showVideo && (
              <NeoInset className="mt-4 min-h-24" aria-live="polite">
                <p lang={lang} className="reading-text font-semibold">
                  {currentCue?.text[lang]}
                </p>
              </NeoInset>
            )}
            {backend === "captions" && (
              <p className="mt-2 text-sm font-bold text-neo-peach-ink">{UI.captionsOnly[lang]}</p>
            )}
            {plan && plan.source === "llm" && (
              <p className="mt-2 text-sm font-semibold text-neo-ink-soft">{UI.aiMade[lang]}</p>
            )}
          </NeoCard>

          {/* ---------- tutor + transcript ---------- */}
          <aside className="space-y-6">
            {/* The picture lesson draws its own avatar inside the frame, like the sample video. */}
            {!plan && (
              <NeoCard className="grid place-items-center">
                <TutorAvatar mood={mood} lang={lang} size={210} />
              </NeoCard>
            )}
            <NeoCard size="sm">
              <ol className="space-y-2">
                {cues.map((cue, i) => (
                  <li key={`${lang}-${i}`}>
                    <button
                      type="button"
                      lang={lang}
                      aria-current={i === cueIndex ? "step" : undefined}
                      onClick={() => {
                        lessonVideoRef.current?.pause();
                        setWatch("live");
                        playCue(i);
                      }}
                      className={`w-full rounded-xl px-3 py-2 text-left text-sm font-bold transition-shadow focus-visible:outline-3 focus-visible:outline-neo-sky-ink ${
                        i === cueIndex ? "neo-inset-sm !rounded-xl text-neo-ink" : "text-neo-ink-soft hover:text-neo-ink"
                      }`}
                    >
                      <span className="mr-2 tabular-nums">{i + 1}.</span>
                      {cue.title[lang]}
                    </button>
                  </li>
                ))}
              </ol>
            </NeoCard>
          </aside>
        </main>
      )}

      {/* ---------- the four primary controls ---------- */}
      <nav
        aria-label="Lesson controls"
        className="fixed inset-x-0 bottom-0 z-20 border-t border-white/60 bg-neo-bg/95 px-3 py-3 backdrop-blur"
      >
        <div className="mx-auto flex max-w-3xl items-center justify-center gap-3 sm:gap-5">
          {view === "lesson" ? (
            <NeoButton
              size="lg"
              tone={(showVideo ? videoPlaying : playing) ? "peach" : "mint"}
              aria-pressed={showVideo ? videoPlaying : playing}
              icon={(showVideo ? videoPlaying : playing) ? <Pause className="size-6" aria-hidden /> : <Play className="size-6" aria-hidden />}
              onClick={togglePlay}
            >
              <span className="hidden sm:inline">{(showVideo ? videoPlaying : playing) ? UI.pause[lang] : UI.play[lang]}</span>
            </NeoButton>
          ) : (
            <NeoButton size="lg" icon={<BookOpen className="size-6" aria-hidden />} onClick={() => setView("lesson")}>
              <span className="hidden sm:inline">{UI.lesson[lang]}</span>
            </NeoButton>
          )}
          <NeoButton
            size="lg"
            tone="lavender"
            icon={<MessageCircleQuestion className="size-6" aria-hidden />}
            onClick={() => {
              stopEverything();
              setDoubtOpen(true);
            }}
          >
            <span className="hidden sm:inline">{UI.ask[lang]}</span>
          </NeoButton>
          {view === "lesson" && (
            <NeoButton
              size="lg"
              tone="sky"
              icon={<Sparkles className="size-6" aria-hidden />}
              onClick={() => {
                stopEverything();
                setView("activity");
              }}
            >
              <span className="hidden sm:inline">{UI.next[lang]}</span>
            </NeoButton>
          )}
        </div>
      </nav>

      {doubtOpen && (
        <DoubtPanel
          subject={subject}
          lesson={lesson}
          topic={topic}
          lang={lang}
          getNarrator={() => narratorRef.current}
          onMood={setDoubtMood}
          onClose={() => {
            setDoubtOpen(false);
            setDoubtMood(null);
          }}
        />
      )}
    </NeoSurface>
  );
}

/* ================================================================== */

/** Status strip above the stage while a topic's picture lesson is being prepared or cannot be made yet. */
function SceneLessonBanner({ state, lang, onMake }: { state: ScenePlanState; lang: L; onMake: () => void }) {
  if (state.status === "loading") return null;
  if (state.status === "generating") {
    return (
      <div role="status" className="neo-inset mb-3 flex items-center gap-3 p-3">
        <TutorAvatar mood="thinking" lang={lang} size={64} className="shrink-0 [&_figcaption]:hidden" />
        <p className="min-w-0 flex-1 font-bold">{UI.preparing[lang]}</p>
        <LoaderCircle className="size-5 shrink-0 animate-spin" aria-hidden />
      </div>
    );
  }
  let message: string | null = null;
  if (state.status === "unavailable") {
    message =
      state.reason === "signed-out"
        ? UI.signIn[lang]
        : state.reason === "model-missing"
          ? UI.modelMissing[lang]
          : state.reason === "llm-offline"
            ? UI.needsAi[lang]
            : UI.failed[lang];
  } else if (state.status === "missing") {
    // When the model is ready the page starts drawing by itself, so there is nothing to say yet.
    message = !state.ai || !state.ai.online ? UI.needsAi[lang] : !state.ai.modelReady ? UI.modelMissing[lang] : null;
  }
  if (!message) return null;
  return (
    <div role="status" className="neo-inset mb-3 flex flex-wrap items-center gap-3 p-3">
      <p className="min-w-[12rem] flex-1 font-bold">{message}</p>
      <NeoButton tone="mint" icon={<ImagePlay className="size-5" aria-hidden />} onClick={onMake}>
        {state.status === "unavailable" ? UI.retry[lang] : UI.makeLesson[lang]}
      </NeoButton>
    </div>
  );
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function getRecognition(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function DoubtPanel({
  subject,
  lesson,
  topic,
  lang,
  getNarrator,
  onMood,
  onClose,
}: {
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
  lang: L;
  /** Read inside event handlers only: the narrator lives in a ref. */
  getNarrator: () => Narrator | null;
  onMood: (m: TutorMood | null) => void;
  onClose: () => void;
}) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<RagAskResponse | null>(null);
  const [status, setStatus] = useState<"idle" | "listening" | "thinking" | "error">("idle");
  const [visual, setVisual] = useState<{ status: "idle" | "loading" | "error" | "ready"; plan?: ScenePlan }>({ status: "idle" });
  const speakRef = useRef<SpeakHandle | null>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const Recognition = useMemo(() => getRecognition(), []);

  useEffect(() => {
    dialogRef.current?.querySelector<HTMLTextAreaElement>("textarea")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      speakRef.current?.cancel();
      recRef.current?.stop();
    };
  }, [onClose]);

  const ask = async () => {
    const q = question.trim();
    if (!q) return;
    speakRef.current?.cancel();
    setStatus("thinking");
    onMood("thinking");
    setAnswer(null);
    setVisual({ status: "idle" });
    try {
      const res = await fetch("/api/rag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "ask",
          question: q,
          subjectId: subject.id,
          lessonId: lesson.id,
          topicId: topic.id,
          classGrade: subject.classGrade,
          teachingLanguage: lang,
          language: lang === "te" ? "te" : "en",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as RagAskResponse;
      setAnswer(data);
      setStatus("idle");
      const narrator = getNarrator();
      if (narrator) {
        onMood("speaking");
        const handle = narrator.speak(data.answer);
        speakRef.current = handle;
        void handle.done.then((r) => r === "ended" && onMood("cheering"));
      } else {
        onMood("cheering");
      }
    } catch {
      setStatus("error");
      onMood(null);
    }
  };

  /** Turns the text answer into a short animated explanation with pictures. */
  const showMe = async () => {
    if (!answer) return;
    speakRef.current?.cancel();
    setVisual({ status: "loading" });
    onMood("thinking");
    try {
      const res = await fetch("/api/scenes/doubt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          answer: answer.answer,
          lang: (answer.teachingLanguage as L | undefined) ?? lang,
          classGrade: subject.classGrade,
          subjectName: subject.name.en,
          topicTitle: topic.title.en,
        }),
      });
      const data = (await res.json()) as { status?: string; plan?: ScenePlan };
      if (!res.ok || data.status !== "ready" || !data.plan) throw new Error(String(res.status));
      setVisual({ status: "ready", plan: data.plan });
    } catch {
      setVisual({ status: "error" });
      onMood(null);
    }
  };

  const listen = () => {
    if (!Recognition) return;
    const rec = new Recognition();
    rec.lang = SPEECH_TAG[lang];
    rec.interimResults = false;
    rec.onresult = (e) => setQuestion(e.results[0]?.[0]?.transcript ?? "");
    rec.onend = () => {
      setStatus("idle");
      onMood(null);
    };
    rec.onerror = rec.onend;
    recRef.current = rec;
    setStatus("listening");
    onMood("listening");
    rec.start();
  };

  const sources = answer?.localTutor?.sources?.filter((s) => s.page || s.source) ?? [];

  return (
    <div className="fixed inset-0 z-30 grid place-items-end bg-[#1f2a3d]/30 p-3 sm:place-items-center" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="doubt-title"
        onClick={(e) => e.stopPropagation()}
        className="neo-raised max-h-[88vh] w-full max-w-2xl overflow-y-auto p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id="doubt-title" className="text-xl font-extrabold">
            {UI.askTitle[lang]}
          </h2>
          <NeoIconButton label={UI.close[lang]} onClick={onClose}>
            <X className="size-5" aria-hidden />
          </NeoIconButton>
        </div>
        <form
          className="mt-4"
          onSubmit={(e) => {
            e.preventDefault();
            void ask();
          }}
        >
          <textarea
            lang={lang}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength={1000}
            rows={3}
            placeholder={UI.askPlaceholder[lang]}
            aria-label={UI.askPlaceholder[lang]}
            className="neo-inset reading-text w-full resize-none p-4 outline-none focus-visible:outline-3 focus-visible:outline-neo-sky-ink"
          />
          <div className="mt-3 flex flex-wrap gap-3">
            <NeoButton
              type="submit"
              tone="mint"
              disabled={!question.trim() || status === "thinking"}
              icon={<Send className="size-5" aria-hidden />}
            >
              {UI.send[lang]}
            </NeoButton>
            {Recognition && (
              <NeoButton
                aria-pressed={status === "listening"}
                icon={<Mic className="size-5" aria-hidden />}
                onClick={listen}
                disabled={status === "listening"}
              >
                {UI.speakQ[lang]}
              </NeoButton>
            )}
          </div>
        </form>

        {status === "thinking" && (
          <div className="mt-5 flex items-center gap-3" role="status">
            <TutorAvatar mood="thinking" lang={lang} size={72} className="[&_figcaption]:hidden" />
            <p className="font-bold text-neo-ink-soft">…</p>
          </div>
        )}
        {status === "error" && (
          <p role="alert" className="mt-5 font-bold text-neo-peach-ink">
            {UI.error[lang]}
          </p>
        )}
        {answer && (
          <div className="mt-5">
            {visual.status === "ready" && visual.plan && (
              <MiniScenePlayer
                plan={visual.plan}
                getNarrator={getNarrator}
                header={`Class ${subject.classGrade} • ${subject.name[lang === "hi" ? "hi" : lang] ?? subject.name.en} • ${topic.title[lang] ?? topic.title.en}`}
                onMood={onMood}
              />
            )}
            <NeoInset className={visual.status === "ready" ? "mt-4" : undefined}>
              <p lang={answer.teachingLanguage ?? lang} className="reading-text whitespace-pre-line">
                {answer.answer}
              </p>
            </NeoInset>
            {visual.status === "idle" && answer.localTutor?.mode !== "safety" && (
              <div className="mt-4">
                <NeoButton tone="sky" icon={<ImagePlay className="size-5" aria-hidden />} onClick={() => void showMe()}>
                  {UI.showMe[lang]}
                </NeoButton>
              </div>
            )}
            {visual.status === "loading" && (
              <div className="mt-4 flex items-center gap-3" role="status">
                <LoaderCircle className="size-5 animate-spin" aria-hidden />
                <p className="font-bold text-neo-ink-soft">{UI.drawing[lang]}</p>
              </div>
            )}
            {visual.status === "error" && (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <p role="alert" className="font-bold text-neo-peach-ink">
                  {UI.failed[lang]}
                </p>
                <NeoButton onClick={() => void showMe()}>{UI.retry[lang]}</NeoButton>
              </div>
            )}
            {sources.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                <span className="font-bold text-neo-ink-soft">{UI.fromBook[lang]}:</span>
                {sources.slice(0, 3).map((s, i) => (
                  <NeoChip key={i} tone="butter">
                    {s.source.replace(/^curriculum:/, "").replace(/\.pdf$/i, "").split("/").pop()}
                    {s.page ? ` · ${UI.page[lang]} ${s.page}` : ""}
                  </NeoChip>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
