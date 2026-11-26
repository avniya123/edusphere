"use client";

import { useEffect, useRef, useState } from "react";
import { Send, X } from "lucide-react";
import { NeoButton, NeoChip, NeoIconButton, NeoInset } from "@/components/neo/Neo";
import { TutorAvatar, type TutorMood } from "@/components/tutor/TutorAvatar";
import { getSubjectsForClass } from "@/data/telangana-syllabus";
import { useLanguage } from "@/lib/language";
import { useActiveRagStudent } from "@/lib/rag-store";
import { useStudent } from "@/lib/student";
import { loc, tr } from "@/lib/student-ui-strings";
import type { ClassGrade, RagAskResponse } from "@/types/rag";

const FOCUSABLE = "button:not([disabled]), textarea:not([disabled]), [href], input:not([disabled]), select:not([disabled])";

/**
 * The "Need Help? Ask Tutor!" drawer: a side panel where a student asks any textbook doubt from
 * anywhere in the portal. It calls the same local tutor (`/api/rag` -> FAISS retrieval, then the
 * local LLM) as the lesson page, optionally narrowed to one subject. Pictures and voice live in
 * the Focus Tutor, which needs a topic.
 */
export function TutorDrawer({ onClose }: { onClose: () => void }) {
  const { lang, uiLang } = useLanguage();
  const { student: ragStudent } = useActiveRagStudent();
  const demoStudent = useStudent();
  const grade = (ragStudent?.classGrade ?? demoStudent.grade ?? 6) as ClassGrade;
  const { subjects } = getSubjectsForClass(grade);

  const [question, setQuestion] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [status, setStatus] = useState<"idle" | "thinking" | "error">("idle");
  const [answer, setAnswer] = useState<RagAskResponse | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Focus the question box, keep Tab inside the panel, close on Escape, and hand focus back to
  // whatever opened the drawer.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLTextAreaElement>("textarea")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes = [...panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      abortRef.current?.abort();
      opener?.focus?.();
    };
  }, [onClose]);

  const ask = async () => {
    const q = question.trim();
    if (!q || status === "thinking") return;
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setStatus("thinking");
    setAnswer(null);
    try {
      const res = await fetch("/api/rag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({
          action: "ask",
          question: q,
          classGrade: grade,
          subjectId: subjectId || undefined,
          teachingLanguage: uiLang,
          language: lang,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setAnswer((await res.json()) as RagAskResponse);
      setStatus("idle");
    } catch {
      if (!ctrl.signal.aborted) setStatus("error");
    }
  };

  const mood: TutorMood = status === "thinking" ? "thinking" : answer ? "cheering" : "idle";
  const sources = answer?.localTutor?.sources?.filter((s) => s.page || s.source) ?? [];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-neo-ink/30 backdrop-blur-[1px]" onClick={onClose}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tutor-drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col overflow-y-auto bg-neo-bg p-5 shadow-[-12px_0_30px_-10px_var(--neo-dark)] sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <TutorAvatar mood={mood} lang={uiLang} size={76} className="[&_figcaption]:hidden" />
            <div>
              <h2 id="tutor-drawer-title" className="text-xl font-extrabold text-neo-ink">
                {tr("tutorTitle", uiLang)}
              </h2>
              <p className="text-sm font-semibold text-neo-ink-soft">{tr("tutorIntro", uiLang)}</p>
            </div>
          </div>
          <NeoIconButton label={tr("tutorClose", uiLang)} onClick={onClose} className="size-11 shrink-0">
            <X className="size-5" aria-hidden />
          </NeoIconButton>
        </div>

        <div role="group" aria-label={tr("tutorAllSubjects", uiLang)} className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={subjectId === ""}
            onClick={() => setSubjectId("")}
            className="neo-btn min-h-10 px-4 text-sm"
          >
            {tr("tutorAllSubjects", uiLang)}
          </button>
          {subjects.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={subjectId === s.id}
              onClick={() => setSubjectId(s.id)}
              className="neo-btn min-h-10 px-4 text-sm"
            >
              {loc(s.name, uiLang)}
            </button>
          ))}
        </div>

        <form
          className="mt-4"
          onSubmit={(e) => {
            e.preventDefault();
            void ask();
          }}
        >
          <textarea
            lang={uiLang}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength={1000}
            rows={3}
            placeholder={tr("tutorPlaceholder", uiLang)}
            aria-label={tr("tutorPlaceholder", uiLang)}
            className="neo-inset reading-text w-full resize-none p-4 outline-none focus-visible:outline-3 focus-visible:outline-neo-sky-ink"
          />
          <div className="mt-3">
            <NeoButton
              type="submit"
              tone="mint"
              disabled={!question.trim() || status === "thinking"}
              icon={<Send className="size-5" aria-hidden />}
            >
              {tr("tutorAsk", uiLang)}
            </NeoButton>
          </div>
        </form>

        <div aria-live="polite" className="mt-5">
          {status === "thinking" && <p className="font-bold text-neo-ink-soft">{tr("tutorThinking", uiLang)}</p>}
          {status === "error" && (
            <p role="alert" className="font-bold text-neo-peach-ink">
              {tr("tutorError", uiLang)}
            </p>
          )}
          {answer && (
            <>
              <NeoInset>
                <p lang={answer.teachingLanguage ?? uiLang} className="reading-text whitespace-pre-line">
                  {answer.answer}
                </p>
              </NeoInset>
              {sources.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-bold text-neo-ink-soft">{tr("tutorFromBook", uiLang)}:</span>
                  {sources.slice(0, 3).map((s, i) => (
                    <NeoChip key={i} tone="butter">
                      {s.source.replace(/^curriculum:/, "").replace(/\.pdf$/i, "").split("/").pop()}
                      {s.page ? ` · ${tr("tutorPage", uiLang)} ${s.page}` : ""}
                    </NeoChip>
                  ))}
                </div>
              )}
              <p className="mt-4 text-sm font-semibold text-neo-ink-soft">{tr("tutorFocus", uiLang)}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
