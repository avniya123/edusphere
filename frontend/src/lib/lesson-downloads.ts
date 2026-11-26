"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { TeachingLanguage } from "@/types";
import type { ScenePlan } from "@/lib/scene-script/types";

/**
 * Offline copies of the lessons the AI tutor explains.
 *
 * "Download" on a topic fetches the tutor's animated lesson for it (asking the local model to write it
 * first if nobody has opened that topic yet) and keeps it in the app's own Cache Storage. The tutor
 * reads it from there when the server can't be reached. It never goes to the device's Downloads
 * folder, so it can't be shared or copied out.
 */

const CACHE = "edusphere-tutor-lessons-v1";
/** The mp4 explanation videos live in their own store so the lesson list above stays plain JSON. */
const VIDEO_CACHE = "edusphere-tutor-videos-v1";

export interface SavedLessonMeta {
  subjectId: string;
  lessonId: string;
  topicId: string;
  lang: TeachingLanguage;
  title: string;
  savedAt: number;
  /** Present when the explanation video was saved with the lesson. */
  video?: { durationSec: number; bytes: number };
}
interface SavedLesson extends SavedLessonMeta {
  plan: ScenePlan;
}
export interface LessonTarget {
  subjectId: string;
  lessonId: string;
  topicId: string;
  lang: TeachingLanguage;
  title: string;
}

const keyUrl = (topicId: string, lang: TeachingLanguage) => `/__offline/tutor-lesson/${lang}/${encodeURIComponent(topicId)}`;
const videoUrl = (topicId: string, lang: TeachingLanguage, kind: "mp4" | "jpg" | "vtt") =>
  `/__offline/tutor-video/${lang}/${encodeURIComponent(topicId)}.${kind}`;
const supported = () => typeof window !== "undefined" && "caches" in window;

const listeners = new Set<() => void>();
const changed = () => refresh();

export async function readSavedLesson(topicId: string, lang: TeachingLanguage): Promise<ScenePlan | null> {
  if (!supported()) return null;
  try {
    const hit = await (await caches.open(CACHE)).match(keyUrl(topicId, lang));
    return hit ? ((await hit.json()) as SavedLesson).plan : null;
  } catch {
    return null;
  }
}

export type LessonFailure = "ai-offline" | "network" | "unsupported" | "failed";

/** Saves the tutor's lesson for a topic. Resolves to null on success, or why it could not. */
export async function saveLesson(target: LessonTarget): Promise<LessonFailure | null> {
  if (!supported()) return "unsupported";
  const { subjectId, lessonId, topicId, lang } = target;
  try {
    let plan: ScenePlan | undefined;
    const got = await fetch(`/api/scenes?topicId=${encodeURIComponent(topicId)}&lang=${lang}`, { cache: "no-store" });
    const gd = (await got.json()) as { status?: string; plan?: ScenePlan };
    if (gd.status === "ready" && gd.plan) plan = gd.plan;
    if (!plan) {
      const made = await fetch("/api/scenes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subjectId, lessonId, topicId, lang }),
      });
      const md = (await made.json()) as { status?: string; plan?: ScenePlan; reason?: string };
      if (made.ok && md.status === "ready" && md.plan) plan = md.plan;
      else return md.reason === "llm-offline" || md.reason === "model-missing" ? "ai-offline" : "failed";
    }
    const video = await saveVideoIfReady(topicId, lang);
    const record: SavedLesson = { subjectId, lessonId, topicId, lang, title: target.title, savedAt: Date.now(), plan, ...(video ? { video } : {}) };
    await (await caches.open(CACHE)).put(keyUrl(topicId, lang), Response.json(record));
    changed();
    return null;
  } catch {
    return "network";
  }
}

/** Keeps the explanation video too when the server already has one (this never starts a render). */
async function saveVideoIfReady(topicId: string, lang: TeachingLanguage): Promise<{ durationSec: number; bytes: number } | null> {
  try {
    const res = await fetch(`/api/lesson-videos?topicId=${encodeURIComponent(topicId)}&lang=${lang}`, { cache: "no-store" });
    const d = (await res.json()) as { state?: string; durationSec?: number; bytes?: number; urls?: { mp4: string; poster: string; captions: string } };
    if (d.state !== "ready" || !d.urls) return null;
    const cache = await caches.open(VIDEO_CACHE);
    const pairs: ["mp4" | "jpg" | "vtt", string][] = [["mp4", d.urls.mp4], ["jpg", d.urls.poster], ["vtt", d.urls.captions]];
    for (const [kind, url] of pairs) {
      const file = await fetch(url);
      if (!file.ok) {
        if (kind === "mp4") return null; // a poster or captions file that is missing is not worth failing for
        continue;
      }
      await cache.put(videoUrl(topicId, lang, kind), file);
    }
    return { durationSec: d.durationSec ?? 0, bytes: d.bytes ?? 0 };
  } catch {
    return null;
  }
}

export interface OfflineVideo {
  mp4: string;
  poster: string | null;
  captions: string | null;
  /** Call when the player goes away: the URLs are object URLs. */
  release: () => void;
}

/** The saved explanation video as playable object URLs, or null when it was not saved. */
export async function readSavedVideo(topicId: string, lang: TeachingLanguage): Promise<OfflineVideo | null> {
  if (!supported()) return null;
  try {
    const cache = await caches.open(VIDEO_CACHE);
    const mp4 = await cache.match(videoUrl(topicId, lang, "mp4"));
    if (!mp4) return null;
    const urls: string[] = [URL.createObjectURL(await mp4.blob())];
    const extra = async (kind: "jpg" | "vtt") => {
      const hit = await cache.match(videoUrl(topicId, lang, kind));
      if (!hit) return null;
      const u = URL.createObjectURL(await hit.blob());
      urls.push(u);
      return u;
    };
    return { mp4: urls[0], poster: await extra("jpg"), captions: await extra("vtt"), release: () => urls.forEach((u) => URL.revokeObjectURL(u)) };
  } catch {
    return null;
  }
}

export async function removeSavedLesson(topicId: string, lang: TeachingLanguage): Promise<void> {
  if (!supported()) return;
  try {
    await (await caches.open(CACHE)).delete(keyUrl(topicId, lang));
    const videos = await caches.open(VIDEO_CACHE);
    await Promise.all((["mp4", "jpg", "vtt"] as const).map((k) => videos.delete(videoUrl(topicId, lang, k))));
  } catch {
    // nothing to remove
  }
  changed();
}

async function listSaved(): Promise<SavedLessonMeta[]> {
  if (!supported()) return [];
  try {
    const cache = await caches.open(CACHE);
    const out: SavedLessonMeta[] = [];
    for (const req of await cache.keys()) {
      const hit = await cache.match(req);
      if (!hit) continue;
      const { plan: _plan, ...meta } = (await hit.json()) as SavedLesson;
      void _plan;
      out.push(meta);
    }
    return out.sort((a, b) => b.savedAt - a.savedAt);
  } catch {
    return [];
  }
}

let snapshot: SavedLessonMeta[] | null = null;
let loading = false;

function refresh() {
  loading = true;
  void listSaved().then((list) => {
    snapshot = list;
    loading = false;
    listeners.forEach((l) => l());
  });
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

/** The saved lessons (one shared read for every row on the page), kept current when one is added or removed. */
export function useSavedLessons(): SavedLessonMeta[] | null {
  const value = useSyncExternalStore(subscribe, () => snapshot, () => null);
  useEffect(() => {
    if (snapshot === null && !loading) refresh();
  }, []);
  return value;
}
