"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { GraduationCap, LogOut, Menu, Settings } from "lucide-react";
import { FlameIcon } from "@/components/neo/FlameIcon";
import { NeoLanguageSwitch } from "@/components/neo/NeoLanguageSwitch";
import { useLanguage } from "@/lib/language";
import { useXpSummary } from "@/lib/progress";
import { useActiveRagStudent } from "@/lib/rag-store";
import { signOut } from "@/lib/session";
import { useStudent } from "@/lib/student";
import { tr } from "@/lib/student-ui-strings";
import type { DemoUser } from "@/types";

/**
 * Student top bar. Left: who is learning (avatar, name, class, stars). Right: the 3-way language
 * selector. The class is a badge, not a dropdown: a student's class comes from their account.
 */
export function StudentTopHeader({ user, onOpenMenu }: { user: DemoUser; onOpenMenu: () => void }) {
  const router = useRouter();
  const { t, uiLang, setLang } = useLanguage();
  const { student: ragStudent } = useActiveRagStudent();
  const demoStudent = useStudent();
  const { level } =useXpSummary(demoStudent);
  const name = ragStudent?.name ?? user.name ?? demoStudent.name;
  const grade = ragStudent?.classGrade ?? demoStudent.grade ?? 6;
  const classLabel = tr("classLabel", uiLang, { n: grade });

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [menuOpen]);

  const handleSignOut = () => {
    signOut();
    router.replace("/");
  };

  return (
    <header className="sticky top-0 z-20 flex min-h-20 items-center gap-2 bg-transparent px-3 py-3 sm:gap-3 sm:px-6">
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label={t("header.openMenu")}
        className="neo-icon-btn shrink-0 lg:hidden"
      >
        <Menu className="size-5" aria-hidden />
      </button>

      <div className="flex items-center gap-3">
        <span
          role="img"
          aria-label={tr("streak", uiLang, { n: demoStudent.streak })}
          title={tr("streak", uiLang, { n: demoStudent.streak })}
          className="neo-raised-sm relative grid size-14 place-items-center !rounded-full"
        >
          <FlameIcon className="size-8" />
          <span className="absolute -bottom-1 -right-1 grid min-w-6 place-items-center rounded-full bg-linear-to-br from-[#fdba74] to-[#f97316] px-1.5 text-xs font-extrabold text-white shadow-[0_3px_8px_rgb(249_115_22/0.4)]">
            {demoStudent.streak}
          </span>
        </span>
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <NeoLanguageSwitch value={uiLang} onChange={setLang} label={t("header.language")} />

        <span
          title={tr("classBadge", uiLang)}
          className="neo-inset-sm hidden min-h-10 items-center gap-1.5 px-4 text-sm font-extrabold text-[#1d4ed8] sm:inline-flex"
        >
          <GraduationCap className="size-4" aria-hidden />
          {classLabel}
        </span>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-label={`${tr("profile", uiLang)}: ${name} - ${classLabel} - ${tr("level", uiLang, { n: level })}`}
            className="neo-raised-sm relative grid size-14 place-items-center !rounded-full focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neo-sky-ink"
          >
            <span className="grid size-11 place-items-center rounded-full bg-linear-to-br from-[#3b82f6] to-[#2563eb] text-sm font-extrabold text-white shadow-[0_4px_10px_rgb(37_99_235/0.3)]">
              {user.initials}
            </span>
            <span className="absolute -bottom-1 -right-1 rounded-full bg-neo-butter px-2 py-0.5 text-[11px] font-extrabold text-neo-butter-ink shadow-(--neo-shadow-sm)">
              {tr("levelShort", uiLang, { n: level })}
            </span>
          </button>

          {menuOpen && (
            <div role="menu" className="neo-raised absolute right-0 mt-3 w-60 p-2">
              <div className="px-3 py-2">
                <p className="text-sm font-extrabold text-neo-ink">{name}</p>
                <p className="text-xs font-bold text-neo-ink-soft">
                  {classLabel} · {tr("level", uiLang, { n: level })}
                </p>
              </div>
              <Link
                role="menuitem"
                href="/student/settings"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-bold text-neo-ink hover:shadow-(--neo-shadow-inset-sm)"
              >
                <Settings className="size-4" aria-hidden />
                {t("nav.settings")}
              </Link>
              <button
                type="button"
                role="menuitem"
                onClick={handleSignOut}
                className="flex min-h-11 w-full items-center gap-2 rounded-xl px-3 text-left text-sm font-bold text-neo-peach-ink hover:shadow-(--neo-shadow-inset-sm)"
              >
                <LogOut className="size-4" aria-hidden />
                {t("header.signOut")}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
