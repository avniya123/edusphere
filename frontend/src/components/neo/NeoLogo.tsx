import { Orbit } from "lucide-react";

/** EduSphere brand mark: a glowing blue tile with the orbit glyph, then the wordmark. */
export function NeoLogo({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-[#3b82f6] to-[#2563eb] text-white shadow-[0_6px_14px_rgb(37_99_235/0.35),inset_1px_1px_2px_rgb(255_255_255/0.4)]">
        <Orbit className="size-6" aria-hidden />
      </span>
      <span className="text-xl font-extrabold tracking-tight text-neo-ink">{name}</span>
    </span>
  );
}
