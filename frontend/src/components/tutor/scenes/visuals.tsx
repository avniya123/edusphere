"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { beatCount } from "@/lib/scene-script/beats";
import type { SceneVisual } from "@/lib/scene-script/types";

/**
 * One component per visual template. Each receives `beat` = how many items are revealed so far
 * (see beatCount). Sizes are in cqw (1% of the stage width) so the frame scales like a video.
 * Text is plain HTML (not SVG <text>) wherever it can wrap, so Telugu and Devanagari shape and
 * wrap correctly.
 */

const fs = (n: number) => `calc(${n}cqw * var(--st, 1))`;
const PALETTE = ["#2b4a9a", "#ff8a3d", "#2f9e6e", "#7a4fc4", "#c0392b", "#0f8fb3", "#b8860b", "#d6336c"];

function Item({
  on,
  className = "",
  style,
  children,
}: {
  on: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div className={`sc-item ${className}`} data-on={on} style={style}>
      {children}
    </div>
  );
}

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
}

/* ------------------------------------------------------------------ hero */

function Hero({ v, beat }: { v: Extract<SceneVisual, { kind: "hero" }>; beat: number }) {
  const size = v.emoji.length <= 2 ? 15 : v.emoji.length <= 4 ? 11 : 8;
  return (
    <div className="flex h-full w-full flex-col items-center justify-center" style={{ gap: "2cqw" }}>
      <div className="flex flex-wrap items-center justify-center" style={{ gap: "2cqw" }}>
        {v.emoji.map((e, i) => (
          <div key={i} className={`sc-item ${beat > i ? "sc-bob" : ""}`} data-on={beat > i} style={{ fontSize: `${size}cqw`, lineHeight: 1, animationDelay: `${i * 0.25}s` }}>
            <span aria-hidden>{e}</span>
          </div>
        ))}
      </div>
      {v.caption && (
        <Item on={beat > v.emoji.length} className="text-center font-bold" style={{ fontSize: fs(3.4), color: "var(--sc-blue)", maxWidth: "60cqw" }}>
          {v.caption}
        </Item>
      )}
    </div>
  );
}

/* ------------------------------------------------------------ definition */

function Definition({ v, beat }: { v: Extract<SceneVisual, { kind: "definition" }>; beat: number }) {
  return (
    <div className="flex h-full w-full items-center justify-center" style={{ gap: "3cqw" }}>
      {v.emoji && (
        <div className="sc-bob" style={{ fontSize: "13cqw", lineHeight: 1 }} aria-hidden>
          {v.emoji}
        </div>
      )}
      <div
        className="text-center"
        style={{
          background: "var(--sc-card)",
          border: "0.35cqw solid var(--sc-blue)",
          borderRadius: "2cqw",
          padding: "2.4cqw 3cqw",
          maxWidth: "46cqw",
          boxShadow: "0 0.6cqw 0 rgb(43 74 154 / 0.15)",
        }}
      >
        <Item on={beat > 0} className="font-extrabold" style={{ fontSize: fs(3.8), color: "var(--sc-orange)" }}>
          {v.term}
        </Item>
        <Item on={beat > 1} className="font-semibold" style={{ fontSize: fs(3.1), marginTop: "1cqw", color: "var(--sc-ink)" }}>
          {v.meaning}
        </Item>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------- pie */

function slicePath(cx: number, cy: number, r: number, i: number, n: number): string {
  const a0 = -Math.PI / 2 + (i / n) * 2 * Math.PI;
  const a1 = -Math.PI / 2 + ((i + 1) / n) * 2 * Math.PI;
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const p = (a: number) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  return `M${cx} ${cy} L${p(a0)} A${r} ${r} 0 ${large} 1 ${p(a1)} Z`;
}

function Pie({ v, beat }: { v: Extract<SceneVisual, { kind: "pie" }>; beat: number }) {
  const shownShaded = Math.min(v.shaded, beat);
  return (
    <div className="flex h-full w-full items-center justify-center" style={{ gap: "5cqw" }}>
      <svg viewBox="0 0 200 200" role="img" aria-label={`${v.shaded}/${v.parts}`} style={{ height: "34cqw", width: "34cqw" }}>
        {Array.from({ length: v.parts }, (_, i) => {
          const a = -Math.PI / 2 + ((i + 0.5) / v.parts) * 2 * Math.PI;
          const on = i < shownShaded;
          return (
            <g key={i}>
              <path d={slicePath(100, 100, 92, i, v.parts)} fill={on ? "#ff8a3d" : "#ffe0a3"} stroke="#e0a84a" strokeWidth={1.5} style={{ transition: "fill 0.5s ease" }} />
              <circle cx={100 + 52 * Math.cos(a - 0.14)} cy={100 + 52 * Math.sin(a - 0.14)} r={5} fill="#c0392b" />
              <circle cx={100 + 72 * Math.cos(a + 0.14)} cy={100 + 72 * Math.sin(a + 0.14)} r={4} fill="#c0392b" />
            </g>
          );
        })}
        <circle cx={100} cy={100} r={94} fill="none" stroke="#c96a1b" strokeWidth={7} />
      </svg>
      <div className="flex flex-col items-center">
        <div className="font-extrabold leading-none" style={{ fontSize: fs(10), color: "var(--sc-orange)" }}>
          {/* Nothing shaded means the scene is about the whole's equal parts, so "0/4" would only confuse. */}
          {v.shaded === 0 ? "?" : shownShaded}
        </div>
        <div style={{ height: "0.9cqw", width: "10cqw", background: "var(--sc-orange)", borderRadius: "1cqw", margin: "0.8cqw 0" }} />
        <div className="font-extrabold leading-none" style={{ fontSize: fs(10), color: "var(--sc-orange)" }}>
          {v.parts}
        </div>
        {v.label && (
          <div className="text-center font-bold" style={{ fontSize: fs(2.8), marginTop: "1.4cqw", maxWidth: "22cqw", color: "var(--sc-ink-soft)" }}>
            {v.label}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ bars */

function Bars({ v, beat }: { v: Extract<SceneVisual, { kind: "bars" }>; beat: number }) {
  const max = Math.max(...v.items.map((i) => i.value), 1);
  const W = 400;
  const H = 230;
  const slot = W / v.items.length;
  const bw = Math.min(54, slot * 0.62);
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg viewBox={`0 0 ${W} ${H + 44}`} role="img" style={{ height: "38cqw", width: "60cqw" }}>
        <line x1={6} y1={H} x2={W - 6} y2={H} stroke="#4a5068" strokeWidth={2} />
        {v.items.map((it, i) => {
          const h = Math.max(4, (it.value / max) * (H - 36));
          const x = slot * i + (slot - bw) / 2;
          const on = beat > i;
          return (
            <g key={i}>
              <g className="sc-grow" data-on={on}>
                <rect x={x} y={H - h} width={bw} height={h} rx={6} fill={PALETTE[i % PALETTE.length]} />
              </g>
              <g className="sc-svg-item" data-on={on}>
                <text x={x + bw / 2} y={H - h - 8} textAnchor="middle" fontSize={17} fontWeight={800} fill="#2d3142">
                  {fmt(it.value)}
                  {v.unit ? ` ${v.unit}` : ""}
                </text>
              </g>
              <text x={x + bw / 2} y={H + 24} textAnchor="middle" fontSize={15} fontWeight={700} fill="#2d3142">
                {it.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------ numberline */

function NumberLine({ v, beat }: { v: Extract<SceneVisual, { kind: "numberline" }>; beat: number }) {
  const W = 620;
  const x0 = 34;
  const x1 = W - 34;
  const ticks = Math.round((v.max - v.min) / v.step);
  const labelEvery = ticks > 20 ? 5 : ticks > 12 ? 2 : 1;
  const xOf = (n: number) => x0 + ((n - v.min) / (v.max - v.min)) * (x1 - x0);
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg viewBox={`0 0 ${W} 190`} role="img" style={{ width: "64cqw", height: "30cqw" }}>
        <g className="sc-svg-item" data-on={beat > 0}>
          <line x1={x0 - 14} y1={110} x2={x1 + 14} y2={110} stroke="#2d3142" strokeWidth={4} strokeLinecap="round" />
          {Array.from({ length: ticks + 1 }, (_, i) => {
            const n = v.min + i * v.step;
            const x = xOf(n);
            const major = i % labelEvery === 0;
            return (
              <g key={i}>
                <line x1={x} y1={major ? 98 : 103} x2={x} y2={major ? 122 : 117} stroke="#2d3142" strokeWidth={major ? 3 : 2} />
                {major && (
                  <text x={x} y={148} textAnchor="middle" fontSize={17} fontWeight={700} fill="#2d3142">
                    {fmt(n)}
                  </text>
                )}
              </g>
            );
          })}
        </g>
        {v.marks.map((m, i) => (
          <g key={i} className="sc-svg-item" data-on={beat > i + 1}>
            <circle cx={xOf(m.at)} cy={110} r={11} fill={PALETTE[(i + 1) % PALETTE.length]} stroke="#fff" strokeWidth={3} />
            <line x1={xOf(m.at)} y1={99} x2={xOf(m.at)} y2={70} stroke={PALETTE[(i + 1) % PALETTE.length]} strokeWidth={3} />
            <text x={xOf(m.at)} y={58} textAnchor="middle" fontSize={20} fontWeight={800} fill={PALETTE[(i + 1) % PALETTE.length]}>
              {m.label ?? fmt(m.at)}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ----------------------------------------------------------------- steps */

function Steps({ v, beat }: { v: Extract<SceneVisual, { kind: "steps" }>; beat: number }) {
  const many = v.lines.length > 5;
  return (
    <div className="flex h-full w-full flex-col justify-center" style={{ gap: many ? "0.9cqw" : "1.4cqw", maxWidth: "64cqw" }}>
      {v.lines.map((line, i) => (
        <Item
          key={i}
          on={beat > i}
          className="flex items-center"
          style={{
            gap: "1.8cqw",
            background: "var(--sc-card)",
            border: `0.25cqw solid ${beat === i + 1 ? "var(--sc-orange)" : "var(--sc-blue-soft)"}`,
            borderRadius: "1.4cqw",
            padding: many ? "0.8cqw 1.6cqw" : "1.2cqw 1.8cqw",
          }}
        >
          <span
            className="grid shrink-0 place-items-center rounded-full font-extrabold text-white"
            style={{ height: "3.6cqw", width: "3.6cqw", background: PALETTE[i % PALETTE.length], fontSize: fs(2.2) }}
          >
            {i + 1}
          </span>
          <span className="font-semibold" style={{ fontSize: fs(many ? 2.5 : 2.9) }}>
            {line}
          </span>
        </Item>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ flow */

function Flow({ v, beat }: { v: Extract<SceneVisual, { kind: "flow" }>; beat: number }) {
  const small = v.nodes.length > 4;
  return (
    <div className="flex h-full w-full flex-wrap items-center justify-center" style={{ gap: small ? "1.2cqw" : "1.8cqw", maxWidth: "66cqw" }}>
      {v.nodes.map((n, i) => (
        <div key={i} className="flex items-center" style={{ gap: small ? "1.2cqw" : "1.8cqw" }}>
          {i > 0 && (
            <Item on={beat > i} className="font-extrabold" style={{ fontSize: fs(4), color: "var(--sc-orange)" }}>
              <span aria-hidden>➜</span>
            </Item>
          )}
          <Item
            on={beat > i}
            className="flex flex-col items-center text-center"
            style={{
              background: "var(--sc-card)",
              border: `0.3cqw solid ${PALETTE[i % PALETTE.length]}`,
              borderRadius: "1.8cqw",
              padding: small ? "1cqw 1.2cqw" : "1.6cqw 2cqw",
              minWidth: small ? "9cqw" : "12cqw",
              maxWidth: small ? "13cqw" : "16cqw",
            }}
          >
            {n.emoji && (
              <span aria-hidden style={{ fontSize: small ? "4.6cqw" : "6cqw", lineHeight: 1.1 }}>
                {n.emoji}
              </span>
            )}
            <span className="font-bold" style={{ fontSize: fs(small ? 2.1 : 2.6) }}>
              {n.label}
            </span>
          </Item>
        </div>
      ))}
      {v.loop && (
        <Item on={beat >= v.nodes.length} className="font-extrabold" style={{ fontSize: fs(4.4), color: "var(--sc-green)" }}>
          <span aria-hidden>↻</span>
        </Item>
      )}
    </div>
  );
}

/* --------------------------------------------------------------- compare */

function CompareCol({
  side,
  color,
  titleOn,
  pointOn,
}: {
  side: { title: string; points: string[]; emoji?: string };
  color: string;
  titleOn: boolean;
  pointOn: (j: number) => boolean;
}) {
  return (
    <div className="flex flex-1 flex-col" style={{ gap: "1cqw" }}>
      <Item
        on={titleOn}
        className="text-center font-extrabold text-white"
        style={{ background: color, borderRadius: "1.4cqw", padding: "1cqw 1.2cqw", fontSize: fs(3) }}
      >
        {side.emoji && <span aria-hidden>{side.emoji} </span>}
        {side.title}
      </Item>
      {side.points.map((p, j) => (
        <Item
          key={j}
          on={pointOn(j)}
          className="font-semibold"
          style={{ background: "var(--sc-card)", border: `0.25cqw solid ${color}`, borderRadius: "1.2cqw", padding: "0.9cqw 1.4cqw", fontSize: fs(2.5) }}
        >
          {p}
        </Item>
      ))}
    </div>
  );
}

function Compare({ v, beat }: { v: Extract<SceneVisual, { kind: "compare" }>; beat: number }) {
  const lp = v.left.points.length;
  return (
    <div className="flex h-full w-full items-start justify-center" style={{ gap: "2.4cqw", maxWidth: "66cqw", paddingTop: "1cqw" }}>
      <CompareCol side={v.left} color="#2b4a9a" titleOn={beat > 0} pointOn={(j) => beat > 2 + j} />
      <CompareCol side={v.right} color="#ff8a3d" titleOn={beat > 1} pointOn={(j) => beat > 2 + lp + j} />
    </div>
  );
}

/* ----------------------------------------------------------------- table */

function Table({ v, beat }: { v: Extract<SceneVisual, { kind: "table" }>; beat: number }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <table className="border-separate" style={{ borderSpacing: "0.6cqw", maxWidth: "64cqw" }}>
        <thead>
          <tr className="sc-item" data-on={beat > 0}>
            {v.headers.map((h, i) => (
              <th key={i} className="font-extrabold text-white" style={{ background: PALETTE[i % PALETTE.length], borderRadius: "1cqw", padding: "1cqw 1.6cqw", fontSize: fs(2.7) }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {v.rows.map((row, r) => (
            <tr key={r} className="sc-item" data-on={beat > r + 1}>
              {row.map((cell, c) => (
                <td key={c} className="text-center font-semibold" style={{ background: "var(--sc-card)", border: "0.2cqw solid var(--sc-blue-soft)", borderRadius: "1cqw", padding: "0.9cqw 1.4cqw", fontSize: fs(2.6) }}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ grid */

function Grid({ v, beat }: { v: Extract<SceneVisual, { kind: "grid" }>; beat: number }) {
  const columns = v.columns ?? (v.count <= 6 ? v.count : v.count <= 24 ? Math.ceil(v.count / Math.ceil(v.count / 8)) : 10);
  const rows = Math.ceil(v.count / columns);
  const cell = Math.min(7.5, 40 / Math.max(columns * 1.15, rows * 1.5), 50 / columns);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center" style={{ gap: "1.6cqw" }}>
      <div className="grid" style={{ gridTemplateColumns: `repeat(${columns}, ${cell}cqw)`, gap: "0.6cqw" }}>
        {Array.from({ length: v.count }, (_, i) => (
          <div
            key={i}
            className="sc-item grid place-items-center"
            data-on={beat > 0}
            style={{
              height: `${cell}cqw`,
              width: `${cell}cqw`,
              fontSize: `${cell * 0.72}cqw`,
              lineHeight: 1,
              borderRadius: "1cqw",
              transitionDelay: `${Math.min(i * 35, 900)}ms`,
              background: v.highlight && beat > 1 && i < v.highlight ? "var(--sc-green-soft)" : "transparent",
              outline: v.highlight && beat > 1 && i < v.highlight ? "0.3cqw solid var(--sc-green)" : "none",
            }}
          >
            <span aria-hidden>{v.emoji}</span>
          </div>
        ))}
      </div>
      {v.label && (
        <div className="font-bold" style={{ fontSize: fs(3.2), color: "var(--sc-blue)" }}>
          {v.label}
        </div>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------- shape */

function polygonPoints(shape: Exclude<Extract<SceneVisual, { kind: "shape" }>["shape"], "circle">): [number, number][] {
  switch (shape) {
    case "triangle":
      return [[150, 28], [48, 190], [252, 190]];
    case "square":
      return [[82, 32], [218, 32], [218, 168], [82, 168]];
    case "rectangle":
      return [[40, 56], [260, 56], [260, 164], [40, 164]];
    case "pentagon":
    case "hexagon": {
      const n = shape === "pentagon" ? 5 : 6;
      return Array.from({ length: n }, (_, i) => {
        const a = -Math.PI / 2 + (i / n) * 2 * Math.PI;
        return [150 + 92 * Math.cos(a), 112 + 92 * Math.sin(a)] as [number, number];
      });
    }
  }
}

function Shape({ v, beat }: { v: Extract<SceneVisual, { kind: "shape" }>; beat: number }) {
  const labels = v.labels ?? [];
  const isCircle = v.shape === "circle";
  const pts = v.shape === "circle" ? [] : polygonPoints(v.shape);
  const cx = pts.length ? pts.reduce((s, p) => s + p[0], 0) / pts.length : 150;
  const cy = pts.length ? pts.reduce((s, p) => s + p[1], 0) / pts.length : 112;
  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <svg viewBox="0 0 300 224" role="img" aria-label={v.shape} style={{ height: "33cqw", width: "44cqw" }}>
        <g className="sc-svg-item" data-on={beat > 0}>
          {isCircle ? (
            <>
              <circle cx={150} cy={112} r={84} fill="#dbe5ff" stroke="#2b4a9a" strokeWidth={5} />
              <line x1={150} y1={112} x2={234} y2={112} stroke="#ff8a3d" strokeWidth={4} />
              <circle cx={150} cy={112} r={5} fill="#2b4a9a" />
            </>
          ) : (
            <polygon points={pts.map((p) => p.join(",")).join(" ")} fill="#dbe5ff" stroke="#2b4a9a" strokeWidth={5} strokeLinejoin="round" />
          )}
        </g>
        {labels.map((label, i) => {
          let x: number;
          let y: number;
          if (isCircle) {
            x = i === 0 ? 192 : 150;
            y = i === 0 ? 102 : 112 - 94;
          } else {
            const a = pts[i % pts.length];
            const b = pts[(i + 1) % pts.length];
            const mx = (a[0] + b[0]) / 2;
            const my = (a[1] + b[1]) / 2;
            const dx = mx - cx;
            const dy = my - cy;
            const len = Math.hypot(dx, dy) || 1;
            x = mx + (dx / len) * 20;
            y = my + (dy / len) * 20 + 5;
          }
          return (
            <g key={i} className="sc-svg-item" data-on={beat > i + 1}>
              <text x={x} y={y} textAnchor="middle" fontSize={18} fontWeight={800} fill={PALETTE[(i + 1) % PALETTE.length]}>
                {label}
              </text>
            </g>
          );
        })}
      </svg>
      {v.caption && (
        <div className="font-bold" style={{ fontSize: fs(2.8), color: "var(--sc-blue)" }}>
          {v.caption}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------- timeline */

function Timeline({ v, beat }: { v: Extract<SceneVisual, { kind: "timeline" }>; beat: number }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-center" style={{ maxWidth: "62cqw", gap: "1.2cqw", paddingLeft: "2cqw" }}>
      <div style={{ position: "absolute", left: "3.1cqw", top: "6%", bottom: "6%", width: "0.5cqw", background: "var(--sc-blue-soft)", borderRadius: "1cqw" }} />
      {v.events.map((e, i) => (
        <Item key={i} on={beat > i} className="relative flex items-center" style={{ gap: "2cqw" }}>
          <span className="z-10 shrink-0 rounded-full" style={{ height: "2.4cqw", width: "2.4cqw", background: PALETTE[i % PALETTE.length], border: "0.4cqw solid #fff" }} />
          <span className="shrink-0 font-extrabold" style={{ fontSize: fs(2.7), color: PALETTE[i % PALETTE.length], minWidth: "9cqw" }}>
            {e.when}
          </span>
          <span className="font-semibold" style={{ fontSize: fs(2.6) }}>
            {e.what}
          </span>
        </Item>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------- labelled */

function Labelled({ v, beat }: { v: Extract<SceneVisual, { kind: "labelled" }>; beat: number }) {
  const left = v.callouts.map((c, i) => ({ c, i })).filter((x) => x.i % 2 === 0);
  const right = v.callouts.map((c, i) => ({ c, i })).filter((x) => x.i % 2 === 1);
  const col = (items: { c: { label: string; text?: string }; i: number }[], align: "right" | "left") => (
    <div className="flex flex-col justify-center" style={{ gap: "1.4cqw", width: "21cqw" }}>
      {items.map(({ c, i }) => (
        <Item
          key={i}
          on={beat > i + 1}
          style={{
            background: "var(--sc-card)",
            border: `0.3cqw solid ${PALETTE[i % PALETTE.length]}`,
            borderRadius: "1.4cqw",
            padding: "1cqw 1.4cqw",
            textAlign: align === "right" ? "right" : "left",
          }}
        >
          <div className="font-extrabold" style={{ fontSize: fs(2.5), color: PALETTE[i % PALETTE.length] }}>
            {c.label}
          </div>
          {c.text && (
            <div className="font-medium" style={{ fontSize: fs(2), color: "var(--sc-ink-soft)" }}>
              {c.text}
            </div>
          )}
        </Item>
      ))}
    </div>
  );
  return (
    <div className="flex h-full w-full items-center justify-center" style={{ gap: "2cqw" }}>
      {col(left, "right")}
      <Item on={beat > 0} className="grid place-items-center rounded-full" style={{ height: "22cqw", width: "22cqw", background: "var(--sc-blue-soft)", fontSize: "12cqw", lineHeight: 1 }}>
        <span aria-hidden>{v.emoji}</span>
      </Item>
      {col(right, "left")}
    </div>
  );
}

/* ------------------------------------------------------------------ quiz */

function Quiz({ v, beat }: { v: Extract<SceneVisual, { kind: "quiz" }>; beat: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  const reveal = beat >= v.options.length + 2 || picked === v.answer;
  return (
    <div className="flex h-full w-full flex-col justify-center" style={{ gap: "1.4cqw", maxWidth: "64cqw" }}>
      <Item on={beat > 0} className="font-extrabold" style={{ fontSize: fs(3.2), color: "var(--sc-ink)" }}>
        {v.question}
      </Item>
      <div className="grid grid-cols-2" style={{ gap: "1.2cqw" }}>
        {v.options.map((o, i) => {
          const isRight = reveal && i === v.answer;
          const isWrong = picked === i && i !== v.answer;
          return (
            <Item key={i} on={beat > i + 1}>
              <button
                type="button"
                onClick={() => setPicked(i)}
                aria-pressed={picked === i}
                className={`flex w-full items-center text-left font-bold ${isRight ? "sc-correct" : ""} ${isWrong ? "sc-shake" : ""}`}
                style={{
                  gap: "1.2cqw",
                  fontSize: fs(2.6),
                  background: isRight ? "var(--sc-green-soft)" : "var(--sc-card)",
                  border: `0.3cqw solid ${isRight ? "var(--sc-green)" : isWrong ? "var(--sc-red)" : "var(--sc-blue-soft)"}`,
                  borderRadius: "1.4cqw",
                  padding: "1.1cqw 1.4cqw",
                  cursor: "pointer",
                }}
              >
                <span className="grid shrink-0 place-items-center rounded-full font-extrabold text-white" style={{ height: "3.2cqw", width: "3.2cqw", background: isRight ? "var(--sc-green)" : PALETTE[i % PALETTE.length], fontSize: fs(2) }}>
                  {isRight ? "✓" : String.fromCharCode(65 + i)}
                </span>
                {o}
              </button>
            </Item>
          );
        })}
      </div>
      {v.explain && (
        <Item on={reveal} className="font-semibold" style={{ fontSize: fs(2.5), color: "var(--sc-green)" }}>
          {v.explain}
        </Item>
      )}
    </div>
  );
}

/* ----------------------------------------------------------------- recap */

function Recap({ v, beat }: { v: Extract<SceneVisual, { kind: "recap" }>; beat: number }) {
  return (
    <div className="flex h-full w-full flex-col justify-center" style={{ gap: "1.4cqw", maxWidth: "64cqw" }}>
      {v.points.map((p, i) => (
        <Item key={i} on={beat > i} className="flex items-center" style={{ gap: "1.6cqw" }}>
          <span className="grid shrink-0 place-items-center rounded-full font-extrabold text-white" style={{ height: "3.6cqw", width: "3.6cqw", background: "var(--sc-green)", fontSize: fs(2.2) }} aria-hidden>
            ✓
          </span>
          <span className="font-bold" style={{ fontSize: fs(3) }}>
            {p}
          </span>
        </Item>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ word */

function Word({ v, beat }: { v: Extract<SceneVisual, { kind: "word" }>; beat: number }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center" style={{ gap: "2.4cqw" }}>
      <div className="flex flex-wrap items-center justify-center" style={{ gap: "1.2cqw" }}>
        {v.pieces.map((p, i) => (
          <div key={i} className="flex items-center" style={{ gap: "1.2cqw" }}>
            {i > 0 && (
              <Item on={beat > i} className="font-extrabold" style={{ fontSize: fs(4), color: "var(--sc-ink-soft)" }}>
                +
              </Item>
            )}
            <Item
              on={beat > i}
              className="grid place-items-center font-extrabold text-white"
              style={{ minWidth: "9cqw", height: "9cqw", padding: "0 1.6cqw", borderRadius: "2cqw", background: PALETTE[i % PALETTE.length], fontSize: fs(5.4) }}
            >
              {p}
            </Item>
          </div>
        ))}
      </div>
      <Item on={beat > v.pieces.length} className="flex flex-col items-center" style={{ gap: "0.8cqw" }}>
        <div className="flex items-center" style={{ gap: "2cqw" }}>
          <span className="font-extrabold" style={{ fontSize: fs(4.4), color: "var(--sc-ink-soft)" }} aria-hidden>
            =
          </span>
          <span className="font-extrabold" style={{ fontSize: fs(8), color: "var(--sc-orange)" }}>
            {v.word}
          </span>
          {v.emoji && (
            <span style={{ fontSize: "8cqw", lineHeight: 1 }} aria-hidden>
              {v.emoji}
            </span>
          )}
        </div>
        {v.meaning && (
          <span className="font-bold" style={{ fontSize: fs(2.8), color: "var(--sc-blue)" }}>
            {v.meaning}
          </span>
        )}
      </Item>
    </div>
  );
}

/* --------------------------------------------------------------- switch */

export function SceneVisualView({ visual, beat }: { visual: SceneVisual; beat: number }) {
  switch (visual.kind) {
    case "hero":
      return <Hero v={visual} beat={beat} />;
    case "definition":
      return <Definition v={visual} beat={beat} />;
    case "pie":
      return <Pie v={visual} beat={beat} />;
    case "bars":
      return <Bars v={visual} beat={beat} />;
    case "numberline":
      return <NumberLine v={visual} beat={beat} />;
    case "steps":
      return <Steps v={visual} beat={beat} />;
    case "flow":
      return <Flow v={visual} beat={beat} />;
    case "compare":
      return <Compare v={visual} beat={beat} />;
    case "table":
      return <Table v={visual} beat={beat} />;
    case "grid":
      return <Grid v={visual} beat={beat} />;
    case "shape":
      return <Shape v={visual} beat={beat} />;
    case "timeline":
      return <Timeline v={visual} beat={beat} />;
    case "labelled":
      return <Labelled v={visual} beat={beat} />;
    case "quiz":
      // Remount per question so a picked answer never leaks into the next scene.
      return <Quiz key={visual.question} v={visual} beat={beat} />;
    case "recap":
      return <Recap v={visual} beat={beat} />;
    case "word":
      return <Word v={visual} beat={beat} />;
  }
}

export { beatCount };
