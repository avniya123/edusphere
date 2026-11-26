"use client";

/* eslint-disable @next/next/no-img-element -- scanned textbook pages are large static files; next/image would re-encode them */

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, BookText, ChevronRight, ListOrdered, X } from "lucide-react";
import { useModalFocus } from "@/lib/use-modal-focus";
import { tr } from "@/lib/student-ui-strings";
import type { TeachingLanguage } from "@/types";

interface RawPage {
  n: number;
  url: string;
  w: number;
  h: number;
}

/** One physical page. An empty `url` is a blank sheet of paper. */
interface Leafy {
  key: string;
  url: string;
  side: "full" | "left" | "right";
}

const DEFAULT_RATIO = 992 / 1404;
const isSpread = (p: RawPage) => p.w > p.h * 1.1;
const blank = (key: string): Leafy => ({ key, url: "", side: "full" });

/**
 * Turns the scanned files into pages.
 *
 * The first scan is the whole cover (back and front side by side): its right half is the front.
 * After it, a two-page scan (a poster, a double-page figure) stays whole on a narrow screen. On a
 * wide screen it is split into a left and a right page, and a blank sheet is inserted if needed so
 * the left half lands on a left-hand page and the picture continues across the spine.
 */
function toPages(raw: RawPage[], single: boolean): { cover: Leafy | null; pages: Leafy[]; ratio: number; lead: number } {
  if (raw.length === 0) return { cover: null, pages: [], ratio: DEFAULT_RATIO, lead: 0 };
  const [first, ...rest] = raw;
  const cover: Leafy = { key: `c${first.n}`, url: first.url, side: isSpread(first) ? "right" : "full" };
  const pages: Leafy[] = [];
  // If the very first page is a two-page spread, its left half opens the book (no blank endpaper beside it).
  const lead = !single && rest[0] && isSpread(rest[0]) ? 1 : 0;
  for (const p of rest) {
    if (!isSpread(p) || single) {
      pages.push({ key: String(p.n), url: p.url, side: "full" });
    } else {
      // left-hand pages sit at positions where (index + lead) is odd
      if ((pages.length + lead) % 2 === 0) pages.push(blank(`pad${p.n}`));
      pages.push({ key: `${p.n}l`, url: p.url, side: "left" }, { key: `${p.n}r`, url: p.url, side: "right" });
    }
  }
  const portrait = rest.find((p) => !isSpread(p));
  return { cover, pages, ratio: portrait ? portrait.w / portrait.h : DEFAULT_RATIO, lead };
}

/** Paper, or a page image (a half of a spread is drawn twice as wide and shifted). */
function PageFace({ page, spine, fit }: { page: Leafy | null; spine?: "left" | "right"; fit?: boolean }) {
  const hasImage = page && page.url;
  return (
    <div className="relative size-full overflow-hidden bg-[#f6f1e4]">
      {hasImage &&
        (page.side === "full" ? (
          <img
            src={page.url}
            alt=""
            draggable={false}
            className={`absolute inset-0 size-full select-none bg-white ${fit ? "object-contain" : "object-fill"}`}
          />
        ) : (
          <img
            src={page.url}
            alt=""
            draggable={false}
            className="absolute top-0 h-full max-w-none select-none bg-white"
            style={{ width: "200%", left: page.side === "left" ? 0 : "-100%" }}
          />
        ))}
      {spine && (
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-y-0 w-10 ${spine === "left" ? "left-0 bg-linear-to-r" : "right-0 bg-linear-to-l"} from-black/25 to-transparent`}
        />
      )}
    </div>
  );
}

/**
 * Full-screen book. The book opens (the front cover swings over on its spine), then every page is
 * turned with the arrow buttons or keys: the leaf rotates about the spine in CSS 3D. Wide screens
 * show a two-page spread; narrow ones (phones) show one page that turns over like a real leaf.
 * A page-jump panel goes straight to any page.
 */
export function BookReader({
  bookId,
  title,
  uiLang,
  onClose,
}: {
  bookId: string;
  title: string;
  uiLang: TeachingLanguage;
  onClose: () => void;
}) {
  const [state, setState] = useState<{ status: "loading" | "error" | "ready"; raw: RawPage[] }>({ status: "loading", raw: [] });
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const [s, setS] = useState(0); // wide: spread number; narrow: position in [cover, ...pages]
  const [turning, setTurning] = useState<"next" | "prev" | null>(null);
  const [vp, setVp] = useState({ w: 1200, h: 800 });
  const [jumpOpen, setJumpOpen] = useState(false);
  const [jumpValue, setJumpValue] = useState("");
  const [indexN, setIndexN] = useState(4); // file number of the contents page
  const [hold, setHold] = useState<"next" | "prev" | null>(null);
  const [fast, setFast] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const enteredFullscreen = useRef(false);

  useModalFocus(rootRef, () => {
    if (jumpOpen) setJumpOpen(false);
    else onClose();
  });

  useEffect(() => {
    const ctrl = new AbortController();
    void (async () => {
      try {
        const res = await fetch(`/api/textbooks/${encodeURIComponent(bookId)}/pages`, { signal: ctrl.signal });
        if (!res.ok) throw new Error(String(res.status));
        const data = (await res.json()) as { pages: RawPage[]; indexPage?: number };
        if (data.indexPage) setIndexN(data.indexPage);
        setState({ status: "ready", raw: data.pages });
      } catch {
        if (!ctrl.signal.aborted) setState({ status: "error", raw: [] });
      }
    })();
    return () => ctrl.abort();
  }, [bookId]);

  useEffect(() => {
    const measure = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Go full screen when the browser allows it; leaving full screen (Esc) closes the book.
  useEffect(() => {
    const el = rootRef.current;
    const onChange = () => {
      if (enteredFullscreen.current && !document.fullscreenElement) onClose();
    };
    document.addEventListener("fullscreenchange", onChange);
    el?.requestFullscreen?.()
      .then(() => {
        enteredFullscreen.current = true;
      })
      .catch(() => {});
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      enteredFullscreen.current = false;
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per mount
  }, []);

  const single = vp.w < 760;
  const { cover, pages, ratio, lead } = useMemo(() => toPages(state.raw, single), [state.raw, single]);
  const n = pages.length;

  // The two layouts number their pages differently, so start over when the screen changes shape.
  const [shape, setShape] = useState(single);
  if (shape !== single) {
    setShape(single);
    setS(0);
    setTurning(null);
  }

  // Closed first, then a beat later swing the cover open (wide screens).
  useEffect(() => {
    if (state.status !== "ready" || phase !== "closed" || single) return;
    const t = window.setTimeout(() => setPhase("opening"), 900);
    return () => window.clearTimeout(t);
  }, [state.status, phase, single]);

  // Load the pages around the current view so a turn never reveals an empty page.
  useEffect(() => {
    const base = 2 * s + lead;
    const around = single ? [s - 2, s - 1, s, s + 1, s + 2] : [base - 3, base - 2, base - 1, base, base + 1, base + 2, base + 3];
    for (const i of around) {
      const page = single ? (i === 0 ? cover : pages[i - 1]) : pages[i];
      if (page?.url) new Image().src = page.url;
    }
  }, [s, single, pages, cover, lead]);

  const bookH = Math.max(220, Math.min(vp.h - 170, (single ? vp.w - 32 : vp.w - 170) / (single ? ratio : 2 * ratio)));
  const pageW = bookH * ratio;

  const get = (i: number): Leafy | null => (i >= 0 && i < n ? pages[i] : null);
  // wide layout: the left and right page of spread `v`
  const L = (v: number) => 2 * v - 1 + lead;
  const R = (v: number) => 2 * v + lead;
  const sv = (i: number): Leafy | null => (i === 0 ? cover : get(i - 1)); // narrow layout: cover is position 0
  const isOpen = single || phase === "open";
  const hasNext = single ? s < n : L(s + 1) < n;
  const hasPrev = s > 0;
  const interactive = isOpen && !turning;

  const goNext = () => {
    if (hasNext && interactive) setTurning("next");
  };
  const goPrev = () => {
    if (hasPrev && interactive) setTurning("prev");
  };

  // Holding a turn button keeps turning pages, and after a moment turns them very fast.
  const holdTimer = useRef<number | null>(null);
  const stopHold = () => {
    if (holdTimer.current) window.clearTimeout(holdTimer.current);
    holdTimer.current = null;
    setHold(null);
    setFast(false);
  };
  const startHold = (dir: "next" | "prev") => {
    stopHold();
    setHold(dir);
    holdTimer.current = window.setTimeout(() => setFast(true), 450);
  };
  useEffect(() => () => {
    if (holdTimer.current) window.clearTimeout(holdTimer.current);
  }, []);
  // once a turn ends, a held button starts the next one straight away
  useEffect(() => {
    if (!hold || !interactive) return;
    const id = window.requestAnimationFrame(() => {
      if (hold === "next" ? hasNext : hasPrev) setTurning(hold);
      else stopHold();
    });
    return () => window.cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reacts to the turn finishing
  }, [hold, interactive, s]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement | null)?.closest("input, textarea")) return;
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onLeafEnd = (e: React.AnimationEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (!single && phase === "opening") setPhase("open");
    else if (turning === "next") {
      setS((v) => v + 1);
      setTurning(null);
    } else if (turning === "prev") {
      setS((v) => v - 1);
      setTurning(null);
    }
  };

  /** Page number `p` (1 = first page after the cover) as the view that shows it. */
  const jumpTo = (p: number) => {
    const page = Math.max(1, Math.min(n, Math.round(p)));
    setTurning(null);
    setPhase("open");
    setS(single ? page : Math.max(0, Math.ceil((page - 1 - lead) / 2)));
    setJumpOpen(false);
  };
  /** Skip straight to the contents page of the book. */
  const jumpToIndex = () => {
    const i = pages.findIndex((p) => p.key === String(indexN) || p.key === `${indexN}l`);
    jumpTo(i >= 0 ? i + 1 : Math.min(3, n));
  };
  const currentPage = single ? s : Math.max(1, (L(s) >= 0 ? L(s) : R(s)) + 1);

  // What each half of the book shows right now (wide layout).
  let leftPage = get(L(s));
  let rightPage = get(R(s));
  let leaf: { dir: "next" | "prev"; front: Leafy | null; back: Leafy | null; animate: boolean } | null = null;
  if (!single) {
    if (phase !== "open") {
      leaf = { dir: "next", front: cover, back: get(L(0)), animate: phase === "opening" };
      rightPage = get(R(0));
      leftPage = get(L(0));
    } else if (turning === "next") {
      leaf = { dir: "next", front: get(R(s)), back: get(L(s + 1)), animate: true };
      rightPage = get(R(s + 1));
    } else if (turning === "prev") {
      leaf = { dir: "prev", front: get(L(s)), back: get(R(s - 1)), animate: true };
      leftPage = get(L(s - 1));
    }
  }

  let caption = tr("readerCover", uiLang);
  if (single) {
    if (s > 0) caption = tr("readerPage", uiLang, { a: s, n });
  } else if (phase === "open") {
    caption =
      L(s) >= 0
        ? tr("readerPages", uiLang, { a: L(s) + 1, b: Math.min(R(s) + 1, n), n })
        : tr("readerPage", uiLang, { a: R(s) + 1, n });
  }

  const shadow = "shadow-[0_20px_50px_rgb(0_0_0/0.45)]";

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      style={{ "--leaf-ms": fast ? "0.13s" : "0.45s" } as React.CSSProperties}
      className="fixed inset-0 z-[60] flex flex-col items-center bg-linear-to-br from-[#1b2547] via-[#22356a] to-[#3a2a6a] text-white"
    >
      <div className="flex w-full items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <p className="truncate text-lg font-extrabold">{title}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label={tr("readerClose", uiLang)}
          title={tr("readerClose", uiLang)}
          className="grid size-12 shrink-0 place-items-center rounded-full bg-white/15 transition-colors hover:bg-white/25 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="size-6" aria-hidden />
        </button>
      </div>

      <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
        {state.status === "loading" && (
          <p role="status" className="font-bold text-white/80">
            {tr("readerLoading", uiLang)}
          </p>
        )}
        {state.status === "error" && (
          <p role="alert" className="max-w-sm text-center font-bold text-white/90">
            {tr("readerError", uiLang)}
          </p>
        )}

        {state.status === "ready" && !single && (
          <div className="reader-stage">
            <div
              className="relative"
              style={{
                width: pageW * 2,
                height: bookH,
                transform: phase === "closed" ? `translateX(${-pageW / 2}px)` : "none",
                transition: "transform 0.95s cubic-bezier(0.45, 0.05, 0.25, 1)",
              }}
            >
              {phase !== "closed" && (
                <div className={`absolute left-0 top-0 rounded-l-md ${shadow}`} style={{ width: pageW, height: bookH }}>
                  <PageFace page={leftPage} spine="right" />
                </div>
              )}
              <div className={`absolute right-0 top-0 rounded-r-md ${shadow}`} style={{ width: pageW, height: bookH }}>
                <PageFace page={rightPage} spine="left" />
              </div>

              {leaf && (
                <div
                  className={`reader-leaf ${leaf.dir === "next" ? "reader-leaf-next" : "reader-leaf-prev"} ${leaf.animate ? "is-turning" : ""}`}
                  style={{ width: pageW, height: bookH, left: leaf.dir === "next" ? pageW : 0 }}
                  onAnimationEnd={onLeafEnd}
                >
                  <div className="reader-leaf-face">
                    <PageFace page={leaf.front} spine={leaf.dir === "next" ? "left" : "right"} />
                  </div>
                  <div className="reader-leaf-face reader-leaf-back">
                    <PageFace page={leaf.back} spine={leaf.dir === "next" ? "right" : "left"} />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {state.status === "ready" && single && (
          <div className="reader-stage">
            <div className="relative" style={{ width: pageW, height: bookH }}>
              {/* the page that is revealed (or simply shown) underneath */}
              <div className={`absolute inset-0 overflow-hidden rounded-md ${shadow}`}>
                <PageFace page={sv(turning === "next" ? s + 1 : s)} spine="left" fit />
              </div>
              {/* the page that is turning over, hinged on its left edge */}
              {turning && (
                <div
                  className={`reader-leaf ${turning === "next" ? "reader-leaf-next" : "reader-leaf-prev-single"} is-turning`}
                  style={{ width: pageW, height: bookH, left: 0 }}
                  onAnimationEnd={onLeafEnd}
                >
                  <div className="reader-leaf-face rounded-md">
                    <PageFace page={sv(turning === "next" ? s : s - 1)} spine="left" fit />
                  </div>
                  <div className="reader-leaf-face reader-leaf-back rounded-md">
                    <PageFace page={null} spine="right" />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {jumpOpen && state.status === "ready" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const v = Number(jumpValue);
            if (Number.isFinite(v) && v >= 1) jumpTo(v);
          }}
          className="absolute bottom-24 z-10 w-[min(92vw,22rem)] rounded-3xl bg-white p-4 text-[#1f2a3d] shadow-[0_20px_50px_rgb(0_0_0/0.5)]"
        >
          <label htmlFor="jump-page" className="text-sm font-extrabold">
            {tr("readerJump", uiLang, { n })}
          </label>
          <div className="mt-2 flex items-center gap-2">
            <input
              id="jump-page"
              type="number"
              inputMode="numeric"
              min={1}
              max={n}
              value={jumpValue}
              autoFocus
              onChange={(e) => setJumpValue(e.target.value)}
              className="min-h-12 w-full rounded-2xl bg-[#e7eefb] px-4 text-lg font-extrabold outline-none focus-visible:outline-3 focus-visible:outline-[#2563eb]"
            />
            <button type="submit" className="neo-primary min-h-12 px-5">
              {tr("readerGo", uiLang)}
            </button>
          </div>
          <input
            type="range"
            min={1}
            max={Math.max(1, n)}
            value={Math.max(1, Math.min(n, currentPage))}
            onChange={(e) => jumpTo(Number(e.target.value))}
            aria-label={tr("readerJump", uiLang, { n })}
            className="mt-4 w-full accent-[#2563eb]"
          />
          <div className="mt-1 flex justify-between text-xs font-bold text-[#46536b]">
            <button type="button" onClick={() => jumpTo(1)} className="rounded-full px-2 py-1 hover:bg-[#e7eefb]">
              {tr("readerFirst", uiLang)}
            </button>
            <button type="button" onClick={() => jumpTo(n)} className="rounded-full px-2 py-1 hover:bg-[#e7eefb]">
              {tr("readerLast", uiLang)}
            </button>
          </div>
        </form>
      )}

      <div className="flex items-center gap-2 px-3 pb-5 pt-3 sm:gap-6">
        <button
          type="button"
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            goPrev();
            startHold("prev");
          }}
          onPointerUp={stopHold}
          onPointerLeave={stopHold}
          onPointerCancel={stopHold}
          onContextMenu={(e) => e.preventDefault()}
          onClick={(e) => e.detail === 0 && goPrev()}
          disabled={!hasPrev || !interactive}
          aria-label={tr("readerPrev", uiLang)}
          className="inline-flex min-h-14 touch-none select-none items-center gap-1 rounded-full bg-white/15 pl-3 pr-3 text-base font-extrabold transition-colors hover:bg-white/25 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-35 sm:pr-5"
        >
          <ChevronLeft className="size-6" aria-hidden />
          <span className="hidden sm:inline">{tr("readerPrev", uiLang)}</span>
        </button>
        <button
          type="button"
          onClick={jumpToIndex}
          disabled={state.status !== "ready"}
          aria-label={tr("readerIndex", uiLang)}
          className="inline-flex min-h-14 items-center justify-center gap-1.5 rounded-full bg-white/15 px-3 text-sm font-bold text-white/90 transition-colors hover:bg-white/25 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-40"
        >
          <BookText className="size-5 shrink-0" aria-hidden />
          <span className="hidden sm:inline">{tr("readerIndex", uiLang)}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setJumpValue(String(Math.max(1, currentPage)));
            setJumpOpen((v) => !v);
          }}
          disabled={state.status !== "ready"}
          aria-expanded={jumpOpen}
          aria-label={tr("readerJumpButton", uiLang)}
          className="inline-flex min-h-14 min-w-32 items-center justify-center gap-2 rounded-full bg-white/15 px-4 text-sm font-bold text-white/90 transition-colors hover:bg-white/25 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-40"
        >
          <ListOrdered className="size-5 shrink-0" aria-hidden />
          <span aria-live="polite">{state.status === "ready" ? caption : ""}</span>
        </button>
        <button
          type="button"
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            goNext();
            startHold("next");
          }}
          onPointerUp={stopHold}
          onPointerLeave={stopHold}
          onPointerCancel={stopHold}
          onContextMenu={(e) => e.preventDefault()}
          onClick={(e) => e.detail === 0 && goNext()}
          disabled={!hasNext || !interactive}
          aria-label={tr("readerNext", uiLang)}
          className="inline-flex min-h-14 touch-none select-none items-center gap-1 rounded-full bg-linear-to-b from-[#fde047] to-[#facc15] pl-3 pr-3 text-base font-extrabold text-[#5b3b00] shadow-[0_8px_18px_rgb(250_204_21/0.4)] transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-40 disabled:shadow-none sm:pl-5"
        >
          <span className="hidden sm:inline">{tr("readerNext", uiLang)}</span>
          <ChevronRight className="size-6" aria-hidden />
        </button>
      </div>
    </div>
  );
}
