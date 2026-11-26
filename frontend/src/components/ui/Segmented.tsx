"use client";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

/** Small single-choice control used for filters (language, age group, …). */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold text-muted">{label}</span>
      <div className="inline-flex gap-1 rounded-full bg-background p-1 shadow-(--neo-shadow-inset-sm)">
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              onClick={() => onChange(o.value)}
              aria-pressed={active}
              className={`min-h-10 rounded-full px-3.5 text-sm font-bold transition-colors ${
                active ? "bg-linear-to-br from-[#3b82f6] to-[#2563eb] text-white shadow-[0_4px_10px_rgb(37_99_235/0.35)]" : "text-muted hover:text-foreground"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
