"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { SceneVisualView } from "@/components/tutor/scenes/visuals";
import "@/components/tutor/scenes/scenes.css";
import { beatCount } from "@/lib/scene-script/beats";
import type { ScenePlan } from "@/lib/scene-script/types";
import type { TeachingLanguage } from "@/types";
import { ClassroomBackdrop } from "./ClassroomBackdrop";
import { PresenterFigure, type PresenterPose } from "./PresenterFigure";

/**
 * Drawing board for the lesson-video renderer (backend/lesson_video). It is not a page for students:
 * the Python worker opens it in headless Chrome and calls `window.__harness.show(view)` to paint one
 * still at a time, then takes a screenshot. Chrome does the text shaping, so Telugu and Hindi are
 * drawn correctly, and the board uses the very same visuals as the live tutor stage.
 *
 * Frame layout (1280 x 720): smart board on the left, teacher on the right, captions under the board.
 */

export const FRAME = { w: 1280, h: 720 };
const BOARD = { x: 24, y: 28, w: 904, h: 519, bezel: 12 };
const SCREEN = { w: BOARD.w - 2 * BOARD.bezel, h: BOARD.h - 2 * BOARD.bezel }; // 880 x 495
const SCALE = SCREEN.w / 1280;
const VISUAL_SCALE = 1.15;
const PRESENTER = { x: 880, y: 60, w: 400, h: 660 };
const CAPTION = { x: 24, y: 574, w: 880, h: 118 };

export type HarnessView =
  | { mode: "idle" }
  | { mode: "board"; plan: ScenePlan; scene: number; beat: number; header: string }
  | { mode: "title"; title: string; subtitle: string; chip: string; lang: TeachingLanguage }
  | { mode: "presenter"; pose: PresenterPose }
  | { mode: "caption"; text: string; lang: TeachingLanguage };

export interface HarnessApi {
  ready: true;
  /** Reveal steps per scene (the single source of truth for pacing the pictures). */
  beats: (plan: ScenePlan) => number[];
  /** Paints `view`, waits for fonts and layout, resolves to the region to capture. */
  show: (view: HarnessView) => Promise<{ x: number; y: number; w: number; h: number }>;
}

declare global {
  interface Window {
    __harness?: HarnessApi;
  }
}

const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

async function settle(): Promise<void> {
  await nextFrame();
  await nextFrame();
  // Telugu/Devanagari glyph subsets are fetched the first time the text is drawn.
  for (let i = 0; i < 4; i++) {
    await document.fonts.ready;
    await nextFrame();
    if (document.fonts.status === "loaded") break;
  }
  await nextFrame();
}

/** Stills have no motion of their own: the encoder cross-fades between them. */
const STILL_CSS = `
html, body { background: transparent !important; margin: 0; overflow: hidden; }
.sc-item, .sc-svg-item, .sc-grow, .sc-draw { transition: none !important; }
.sc-bob, .sc-shake, .sc-correct { animation: none !important; }
nextjs-portal { display: none !important; }
`;

function Board({ plan, scene, beat, header }: { plan: ScenePlan; scene: number; beat: number; header: string }) {
  const sc = plan.scenes[Math.max(0, Math.min(scene, plan.scenes.length - 1))];
  return (
    <div
      style={{
        position: "absolute",
        left: BOARD.x,
        top: BOARD.y,
        width: BOARD.w,
        height: BOARD.h,
        borderRadius: 20,
        background: "linear-gradient(#2b3140,#1b1f2a)",
        boxShadow: "0 16px 30px rgb(40 30 10 / 0.35)",
      }}
    >
      <div style={{ position: "absolute", left: BOARD.bezel, top: BOARD.bezel, width: SCREEN.w, height: SCREEN.h, overflow: "hidden", borderRadius: 8, background: "#fff8e7" }}>
        <div
          className="scene-stage"
          lang={plan.lang}
          style={{ position: "absolute", left: 0, top: 0, width: 1280, height: 720, aspectRatio: "auto", transform: `scale(${SCALE})`, transformOrigin: "0 0", "--st": 1 } as CSSProperties}
        >
          <h2
            className="absolute font-extrabold"
            style={{ left: "2.4cqw", top: "3cqw", right: "34cqw", fontSize: "4.1cqw", lineHeight: 1.2, color: "var(--sc-blue)" }}
          >
            {sc.title}
          </h2>
          <span
            className="absolute font-bold"
            style={{ right: "2.4cqw", top: "3.4cqw", fontSize: "1.8cqw", color: "var(--sc-blue)", background: "var(--sc-blue-soft)", borderRadius: "2cqw", padding: "0.5cqw 1.6cqw", maxWidth: "32cqw", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
          >
            {header}
          </span>
          {/* The visuals are laid out in a slightly smaller box, then enlarged to fill the board. */}
          <div className="absolute" style={{ left: "2.4cqw", top: "12.5cqw", width: `${95.2 / VISUAL_SCALE}cqw`, height: `${41 / VISUAL_SCALE}cqw`, transform: `scale(${VISUAL_SCALE})`, transformOrigin: "0 0" }}>
            <SceneVisualView visual={sc.visual} beat={beat} />
          </div>
        </div>
      </div>
      {/* pen tray */}
      <div style={{ position: "absolute", left: 300, bottom: -6, width: 300, height: 10, borderRadius: 6, background: "#4a5163" }} />
    </div>
  );
}

function TitleCard({ title, subtitle, chip, lang }: { title: string; subtitle: string; chip: string; lang: TeachingLanguage }) {
  return (
    <div
      style={{
        position: "absolute",
        left: BOARD.x,
        top: BOARD.y,
        width: BOARD.w,
        height: BOARD.h,
        borderRadius: 20,
        background: "linear-gradient(#2b3140,#1b1f2a)",
        boxShadow: "0 16px 30px rgb(40 30 10 / 0.35)",
      }}
    >
      <div
        lang={lang}
        style={{
          position: "absolute",
          left: BOARD.bezel,
          top: BOARD.bezel,
          width: SCREEN.w,
          height: SCREEN.h,
          borderRadius: 8,
          overflow: "hidden",
          background: "linear-gradient(135deg,#2b4a9a,#4f6fd1)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
          padding: "0 56px",
          textAlign: "center",
          color: "#fff",
        }}
      >
        <span style={{ fontSize: 22, fontWeight: 800, background: "rgb(255 255 255 / 0.18)", borderRadius: 999, padding: "6px 20px" }}>{chip}</span>
        <div style={{ fontSize: title.length > 40 ? 40 : 52, fontWeight: 800, lineHeight: 1.2 }}>{title}</div>
        <div style={{ fontSize: 24, fontWeight: 600, opacity: 0.92 }}>{subtitle}</div>
        <div style={{ fontSize: 52, letterSpacing: 14 }} aria-hidden>
          📚 ✏️ 🔬
        </div>
      </div>
    </div>
  );
}

function CaptionBar({ text, lang }: { text: string; lang: TeachingLanguage }) {
  const indic = lang !== "en";
  const base = text.length <= 60 ? 36 : text.length <= 110 ? 31 : text.length <= 170 ? 27 : 23;
  return (
    <div
      data-region="caption"
      lang={lang}
      style={{
        position: "absolute",
        left: CAPTION.x,
        top: CAPTION.y,
        width: CAPTION.w,
        height: CAPTION.h,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "6px 28px",
        borderRadius: 22,
        background: "rgb(18 28 66 / 0.86)",
        color: "#fff",
        textAlign: "center",
        fontWeight: 700,
        lineHeight: 1.3,
        fontSize: indic ? Math.round(base * 0.9) : base,
        boxSizing: "border-box",
      }}
    >
      {text}
    </div>
  );
}

export function RenderHarness() {
  const [view, setView] = useState<HarnessView>({ mode: "idle" });

  useEffect(() => {
    window.__harness = {
      ready: true,
      beats: (plan) => plan.scenes.map((sc) => beatCount(sc.visual)),
      show: async (next) => {
        flushSync(() => setView(next));
        await settle();
        if (next.mode === "presenter") return { ...PRESENTER };
        if (next.mode === "caption") return { ...CAPTION };
        return { x: 0, y: 0, w: FRAME.w, h: FRAME.h };
      },
    };
    return () => {
      delete window.__harness;
    };
  }, []);

  const opaque = view.mode === "board" || view.mode === "title";
  return (
    <div style={{ position: "fixed", left: 0, top: 0, width: FRAME.w, height: FRAME.h, overflow: "hidden", background: opaque ? "#fbf3e2" : "transparent" }}>
      <style>{STILL_CSS}</style>
      {opaque && <ClassroomBackdrop />}
      {view.mode === "board" && <Board plan={view.plan} scene={view.scene} beat={view.beat} header={view.header} />}
      {view.mode === "title" && <TitleCard title={view.title} subtitle={view.subtitle} chip={view.chip} lang={view.lang} />}
      {view.mode === "presenter" && (
        <div data-region="presenter" style={{ position: "absolute", left: PRESENTER.x, top: PRESENTER.y, width: PRESENTER.w, height: PRESENTER.h }}>
          <PresenterFigure pose={view.pose} />
        </div>
      )}
      {view.mode === "caption" && <CaptionBar text={view.text} lang={view.lang} />}
    </div>
  );
}
