"use client";

import Link from "next/link";
import { useRef } from "react";
import { BookMarked, BookOpen, ListTree, X } from "lucide-react";
import { useModalFocus } from "@/lib/use-modal-focus";
import { tr } from "@/lib/student-ui-strings";
import type { TeachingLanguage } from "@/types";

/** The popup after clicking a book: read it chapter by chapter, or open the whole book. */
export function BookOpenDialog({
  title,
  chaptersHref,
  canReadFull,
  uiLang,
  onReadFull,
  onClose,
}: {
  title: string;
  chaptersHref: string;
  canReadFull: boolean;
  uiLang: TeachingLanguage;
  onReadFull: () => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useModalFocus(ref, onClose);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-neo-ink/40 p-4 backdrop-blur-[2px]" onClick={onClose}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-dialog-title"
        onClick={(e) => e.stopPropagation()}
        className="neo-raised w-full max-w-lg p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-extrabold text-[#2563eb]">
              <BookMarked className="size-4" aria-hidden />
              {title}
            </p>
            <h2 id="book-dialog-title" className="mt-1 text-2xl font-extrabold text-neo-ink">
              {tr("bookChoose", uiLang)}
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label={tr("tutorClose", uiLang)} className="neo-icon-btn size-11 shrink-0">
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Link
            href={chaptersHref}
            className="group flex flex-col items-center gap-3 rounded-3xl bg-linear-to-br from-[#e2d9ff] to-[#f3eeff] p-6 text-center shadow-(--neo-shadow-sm) transition-transform hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neo-sky-ink"
          >
            <span className="grid size-16 place-items-center rounded-full bg-white text-[#6d4fd8] shadow-(--neo-shadow-sm)">
              <ListTree className="size-8" aria-hidden />
            </span>
            <span className="text-lg font-extrabold text-neo-ink">{tr("chapterWise", uiLang)}</span>
            <span className="text-sm font-semibold text-neo-ink-soft">{tr("chapterWiseHint", uiLang)}</span>
          </Link>

          {canReadFull && (
            <button
              type="button"
              onClick={onReadFull}
              className="group flex flex-col items-center gap-3 rounded-3xl bg-linear-to-br from-[#c9e3ff] to-[#eaf4ff] p-6 text-center shadow-(--neo-shadow-sm) transition-transform hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-neo-sky-ink"
            >
              <span className="grid size-16 place-items-center rounded-full bg-white text-[#2563eb] shadow-(--neo-shadow-sm)">
                <BookOpen className="size-8" aria-hidden />
              </span>
              <span className="text-lg font-extrabold text-neo-ink">{tr("fullBook", uiLang)}</span>
              <span className="text-sm font-semibold text-neo-ink-soft">{tr("fullBookHint", uiLang)}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
