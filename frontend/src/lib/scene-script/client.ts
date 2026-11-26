"use client";

import { useCallback, useEffect, useState } from "react";
import { readSavedLesson } from "@/lib/lesson-downloads";
import type { TeachingLanguage } from "@/types";
import type { ScenePlan } from "./types";

export interface AiStatus {
  online: boolean;
  modelReady: boolean;
  model: string;
}

export type ScenePlanState =
  | { status: "loading" }
  | { status: "ready"; plan: ScenePlan }
  /** No lesson saved yet. `ai` says whether the local model could make one now. */
  | { status: "missing"; ai: AiStatus | null }
  | { status: "generating" }
  | { status: "unavailable"; message: string; reason?: string };

interface Target {
  subjectId: string;
  lessonId: string;
  topicId: string;
  lang: TeachingLanguage;
}

/**
 * Loads the animated lesson for a topic (cached on the server) and can ask the local model to
 * author it. `auto` starts authoring as soon as the server reports that no lesson exists and the
 * model is ready, so a child opening a new topic simply sees "Vidya is preparing your lesson".
 */
export function useScenePlan(target: Target, { enabled, auto }: { enabled: boolean; auto: boolean }) {
  const key = `${target.topicId}:${target.lang}`;
  const [stored, setStored] = useState<{ key: string; state: ScenePlanState } | null>(null);
  // Derived, not stored: switching topic or language shows "loading" without a setState in an effect.
  const state: ScenePlanState = stored && stored.key === key ? stored.state : { status: "loading" };

  const { subjectId, lessonId, topicId, lang } = target;

  const generate = useCallback(async () => {
    setStored({ key, state: { status: "generating" } });
    try {
      const res = await fetch("/api/scenes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subjectId, lessonId, topicId, lang }),
      });
      const data = (await res.json()) as { status?: string; plan?: ScenePlan; message?: string; reason?: string; error?: string };
      if (res.ok && data.status === "ready" && data.plan) {
        setStored({ key, state: { status: "ready", plan: data.plan } });
      } else {
        setStored({
          key,
          state: {
            status: "unavailable",
            reason: data.reason ?? (res.status === 401 ? "signed-out" : undefined),
            message: data.message ?? data.error ?? `Request failed (${res.status}).`,
          },
        });
      }
    } catch {
      setStored({ key, state: { status: "unavailable", reason: "llm-offline", message: "The server could not be reached." } });
    }
  }, [key, subjectId, lessonId, topicId, lang]);

  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    void (async () => {
      try {
        const res = await fetch(`/api/scenes?topicId=${encodeURIComponent(topicId)}&lang=${lang}`, { cache: "no-store" });
        const data = (await res.json()) as { status?: string; plan?: ScenePlan; ai?: AiStatus };
        if (!alive) return;
        if (data.status === "ready" && data.plan) {
          setStored({ key, state: { status: "ready", plan: data.plan } });
        } else {
          // not on the server yet: a copy saved with the Download button still counts
          const offline = await readSavedLesson(topicId, lang);
          if (!alive) return;
          if (offline) {
            setStored({ key, state: { status: "ready", plan: offline } });
            return;
          }
          setStored({ key, state: { status: "missing", ai: data.ai ?? null } });
          if (auto && data.ai?.online && data.ai.modelReady) void generate();
        }
      } catch {
        // server unreachable (offline): use the saved lesson if there is one
        const offline = await readSavedLesson(topicId, lang);
        if (alive) setStored({ key, state: offline ? { status: "ready", plan: offline } : { status: "missing", ai: null } });
      }
    })();
    return () => {
      alive = false;
    };
  }, [enabled, auto, key, topicId, lang, generate]);

  return { state: enabled ? state : ({ status: "missing", ai: null } as ScenePlanState), generate };
}
