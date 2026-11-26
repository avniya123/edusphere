"use client";

import React from "react";

interface LessonIllustrationProps {
  type?: string;
  title?: string;
  className?: string;
}

/**
 * Educational SVG illustrations for textbook lessons in the Digital Library.
 * Displays crisp, colorful, pedagogically accurate diagrams for Math, Science,
 * Social Studies, and Language story lessons.
 */
export function LessonIllustration({ type = "language-story", title, className = "" }: LessonIllustrationProps) {
  const norm = type.toLowerCase();

  if (norm.includes("geometry") || norm.includes("rectangle") || norm.includes("shape") || norm.includes("area")) {
    return (
      <div className={`my-5 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-slate-50 to-teal-50/60 p-4 shadow-sm ${className}`}>
        <div className="mb-2 flex items-center justify-between text-xs font-bold text-teal-900">
          <span>📐 Geometric Figure: Rectangle &amp; Area Model</span>
          <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-teal-800">Formula: l × b</span>
        </div>
        <svg viewBox="0 0 540 180" className="h-44 w-full">
          {/* Grid background */}
          {Array.from({ length: 4 }).map((_, r) =>
            Array.from({ length: 7 }).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={120 + c * 40}
                y={25 + r * 30}
                width={40}
                height={30}
                fill={(r + c) % 2 === 0 ? "#14b8a6" : "#2dd4bf"}
                fillOpacity="0.3"
                stroke="#0f766e"
                strokeWidth="0.8"
              />
            )),
          )}
          {/* Main Rectangle boundary */}
          <rect x="120" y="25" width="280" height="120" fill="none" stroke="#0f766e" strokeWidth="3" rx="4" />
          {/* Length measurement */}
          <line x1="120" y1="15" x2="400" y2="15" stroke="#5146d8" strokeWidth="2.5" />
          <polygon points="120,15 128,11 128,19" fill="#5146d8" />
          <polygon points="400,15 392,11 392,19" fill="#5146d8" />
          <rect x="220" y="4" width="80" height="20" rx="6" fill="#5146d8" />
          <text x="260" y="18" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">Length (l) = 8 cm</text>
          {/* Breadth / Height measurement */}
          <line x1="105" y1="25" x2="105" y2="145" stroke="#0d9488" strokeWidth="2.5" />
          <polygon points="105,25 101,33 109,33" fill="#0d9488" />
          <polygon points="105,145 101,137 109,137" fill="#0d9488" />
          <text x="100" y="90" textAnchor="end" fontSize="11" fontWeight="800" fill="#0d9488">Height = 5 cm</text>
          {/* Calculation Box */}
          <rect x="420" y="35" width="110" height="100" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="475" y="58" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#1e293b">Area</text>
          <text x="475" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f766e">= 8 × 5</text>
          <text x="475" y="95" textAnchor="middle" fontSize="12" fontWeight="900" fill="#0d9488">= 40 cm²</text>
          <text x="475" y="118" textAnchor="middle" fontSize="9" fontStyle="italic" fill="#64748b">Perimeter = 26cm</text>
        </svg>
      </div>
    );
  }

  if (norm.includes("number") || norm.includes("digit") || norm.includes("place") || norm.includes("value")) {
    return (
      <div className={`my-5 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-indigo-50 to-white p-4 shadow-sm ${className}`}>
        <div className="mb-2 flex items-center justify-between text-xs font-bold text-indigo-950">
          <span>🔢 Place Value Chart &amp; Number Expansion</span>
          <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-indigo-800">4-Digit Model</span>
        </div>
        <svg viewBox="0 0 540 170" className="h-40 w-full">
          {/* Columns: Thousands, Hundreds, Tens, Ones */}
          {[
            { label: "Thousands (Th)", val: "4", exp: "4,000", color: "#6366f1", x: 20 },
            { label: "Hundreds (H)", val: "7", exp: "700", color: "#14b8a6", x: 150 },
            { label: "Tens (T)", val: "8", exp: "80", color: "#f59e0b", x: 280 },
            { label: "Ones (O)", val: "5", exp: "5", color: "#ec4899", x: 410 },
          ].map((col) => (
            <g key={col.label} transform={`translate(${col.x}, 15)`}>
              <rect x="0" y="0" width="115" height="130" rx="10" fill="#ffffff" stroke={col.color} strokeWidth="2" />
              <rect x="0" y="0" width="115" height="28" rx="8" fill={col.color} />
              <text x="57" y="19" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">{col.label}</text>
              <text x="57" y="70" textAnchor="middle" fontSize="32" fontWeight="900" fill={col.color}>{col.val}</text>
              <line x1="12" y1="88" x2="103" y2="88" stroke="#e2e8f0" strokeWidth="1.5" />
              <text x="57" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">{col.exp}</text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (norm.includes("fraction") || norm.includes("decimal")) {
    return (
      <div className={`my-5 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-amber-50 to-orange-50/40 p-4 shadow-sm ${className}`}>
        <div className="mb-2 flex items-center justify-between text-xs font-bold text-amber-950">
          <span>🍕 Fraction Model: Parts of a Whole</span>
          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-800">3/4 = 0.75 = 75%</span>
        </div>
        <svg viewBox="0 0 540 160" className="h-36 w-full">
          {/* Fraction circle pizza */}
          <circle cx="100" cy="80" r="55" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
          <path d="M100 80 L100 25 A55 55 0 0 1 155 80 Z" fill="#f59e0b" />
          <path d="M100 80 L155 80 A55 55 0 0 1 100 135 Z" fill="#f59e0b" />
          <path d="M100 80 L100 135 A55 55 0 0 1 45 80 Z" fill="#f59e0b" />
          <line x1="45" y1="80" x2="155" y2="80" stroke="#78350f" strokeWidth="1.5" />
          <line x1="100" y1="25" x2="100" y2="135" stroke="#78350f" strokeWidth="1.5" />
          <text x="100" y="152" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400e">3 of 4 Slices Shaded</text>

          {/* Fraction Bar */}
          <g transform="translate(220, 45)">
            <rect x="0" y="0" width="280" height="48" rx="8" fill="#ffffff" stroke="#d97706" strokeWidth="2.5" />
            <rect x="0" y="0" width="70" height="48" fill="#f59e0b" />
            <rect x="70" y="0" width="70" height="48" fill="#fbbf24" />
            <rect x="140" y="0" width="70" height="48" fill="#f59e0b" />
            <line x1="70" y1="0" x2="70" y2="48" stroke="#d97706" strokeWidth="1.5" />
            <line x1="140" y1="0" x2="140" y2="48" stroke="#d97706" strokeWidth="1.5" />
            <line x1="210" y1="0" x2="210" y2="48" stroke="#d97706" strokeWidth="1.5" />
            <text x="35" y="30" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">1/4</text>
            <text x="105" y="30" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">1/4</text>
            <text x="175" y="30" textAnchor="middle" fontSize="13" fontWeight="800" fill="#ffffff">1/4</text>
            <text x="245" y="30" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">1/4</text>
            <text x="140" y="75" textAnchor="middle" fontSize="12" fontWeight="800" fill="#78350f">Total Shaded: 3/4 = 0.75</text>
          </g>
        </svg>
      </div>
    );
  }

  if (norm.includes("water") || norm.includes("rain") || norm.includes("cheruvu")) {
    return (
      <div className={`my-5 overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-sky-100 via-sky-50 to-emerald-50 p-4 shadow-sm ${className}`}>
        <div className="mb-2 flex items-center justify-between text-xs font-bold text-sky-950">
          <span>💧 Telangana Cheruvu &amp; The Water Cycle</span>
          <span className="rounded-full bg-sky-200/70 px-2.5 py-0.5 text-sky-800">Evaporation → Rain</span>
        </div>
        <svg viewBox="0 0 540 170" className="h-40 w-full">
          {/* Sun */}
          <circle cx="60" cy="40" r="24" fill="#fbbf24" />
          <text x="60" y="78" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400e">1. Sun Heats</text>
          {/* Cloud */}
          <ellipse cx="270" cy="40" rx="55" ry="22" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
          <ellipse cx="240" cy="35" rx="35" ry="20" fill="#ffffff" />
          <ellipse cx="300" cy="38" rx="40" ry="22" fill="#ffffff" />
          <text x="270" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="#334155">3. Clouds Form</text>
          {/* Evaporation arrows */}
          <path d="M150 110 Q170 80 180 50" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="5 4" fill="none" />
          <text x="140" y="80" fontSize="10" fontWeight="700" fill="#0369a1">2. Evaporation ↑</text>
          {/* Rain drops */}
          <line x1="250" y1="70" x2="245" y2="95" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 4" />
          <line x1="275" y1="72" x2="270" y2="98" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 4" />
          <line x1="300" y1="70" x2="295" y2="95" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 4" />
          <text x="345" y="86" fontSize="10" fontWeight="700" fill="#0284c7">4. Rain (Precipitation) ↓</text>
          {/* Village Cheruvu / Lake */}
          <path d="M0 130 Q120 120 260 128 T540 130 L540 170 L0 170 Z" fill="#38bdf8" fillOpacity="0.75" />
          <rect x="0" y="145" width="540" height="25" fill="#0284c7" fillOpacity="0.8" />
          <text x="270" y="160" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">Village Cheruvu (Water Storage)</text>
        </svg>
      </div>
    );
  }

  if (norm.includes("digest") || norm.includes("organ") || norm.includes("stomach") || norm.includes("food")) {
    return (
      <div className={`my-5 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-slate-900 to-indigo-950 p-4 text-white shadow-sm ${className}`}>
        <div className="mb-2 flex items-center justify-between text-xs font-bold text-cyan-300">
          <span>🧬 Human Digestive System: Organ Journey</span>
          <span className="rounded-full bg-cyan-900/60 px-2.5 py-0.5 text-cyan-200">Mouth → Stomach → Small Intestine</span>
        </div>
        <svg viewBox="0 0 540 160" className="h-40 w-full">
          {/* Organ 1: Mouth */}
          <g transform="translate(10, 15)">
            <rect x="0" y="0" width="115" height="120" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <rect x="0" y="0" width="115" height="26" rx="8" fill="#0284c7" />
            <text x="57" y="17" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">1. Mouth &amp; Teeth</text>
            <circle cx="57" cy="55" r="16" fill="#f43f5e" />
            <ellipse cx="57" cy="55" rx="10" ry="5" fill="#1e293b" />
            <text x="57" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#bae6fd">Salivary Amylase</text>
            <text x="57" y="105" textAnchor="middle" fontSize="8.5" fill="#94a3b8">Chews into bolus</text>
          </g>

          {/* Arrow */}
          <path d="M130 75 L145 75" stroke="#38bdf8" strokeWidth="2.5" />

          {/* Organ 2: Stomach */}
          <g transform="translate(150, 15)">
            <rect x="0" y="0" width="115" height="120" rx="10" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
            <rect x="0" y="0" width="115" height="26" rx="8" fill="#d97706" />
            <text x="57" y="17" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">2. Stomach</text>
            <path d="M 45 42 C 45 42 70 40 75 52 C 80 65 68 74 55 72 C 42 70 40 60 45 52 Z" fill="#b45309" stroke="#f59e0b" strokeWidth="2" />
            <text x="57" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fde68a">Gastric Acid</text>
            <text x="57" y="105" textAnchor="middle" fontSize="8.5" fill="#94a3b8">pH 1.5–2 &amp; Pepsin</text>
          </g>

          {/* Arrow */}
          <path d="M270 75 L285 75" stroke="#fbbf24" strokeWidth="2.5" />

          {/* Organ 3: Small Intestine */}
          <g transform="translate(290, 15)">
            <rect x="0" y="0" width="115" height="120" rx="10" fill="#1e293b" stroke="#34d399" strokeWidth="2" />
            <rect x="0" y="0" width="115" height="26" rx="8" fill="#059669" />
            <text x="57" y="17" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">3. Small Intestine</text>
            <path d="M 45 45 Q 65 40 55 55 Q 45 70 65 65" fill="none" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
            <text x="57" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#a7f3d0">Villi Micro-loops</text>
            <text x="57" y="105" textAnchor="middle" fontSize="8.5" fill="#94a3b8">Absorbs nutrients</text>
          </g>

          {/* Arrow */}
          <path d="M410 75 L420 75" stroke="#34d399" strokeWidth="2.5" />

          {/* Organ 4: Large Intestine */}
          <g transform="translate(425, 15)">
            <rect x="0" y="0" width="110" height="120" rx="10" fill="#1e293b" stroke="#60a5fa" strokeWidth="2" />
            <rect x="0" y="0" width="110" height="26" rx="8" fill="#2563eb" />
            <text x="55" y="17" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ffffff">4. Large Intestine</text>
            <rect x="35" y="45" width="40" height="25" rx="6" fill="none" stroke="#38bdf8" strokeWidth="4" />
            <text x="55" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#bfdbfe">Water Balance</text>
            <text x="55" y="105" textAnchor="middle" fontSize="8.5" fill="#94a3b8">Energy to cells ✓</text>
          </g>
        </svg>
      </div>
    );
  }

  if (norm.includes("mixture") || norm.includes("chemical") || norm.includes("substance")) {
    return (
      <div className={`my-5 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-slate-900 to-indigo-950 p-4 text-white shadow-sm ${className}`}>
        <div className="mb-2 flex items-center justify-between text-xs font-bold text-cyan-300">
          <span>🧪 Chemical Mixtures &amp; Molecular Structures</span>
          <span className="rounded-full bg-cyan-900/60 px-2.5 py-0.5 text-cyan-200">Solute + Solvent = Solution</span>
        </div>
        <svg viewBox="0 0 540 160" className="h-40 w-full">
          {/* Beaker 1: Solute */}
          <rect x="40" y="40" width="60" height="75" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <rect x="42" y="70" width="56" height="43" rx="4" fill="#0284c7" opacity="0.8" />
          <text x="70" y="32" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">Solvent (H₂O)</text>
          {/* Beaker 2: Salt */}
          <rect x="140" y="40" width="60" height="75" rx="6" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
          <rect x="142" y="80" width="56" height="33" rx="4" fill="#d97706" opacity="0.8" />
          <text x="170" y="32" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde68a">Solute (NaCl)</text>
          {/* Reaction arrow */}
          <path d="M215 75 L255 75" stroke="#e2e8f0" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="235" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5eead4">Dissolves</text>
          {/* Beaker 3: Solution */}
          <rect x="270" y="35" width="75" height="85" rx="8" fill="#0f172a" stroke="#14b8a6" strokeWidth="2.5" />
          <rect x="273" y="65" width="69" height="52" rx="6" fill="#0d9488" opacity="0.85" />
          <text x="307" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5eead4">Solution</text>
          {/* 3D Molecular bond model */}
          <g transform="translate(390, 30)">
            <rect x="0" y="0" width="135" height="95" rx="10" fill="#1e293b" stroke="#6366f1" strokeWidth="1.5" />
            <text x="67" y="18" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#c7d2fe">Water Molecule (H₂O)</text>
            <circle cx="67" cy="45" r="14" fill="#ef4444" />
            <text x="67" y="49" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">O</text>
            <line x1="42" y1="65" x2="57" y2="52" stroke="#fff" strokeWidth="2.5" />
            <line x1="92" y1="65" x2="77" y2="52" stroke="#fff" strokeWidth="2.5" />
            <circle cx="38" cy="68" r="9" fill="#38bdf8" />
            <text x="38" y="71" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0f172a">H</text>
            <circle cx="96" cy="68" r="9" fill="#38bdf8" />
            <text x="96" y="71" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0f172a">H</text>
            <text x="67" y="88" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#93c5fd">Angle 104.5°</text>
          </g>
        </svg>
      </div>
    );
  }

  // Default: Colorful Language & Story Illustration
  return (
    <div className={`my-5 overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-sky-200 via-emerald-50 to-amber-50 p-4 shadow-sm ${className}`}>
      <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-800">
        <span>📖 Lesson Story Scene &amp; Key Characters</span>
        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-800">
          {title || "Telangana School Scene"}
        </span>
      </div>
      <svg viewBox="0 0 540 160" className="h-40 w-full">
        {/* Sun */}
        <circle cx="50" cy="35" r="18" fill="#facc15" />
        <ellipse cx="140" cy="30" rx="30" ry="12" fill="#ffffff" opacity="0.9" />
        {/* School Building with Flag */}
        <rect x="180" y="60" width="110" height="75" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
        <polygon points="170,60 235,30 300,60" fill="#dc2626" />
        <rect x="220" y="90" width="30" height="45" rx="3" fill="#78350f" />
        <line x1="235" y1="30" x2="235" y2="12" stroke="#334155" strokeWidth="2" />
        <rect x="235" y="12" width="16" height="10" fill="#f97316" />
        {/* Big Banyan Tree */}
        <rect x="65" y="80" width="18" height="65" rx="3" fill="#78350f" />
        <circle cx="74" cy="65" r="40" fill="#15803d" />
        <circle cx="50" cy="55" r="26" fill="#16a34a" />
        <circle cx="98" cy="58" r="28" fill="#22c55e" />
        {/* Reading children */}
        <circle cx="112" cy="115" r="8" fill="#fed7aa" />
        <rect x="105" y="123" width="14" height="18" rx="3" fill="#2563eb" />
        <circle cx="134" cy="115" r="8" fill="#fcd34d" />
        <rect x="127" y="123" width="14" height="18" rx="3" fill="#db2777" />
        <polygon points="112,135 123,130 134,135 123,139" fill="#ffffff" stroke="#0f172a" strokeWidth="1.2" />
        {/* Story Speech Bubble */}
        <g transform="translate(320, 25)">
          <rect x="0" y="0" width="200" height="110" rx="12" fill="#ffffff" stroke="#4f46e5" strokeWidth="2" />
          <rect x="0" y="0" width="200" height="24" rx="10" fill="#4f46e5" />
          <text x="100" y="16" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">Lesson Reflection &amp; Wisdom</text>
          <text x="10" y="45" fontSize="10" fontWeight="700" fill="#1e293b">Key Character / Moral:</text>
          <text x="10" y="65" fontSize="10" fontStyle="italic" fill="#0f766e">&ldquo;Learning with joy and unity makes</text>
          <text x="10" y="80" fontSize="10" fontStyle="italic" fill="#0f766e">every problem easy to solve.&rdquo;</text>
          <text x="10" y="100" fontSize="9.5" fontWeight="800" fill="#4f46e5">Practice with AI Tutor →</text>
        </g>
        {/* Green Ground */}
        <rect x="0" y="140" width="540" height="20" fill="#15803d" />
      </svg>
    </div>
  );
}

