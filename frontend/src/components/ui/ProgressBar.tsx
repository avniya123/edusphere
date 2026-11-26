export function ProgressBar({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className="h-4 w-full rounded-full bg-background p-1 shadow-(--neo-shadow-inset-sm)"
    >
      <div
        className="h-full rounded-full bg-linear-to-r from-[#60a5fa] to-[#2563eb] transition-[width] duration-500"
        data-fill
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
