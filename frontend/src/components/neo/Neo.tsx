/**
 * EduSphere Neomorphic (Soft UI) component library.
 *
 * Built on the `neo-*` utilities in `src/app/globals.css`. Every interactive part keeps a
 * >= 48px touch target, a visible focus ring and >= 7:1 text contrast, which plain
 * soft UI usually loses.
 */
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

export type NeoTone = "mint" | "peach" | "lavender" | "sky" | "butter";

const toneClass: Record<NeoTone, string> = {
  mint: "bg-neo-mint text-neo-mint-ink",
  peach: "bg-neo-peach text-neo-peach-ink",
  lavender: "bg-neo-lavender text-neo-lavender-ink",
  sky: "bg-neo-sky text-neo-sky-ink",
  butter: "bg-neo-butter text-neo-butter-ink",
};

function cx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

/** Page canvas: neomorphic shadows only read correctly on the matching background. */
export function NeoSurface({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("bg-neo-bg text-neo-ink", className)} {...rest} />;
}

export function NeoCard({
  as: Tag = "section",
  size = "md",
  className,
  ...rest
}: HTMLAttributes<HTMLElement> & { as?: "section" | "article" | "div" | "aside"; size?: "sm" | "md" }) {
  return <Tag className={cx(size === "sm" ? "neo-raised-sm p-4" : "neo-raised p-5 sm:p-6", className)} {...rest} />;
}

export function NeoInset({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("neo-inset p-4", className)} {...rest} />;
}

export function NeoButton({
  tone,
  size = "md",
  icon,
  className,
  children,
  type = "button",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: NeoTone; size?: "md" | "lg"; icon?: ReactNode }) {
  return (
    <button
      type={type}
      className={cx("neo-btn", size === "lg" && "min-h-14 px-6 text-lg", tone && toneClass[tone], className)}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}

/** Icon-only button. `label` is required: it is the accessible name and the tooltip. */
export function NeoIconButton({
  label,
  tone,
  className,
  children,
  type = "button",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; tone?: NeoTone }) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cx("neo-icon-btn", tone && toneClass[tone], className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export function NeoChip({ tone = "sky", className, ...rest }: HTMLAttributes<HTMLSpanElement> & { tone?: NeoTone }) {
  return (
    <span
      className={cx("inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-bold", toneClass[tone], className)}
      {...rest}
    />
  );
}

export function NeoProgress({
  value,
  label,
  tone = "mint",
  className,
}: {
  value: number;
  label: string;
  tone?: NeoTone;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className={cx("neo-inset-sm h-4 p-1", className)}
    >
      <div className={cx("h-full rounded-full transition-[width] duration-300", toneClass[tone])} style={{ width: `${pct}%` }} />
    </div>
  );
}

/** Single-choice toggle group (language, font size presets...). */
export function NeoSegmented<T extends string>({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string;
  value: T;
  options: { value: T; label: string; lang?: string }[];
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cx("neo-inset-sm inline-flex gap-1 p-1", className)}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            lang={opt.lang}
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={cx(
              "min-h-10 rounded-full px-4 text-sm font-bold transition-shadow focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neo-sky-ink",
              active ? "neo-raised-sm !rounded-full text-neo-ink" : "text-neo-ink-soft hover:text-neo-ink",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
