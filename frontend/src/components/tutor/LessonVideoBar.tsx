"use client";

import { Clapperboard, LoaderCircle, Sparkles } from "lucide-react";
import { NeoButton, NeoProgress, NeoSegmented } from "@/components/neo/Neo";
import { LessonDownloadButton } from "@/components/syllabus/LessonDownloadButton";
import type { LessonTarget } from "@/lib/lesson-downloads";
import type { LessonVideoState } from "@/lib/lesson-video-client";
import type { TeachingLanguage } from "@/types";

export type WatchMode = "video" | "live";

const T = {
  offer: {
    en: "Watch this topic as a video: a teacher explains it at the board, with captions.",
    te: "ఈ అంశాన్ని వీడియోగా చూడండి: టీచర్ బోర్డు దగ్గర క్యాప్షన్లతో వివరిస్తారు.",
    hi: "इस विषय को वीडियो में देखें: शिक्षिका बोर्ड पर कैप्शन के साथ समझाती हैं।",
  },
  make: { en: "Make video lesson", te: "వీడియో పాఠం తయారు చేయి", hi: "वीडियो पाठ बनाओ" },
  waiting: { en: "Waiting for its turn…", te: "తన వంతు కోసం వేచి ఉంది…", hi: "अपनी बारी का इंतज़ार…" },
  making: { en: "Making your video lesson…", te: "మీ వీడియో పాఠం తయారవుతోంది…", hi: "आपका वीडियो पाठ बन रहा है…" },
  firstTime: {
    en: "The first time takes a minute or two. After that it opens instantly for everyone.",
    te: "మొదటిసారి ఒకటి రెండు నిమిషాలు పడుతుంది. ఆ తర్వాత అందరికీ వెంటనే తెరుచుకుంటుంది.",
    hi: "पहली बार में एक-दो मिनट लगते हैं। उसके बाद यह सबके लिए तुरंत खुलता है।",
  },
  failed: { en: "The video could not be made this time.", te: "ఈసారి వీడియో తయారు కాలేదు.", hi: "इस बार वीडियो नहीं बन सका।" },
  retry: { en: "Try again", te: "మళ్ళీ ప్రయత్నించండి", hi: "फिर कोशिश करो" },
  video: { en: "Video lesson", te: "వీడియో పాఠం", hi: "वीडियो पाठ" },
  live: { en: "Live lesson", te: "లైవ్ పాఠం", hi: "लाइव पाठ" },
  show: { en: "Show as", te: "ఇలా చూడండి", hi: "ऐसे देखें" },
  offlineCopy: { en: "Playing the copy saved on this device", te: "ఈ పరికరంలో సేవ్ చేసిన కాపీ ప్లే అవుతోంది", hi: "इस डिवाइस पर सहेजी प्रति चल रही है" },
} as const;

/**
 * The strip above the stage that goes with the explanation video: offers to make it, shows how far it
 * is, and (once it exists) switches between the video and the live lesson and saves it for offline.
 */
export function LessonVideoBar({
  state,
  lang,
  watch,
  onWatch,
  onMake,
  target,
}: {
  state: LessonVideoState;
  lang: TeachingLanguage;
  watch: WatchMode;
  onWatch: (mode: WatchMode) => void;
  onMake: () => void;
  target: LessonTarget;
}) {
  if (state.status === "loading") return null;

  if (state.status === "ready") {
    return (
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <NeoSegmented<WatchMode>
          label={T.show[lang]}
          value={watch}
          onChange={onWatch}
          options={[
            { value: "video", label: T.video[lang], lang },
            { value: "live", label: T.live[lang], lang },
          ]}
        />
        {state.offline ? (
          <span className="text-sm font-bold text-neo-ink-soft">{T.offlineCopy[lang]}</span>
        ) : (
          <LessonDownloadButton target={target} ui={lang} />
        )}
      </div>
    );
  }

  if (state.status === "working") {
    const pct = Math.round(state.progress * 100);
    return (
      <div role="status" className="neo-inset mb-3 space-y-2 p-3">
        <div className="flex items-center gap-3">
          <LoaderCircle className="size-5 shrink-0 animate-spin" aria-hidden />
          <p className="min-w-0 flex-1 font-bold">{state.queued ? T.waiting[lang] : `${T.making[lang]} ${pct}%`}</p>
        </div>
        {!state.queued && <NeoProgress value={pct} label={T.making[lang]} />}
        {state.message && <p className="text-sm font-semibold text-neo-ink-soft">{state.message}</p>}
        <p className="text-sm font-semibold text-neo-ink-soft">{T.firstTime[lang]}</p>
      </div>
    );
  }

  return (
    <div role="status" className="neo-inset mb-3 flex flex-wrap items-center gap-3 p-3">
      <Clapperboard className="size-5 shrink-0 text-neo-lavender-ink" aria-hidden />
      <p className="min-w-[12rem] flex-1 font-bold">
        {state.status === "failed" ? T.failed[lang] : T.offer[lang]}
        {state.status === "failed" && state.message && <span className="mt-1 block text-sm font-semibold text-neo-ink-soft">{state.message}</span>}
      </p>
      <NeoButton tone="mint" icon={<Sparkles className="size-5" aria-hidden />} onClick={onMake}>
        {state.status === "failed" ? T.retry[lang] : T.make[lang]}
      </NeoButton>
    </div>
  );
}
