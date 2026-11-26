import {
  Atom,
  BookOpen,
  Calculator,
  Compass,
  Dna,
  FlaskConical,
  Globe,
  Landmark,
  Languages,
  Leaf,
  Magnet,
  Map as MapIcon,
  Microscope,
  Sprout,
  Sun,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { SyllabusSubject } from "@/types/rag";

/** A symbol is either an icon or a short piece of text (operators, letters). */
export type Symbol = LucideIcon | string;

export interface SubjectSymbols {
  /** The big symbol in the coloured tile. */
  lead: Symbol;
  /** Small decorative symbols shown in the card's corner. */
  extras: Symbol[];
}

/** Picks symbols that say what a subject is about: DNA for biology, operators for maths, and so on. */
export function subjectSymbols(subject: Pick<SyllabusSubject, "id" | "name">): SubjectSymbols {
  const key = `${subject.id} ${subject.name.en}`.toLowerCase();
  if (/math/.test(key)) return { lead: Calculator, extras: ["+", "−", "×", "÷"] };
  if (/bio/.test(key)) return { lead: Dna, extras: [Microscope, Leaf, Sprout] };
  if (/phys/.test(key)) return { lead: Atom, extras: [Zap, Magnet, Sun] };
  if (/chem/.test(key)) return { lead: FlaskConical, extras: [Atom, "H₂O", "⚗"] };
  if (/social|histor|geograph|civic|econom/.test(key)) return { lead: Globe, extras: [Landmark, MapIcon, Compass] };
  if (/telugu/.test(key)) return { lead: "అ", extras: ["ఆ", "ఇ", "ఈ"] };
  if (/hindi/.test(key)) return { lead: "अ", extras: ["आ", "इ", "ई"] };
  if (/english/.test(key)) return { lead: Languages, extras: ["A", "B", "C"] };
  if (/evs|environment/.test(key)) return { lead: Leaf, extras: [Sprout, Globe, Sun] };
  if (/science/.test(key)) return { lead: Atom, extras: [FlaskConical, Dna, Microscope] };
  return { lead: BookOpen, extras: [] };
}

export function SymbolGlyph({ symbol, className = "" }: { symbol: Symbol; className?: string }) {
  if (typeof symbol === "string") {
    return (
      <span aria-hidden className={`font-extrabold leading-none ${className}`}>
        {symbol}
      </span>
    );
  }
  const Icon = symbol;
  return <Icon aria-hidden className={className} />;
}
