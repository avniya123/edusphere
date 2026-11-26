import { useId } from "react";

/**
 * Streak flame. Two layers animate out of phase (sway and flicker) with a pulsing glow, so it
 * looks alive. Animation stops for people who prefer reduced motion (see globals.css).
 */
export function FlameIcon({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 24 28" className={className} aria-hidden style={{ animation: "flame-glow 1.6s ease-in-out infinite" }}>
      <defs>
        <linearGradient id={`${id}o`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <linearGradient id={`${id}i`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#fef08a" />
        </linearGradient>
      </defs>
      <g style={{ transformOrigin: "12px 26px", animation: "flame-sway 1.3s ease-in-out infinite" }}>
        <path
          d="M12 1c1.2 5 8 8 8 15.5a8 8 0 0 1-16 0c0-3.2 1.6-5.2 3.2-6.8.4 2 1.3 3.2 2.6 3.6C9 8.6 10.2 4.4 12 1z"
          fill={`url(#${id}o)`}
        />
      </g>
      <g style={{ transformOrigin: "12px 25px", animation: "flame-flicker 0.9s ease-in-out infinite" }}>
        <path d="M12 13c.8 2.6 4.4 4.2 4.4 8.2a4.4 4.4 0 0 1-8.8 0c0-1.8.9-3 1.8-3.8.2 1 .8 1.8 1.6 2-.3-2.2.2-4.2 1-6.4z" fill={`url(#${id}i)`} />
      </g>
    </svg>
  );
}
