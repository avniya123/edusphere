"use client";

/**
 * "Vidya", EduSphere's AI tutor character.
 *
 * Pure inline SVG + CSS animation: no image request, so the explanation pane can
 * never show a blank or placeholder box, online or offline. States drive the
 * expression: idle (blinks, gentle bob), speaking (mouth animates), listening
 * (hand to ear), thinking (eyes up, dots), cheering (big smile, sparkles).
 */
export type TutorMood = "idle" | "speaking" | "listening" | "thinking" | "cheering";

const caption: Record<TutorMood, Record<"en" | "hi" | "te", string>> = {
  idle: { en: "Vidya is ready", hi: "विद्या तैयार है", te: "విద్య సిద్ధంగా ఉంది" },
  speaking: { en: "Vidya is explaining", hi: "विद्या समझा रही है", te: "విద్య వివరిస్తోంది" },
  listening: { en: "Vidya is listening", hi: "विद्या सुन रही है", te: "విద్య వింటోంది" },
  thinking: { en: "Vidya is thinking", hi: "विद्या सोच रही है", te: "విద్య ఆలోచిస్తోంది" },
  cheering: { en: "Vidya is cheering for you", hi: "विद्या आपके लिए खुश है", te: "విద్య మిమ్మల్ని అభినందిస్తోంది" },
};

export function TutorAvatar({
  mood,
  lang,
  size = 220,
  className,
}: {
  mood: TutorMood;
  lang: "en" | "hi" | "te";
  size?: number;
  className?: string;
}) {
  const label = caption[mood][lang];
  const eyesUp = mood === "thinking";
  return (
    <figure className={className} style={{ width: size }}>
      <svg
        viewBox="0 0 240 260"
        width={size}
        height={(size * 260) / 240}
        role="img"
        aria-label={label}
        className="animate-tutor-bob drop-shadow-[6px_8px_10px_rgba(150,160,185,0.45)]"
      >
        <defs>
          <radialGradient id="tutor-glow" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#fdfbff" />
            <stop offset="100%" stopColor="#dfe7f5" />
          </radialGradient>
          <linearGradient id="tutor-saree" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7ccfb2" />
            <stop offset="100%" stopColor="#3fa58a" />
          </linearGradient>
        </defs>

        {/* soft halo */}
        <circle cx="120" cy="122" r="112" fill="url(#tutor-glow)" />

        {/* body + saree pallu */}
        <path d="M44 252c4-52 34-84 76-84s72 32 76 84z" fill="url(#tutor-saree)" />
        <path d="M150 176c18 10 34 36 38 76h-26c-2-30-8-56-22-72z" fill="#f4b860" opacity="0.9" />
        <path d="M104 170h32l-4 16h-24z" fill="#e9b48e" />

        {/* hair back */}
        <ellipse cx="120" cy="98" rx="62" ry="66" fill="#2d2240" />
        <circle cx="166" cy="62" r="17" fill="#2d2240" />

        {/* face */}
        <ellipse cx="120" cy="106" rx="50" ry="56" fill="#f2c7a5" />
        <ellipse cx="72" cy="110" rx="8" ry="12" fill="#e9b48e" />
        <ellipse cx="168" cy="110" rx="8" ry="12" fill="#e9b48e" />
        <circle cx="72" cy="124" r="3.5" fill="#f4b860" />
        <circle cx="168" cy="124" r="3.5" fill="#f4b860" />

        {/* fringe */}
        <path d="M70 92c6-34 30-50 52-50 26 0 46 16 50 48-18-14-40-20-62-18-14 2-28 8-40 20z" fill="#2d2240" />

        {/* bindi */}
        <circle cx="120" cy="80" r="3.6" fill="#e0457b" />

        {/* brows */}
        <path d={eyesUp ? "M90 82q10-8 20-2" : "M90 86q10-6 20-1"} stroke="#2d2240" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d={eyesUp ? "M130 80q10-6 20 2" : "M130 85q10-5 20 1"} stroke="#2d2240" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* eyes */}
        <g className="animate-tutor-blink">
          <ellipse cx="100" cy="100" rx="7" ry="8.5" fill="#fff" />
          <ellipse cx="140" cy="100" rx="7" ry="8.5" fill="#fff" />
          <circle cx="101" cy={eyesUp ? 96 : 101} r="4.6" fill="#2d2240" />
          <circle cx="141" cy={eyesUp ? 96 : 101} r="4.6" fill="#2d2240" />
          <circle cx="102.5" cy={eyesUp ? 94.5 : 99.5} r="1.5" fill="#fff" />
          <circle cx="142.5" cy={eyesUp ? 94.5 : 99.5} r="1.5" fill="#fff" />
        </g>

        {/* cheeks */}
        <ellipse cx="88" cy="120" rx="9" ry="5" fill="#f19c9c" opacity="0.45" />
        <ellipse cx="152" cy="120" rx="9" ry="5" fill="#f19c9c" opacity="0.45" />

        {/* nose */}
        <path d="M120 106q-3 10 2 12" stroke="#d99a78" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* mouth */}
        {mood === "speaking" ? (
          <ellipse className="animate-tutor-talk" cx="120" cy="134" rx="10" ry="8" fill="#a8324f" />
        ) : mood === "cheering" ? (
          <path d="M100 128q20 24 40 0z" fill="#a8324f" />
        ) : mood === "thinking" ? (
          <path d="M110 136q8-4 18 0" stroke="#a8324f" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M106 130q14 12 28 0" stroke="#a8324f" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        )}

        {/* listening hand */}
        {mood === "listening" && (
          <g>
            <ellipse cx="62" cy="108" rx="13" ry="17" fill="#f2c7a5" />
            <path d="M44 86q-10 22 0 44M34 80q-16 30 0 60" stroke="#7ccfb2" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        )}

        {/* thinking dots */}
        {mood === "thinking" && (
          <g fill="#9aa7c4">
            <circle cx="186" cy="52" r="5" />
            <circle cx="202" cy="36" r="7" />
            <circle cx="222" cy="16" r="9" />
          </g>
        )}

        {/* cheer sparkles */}
        {mood === "cheering" && (
          <g fill="#f4b860">
            <path d="M30 40l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
            <path d="M206 46l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
            <path d="M200 150l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
          </g>
        )}
      </svg>
      <figcaption className="mt-2 text-center text-sm font-bold text-neo-ink-soft" aria-live="polite">
        {label}
      </figcaption>
    </figure>
  );
}
