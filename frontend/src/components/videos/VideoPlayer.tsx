"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { AlertCircle, Film, Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { gradients } from "@/components/library/BookCover";
import { formatClock } from "@/data/videos";
import { useLanguage } from "@/lib/language";
import { useFullscreen } from "@/lib/use-fullscreen";
import { buildCatalogVideoAsset } from "@/lib/video-pipeline";
import {
  canResume,
  PLAYBACK_SPEEDS,
  saveVideoProgress,
  setVideoPrefs,
  useVideoPrefs,
} from "@/lib/video-progress";
import type { Language, VideoItem, VideoProgress } from "@/types";
import { PlayerControls } from "./PlayerControls";

const SAVE_EVERY_MS = 4000;
const COMPLETE_AT = 0.95;
const noopSubscribe = () => () => {};

/**
 * Interactive multi-scene animated player used when a catalog item does not yet have
 * an external MP4/WebM file — genuine playback with Play/Pause, Seek, Speed, Captions, and watch progress.
 */
function AnimatedLessonPlayer({
  video,
  studentId,
  saved,
}: {
  video: VideoItem;
  studentId: string;
  saved: VideoProgress | undefined;
}) {
  const { lang } = useLanguage();
  const prefs = useVideoPrefs();
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fullscreen = useFullscreen(frameRef);
  const asset = useMemo(() => buildCatalogVideoAsset(video, lang), [video, lang]);
  const [from, to] = gradients[video.tone];

  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(() =>
    saved && !saved.completed && saved.position >= 5 ? saved.position : 0,
  );
  const lastSaveRef = useRef(0);

  const duration = Math.max(20, asset.durationSec);
  const currentSceneIdx = useMemo(() => {
    const idx = asset.scenes.findIndex(
      (s, i) =>
        (time >= s.startSec && time < s.endSec) ||
        (i === asset.scenes.length - 1 && time >= s.startSec),
    );
    return idx >= 0 ? idx : 0;
  }, [asset.scenes, time]);
  const currentScene = asset.scenes[currentSceneIdx] ?? asset.scenes[0];

  const persistProgress = useCallback(
    (curTime: number, completed = false) => {
      if (curTime < 1 && !completed) return;
      saveVideoProgress(studentId, video.id, {
        position: curTime,
        duration,
        completed,
      });
      lastSaveRef.current = Date.now();
    },
    [studentId, video.id, duration],
  );

  useEffect(() => {
    if (!playing) return;
    let lastTick = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = ((now - lastTick) / 1000) * prefs.speed;
      lastTick = now;
      setTime((prev) => {
        const next = prev + dt;
        if (next >= duration * COMPLETE_AT && prev < duration * COMPLETE_AT) {
          persistProgress(next, true);
        } else if (Date.now() - lastSaveRef.current > SAVE_EVERY_MS) {
          persistProgress(next, false);
        }
        if (next >= duration) {
          setPlaying(false);
          return duration;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, prefs.speed, duration, persistProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 720;
    const h = 405;
    canvas.width = w;
    canvas.height = h;

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, from);
    grad.addColorStop(1, to);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Animated orbit rings representing concept progression
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.8);
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 2;
    for (let r = 0; r < 3; r++) {
      ctx.beginPath();
      ctx.arc(170, 200, 56 + r * 30 + pulse * 6, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(15, 23, 42, 0.35)";
    ctx.beginPath();
    ctx.arc(170, 200, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 18px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`Scene ${currentSceneIdx + 1}/${asset.scenes.length}`, 170, 206);
    ctx.textAlign = "left";

    // Right synchronized educational storyboard card
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.beginPath();
    ctx.roundRect(290, 54, w - 320, h - 108, 18);
    ctx.fill();

    ctx.fillStyle = "#4338ca";
    ctx.font = "800 13px system-ui, sans-serif";
    ctx.fillText(currentScene?.conceptLabel.slice(0, 42) ?? video.title.en, 314, 90);

    ctx.fillStyle = "#1e293b";
    ctx.font = "600 15px system-ui, sans-serif";
    const words = (currentScene?.caption ?? "").split(" ");
    let line = "";
    let ly = 130;
    for (const wItem of words) {
      const test = line ? `${line} ${wItem}` : wItem;
      if (ctx.measureText(test).width > w - 368) {
        ctx.fillText(line, 314, ly);
        line = wItem;
        ly += 24;
        if (ly > h - 90) break;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 314, ly);

    ctx.fillStyle = "#e0e7ff";
    ctx.beginPath();
    ctx.roundRect(314, h - 94, w - 368, 26, 8);
    ctx.fill();
    ctx.fillStyle = "#312e81";
    ctx.font = "700 11px system-ui, sans-serif";
    ctx.fillText(asset.sourceInfo.slice(0, 54), 326, h - 77);
  }, [time, currentSceneIdx, currentScene, asset, video.title.en, from, to]);

  const cycleSpeed = () => {
    const i = PLAYBACK_SPEEDS.findIndex((s) => s === prefs.speed);
    setVideoPrefs({ speed: PLAYBACK_SPEEDS[(i + 1) % PLAYBACK_SPEEDS.length] });
  };

  return (
    <div
      ref={frameRef}
      className={`flex flex-col overflow-hidden bg-slate-950 ${
        fullscreen.active ? "h-full" : "rounded-2xl border border-line shadow-card"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-4 py-2 text-xs text-white/90">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Sparkles className="size-3.5 text-amber-300" aria-hidden />
          {asset.assetKind === "generated-video"
            ? "Generated WebM Video"
            : `Interactive ${asset.scenes.length}-Scene Lesson Animation`}
        </span>
        <span className="text-[11px] text-white/65">{asset.licenseInfo}</span>
      </div>

      <div className={`relative bg-black ${fullscreen.active ? "min-h-0 flex-1" : "aspect-video"}`}>
        <canvas
          ref={canvasRef}
          onClick={() => setPlaying((p) => !p)}
          className="size-full cursor-pointer object-contain"
        />

        {!playing && (
          <button
            type="button"
            onClick={() => {
              if (time >= duration) setTime(0);
              setPlaying(true);
            }}
            aria-label="Play animated lesson"
            className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-primary shadow-lg transition-transform hover:scale-105"
          >
            {time >= duration ? (
              <RotateCcw className="size-8" aria-hidden />
            ) : (
              <Play className="size-9" fill="currentColor" aria-hidden />
            )}
          </button>
        )}

        {prefs.captions !== "off" && currentScene && (
          <div className="absolute inset-x-6 bottom-3 rounded-xl bg-black/80 px-4 py-2 text-center text-xs font-semibold text-white">
            {currentScene.caption}
          </div>
        )}
      </div>

      <PlayerControls
        playing={playing}
        time={time}
        duration={duration}
        volume={prefs.volume}
        muted={prefs.muted}
        speed={prefs.speed}
        captions={prefs.captions}
        captionLangs={[lang]}
        pip={{ supported: false, active: false }}
        fullscreen={{ supported: fullscreen.supported, active: fullscreen.active }}
        onTogglePlay={() => {
          if (time >= duration) setTime(0);
          setPlaying((p) => !p);
        }}
        onSeek={(sec) => {
          setTime(sec);
          persistProgress(sec, sec >= duration * COMPLETE_AT);
        }}
        onVolume={(v) => setVideoPrefs({ volume: v, muted: v === 0 })}
        onToggleMute={() => setVideoPrefs({ muted: !prefs.muted })}
        onCycleSpeed={cycleSpeed}
        onCycleCaptions={() => setVideoPrefs({ captions: prefs.captions === "off" ? lang : "off" })}
        onTogglePip={() => {}}
        onToggleFullscreen={fullscreen.toggle}
      />

      <div className="grid grid-cols-2 gap-1.5 border-t border-white/10 bg-slate-900/95 p-3 sm:grid-cols-4">
        {asset.scenes.map((sc, idx) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => {
              setTime(sc.startSec);
              setPlaying(true);
            }}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-left text-[11px] font-semibold transition ${
              idx === currentSceneIdx
                ? "bg-primary text-white"
                : "bg-white/10 text-white/75 hover:bg-white/20"
            }`}
          >
            {idx === currentSceneIdx && playing ? (
              <Pause className="size-3 shrink-0" />
            ) : (
              <Film className="size-3 shrink-0" />
            )}
            <span className="truncate">
              {idx + 1}. {sc.conceptLabel}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Video player: plays verified WebM streams directly with full native controls + resume,
 * or launches the Interactive Multi-Scene Animated Lesson Player when external video isn't attached.
 */
export function VideoPlayer({
  video,
  studentId,
  saved,
}: {
  video: VideoItem;
  studentId: string;
  /** Progress that existed when the page opened (for the Resume offer). */
  saved: VideoProgress | undefined;
}) {
  const { t, lang } = useLanguage();
  const prefs = useVideoPrefs();
  const catalogAsset = useMemo(() => buildCatalogVideoAsset(video, lang), [video, lang]);
  const effectiveSrc = video.media?.src ?? catalogAsset.mediaUrl;
  const captionTracks = useMemo(() => {
    if (video.media?.captions && video.media.captions.length > 0) {
      return video.media.captions;
    }
    if (catalogAsset.captionsVtt) {
      return [
        {
          lang,
          src: `data:text/vtt;charset=utf-8,${encodeURIComponent(catalogAsset.captionsVtt)}`,
        },
      ];
    }
    return [];
  }, [video.media?.captions, catalogAsset.captionsVtt, lang]);

  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastSave = useRef(0);
  const fullscreen = useFullscreen(frameRef);

  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(video.durationSec);
  const [failed, setFailed] = useState(false);
  const [offerDismissed, setOfferDismissed] = useState(false);
  const [pipActive, setPipActive] = useState(false);

  const pipSupported = useSyncExternalStore(
    noopSubscribe,
    () => typeof document !== "undefined" && document.pictureInPictureEnabled === true,
    () => false,
  );

  const captionLangs: Language[] = captionTracks.map((c) => c.lang);
  const activeCaptions: Language | "off" =
    prefs.captions !== "off" && captionLangs.includes(prefs.captions) ? prefs.captions : "off";

  const persist = useCallback(
    (completed = false) => {
      const el = videoRef.current;
      if (!el || !Number.isFinite(el.duration) || el.duration <= 0) return;
      if (el.currentTime < 1 && !completed) return;
      saveVideoProgress(studentId, video.id, {
        position: el.currentTime,
        duration: el.duration,
        completed,
      });
      lastSave.current = Date.now();
    },
    [studentId, video.id],
  );

  useLayoutEffect(() => {
    const el = videoRef.current;
    const onHide = () => persist();
    window.addEventListener("pagehide", onHide);
    return () => {
      window.removeEventListener("pagehide", onHide);
      persist();
      el?.pause();
    };
  }, [persist]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const enter = () => setPipActive(true);
    const leave = () => setPipActive(false);
    el.addEventListener("enterpictureinpicture", enter);
    el.addEventListener("leavepictureinpicture", leave);
    return () => {
      el.removeEventListener("enterpictureinpicture", enter);
      el.removeEventListener("leavepictureinpicture", leave);
    };
  }, [effectiveSrc]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.volume = prefs.volume;
    el.muted = prefs.muted;
    el.playbackRate = prefs.speed;
  }, [prefs.volume, prefs.muted, prefs.speed, effectiveSrc]);

  const applyCaptions = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    for (const track of Array.from(el.textTracks)) {
      track.mode = track.language === activeCaptions ? "showing" : "disabled";
    }
  }, [activeCaptions]);

  useEffect(() => {
    applyCaptions();
  }, [applyCaptions]);

  const togglePlay = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) void el.play().catch(() => setFailed(true));
    else el.pause();
  }, []);

  const seek = useCallback((seconds: number) => {
    const el = videoRef.current;
    if (el) el.currentTime = seconds;
    setTime(seconds);
  }, []);

  const resumeFromSaved = () => {
    if (saved) seek(saved.position);
    setOfferDismissed(true);
    togglePlay();
  };
  const startOver = () => {
    seek(0);
    setOfferDismissed(true);
    togglePlay();
  };

  const cycleSpeed = () => {
    const i = PLAYBACK_SPEEDS.findIndex((s) => s === prefs.speed);
    setVideoPrefs({ speed: PLAYBACK_SPEEDS[(i + 1) % PLAYBACK_SPEEDS.length] });
  };

  const cycleCaptions = () => {
    const order: (Language | "off")[] = ["off", ...captionLangs];
    const i = order.indexOf(activeCaptions);
    setVideoPrefs({ captions: order[(i + 1) % order.length] });
  };

  const togglePip = () => {
    const el = videoRef.current;
    if (!el) return;
    if (document.pictureInPictureElement) void document.exitPictureInPicture().catch(() => {});
    else void el.requestPictureInPicture().catch(() => {});
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLVideoElement>) => {
    if (e.key === " " || e.key === "k") {
      e.preventDefault();
      togglePlay();
    } else if (e.key === "ArrowRight") seek(Math.min(duration, time + 5));
    else if (e.key === "ArrowLeft") seek(Math.max(0, time - 5));
  };

  if (!effectiveSrc) {
    return <AnimatedLessonPlayer video={video} studentId={studentId} saved={saved} />;
  }

  const offerResume = canResume(saved) && !offerDismissed && !playing;

  return (
    <div
      ref={frameRef}
      className={`flex flex-col overflow-hidden bg-black ${
        fullscreen.active ? "h-full" : "rounded-2xl border border-line shadow-card"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-4 py-2 text-xs text-white/90">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Film className="size-3.5 text-teal-300" aria-hidden />
          {catalogAsset.sourceInfo}
        </span>
        <span className="text-[11px] text-white/65">{catalogAsset.licenseInfo}</span>
      </div>

      <div className={`relative bg-black ${fullscreen.active ? "min-h-0 flex-1" : "aspect-video"}`}>
        <video
          ref={videoRef}
          key={effectiveSrc}
          className="size-full bg-black object-contain"
          src={effectiveSrc}
          poster={catalogAsset.thumbnailUrl}
          preload="metadata"
          playsInline
          tabIndex={0}
          aria-label={video.title.en}
          onClick={togglePlay}
          onKeyDown={onKeyDown}
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDuration(d);
            applyCaptions();
          }}
          onPlay={() => {
            setPlaying(true);
            setOfferDismissed(true);
            setFailed(false);
          }}
          onPause={() => {
            setPlaying(false);
            persist();
          }}
          onTimeUpdate={(e) => {
            const el = e.currentTarget;
            setTime(el.currentTime);
            const reachedEnd =
              Number.isFinite(el.duration) &&
              el.duration > 0 &&
              el.currentTime / el.duration >= COMPLETE_AT &&
              !el.paused &&
              !el.seeking;
            if (reachedEnd) persist(true);
            else if (!el.paused && Date.now() - lastSave.current > SAVE_EVERY_MS) persist();
          }}
          onEnded={() => {
            setPlaying(false);
            persist(true);
          }}
          onError={() => setFailed(true)}
        >
          {captionTracks.map((c) => (
            <track
              key={c.lang}
              kind="subtitles"
              src={c.src}
              srcLang={c.lang}
              label={c.lang === "en" ? "English" : "తెలుగు"}
            />
          ))}
        </video>

        {!playing && !failed && !offerResume && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={t("vid.ctl.play")}
            className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-primary shadow-lg transition-transform hover:scale-105"
          >
            <Play className="size-9" fill="currentColor" aria-hidden />
          </button>
        )}

        {offerResume && saved && (
          <div className="absolute inset-0 grid place-items-center bg-black/60 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-card p-5 text-center text-foreground">
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={resumeFromSaved}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90"
                >
                  <Play className="size-4" fill="currentColor" aria-hidden />
                  {t("vid.resumeFrom")} {formatClock(saved.position)}
                </button>
                <button
                  type="button"
                  onClick={startOver}
                  className="min-h-11 rounded-full border border-line bg-card px-5 text-sm font-semibold hover:border-primary/50"
                >
                  {t("vid.startOver")}
                </button>
              </div>
            </div>
          </div>
        )}

        {failed && (
          <div role="alert" className="absolute inset-0 grid place-items-center bg-black/75 p-4 text-center text-white">
            <div>
              <AlertCircle className="mx-auto size-8 text-coral" aria-hidden />
              <p className="mt-2 text-sm font-semibold">{t("vid.loadError")}</p>
              <button
                type="button"
                onClick={() => {
                  setFailed(false);
                  videoRef.current?.load();
                }}
                className="mt-3 min-h-11 rounded-full bg-white px-5 text-sm font-semibold text-foreground"
              >
                {t("vid.retry")}
              </button>
            </div>
          </div>
        )}
      </div>

      <PlayerControls
        playing={playing}
        time={time}
        duration={duration}
        volume={prefs.volume}
        muted={prefs.muted}
        speed={prefs.speed}
        captions={activeCaptions}
        captionLangs={captionLangs}
        pip={{ supported: pipSupported, active: pipActive }}
        fullscreen={{ supported: fullscreen.supported, active: fullscreen.active }}
        onTogglePlay={togglePlay}
        onSeek={seek}
        onVolume={(v) => setVideoPrefs({ volume: v, muted: v === 0 })}
        onToggleMute={() => setVideoPrefs({ muted: !prefs.muted })}
        onCycleSpeed={cycleSpeed}
        onCycleCaptions={cycleCaptions}
        onTogglePip={togglePip}
        onToggleFullscreen={fullscreen.toggle}
      />
    </div>
  );
}
