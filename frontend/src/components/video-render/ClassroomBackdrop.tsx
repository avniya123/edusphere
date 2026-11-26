/**
 * The classroom behind the smart board in the explanation videos (1280 x 720, flat illustration).
 * Mostly covered by the board and the teacher; what shows is the bunting, the window, the shelf,
 * the clock, a plant and the front of a desk, so the frame reads as "a teacher in a classroom".
 */
export function ClassroomBackdrop() {
  const flags = ["#ff8a3d", "#2f9e6e", "#7a4fc4", "#f4b860", "#e0457b", "#3b82f6"];
  return (
    <svg viewBox="0 0 1280 720" width={1280} height={720} aria-hidden style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="cb-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf3e2" />
          <stop offset="1" stopColor="#efe2c8" />
        </linearGradient>
        <linearGradient id="cb-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c99a62" />
          <stop offset="1" stopColor="#a87a45" />
        </linearGradient>
        <radialGradient id="cb-vig" cx="50%" cy="45%" r="75%">
          <stop offset="0.6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#3a2a10" stopOpacity="0.28" />
        </radialGradient>
        <linearGradient id="cb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe3ff" />
          <stop offset="1" stopColor="#e8f6ff" />
        </linearGradient>
      </defs>

      <rect width="1280" height="720" fill="url(#cb-wall)" />
      {/* wainscot and floor */}
      <rect y="540" width="1280" height="180" fill="#dbe7d3" />
      <rect y="536" width="1280" height="8" fill="#c5d4bb" />
      <rect y="660" width="1280" height="60" fill="url(#cb-floor)" />

      {/* bunting */}
      <path d="M0 14 Q320 58 640 20 T1280 16" fill="none" stroke="#8a6d3b" strokeWidth="3" />
      {Array.from({ length: 16 }, (_, i) => {
        const x = 40 + i * 78;
        const y = 24 + Math.sin(i * 0.55) * 14 + (i % 2) * 2;
        return <path key={i} d={`M${x} ${y} l34 0 l-17 34 z`} fill={flags[i % flags.length]} opacity="0.92" />;
      })}

      {/* window, top right */}
      <g>
        <rect x="1010" y="86" width="210" height="236" rx="10" fill="#8a6d3b" />
        <rect x="1022" y="98" width="186" height="212" rx="4" fill="url(#cb-sky)" />
        <circle cx="1170" cy="140" r="26" fill="#ffe27a" />
        <path d="M1034 260q30-38 60-6t58-12 56 10v58h-174z" fill="#b8e2b0" />
        <rect x="1112" y="98" width="6" height="212" fill="#8a6d3b" />
        <rect x="1022" y="196" width="186" height="6" fill="#8a6d3b" />
      </g>

      {/* shelf with books and a globe, behind the teacher */}
      <g>
        <rect x="960" y="380" width="320" height="14" fill="#8a6d3b" />
        {["#e0457b", "#3b82f6", "#f4b860", "#2f9e6e", "#7a4fc4", "#ff8a3d"].map((c, i) => (
          <rect key={c} x={980 + i * 26} y={338 - (i % 3) * 8} width="22" height={42 + (i % 3) * 8} rx="2" fill={c} />
        ))}
        <circle cx="1180" cy="350" r="28" fill="#3b82f6" />
        <path d="M1160 340q16-14 30 2t-4 22q-14 6-26-6z" fill="#4cc38a" />
        <rect x="1176" y="378" width="8" height="4" fill="#8a6d3b" />
      </g>

      {/* clock */}
      <g>
        <circle cx="940" cy="92" r="30" fill="#fff" stroke="#8a6d3b" strokeWidth="6" />
        <path d="M940 92V72M940 92l14 8" stroke="#2d3142" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>

      {/* plant, bottom left */}
      <g>
        <path d="M44 620q-20-70 8-112 6 56 14 84 18-60 54-92-14 60-30 120z" fill="#3fa564" />
        <path d="M70 620q-6-60 24-96-2 52 6 96z" fill="#2f8f55" />
        <path d="M30 612h96l-14 78H44z" fill="#d9692b" />
      </g>

      {/* front of a desk with books, under the captions */}
      <g>
        <rect x="0" y="702" width="1280" height="18" fill="#7a552d" />
      </g>

      <rect width="1280" height="720" fill="url(#cb-vig)" />
    </svg>
  );
}
