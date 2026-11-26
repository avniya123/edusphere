"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { beatCount } from "@/lib/scene-script/beats";
import type { Scene, ScenePlan } from "@/lib/scene-script/types";
import { estimateSpeechMs } from "@/lib/tutor-narration";
import type { TeachingLanguage } from "@/types";
import { TutorAvatar, type TutorMood } from "../TutorAvatar";
import { SceneVisualView } from "./visuals";
import "./scenes.css";

/**
 * The "video frame": header band, scene title, one animated visual and the live tutor avatar,
 * laid out like the sample explanation video. There is no <video>: the frame is drawn from the
 * scene script, and its pictures are revealed beat by beat while Vidya narrates.
 */

function StageBody({
  scene,
  header,
  lang,
  mood,
  playing,
  revealAll,
  position,
  count,
}: {
  scene: Scene;
  header: string;
  lang: TeachingLanguage;
  mood: TutorMood;
  playing: boolean;
  revealAll: boolean;
  position: number;
  count: number;
}) {
  const total = beatCount(scene.visual);
  // This component is remounted per (scene, run), so the initial value is the whole reveal state:
  // a scene that starts playing begins at its first item; one opened while paused is shown complete.
  const [beat, setBeat] = useState(() => (playing ? Math.min(1, total) : total));
  const durationMs = estimateSpeechMs(scene.narration, lang, 0.92);

  useEffect(() => {
    if (!playing || beat >= total) return;
    const stepMs = Math.max(450, (durationMs * 0.85) / total);
    const id = setTimeout(() => setBeat((b) => Math.min(total, b + 1)), stepMs);
    return () => clearTimeout(id);
  }, [playing, beat, total, durationMs]);

  const shown = revealAll ? total : beat;

  return (
    <div
      className="scene-stage"
      lang={lang}
      role="group"
      aria-label={scene.title}
      style={{ "--st": "min(var(--reading-scale, 1), 1.25)" } as CSSProperties}
    >
      <div
        className="absolute inset-x-0 top-0 flex items-center font-bold text-white"
        style={{ height: "7cqw", background: "var(--sc-blue)", paddingLeft: "2.4cqw", fontSize: "2.5cqw" }}
      >
        {header}
      </div>

      <h2
        className="absolute font-extrabold"
        style={{ left: "2.4cqw", top: "9cqw", right: "29cqw", fontSize: "calc(3.9cqw * var(--st, 1))", lineHeight: 1.2, color: "var(--sc-blue)" }}
      >
        {scene.title}
      </h2>

      <div className="absolute" style={{ left: "2.4cqw", top: "16cqw", width: "68cqw", bottom: "3.4cqw" }}>
        <SceneVisualView visual={scene.visual} beat={shown} />
      </div>

      <div
        className="absolute flex flex-col items-center justify-center"
        style={{
          right: "2cqw",
          top: "9cqw",
          bottom: "3.4cqw",
          width: "24.5cqw",
          background: "var(--sc-blue-soft)",
          border: "0.3cqw solid #8fa8e6",
          borderRadius: "2cqw",
          gap: "1cqw",
        }}
        aria-hidden
      >
        <TutorAvatar mood={mood} lang={lang} size={150} className="w-[78%] [&_figcaption]:hidden [&_svg]:h-auto [&_svg]:w-full" />
        <span className="font-extrabold" style={{ fontSize: "2.4cqw", color: "var(--sc-blue)" }}>
          Vidya
        </span>
      </div>

      <div className="absolute flex items-center" style={{ left: "2.4cqw", bottom: "1.2cqw", gap: "0.6cqw" }} aria-hidden>
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            style={{
              height: "0.9cqw",
              width: i === position ? "3cqw" : "0.9cqw",
              borderRadius: "1cqw",
              background: i === position ? "var(--sc-orange)" : i < position ? "var(--sc-blue)" : "#c7d3f2",
              transition: "width 0.3s ease",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function SceneStage({
  plan,
  index,
  runId,
  playing,
  finished,
  mood,
  header,
}: {
  plan: ScenePlan;
  index: number;
  /** Incremented each time a scene (re)starts playing so its pictures animate from the beginning. */
  runId: number;
  playing: boolean;
  finished: boolean;
  mood: TutorMood;
  header: string;
}) {
  const scene = plan.scenes[Math.min(index, plan.scenes.length - 1)];
  return (
    <StageBody
      key={`${scene.id}:${runId}`}
      scene={scene}
      header={header}
      lang={plan.lang}
      mood={mood}
      playing={playing}
      revealAll={finished}
      position={Math.min(index, plan.scenes.length - 1)}
      count={plan.scenes.length}
    />
  );
}
