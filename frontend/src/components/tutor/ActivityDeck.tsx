"use client";

import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Check, GripVertical, Minus, Plus, RotateCcw, Shuffle } from "lucide-react";
import { NeoButton, NeoCard, NeoChip, NeoIconButton, NeoInset, NeoSegmented } from "@/components/neo/Neo";
import type { TeachingLanguage } from "@/types";
import type { SyllabusSubject, SyllabusTopic } from "@/types/rag";

type L = TeachingLanguage;
const T = {
  scramble: { en: "Word Scramble", hi: "शब्द पहेली", te: "పద పజిల్" },
  scrambleHelp: {
    en: "Tap the letters in the right order to make the word.",
    hi: "सही क्रम में अक्षर दबाकर शब्द बनाओ।",
    te: "సరైన క్రమంలో అక్షరాలను నొక్కి పదం తయారు చేయండి.",
  },
  order: { en: "Put in Order", hi: "क्रम में लगाओ", te: "క్రమంలో పెట్టండి" },
  orderHelp: {
    en: "Drag the cards (or use the arrows) into the right order.",
    hi: "कार्ड खींचकर (या तीरों से) सही क्रम में लगाओ।",
    te: "కార్డులను లాగి (లేదా బాణాలతో) సరైన క్రమంలో పెట్టండి.",
  },
  fraction: { en: "Fraction Builder", hi: "भिन्न बनाओ", te: "భిన్నం తయారు చేయండి" },
  numberLine: { en: "Number Line", hi: "संख्या रेखा", te: "సంఖ్యా రేఖ" },
  quick: { en: "Quick Check", hi: "झटपट जाँच", te: "త్వరిత పరీక్ష" },
  check: { en: "Check", hi: "जाँचो", te: "చూడండి" },
  reset: { en: "Try again", hi: "फिर से", te: "మళ్ళీ" },
  correct: { en: "Correct! Well done!", hi: "सही! शाबाश!", te: "సరైనది! భేష్!" },
  notYet: { en: "Not yet, try again!", hi: "अभी नहीं, फिर कोशिश करो!", te: "ఇంకా కాదు, మళ్ళీ ప్రయత్నించండి!" },
  shade: { en: "Shade", hi: "रंगो", te: "రంగు వేయండి" },
  parts: { en: "equal parts", hi: "बराबर हिस्से", te: "సమాన భాగాలు" },
  equals: { en: "Same as", hi: "बराबर है", te: "దీనికి సమానం" },
  place: { en: "Move the marker to", hi: "निशान को यहाँ ले जाओ:", te: "గుర్తును ఇక్కడికి జరపండి:" },
  done: { en: "activities done", hi: "गतिविधियाँ पूरी", te: "కార్యకలాపాలు పూర్తి" },
  whichTrue: {
    en: "Which sentence is from this lesson?",
    hi: "इनमें से कौन-सा वाक्य इस पाठ का है?",
    te: "వీటిలో ఏ వాక్యం ఈ పాఠంలోనిది?",
  },
  smallToBig: {
    en: "Smallest to biggest",
    hi: "सबसे छोटे से सबसे बड़ा",
    te: "చిన్నది నుండి పెద్దది వరకు",
  },
} satisfies Record<string, Record<L, string>>;

const tr = (key: keyof typeof T, lang: L) => T[key][lang];

/** Splits text into user-perceived characters so Telugu/Hindi conjuncts (e.g. "క్ష") stay whole. */
function graphemes(word: string, lang: L): string[] {
  const Seg = (Intl as unknown as { Segmenter?: typeof Intl.Segmenter }).Segmenter;
  if (Seg) return Array.from(new Seg(lang, { granularity: "grapheme" }).segment(word), (s) => s.segment);
  return Array.from(word);
}

/** Deterministic shuffle (seeded by the topic) so server and client renders agree. */
function seededShuffle<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const j = h % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  if (out.length > 1 && out.every((v, i) => v === items[i])) out.push(out.shift() as T);
  return out;
}

function localized(value: { en: string; te: string; hi?: string } | undefined, lang: L): string {
  if (!value) return "";
  return (lang === "hi" ? value.hi : value[lang]) || value.en;
}

/* ------------------------------------------------------------------ */

function Feedback({ ok, lang }: { ok: boolean | null; lang: L }) {
  if (ok === null) return null;
  return (
    <p role="status" className={`mt-3 text-base font-bold ${ok ? "text-neo-mint-ink" : "text-neo-peach-ink"}`}>
      {ok ? tr("correct", lang) : tr("notYet", lang)}
    </p>
  );
}

function WordScramble({ word, lang, onSolved }: { word: string; lang: L; onSolved: () => void }) {
  const letters = useMemo(() => graphemes(word, lang), [word, lang]);
  const pool = useMemo(
    () => seededShuffle(letters.map((g, i) => ({ g, i })), word),
    [letters, word],
  );
  const [picked, setPicked] = useState<number[]>([]);
  const [ok, setOk] = useState<boolean | null>(null);

  const answer = picked.map((i) => letters[i]).join("");
  const pick = (i: number) => {
    const next = [...picked, i];
    setPicked(next);
    if (next.length === letters.length) {
      const good = next.map((k) => letters[k]).join("") === word;
      setOk(good);
      if (good) onSolved();
    }
  };

  return (
    <div>
      <p className="reading-text text-neo-ink-soft">{tr("scrambleHelp", lang)}</p>
      <NeoInset className="my-4 flex min-h-16 flex-wrap items-center gap-2 text-2xl font-extrabold" aria-live="polite">
        <span lang={lang}>{answer || " "}</span>
      </NeoInset>
      <div className="flex flex-wrap gap-3">
        {pool.map(({ g, i }) => (
          <NeoButton
            key={i}
            lang={lang}
            disabled={picked.includes(i) || ok === true}
            onClick={() => pick(i)}
            className="min-w-14 text-2xl"
            aria-label={g}
          >
            {g}
          </NeoButton>
        ))}
      </div>
      <div className="mt-4 flex gap-3">
        <NeoButton
          icon={<RotateCcw className="size-4" aria-hidden />}
          onClick={() => {
            setPicked([]);
            setOk(null);
          }}
        >
          {tr("reset", lang)}
        </NeoButton>
      </div>
      <Feedback ok={ok} lang={lang} />
    </div>
  );
}

function DragOrder({
  items,
  lang,
  seed,
  onSolved,
}: {
  items: string[];
  lang: L;
  seed: string;
  onSolved: () => void;
}) {
  const [order, setOrder] = useState(() => seededShuffle(items.map((_, i) => i), seed));
  const [dragFrom, setDragFrom] = useState<number | null>(null);
  const [ok, setOk] = useState<boolean | null>(null);

  const move = (from: number, to: number) => {
    if (to < 0 || to >= order.length || from === to) return;
    const next = order.slice();
    const [m] = next.splice(from, 1);
    next.splice(to, 0, m);
    setOrder(next);
    setOk(null);
  };

  return (
    <div>
      <p className="reading-text text-neo-ink-soft">{tr("orderHelp", lang)}</p>
      <ol className="mt-4 space-y-3">
        {order.map((itemIdx, pos) => (
          <li
            key={itemIdx}
            draggable
            onDragStart={() => setDragFrom(pos)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (dragFrom !== null) move(dragFrom, pos);
              setDragFrom(null);
            }}
            className="neo-raised-sm flex cursor-grab items-center gap-3 p-3 active:cursor-grabbing"
          >
            <GripVertical className="size-5 shrink-0 text-neo-ink-soft" aria-hidden />
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-neo-sky font-extrabold text-neo-sky-ink">
              {pos + 1}
            </span>
            <span lang={lang} className="reading-text flex-1 font-semibold">
              {items[itemIdx]}
            </span>
            <NeoIconButton label="Move up" className="!size-10" disabled={pos === 0} onClick={() => move(pos, pos - 1)}>
              <ArrowUp className="size-4" aria-hidden />
            </NeoIconButton>
            <NeoIconButton
              label="Move down"
              className="!size-10"
              disabled={pos === order.length - 1}
              onClick={() => move(pos, pos + 1)}
            >
              <ArrowDown className="size-4" aria-hidden />
            </NeoIconButton>
          </li>
        ))}
      </ol>
      <NeoButton
        tone="mint"
        className="mt-4"
        icon={<Check className="size-4" aria-hidden />}
        onClick={() => {
          const good = order.every((v, i) => v === i);
          setOk(good);
          if (good) onSolved();
        }}
      >
        {tr("check", lang)}
      </NeoButton>
      <Feedback ok={ok} lang={lang} />
    </div>
  );
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function FractionSandbox({ lang, seed, onSolved }: { lang: L; seed: string; onSolved: () => void }) {
  const targets = useMemo(() => seededShuffle([[3, 4], [2, 5], [5, 8], [2, 3], [1, 2], [4, 6]], seed), [seed]);
  const [round, setRound] = useState(0);
  const [den, setDen] = useState(4);
  const [shaded, setShaded] = useState<boolean[]>(() => Array(4).fill(false));
  const [ok, setOk] = useState<boolean | null>(null);
  const [tn, td] = targets[round % targets.length];
  const num = shaded.filter(Boolean).length;
  const g = num > 0 ? gcd(num, den) : 1;

  const setDenominator = (d: number) => {
    const clamped = Math.max(2, Math.min(12, d));
    setDen(clamped);
    setShaded(Array(clamped).fill(false));
    setOk(null);
  };

  const r = 90;
  const slices = Array.from({ length: den }, (_, i) => {
    const a0 = (i / den) * 2 * Math.PI - Math.PI / 2;
    const a1 = ((i + 1) / den) * 2 * Math.PI - Math.PI / 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const d = `M100 100 L${100 + r * Math.cos(a0)} ${100 + r * Math.sin(a0)} A${r} ${r} 0 ${large} 1 ${100 + r * Math.cos(a1)} ${100 + r * Math.sin(a1)} Z`;
    return { i, d };
  });

  return (
    <div className="grid items-center gap-6 md:grid-cols-[220px_1fr]">
      <svg viewBox="0 0 200 200" className="mx-auto w-52" role="group" aria-label={`${num}/${den}`}>
        {slices.map(({ i, d }) => (
          <path
            key={`${den}-${i}`}
            d={d}
            role="button"
            tabIndex={0}
            aria-pressed={shaded[i]}
            aria-label={`${i + 1} / ${den}`}
            onClick={() => {
              setShaded((s) => s.map((v, k) => (k === i ? !v : v)));
              setOk(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setShaded((s) => s.map((v, k) => (k === i ? !v : v)));
                setOk(null);
              }
            }}
            fill={shaded[i] ? "#ff9f6b" : "#fff3dc"}
            stroke="#c8762f"
            strokeWidth="2.5"
            className="cursor-pointer outline-none focus-visible:stroke-[#0f4c8a] focus-visible:stroke-[5]"
          />
        ))}
      </svg>
      <div>
        <p className="reading-text font-bold">
          {tr("shade", lang)} <span className="text-3xl text-neo-peach-ink">{tn}/{td}</span>
        </p>
        <div className="mt-3 flex items-center gap-3">
          <NeoIconButton label="Fewer parts" onClick={() => setDenominator(den - 1)}>
            <Minus className="size-4" aria-hidden />
          </NeoIconButton>
          <NeoInset className="min-w-28 py-2 text-center font-extrabold">
            {den} {tr("parts", lang)}
          </NeoInset>
          <NeoIconButton label="More parts" onClick={() => setDenominator(den + 1)}>
            <Plus className="size-4" aria-hidden />
          </NeoIconButton>
        </div>
        <p className="mt-4 text-4xl font-extrabold" aria-live="polite">
          {num}/{den}
          {g > 1 && (
            <span className="ml-3 text-lg font-bold text-neo-ink-soft">
              {tr("equals", lang)} {num / g}/{den / g}
            </span>
          )}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <NeoButton
            tone="mint"
            icon={<Check className="size-4" aria-hidden />}
            onClick={() => {
              // Any equivalent fraction counts: 4/8 shades the same amount as 2/4 and 1/2.
              const good = num * td === tn * den && num > 0;
              setOk(good);
              if (good) onSolved();
            }}
          >
            {tr("check", lang)}
          </NeoButton>
          <NeoButton
            icon={<Shuffle className="size-4" aria-hidden />}
            onClick={() => {
              setRound((x) => x + 1);
              setDenominator(4);
            }}
          >
            {tr("reset", lang)}
          </NeoButton>
        </div>
        <Feedback ok={ok} lang={lang} />
      </div>
    </div>
  );
}

function NumberLine({ grade, lang, seed, onSolved }: { grade: number; lang: L; seed: string; onSolved: () => void }) {
  const max = grade <= 2 ? 20 : grade <= 4 ? 100 : 1000;
  const step = max / 20;
  const targets = useMemo(
    () => seededShuffle(Array.from({ length: 19 }, (_, i) => (i + 1) * step), seed).slice(0, 5),
    [seed, step],
  );
  const [round, setRound] = useState(0);
  const [value, setValue] = useState(0);
  const [ok, setOk] = useState<boolean | null>(null);
  const target = targets[round % targets.length];
  return (
    <div>
      <p className="reading-text font-bold">
        {tr("place", lang)} <span className="text-3xl text-neo-sky-ink">{target}</span>
      </p>
      <NeoInset className="mt-4 px-5 py-6">
        <input
          type="range"
          min={0}
          max={max}
          step={step}
          value={value}
          aria-label={tr("numberLine", lang)}
          onChange={(e) => {
            setValue(Number(e.target.value));
            setOk(null);
          }}
          className="w-full accent-[#0f4c8a]"
        />
        <div className="mt-2 flex justify-between text-sm font-bold text-neo-ink-soft">
          <span>0</span>
          <span>{max / 2}</span>
          <span>{max}</span>
        </div>
      </NeoInset>
      <p className="mt-3 text-3xl font-extrabold" aria-live="polite">
        {value}
      </p>
      <div className="mt-3 flex gap-3">
        <NeoButton
          tone="mint"
          icon={<Check className="size-4" aria-hidden />}
          onClick={() => {
            const good = value === target;
            setOk(good);
            if (good) onSolved();
          }}
        >
          {tr("check", lang)}
        </NeoButton>
        <NeoButton
          icon={<Shuffle className="size-4" aria-hidden />}
          onClick={() => {
            setRound((x) => x + 1);
            setOk(null);
          }}
        >
          {tr("reset", lang)}
        </NeoButton>
      </div>
      <Feedback ok={ok} lang={lang} />
    </div>
  );
}

function QuickCheck({
  correct,
  distractors,
  lang,
  seed,
  onSolved,
}: {
  correct: string;
  distractors: string[];
  lang: L;
  seed: string;
  onSolved: () => void;
}) {
  const options = useMemo(() => seededShuffle([correct, ...distractors.slice(0, 2)], seed), [correct, distractors, seed]);
  const [choice, setChoice] = useState<string | null>(null);
  const ok = choice === null ? null : choice === correct;
  return (
    <div>
      <p className="reading-text font-bold">{tr("whichTrue", lang)}</p>
      <div className="mt-4 space-y-3">
        {options.map((opt) => (
          <NeoButton
            key={opt}
            lang={lang}
            aria-pressed={choice === opt}
            className="reading-text h-auto w-full justify-start py-3 text-left font-semibold"
            onClick={() => {
              setChoice(opt);
              if (opt === correct) onSolved();
            }}
          >
            {opt}
          </NeoButton>
        ))}
      </div>
      <Feedback ok={ok} lang={lang} />
    </div>
  );
}

/* ------------------------------------------------------------------ */

export interface ActivityDeckProps {
  subject: SyllabusSubject;
  topic: SyllabusTopic;
  lang: L;
  /** Lesson-step labels in teaching order (e.g. the video's scene titles). */
  lessonSteps?: string[];
}

export function ActivityDeck({ subject, topic, lang, lessonSteps }: ActivityDeckProps) {
  const isMaths = /math/i.test(subject.id);
  const isFraction = isMaths && /fraction|భిన్న|भिन्न/i.test(`${topic.title.en} ${topic.concepts.join(" ")}`);

  const scrambleWord = useMemo(() => {
    const titleWord = localized(topic.title, lang)
      .split(/[\s,:()\-—/]+/)
      .map((w) => w.replace(/[^\p{L}\p{M}]/gu, ""))
      .filter((w) => graphemes(w, lang).length >= 3 && graphemes(w, lang).length <= 9)
      .sort((a, b) => b.length - a.length)[0];
    if (isFraction) return lang === "te" ? "భిన్నం" : lang === "hi" ? "भिन्न" : "FRACTION";
    return (titleWord || topic.concepts[0] || subject.name.en).toUpperCase();
  }, [topic, lang, isFraction, subject.name.en]);

  const orderItems = useMemo(() => {
    if (isFraction) return ["1/8", "1/4", "1/2", "3/4"];
    if (lessonSteps && lessonSteps.length >= 3) return lessonSteps.slice(0, 5);
    const points = topic.keyPoints.map((k) => localized(k, lang)).filter(Boolean);
    return points.length >= 3 ? points.slice(0, 4) : [localized(topic.title, lang), ...points].slice(0, 4);
  }, [isFraction, lessonSteps, topic, lang]);

  const quick = useMemo(() => {
    const correct = localized(topic.keyPoints[0] ?? topic.summary, lang);
    const others = subject.lessons
      .flatMap((l) => l.topics)
      .filter((t) => t.id !== topic.id)
      .map((t) => localized(t.keyPoints[0] ?? t.summary, lang))
      .filter((s) => s && s !== correct);
    return { correct, distractors: seededShuffle(others, topic.id).slice(0, 2) };
  }, [subject, topic, lang]);

  const third: { key: string; label: string } = isFraction
    ? { key: "fraction", label: tr("fraction", lang) }
    : isMaths
      ? { key: "numberLine", label: tr("numberLine", lang) }
      : { key: "quick", label: tr("quick", lang) };

  const tabs = [
    { key: "scramble", label: tr("scramble", lang) },
    { key: "order", label: isFraction ? `${tr("order", lang)}: ${tr("smallToBig", lang)}` : tr("order", lang) },
    third,
  ];
  const [active, setActive] = useState(tabs[0].key);
  const [solved, setSolved] = useState<Set<string>>(() => new Set());
  const markSolved = (key: string) => setSolved((s) => new Set(s).add(key));

  return (
    <NeoCard aria-labelledby="activity-heading">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="activity-heading" className="text-xl font-extrabold">
          {tabs.find((t) => t.key === active)?.label}
        </h2>
        <NeoChip tone="mint">
          {solved.size}/{tabs.length} {tr("done", lang)}
        </NeoChip>
      </div>
      <NeoSegmented
        className="mt-4 flex-wrap"
        label="Activities"
        value={active}
        onChange={setActive}
        options={tabs.map((t) => ({ value: t.key, label: `${solved.has(t.key) ? "✓ " : ""}${t.label}` }))}
      />
      <div className="mt-6" key={`${active}-${lang}`}>
        {active === "scramble" && <WordScramble word={scrambleWord} lang={lang} onSolved={() => markSolved("scramble")} />}
        {active === "order" && (
          <DragOrder items={orderItems} lang={lang} seed={topic.id} onSolved={() => markSolved("order")} />
        )}
        {active === "fraction" && <FractionSandbox lang={lang} seed={topic.id} onSolved={() => markSolved("fraction")} />}
        {active === "numberLine" && (
          <NumberLine grade={subject.classGrade} lang={lang} seed={topic.id} onSolved={() => markSolved("numberLine")} />
        )}
        {active === "quick" && (
          <QuickCheck
            correct={quick.correct}
            distractors={quick.distractors}
            lang={lang}
            seed={topic.id}
            onSolved={() => markSolved("quick")}
          />
        )}
      </div>
    </NeoCard>
  );
}
