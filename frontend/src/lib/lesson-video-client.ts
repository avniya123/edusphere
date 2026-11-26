"use client";

import { useCallback, useEffect, useState } from "react";
import { readSavedVideo, type OfflineVideo } from "@/lib/lesson-downloads";
import type { TeachingLanguage } from "@/types";

export type LessonVideoState =
  | { status: "loading" }
  /** No video has been made for this topic and language yet. */
  | { status: "missing" }
  | { status: "working"; queued: boolean; progress: number; message: string }
  | { status: "failed"; message: string }
  | { status: "ready"; mp4: string; poster: string | null; captions: string | null; durationSec: number; offline: boolean };

interface Target {
  subjectId: string;
  lessonId: string;
  topicId: string;
  lang: TeachingLanguage;
}

interface ApiState {
  state: "missing" | "queued" | "rendering" | "failed" | "ready";
  progress?: number;
  message?: string;
  durationSec?: number;
  urls?: { mp4: string; poster: string; captions: string };
}

const POLL_MS = 3000;

function fromApi(d: ApiState): LessonVideoState {
  switch (d.state) {
    case "ready":
      return d.urls
        ? { status: "ready", mp4: d.urls.mp4, poster: d.urls.poster, captions: d.urls.captions, durationSec: d.durationSec ?? 0, offline: false }
        : { status: "missing" };
    case "queued":
    case "rendering":
      return { status: "working", queued: d.state === "queued", progress: d.progress ?? 0, message: d.message ?? "" };
    case "failed":
      return { status: "failed", message: d.message ?? "" };
    default:
      return { status: "missing" };
  }
}

/**
 * The explanation video of a topic: finished, being made, or not made yet. Everyone shares one file per
 * topic and language (made once on the server), so this only asks where it is. While it is being made
 * the hook polls; offline it falls back to a copy saved with the Download button.
 */
export function useLessonVideo(target: Target) {
  const { subjectId, lessonId, topicId, lang } = target;
  const key = `${topicId}:${lang}`;
  const [stored, setStored] = useState<{ key: string; state: LessonVideoState } | null>(null);
  // Derived, not stored: switching topic or language shows "loading" without a setState in an effect.
  const state: LessonVideoState = stored && stored.key === key ? stored.state : { status: "loading" };
  const [poll, setPoll] = useState(0);

  useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let offline: OfflineVideo | null = null;

    const load = async () => {
      try {
        const res = await fetch(`/api/lesson-videos?topicId=${encodeURIComponent(topicId)}&lang=${lang}`, { cache: "no-store" });
        if (!res.ok) throw new Error(String(res.status));
        const next = fromApi((await res.json()) as ApiState);
        if (!alive) return;
        setStored({ key, state: next });
        if (next.status === "working") timer = setTimeout(() => void load(), POLL_MS);
      } catch {
        // The server cannot be reached: use the copy saved for offline learning, if any.
        offline = await readSavedVideo(topicId, lang);
        if (!alive) {
          offline?.release();
          return;
        }
        setStored({
          key,
          state: offline
            ? { status: "ready", mp4: offline.mp4, poster: offline.poster, captions: offline.captions, durationSec: 0, offline: true }
            : { status: "missing" },
        });
      }
    };
    void load();
    return () => {
      alive = false;
      if (timer) clearTimeout(timer);
      offline?.release();
    };
  }, [key, topicId, lang, poll]);

  /** Starts making the video (a minute or two the first time; later students just get the file). */
  const make = useCallback(async () => {
    setStored({ key, state: { status: "working", queued: true, progress: 0, message: "" } });
    try {
      const res = await fetch("/api/lesson-videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subjectId, lessonId, topicId, lang }),
      });
      const data = (await res.json()) as ApiState & { error?: string };
      if (!res.ok && data.state !== "failed") {
        setStored({ key, state: { status: "failed", message: data.error ?? `Request failed (${res.status}).` } });
        return;
      }
      setStored({ key, state: fromApi(data) });
      setPoll((n) => n + 1); // restart polling
    } catch {
      setStored({ key, state: { status: "failed", message: "The server could not be reached." } });
    }
  }, [key, subjectId, lessonId, topicId, lang]);

  return { state, make };
}
