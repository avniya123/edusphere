"use client";

import Link from "next/link";
import { useEffect, useId, useState, type MouseEvent, type ReactNode, type SyntheticEvent } from "react";
import { AlertCircle, BookOpenCheck, Download, Loader2, LockKeyhole, RotateCcw, Trash2, X } from "lucide-react";
import { useLanguage } from "@/lib/language";
import type { TranslationKey } from "@/lib/i18n";
import { bytesToMb, fillTemplate } from "@/lib/secure-offline/eligibility";
import { type BookStatus, type OfflineErrorCode, useSecureBook } from "@/lib/secure-offline/manager";
import { useSession } from "@/lib/session";
import type { Book } from "@/types";

const errorKey: Record<OfflineErrorCode, TranslationKey> = {
  "signed-out": "secure.err.signed-out",
  offline: "secure.err.offline",
  "lease-expired": "secure.err.lease-expired",
  "storage-full": "secure.err.storage-full",
  "storage-unavailable": "secure.err.storage-unavailable",
  "not-available": "secure.err.not-available",
  network: "secure.err.network",
  tampered: "secure.err.tampered",
};

const focusRing =
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Keeps clicks inside the control from reaching a clickable card or dialog behind it. */
function stop(e: SyntheticEvent) {
  e.stopPropagation();
}

/**
 * "Download for Offline (In-App)" control for books with a secure offline edition.
 *
 * Pages are fetched, encrypted with a non-extractable AES-GCM key and kept in the app's
 * IndexedDB sandbox (see `src/lib/secure-offline/manager.ts`). Nothing is ever offered to
 * the browser's Downloads folder, the share sheet or the gallery.
 */
export function SecureOfflineButton({ book, compact = false }: { book: Book; compact?: boolean }) {
  const { lang, t } = useLanguage();
  const session = useSession();
  const { status: rawStatus, download, remove, cancel } = useSecureBook(book.id);
  // Set while a download call is in flight but has not reported progress yet
  // (device key, manifest and storage checks run before the first page arrives).
  const [starting, setStarting] = useState(false);
  const [armed, setArmed] = useState(false);
  const [needsSignIn, setNeedsSignIn] = useState(false);
  const helpId = useId();

  useEffect(() => {
    if (!armed) return;
    const timer = setTimeout(() => setArmed(false), 3500);
    return () => clearTimeout(timer);
  }, [armed]);

  // Identity: always the SERVER session's user id (it equals the session token's userId),
  // never the demo student profile, or ensureDevice would wipe the store on a mismatch.
  // A cached user is only trusted once the server confirmed it (or is unreachable).
  const sessionUserId =
    session.status === "signed-in" && session.identityChecked ? session.user.id : null;
  const sessionReady =
    session.status === "signed-out" || (session.status === "signed-in" && session.identityChecked);
  const title = book.title[lang];

  // Never reveal (or offer to remove) a stored copy that belongs to someone else: until
  // the store is reconciled for this user, another child's book looks "not downloaded".
  const status: BookStatus =
    (rawStatus.status === "ready" || rawStatus.status === "partial") && rawStatus.userId !== sessionUserId
      ? sessionReady
        ? { status: "absent" }
        : { status: "unknown" }
      : rawStatus;

  const start = async (e: MouseEvent, { fresh = false } = {}) => {
    e.stopPropagation();
    if (!sessionReady || starting) return;
    if (!sessionUserId) {
      setNeedsSignIn(true);
      return;
    }
    setNeedsSignIn(false);
    setStarting(true);
    try {
      if (fresh) await remove();
      await download(sessionUserId);
    } finally {
      setStarting(false);
    }
  };

  const onRemove = (e: MouseEvent) => {
    e.stopPropagation();
    if (!armed) {
      setArmed(true);
      return;
    }
    setArmed(false);
    void remove();
  };

  const height = compact ? "min-h-11 px-4 text-sm" : "min-h-12 px-5 text-sm sm:text-base";
  const solid = (fill: string, width = "w-full") =>
    `inline-flex ${width} items-center justify-center gap-2 rounded-full font-bold text-white shadow-sm transition-colors ${fill} ${focusRing} ${height}`;
  const primary = solid("bg-primary hover:bg-primary/90");
  const primaryAuto = solid("bg-primary hover:bg-primary/90", "w-auto");
  const secondary = `inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-line bg-card px-3.5 text-xs font-semibold text-muted transition-colors hover:border-primary/50 hover:text-foreground ${focusRing}`;
  const removeCls = armed
    ? `inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-[#b4232f] px-3.5 text-xs font-semibold text-white hover:bg-[#9c1d28] ${focusRing}`
    : `inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-line bg-card px-3.5 text-xs font-semibold text-muted transition-colors hover:border-coral hover:text-[#9c2f2f] ${focusRing}`;

  const helper = (
    <p className={`flex items-start gap-1.5 text-muted ${compact ? "text-[11px] leading-snug" : "text-xs"}`}>
      <LockKeyhole className="mt-px size-3.5 shrink-0" aria-hidden />
      {t("secure.helper")}
    </p>
  );

  const removeButton = (
    <button type="button" onClick={onRemove} className={removeCls} aria-label={armed ? `${t("secure.confirmRemove")}: ${title}` : `${t("secure.remove")}: ${title}`}>
      <Trash2 className="size-3.5" aria-hidden />
      {armed ? t("secure.confirmRemove") : t("secure.remove")}
    </button>
  );

  let body: ReactNode;

  if (status.status === "downloading") {
    const pct = status.total > 0 ? Math.round((status.done / status.total) * 100) : 0;
    body = (
      <div className="space-y-2">
        <div
          role="progressbar"
          aria-label={`${t("secure.progressLabel")}: ${title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          className="h-3 overflow-hidden rounded-full bg-primary-soft"
        >
          <div className="h-full rounded-full bg-primary transition-[width] duration-200" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p aria-live="polite" className="flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Loader2 className="size-3.5 animate-spin" aria-hidden />
            {fillTemplate(t("secure.progress"), { done: status.done, total: status.total, pct })}
          </p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              cancel();
            }}
            className={secondary}
          >
            <X className="size-3.5" aria-hidden />
            {t("secure.cancel")}
          </button>
        </div>
      </div>
    );
  } else if (starting) {
    body = (
      <button type="button" disabled aria-busy="true" className={`${primary} cursor-wait opacity-80`}>
        <Loader2 className="size-4 animate-spin" aria-hidden />
        <span aria-live="polite">{t("secure.preparing")}</span>
      </button>
    );
  } else if (status.status === "ready") {
    body = (
      <div className="space-y-2">
        <Link
          href={`/student/offline/books/${encodeURIComponent(book.id)}`}
          onClick={stop}
          className={solid("bg-[#0b7a6e] hover:bg-[#09665c]")}
        >
          <BookOpenCheck className="size-4" aria-hidden />
          {t("secure.readOffline")}
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-muted">
            {fillTemplate(t("secure.ready"), { pages: status.pages, size: bytesToMb(status.bytes) })}
          </p>
          {removeButton}
        </div>
      </div>
    );
  } else if (status.status === "partial") {
    body = (
      <div className="space-y-2">
        <button type="button" onClick={(e) => void start(e)} disabled={!sessionReady} className={primary}>
          <RotateCcw className="size-4" aria-hidden />
          {t("secure.resume")}
        </button>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-muted">
            {fillTemplate(t("secure.partial"), { stored: status.stored, total: status.total })}
          </p>
          {removeButton}
        </div>
      </div>
    );
  } else if (status.status === "error") {
    const code = status.code;
    body = (
      <div className="space-y-2">
        <p role="alert" className="flex items-start gap-1.5 rounded-xl bg-coral-soft px-3 py-2 text-xs text-[#9c2f2f]">
          <AlertCircle className="mt-px size-3.5 shrink-0" aria-hidden />
          {t(errorKey[code])}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {code === "signed-out" && !sessionUserId ? (
            <Link href="/" onClick={stop} className={primaryAuto}>
              {t("secure.signIn")}
            </Link>
          ) : code === "tampered" ? (
            <button type="button" onClick={(e) => void start(e, { fresh: true })} disabled={!sessionReady} className={primaryAuto}>
              <RotateCcw className="size-4" aria-hidden />
              {t("secure.removeAndRedownload")}
            </button>
          ) : (
            <button type="button" onClick={(e) => void start(e)} disabled={!sessionReady} className={primaryAuto}>
              <RotateCcw className="size-4" aria-hidden />
              {t("secure.retry")}
            </button>
          )}
          {code === "storage-full" && (
            <Link href="/student/offline" onClick={stop} className={secondary}>
              {t("secure.manageStorage")}
            </Link>
          )}
        </div>
      </div>
    );
  } else if (needsSignIn && session.status === "signed-out") {
    body = (
      <div className="space-y-2">
        <p role="alert" className="flex items-start gap-1.5 rounded-xl bg-coral-soft px-3 py-2 text-xs text-[#9c2f2f]">
          <AlertCircle className="mt-px size-3.5 shrink-0" aria-hidden />
          {t("secure.err.signed-out")}
        </p>
        <Link href="/" onClick={stop} className={primaryAuto}>
          {t("secure.signIn")}
        </Link>
      </div>
    );
  } else {
    // "absent", or "unknown" (server render, hydration, first IndexedDB read): the same
    // button at the same size, disabled until the device state and session are known.
    const waiting = status.status === "unknown" || !sessionReady;
    body = (
      <button
        type="button"
        onClick={(e) => void start(e)}
        disabled={waiting}
        aria-describedby={helpId}
        title={waiting ? t("secure.checking") : undefined}
        className={`${primary} disabled:cursor-wait disabled:opacity-60`}
      >
        <Download className="size-4 shrink-0" aria-hidden />
        <span>{t("secure.download")}</span>
      </button>
    );
  }

  return (
    <div
      className={compact ? "w-full basis-full space-y-1.5" : "w-full max-w-sm space-y-2"}
      onClick={stop}
    >
      {body}
      <div id={helpId}>{helper}</div>
    </div>
  );
}
