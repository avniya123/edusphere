/**
 * Vidya as a teacher at the board, waist up (400 x 660). Every moving part is a prop so the video
 * renderer can draw one transparent sprite per pose and play them back in time with the voice:
 *   arm   - "rest" (hands low), "point" (pointing at the board, to the left), "open" (open hands)
 *   eyes  - "open" or "closed" (blink)
 *   mouth - 0 closed smile, 1 small, 2 wide
 */
export type PresenterArm = "rest" | "point" | "open";
export type PresenterPose = { arm: PresenterArm; eyes: "open" | "closed"; mouth: 0 | 1 | 2 };

const SKIN = "#f2c7a5";
const SKIN_SHADE = "#e3a984";
const HAIR = "#2d2240";
const BLOUSE = "#3fa58a";
const GOLD = "#f4b860";
const GOLD_DARK = "#e29a2f";

type Pt = [number, number];

/** Upper arm in blouse colour (it merges into the torso at the shoulder), forearm and hand in skin. */
function Arm({ shoulder, elbow, wrist, hand, handRot = 0 }: { shoulder: Pt; elbow: Pt; wrist: Pt; hand: Pt; handRot?: number }) {
  const line = (a: Pt, b: Pt) => `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={line(elbow, wrist)} stroke={SKIN_SHADE} strokeWidth={28} />
      <path d={line(elbow, wrist)} stroke={SKIN} strokeWidth={24} />
      <path d={`${line(shoulder, elbow)}`} stroke={BLOUSE} strokeWidth={46} />
      <circle cx={elbow[0]} cy={elbow[1]} r={23} fill={BLOUSE} />
      <ellipse cx={hand[0]} cy={hand[1]} rx={16} ry={21} fill={SKIN} stroke={SKIN_SHADE} strokeWidth={2} transform={`rotate(${handRot} ${hand[0]} ${hand[1]})`} />
    </g>
  );
}

export function PresenterFigure({ pose, className }: { pose: PresenterPose; className?: string }) {
  const { arm, eyes, mouth } = pose;

  // Viewer's left = the teacher's right arm (the one that points at the board).
  const SL: Pt = [80, 376];
  const SR: Pt = [340, 376];

  const left =
    arm === "point"
      ? { elbow: [46, 490] as Pt, wrist: [26, 396] as Pt, hand: [24, 374] as Pt, rot: -6 }
      : arm === "open"
        ? { elbow: [40, 516] as Pt, wrist: [28, 440] as Pt, hand: [26, 418] as Pt, rot: -8 }
        : { elbow: [64, 520] as Pt, wrist: [140, 596] as Pt, hand: [150, 610] as Pt, rot: 34 };
  const right =
    arm === "open"
      ? { elbow: [368, 516] as Pt, wrist: [378, 440] as Pt, hand: [380, 418] as Pt, rot: 8 }
      : { elbow: [356, 520] as Pt, wrist: [280, 596] as Pt, hand: [270, 610] as Pt, rot: -34 };

  return (
    <svg viewBox="0 0 400 660" width={400} height={660} className={className} aria-hidden style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="pf-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      {/* hair, back */}
      <ellipse cx="210" cy="190" rx="96" ry="104" fill={HAIR} />
      <circle cx="298" cy="98" r="30" fill={HAIR} />
      <circle cx="298" cy="98" r="12" fill="#3d2f57" />

      {/* neck */}
      <path d="M182 262h56v72q-28 20-56 0z" fill={SKIN_SHADE} />
      <path d="M188 262h44v62q-22 14-44 0z" fill={SKIN} />

      {/* torso with sloping shoulders */}
      <path d="M22 700V470C22 408 46 362 100 340c38-14 66-20 92-28h36c26 8 54 14 92 28 54 22 78 68 78 130v230z" fill={BLOUSE} />
      <path d="M22 700V470C22 408 46 362 100 340c38-14 66-20 92-28h36c26 8 54 14 92 28 54 22 78 68 78 130v230z" fill="url(#pf-shade)" />
      {/* neckline */}
      <path d="M176 316q34 46 68 0" fill={SKIN} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />

      {/* saree pallu over the left shoulder and across the chest */}
      <path d="M100 340C64 420 60 600 84 700h108c-22-120-2-258 54-368-20-6-36-12-54-20-30 12-60 20-92 28z" fill={GOLD} />
      <path d="M100 340C64 420 60 600 84 700" fill="none" stroke={GOLD_DARK} strokeWidth={6} />
      <path d="M128 352c-18 90-14 210 4 348M158 334c-16 100-8 230 8 366" fill="none" stroke={GOLD_DARK} strokeWidth={2.5} opacity={0.65} />
      <path d="M176 316q34 46 68 0" fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" />

      {/* arms, in front of the torso */}
      <Arm shoulder={SR} elbow={right.elbow} wrist={right.wrist} hand={right.hand} handRot={right.rot} />
      <Arm shoulder={SL} elbow={left.elbow} wrist={left.wrist} hand={left.hand} handRot={left.rot} />
      {arm === "point" && <path d="M22 362 L12 328" stroke={SKIN} strokeWidth={9} strokeLinecap="round" />}

      {/* ears and earrings */}
      <ellipse cx="136" cy="196" rx="12" ry="18" fill={SKIN_SHADE} />
      <ellipse cx="284" cy="196" rx="12" ry="18" fill={SKIN_SHADE} />
      <circle cx="136" cy="222" r="6" fill={GOLD} />
      <circle cx="284" cy="222" r="6" fill={GOLD} />

      {/* face */}
      <ellipse cx="210" cy="190" rx="74" ry="84" fill={SKIN} />

      {/* fringe and bindi */}
      <path d="M130 168c10-60 52-84 86-84 44 0 76 28 82 80-30-26-66-36-102-32-26 4-48 14-66 36z" fill={HAIR} />
      <circle cx="210" cy="132" r="5.5" fill="#e0457b" />

      {/* brows */}
      <path d="M160 160q16-10 34-2" stroke={HAIR} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M226 158q18-8 34 2" stroke={HAIR} strokeWidth={5} fill="none" strokeLinecap="round" />

      {/* eyes */}
      {eyes === "open" ? (
        <g>
          <ellipse cx="176" cy="188" rx="10.5" ry="12.5" fill="#fff" />
          <ellipse cx="244" cy="188" rx="10.5" ry="12.5" fill="#fff" />
          <circle cx="178" cy="190" r="6.8" fill={HAIR} />
          <circle cx="246" cy="190" r="6.8" fill={HAIR} />
          <circle cx="181" cy="186" r="2.6" fill="#fff" />
          <circle cx="249" cy="186" r="2.6" fill="#fff" />
        </g>
      ) : (
        <g stroke={HAIR} strokeWidth={4.5} fill="none" strokeLinecap="round">
          <path d="M162 190q14 10 28 0" />
          <path d="M230 190q14 10 28 0" />
        </g>
      )}

      {/* cheeks, nose */}
      <ellipse cx="154" cy="222" rx="15" ry="8" fill="#f19c9c" opacity={0.5} />
      <ellipse cx="266" cy="222" rx="15" ry="8" fill="#f19c9c" opacity={0.5} />
      <path d="M210 196q-6 18 4 22" stroke="#d99a78" strokeWidth={4} fill="none" strokeLinecap="round" />

      {/* mouth */}
      {mouth === 0 && <path d="M186 244q24 20 48 0" stroke="#a8324f" strokeWidth={5} fill="none" strokeLinecap="round" />}
      {mouth === 1 && <ellipse cx="210" cy="250" rx="14" ry="7" fill="#a8324f" />}
      {mouth === 2 && (
        <g>
          <ellipse cx="210" cy="252" rx="19" ry="15" fill="#a8324f" />
          <ellipse cx="210" cy="260" rx="11" ry="6" fill="#e0707f" />
        </g>
      )}
    </svg>
  );
}
