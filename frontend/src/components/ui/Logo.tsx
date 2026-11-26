import { Orbit } from "lucide-react";

export function Logo({ name, light = false }: { name: string; light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-[#3b82f6] to-[#2563eb] text-white shadow-[0_4px_10px_rgb(37_99_235/0.35)]">
        <Orbit className="size-5" aria-hidden />
      </span>
      <span
        className={`text-lg font-bold tracking-tight ${light ? "text-white" : "text-primary"}`}
      >
        {name}
      </span>
    </span>
  );
}
