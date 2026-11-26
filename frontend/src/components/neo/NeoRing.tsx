import { useId, type ReactNode } from "react";

/**
 * Circular (donut) progress indicator.
 *
 * The track is a pressed-in groove (the wrapper carries the inset shadow) and the arc is a blue
 * gradient with rounded ends. The ring is `role="progressbar"`, so the number it shows is also
 * what a screen reader announces. Children render in the middle (usually the percentage).
 */
export function NeoRing({
  value,
  label,
  size = 120,
  stroke = 12,
  children,
  className = "",
}: {
  value: number;
  label: string;
  size?: number;
  stroke?: number;
  children?: ReactNode;
  className?: string;
}) {
  const gradientId = useId();
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={`relative shrink-0 rounded-full bg-neo-bg shadow-(--neo-shadow-inset) ${className}`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        {pct > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - pct / 100)}
            className="transition-[stroke-dashoffset] duration-700 ease-out"
          />
        )}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}
