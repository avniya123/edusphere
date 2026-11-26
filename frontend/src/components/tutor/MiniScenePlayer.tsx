"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { NeoIconButton, NeoInset } from "@/components/neo/Neo";
import type { ScenePlan } from "@/lib/scene-script/types";
import { estimateSpeechMs, type Narrator, type SpeakHandle } from "@/lib/tutor-narration";
import { SceneStage } from "./scenes/SceneStage";
import type { TutorMood } from "./TutorAvatar";

const LABELS = {
  replay: { en: "Watch again", hi: "फिर से देखो", te: "మళ్ళీ చూడండి" },
  pause: { en: "Pause", hi: "रोको", te: "ఆపు" },
  play: { en: "Play", hi: "चलाओ", te: "ప్లే" },
  next: { en: "Next picture", hi: "अगली तस्वीर", te: "తదుపరి చిత్రం" },
} as const;

function waitHandle(ms: number): SpeakHandle {
  let cancel = () => {};
  const done = new Promise<"ended" | "cancelled">((resolve) => {
    const id = setTimeout(() => resolve("ended"), ms);
    cancel = () => {
      clearTimeout(id);
      resolve("cancelled");
    };
  });
  return { done, cancel };
}

/**
 * Plays a short scene plan (the "show me with pictures" answer to a doubt): the animated stage plus
 * Vidya's narration, scene after scene, with replay / pause / skip. Starts on its own.
 */
export function MiniScenePlayer({
  plan,
  getNarrator,
  header,
  onMood,
}: {
  plan: ScenePlan;
  /** The narrator lives in a ref in the parent, so it is read when a scene starts, never during render. */
  getNarrator: () => Narrator | null;
  header: string;
  onMood?: (m: TutorMood | null) => void;
}) {
  const [index, setIndex] = useState(0);
  const [runId, setRunId] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const handleRef = useRef<SpeakHandle | null>(null);
  const playingRef = useRef(false);
  const lang = plan.lang;

  const stop = useCallback(() => {
    playingRef.current = false;
    setPlaying(false);
    handleRef.current?.cancel();
    handleRef.current = null;
  }, []);

  const playScene = useCallback(
    function play(i: number) {
      const scene = plan.scenes[i];
      if (!scene) return;
      handleRef.current?.cancel();
      playingRef.current = true;
      setIndex(i);
      setRunId((r) => r + 1);
      setPlaying(true);
      setFinished(false);
      onMood?.("speaking");
      const narrator = getNarrator();
      const handle = narrator ? narrator.speak(scene.narration) : waitHandle(estimateSpeechMs(scene.narration, lang));
      handleRef.current = handle;
      void handle.done.then((result) => {
        if (result === "cancelled" || handleRef.current !== handle || !playingRef.current) return;
        if (i + 1 < plan.scenes.length) {
          play(i + 1);
        } else {
          playingRef.current = false;
          setPlaying(false);
          setFinished(true);
          onMood?.("cheering");
        }
      });
    },
    [plan, getNarrator, lang, onMood],
  );

  useEffect(() => {
    playScene(0);
    return () => {
      playingRef.current = false;
      handleRef.current?.cancel();
    };
  }, [playScene]);

  const scene = plan.scenes[Math.min(index, plan.scenes.length - 1)];
  const mood: TutorMood = playing ? "speaking" : finished ? "cheering" : "idle";

  return (
    <div className="mt-4">
      <div className="overflow-hidden rounded-[18px]">
        <SceneStage plan={plan} index={index} runId={runId} playing={playing} finished={finished} mood={mood} header={header} />
      </div>
      <NeoInset className="mt-3" aria-live="polite">
        <p lang={lang} className="reading-text font-semibold">
          {scene.narration}
        </p>
      </NeoInset>
      <div className="mt-3 flex items-center justify-center gap-3">
        <NeoIconButton label={LABELS.replay[lang]} onClick={() => playScene(0)}>
          <RotateCcw className="size-5" aria-hidden />
        </NeoIconButton>
        <NeoIconButton
          label={playing ? LABELS.pause[lang] : LABELS.play[lang]}
          aria-pressed={playing}
          onClick={() => (playing ? stop() : playScene(finished ? 0 : index))}
        >
          {playing ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
        </NeoIconButton>
        <NeoIconButton
          label={LABELS.next[lang]}
          disabled={index >= plan.scenes.length - 1}
          onClick={() => {
            stop();
            playScene(index + 1);
          }}
        >
          <SkipForward className="size-5" aria-hidden />
        </NeoIconButton>
      </div>
    </div>
  );
}
