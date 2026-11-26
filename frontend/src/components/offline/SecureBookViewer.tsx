"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CloudOff,
  KeyRound,
  Library,
  Loader2,
  LockKeyhole,
  RotateCcw,
  ShieldAlert,
  Trash2,
  UserRound,
} from "lucide-react";
import { NeoButton, NeoCard, NeoIconButton, NeoSegmented, NeoSurface } from "@/components/neo/Neo";
import { findBook } from "@/data/books";
import { useLanguage } from "@/lib/language";
import { fillTemplate } from "@/lib/secure-offline/eligibility";
import type { BookRecord, DeviceRecord } from "@/lib/secure-offline/idb";
import {
  OfflineError,
  type OfflineErrorCode,
  decryptPageBitmap,
  openOfflineBook,
  removeOfflineBook,
} from "@/lib/secure-offline/manager";
import { useSession } from "@/lib/session";

/*
 * Secure offline textbook reader.
 *
 * Pages are decrypted in memory into an ImageBitmap and painted onto a <canvas>. This
 * component never creates an object/blob/data URL or an <img> for a page and never calls
 * canvas.toDataURL / toBlob, so there is no file or link to save, share or drag out.
 * Printing, saving, copying, dragging and the context menu are blocked as well; a faint
 * watermark names the signed-in reader. A screenshot cannot be prevented by a web page.
 */

type Zoom = "fit" | "125" | "150";
const ZOOM_FACTOR: Record<Zoom, number> = { fit: 1, "125": 1.25, "150": 1.5 };
/** Stay under iOS Safari's ~16.7 MP canvas limit at high zoom and device pixel ratios. */
const MAX_CANVAS_PIXELS = 16_000_000;
const LIBRARY_HREF = "/student/library";

type Failure = OfflineErrorCode | "unknown";

type OpenResult =
  | { key: string; kind: "open"; record: BookRecord; device: DeviceRecord }
  | { key: string; kind: "error"; code: Failure };

type PageResult =
  | { key: string; kind: "ready"; width: number; height: number }
  | { key: string; kind: "error"; code: Failure };

function failureOf(err: unknown): Failure {
  if (err instanceof OfflineError) return err.code;
  // IndexedDB missing/blocked (private mode, disabled site data) surfaces as a plain error.
  if (err instanceof DOMException) return "storage-unavailable";
  if (err instanceof Error && err.message.startsWith("indexeddb")) return "storage-unavailable";
  return "unknown";
}

/** devicePixelRatio as external state: changes when the window moves to another screen or zooms. */
function subscribeDpr(onChange: () => void) {
  let mql: MediaQueryList | null = null;
  const handle = () => {
    arm(); // a resolution query only fires once, when leaving that resolution: re-arm
    onChange();
  };
  function arm() {
    mql?.removeEventListener("change", handle);
    mql = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
    mql.addEventListener("change", handle);
  }
  arm();
  return () => mql?.removeEventListener("change", handle);
}

function useDevicePixelRatio() {
  return useSyncExternalStore(
    subscribeDpr,
    () => window.devicePixelRatio || 1,
    () => 1,
  );
}

function drawWatermark(ctx: CanvasRenderingContext2D, w: number, h: number, who: string) {
  if (!who) return;
  const date = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const text = `${who} · ${date}`;
  const size = Math.max(11, Math.round(w / 32));
  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = "#1e293b";
  ctx.font = `600 ${size}px system-ui, "Noto Sans Telugu", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.translate(w / 2, h / 2);
  ctx.rotate(-Math.atan2(h, w));
  const stepX = ctx.measureText(text).width + size * 4;
  const stepY = size * 7;
  const reach = Math.hypot(w, h) / 2 + stepX;
  let row = 0;
  for (let y = -reach; y <= reach; y += stepY, row += 1) {
    const offset = row % 2 === 0 ? 0 : stepX / 2;
    for (let x = -reach; x <= reach; x += stepX) ctx.fillText(text, x + offset, y);
  }
  ctx.restore();
}

/** Child-friendly full-panel message used for every "can't open" state. */
function StateCard({
  icon,
  title,
  body,
  children,
  busy = false,
}: {
  icon: ReactNode;
  title: string;
  body?: string;
  children?: ReactNode;
  busy?: boolean;
}) {
  return (
    <NeoCard className="mx-auto max-w-lg text-center" role={busy ? "status" : undefined} aria-live={busy ? "polite" : undefined}>
      <div className="mx-auto grid size-16 place-items-center rounded-full bg-neo-sky text-neo-sky-ink">{icon}</div>
      <h2 className="mt-4 text-xl font-extrabold">{title}</h2>
      {body && <p className="mt-2 text-neo-ink-soft">{body}</p>}
      {children && <div className="mt-5 flex flex-wrap justify-center gap-3">{children}</div>}
    </NeoCard>
  );
}

function LibraryLink({ label, tone = true }: { label: string; tone?: boolean }) {
  return (
    <Link href={LIBRARY_HREF} className={tone ? "neo-btn bg-neo-mint text-neo-mint-ink" : "neo-btn"}>
      <Library className="size-4" aria-hidden />
      {label}
    </Link>
  );
}

export function SecureBookViewer({ bookId }: { bookId: string }) {
  const { lang, t } = useLanguage();
  const session = useSession();
  const secureRef = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [opened, setOpened] = useState<OpenResult | null>(null);

  // Identity: the server session's user id (== the session token's userId), never the
  // demo student profile. A mismatch would make the store wipe itself, so a cached user
  // is only used once the server confirmed it (or could not be reached, e.g. offline).
  const userId = session.status === "signed-in" && session.identityChecked ? session.user.id : null;
  const watermark =
    session.status === "signed-in" ? `${session.user.name} · @${session.user.email.split("@")[0]}` : "";
  const openKey = userId ? `${userId}|${bookId}|${attempt}` : null;

  useEffect(() => {
    if (!userId || !openKey) return; // session still loading or signed out: start nothing
    let alive = true;
    openOfflineBook(bookId, userId).then(
      ({ record, device }) => {
        if (alive) setOpened({ key: openKey, kind: "open", record, device });
      },
      (err: unknown) => {
        if (alive) setOpened({ key: openKey, kind: "error", code: failureOf(err) });
      },
    );
    return () => {
      alive = false;
    };
  }, [bookId, userId, openKey]);

  // Block copy, drag-out, text selection and the context menu ("Save image as…").
  useEffect(() => {
    const el = secureRef.current;
    if (!el) return;
    const block = (e: Event) => {
      // The jump-to-page box stays usable for typing and selecting its own digits.
      if (e.type !== "contextmenu" && e.target instanceof HTMLInputElement) return;
      e.preventDefault();
    };
    const types = ["contextmenu", "dragstart", "selectstart", "copy", "cut"] as const;
    types.forEach((type) => el.addEventListener(type, block));
    return () => types.forEach((type) => el.removeEventListener(type, block));
  }, []);

  // Ctrl/Cmd+S, Ctrl/Cmd+Shift+S and Ctrl/Cmd+P do nothing while the reader is open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();
      // e.code too: on Telugu/Hindi (non-Latin) layouts e.key is the layout's letter, but
      // the browser still runs Save/Print from the physical S/P key.
      if (key === "s" || key === "p" || e.code === "KeyS" || e.code === "KeyP") {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    document.addEventListener("keydown", onKey, { capture: true });
    return () => document.removeEventListener("keydown", onKey, { capture: true });
  }, []);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);
  const removeCopy = useCallback(async () => {
    try {
      await removeOfflineBook(bookId);
    } finally {
      setAttempt((a) => a + 1);
    }
  }, [bookId]);

  const current = opened && opened.key === openKey ? opened : null;
  const title = findBook(bookId)?.title[lang] ?? (current?.kind === "open" ? current.record.title : "");

  let content: ReactNode;
  if (session.status === "signed-out") {
    content = (
      <StateCard
        icon={<UserRound className="size-8" aria-hidden />}
        title={t("secure.reader.signedOutTitle")}
        body={t("secure.reader.signedOutBody")}
      >
        <Link href="/" className="neo-btn bg-neo-mint text-neo-mint-ink">
          {t("secure.signIn")}
        </Link>
      </StateCard>
    );
  } else if (!current) {
    content = (
      <StateCard busy icon={<Loader2 className="size-8 animate-spin" aria-hidden />} title={t("secure.reader.loading")} />
    );
  } else if (current.kind === "error") {
    content = <OpenFailure code={current.code} onRetry={retry} onRemove={removeCopy} />;
  } else {
    content = (
      <PageReader
        key={current.key}
        bookId={bookId}
        title={title}
        record={current.record}
        device={current.device}
        watermark={watermark}
        onRemove={removeCopy}
      />
    );
  }

  return (
    <NeoSurface className="rounded-3xl p-3 sm:p-5">
      <p data-secure-print-notice className="hidden p-8 text-center text-xl font-bold">
        {t("secure.reader.printNotice")}
      </p>
      <div data-secure-content ref={secureRef}>
        {content}
      </div>
    </NeoSurface>
  );
}

function OpenFailure({
  code,
  onRetry,
  onRemove,
}: {
  code: Failure;
  onRetry: () => void;
  onRemove: () => void;
}) {
  const { t } = useLanguage();
  const back = <LibraryLink label={t("secure.reader.back")} tone={false} />;
  const tryAgain = (
    <NeoButton tone="sky" icon={<RotateCcw className="size-4" aria-hidden />} onClick={onRetry}>
      {t("secure.retry")}
    </NeoButton>
  );

  switch (code) {
    case "not-available":
      return (
        <StateCard
          icon={<Library className="size-8" aria-hidden />}
          title={t("secure.reader.notAvailableTitle")}
          body={t("secure.reader.notAvailableBody")}
        >
          <LibraryLink label={t("secure.reader.goLibrary")} />
        </StateCard>
      );
    case "lease-expired":
      return (
        <StateCard icon={<KeyRound className="size-8" aria-hidden />} title={t("secure.reader.leaseTitle")} body={t("secure.reader.leaseBody")}>
          {tryAgain}
          {back}
        </StateCard>
      );
    case "offline":
      return (
        <StateCard icon={<CloudOff className="size-8" aria-hidden />} title={t("secure.reader.offlineTitle")} body={t("secure.reader.offlineBody")}>
          {tryAgain}
          {back}
        </StateCard>
      );
    case "tampered":
      return (
        <StateCard icon={<ShieldAlert className="size-8" aria-hidden />} title={t("secure.reader.tamperedTitle")} body={t("secure.reader.tamperedBody")}>
          <NeoButton tone="peach" icon={<Trash2 className="size-4" aria-hidden />} onClick={onRemove}>
            {t("secure.reader.removeCopy")}
          </NeoButton>
          {back}
        </StateCard>
      );
    case "signed-out":
      return (
        <StateCard icon={<UserRound className="size-8" aria-hidden />} title={t("secure.reader.signedOutTitle")} body={t("secure.reader.signedOutBody")}>
          <Link href="/" className="neo-btn bg-neo-mint text-neo-mint-ink">
            {t("secure.signIn")}
          </Link>
          {back}
        </StateCard>
      );
    case "storage-unavailable":
      return (
        <StateCard icon={<LockKeyhole className="size-8" aria-hidden />} title={t("secure.reader.storageTitle")} body={t("secure.reader.storageBody")}>
          {tryAgain}
          {back}
        </StateCard>
      );
    default:
      return (
        <StateCard icon={<ShieldAlert className="size-8" aria-hidden />} title={t("secure.reader.errorTitle")} body={t("secure.reader.errorBody")}>
          {tryAgain}
          {back}
        </StateCard>
      );
  }
}

function PageReader({
  bookId,
  title,
  record,
  device,
  watermark,
  onRemove,
}: {
  bookId: string;
  title: string;
  record: BookRecord;
  device: DeviceRecord;
  watermark: string;
  onRemove: () => void;
}) {
  const { t } = useLanguage();
  const jumpId = useId();
  const pages = record.pageNumbers;
  const total = pages.length;
  const [idx, setIdx] = useState(0);
  const [zoom, setZoom] = useState<Zoom>("fit");
  const [jump, setJump] = useState("");
  const [pageAttempt, setPageAttempt] = useState(0);
  const [result, setResult] = useState<PageResult | null>(null);
  const [width, setWidth] = useState(0);
  const deviceDpr = useDevicePixelRatio();
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  /** The decoded bitmap on screen, and a sequence number that orders decrypt requests. */
  const holderRef = useRef<{ bitmap: ImageBitmap | null; key: string; seq: number }>({ bitmap: null, key: "", seq: 0 });

  const n = pages[idx] ?? pages[0] ?? 1;
  const pageKey = `${n}|${pageAttempt}`;
  const go = useCallback((next: number) => setIdx(Math.max(0, Math.min(total - 1, next))), [total]);

  // Release the bitmap's memory when the reader closes.
  useEffect(() => {
    const holder = holderRef.current;
    return () => {
      holder.seq += 1; // any decrypt still in flight is now stale
      holder.bitmap?.close();
      holder.bitmap = null;
      holder.key = "";
    };
  }, []);

  // Decrypt the current page. Only the newest request may paint: when pages are flipped
  // quickly, a slow earlier decrypt is discarded (and its bitmap closed) on arrival.
  useEffect(() => {
    const holder = holderRef.current;
    holder.seq += 1;
    const seq = holder.seq;
    let alive = true;
    decryptPageBitmap(device, bookId, n).then(
      (bitmap) => {
        if (!alive || seq !== holder.seq) {
          bitmap.close();
          return;
        }
        const previous = holder.bitmap;
        holder.bitmap = bitmap;
        holder.key = pageKey;
        if (previous && previous !== bitmap) previous.close();
        setResult({ key: pageKey, kind: "ready", width: bitmap.width, height: bitmap.height });
      },
      (err: unknown) => {
        if (alive && seq === holder.seq) setResult({ key: pageKey, kind: "error", code: failureOf(err) });
      },
    );
    return () => {
      alive = false;
    };
  }, [device, bookId, n, pageKey]);

  // Track the available width so the page always fits the screen.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.floor(entry.contentRect.width));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const ready = result && result.key === pageKey && result.kind === "ready" ? result : null;
  const failed = result && result.key === pageKey && result.kind === "error" ? result : null;

  // Paint: devicePixelRatio-aware, width-fitted, aspect ratio kept, watermark on top.
  useEffect(() => {
    const canvas = canvasRef.current;
    const holder = holderRef.current;
    const bitmap = holder.bitmap;
    if (!canvas || !ready || width <= 0 || !bitmap || holder.key !== ready.key) return;
    const cssW = Math.max(1, Math.round(width * ZOOM_FACTOR[zoom]));
    const cssH = Math.max(1, Math.round((cssW * bitmap.height) / bitmap.width));
    let dpr = deviceDpr;
    if (cssW * cssH * dpr * dpr > MAX_CANVAS_PIXELS) dpr = Math.sqrt(MAX_CANVAS_PIXELS / (cssW * cssH));
    canvas.width = Math.max(1, Math.round(cssW * dpr));
    canvas.height = Math.max(1, Math.round(cssH * dpr));
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${cssH}px`;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, cssW, cssH);
    ctx.drawImage(bitmap, 0, 0, cssW, cssH);
    drawWatermark(ctx, cssW, cssH, watermark);
  }, [ready, width, zoom, watermark, deviceDpr]);

  // Arrow keys turn pages (not while typing in the jump box).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target;
      if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setIdx((i) => Math.min(total - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIdx((i) => Math.max(0, i - 1));
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [total]);

  const onJump = (e: FormEvent) => {
    e.preventDefault();
    const value = Number.parseInt(jump, 10);
    if (Number.isFinite(value)) go(value - 1);
    setJump("");
  };

  const pageLabel = fillTemplate(t("secure.reader.pageOf"), { n: idx + 1, total });
  const zoomOptions: { value: Zoom; label: string }[] = [
    { value: "fit", label: t("secure.reader.fit") },
    { value: "125", label: "125%" },
    { value: "150", label: "150%" },
  ];

  let overlay: ReactNode = null;
  if (failed) {
    overlay =
      failed.code === "tampered" ? (
        <StateCard icon={<ShieldAlert className="size-8" aria-hidden />} title={t("secure.reader.tamperedTitle")} body={t("secure.reader.tamperedBody")}>
          <NeoButton tone="peach" icon={<Trash2 className="size-4" aria-hidden />} onClick={onRemove}>
            {t("secure.reader.removeCopy")}
          </NeoButton>
        </StateCard>
      ) : failed.code === "not-available" ? (
        <StateCard icon={<Library className="size-8" aria-hidden />} title={t("secure.reader.pageMissing")} body={t("secure.reader.partial")}>
          <LibraryLink label={t("secure.reader.goLibrary")} />
        </StateCard>
      ) : (
        <StateCard icon={<ShieldAlert className="size-8" aria-hidden />} title={t("secure.reader.pageError")}>
          <NeoButton tone="sky" icon={<RotateCcw className="size-4" aria-hidden />} onClick={() => setPageAttempt((a) => a + 1)}>
            {t("secure.retry")}
          </NeoButton>
        </StateCard>
      );
  } else if (!ready) {
    overlay = (
      <div role="status" className="neo-raised-sm flex items-center gap-2 px-4 py-3 font-bold">
        <Loader2 className="size-5 animate-spin" aria-hidden />
        {t("secure.reader.pageLoading")}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <header className="flex flex-wrap items-center gap-3">
        <Link href={LIBRARY_HREF} className="neo-btn">
          <ArrowLeft className="size-4" aria-hidden />
          {t("secure.reader.back")}
        </Link>
        <h1 className="min-w-0 flex-1 basis-48 truncate text-lg font-extrabold sm:text-xl">{title}</h1>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-neo-mint px-3 py-1 text-xs font-bold text-neo-mint-ink">
          <LockKeyhole className="size-3.5" aria-hidden />
          {t("secure.section.note")}
        </span>
      </header>

      {!record.complete && (
        <p className="neo-inset-sm px-4 py-2 text-sm text-neo-ink-soft">
          {t("secure.reader.partial")}{" "}
          <Link href={LIBRARY_HREF} className="font-bold text-neo-sky-ink underline">
            {t("secure.reader.goLibrary")}
          </Link>
        </p>
      )}

      <div className="neo-raised-sm flex flex-wrap items-center justify-between gap-3 p-3">
        <div className="flex items-center gap-2">
          <NeoIconButton label={t("secure.reader.prev")} onClick={() => go(idx - 1)} disabled={idx <= 0}>
            <ChevronLeft className="size-6" aria-hidden />
          </NeoIconButton>
          <p aria-live="polite" className="min-w-28 text-center font-extrabold tabular-nums">
            {pageLabel}
          </p>
          <NeoIconButton label={t("secure.reader.next")} onClick={() => go(idx + 1)} disabled={idx >= total - 1}>
            <ChevronRight className="size-6" aria-hidden />
          </NeoIconButton>
        </div>

        <form onSubmit={onJump} className="flex items-center gap-2">
          <label htmlFor={jumpId} className="text-sm font-bold">
            {t("secure.reader.jump")}
          </label>
          <input
            id={jumpId}
            type="number"
            inputMode="numeric"
            min={1}
            max={total}
            value={jump}
            placeholder={String(idx + 1)}
            onChange={(e) => setJump(e.target.value)}
            className="neo-inset-sm min-h-11 w-20 px-3 text-center font-bold text-neo-ink outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neo-sky-ink"
          />
          <NeoButton type="submit" className="min-h-11 px-4">
            {t("secure.reader.go")}
          </NeoButton>
        </form>

        <NeoSegmented label={t("secure.reader.zoom")} value={zoom} options={zoomOptions} onChange={setZoom} />
      </div>

      <div ref={frameRef} className="neo-inset relative min-h-[60vh] overflow-x-auto p-2 sm:p-3">
        <div className="relative mx-auto w-fit">
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={fillTemplate(t("secure.reader.pageImage"), { title, n: idx + 1, total })}
            onContextMenu={(e) => e.preventDefault()}
            className={`block rounded-lg bg-white shadow-md transition-opacity ${
              failed ? "invisible" : ready ? "opacity-100" : "opacity-40"
            }`}
          />
          {/* Transparent shield: the right-click / long-press / drag target is a plain div,
              never the canvas, so no browser offers "Save image as" or "Copy image"
              (Firefox shows its native menu on Shift+right-click despite preventDefault). */}
          <div
            aria-hidden
            onContextMenu={(e) => e.preventDefault()}
            className="absolute inset-0 select-none [-webkit-touch-callout:none]"
          />
        </div>
        {overlay && <div className="absolute inset-0 grid place-items-center p-4">{overlay}</div>}
      </div>
    </div>
  );
}
