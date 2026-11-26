"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { navigation } from "@/config/navigation";
import { NeoLogo } from "@/components/neo/NeoLogo";
import { TutorAvatar } from "@/components/tutor/TutorAvatar";
import { getStudentUiStage } from "@/lib/grade-adapter";
import { useLanguage } from "@/lib/language";
import { useActiveRagStudent } from "@/lib/rag-store";
import { useStudent } from "@/lib/student";
import { tr } from "@/lib/student-ui-strings";
import type { ClassGrade } from "@/types/rag";

const items = navigation.student;

/** True when `href` is the current page, or the most specific nav entry containing it. */
function useIsActive() {
  const pathname = usePathname();
  const within = (path: string, href: string) => path === href || path.startsWith(href + "/");
  return (href: string) =>
    href === items[0]?.href
      ? pathname === href
      : within(pathname, href) && !items.some((o) => o.href.length > href.length && within(pathname, o.href));
}

interface StudentSidebarProps {
  open: boolean;
  onClose: () => void;
  onOpenTutor: () => void;
}

/**
 * Student navigation. Blends into the page canvas (no border): each destination is a raised pill
 * and the current one is pressed in with a blue icon. The AI tutor card at the bottom is never
 * an empty box: Vidya is a live SVG that bobs and blinks, so it also works offline.
 */
export function StudentSidebar({ open, onClose, onOpenTutor }: StudentSidebarProps) {
  const { t, uiLang } = useLanguage();
  const isActive = useIsActive();
  const { student: ragStudent } = useActiveRagStudent();
  const demoStudent = useStudent();
  const grade = (ragStudent?.classGrade ?? demoStudent.grade ?? 6) as ClassGrade;
  const early = getStudentUiStage(grade) === "1-2";

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-neo-ink/30 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}
      <aside
        aria-label={tr("primaryNav", uiLang)}
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-white/85 px-4 pb-4 pt-5 backdrop-blur transition-transform duration-200 lg:translate-x-0 lg:rounded-r-3xl lg:shadow-[8px_0_30px_-12px_rgb(79_100_180/0.35)] ${
          open ? "translate-x-0 shadow-[6px_0_30px_-6px_rgb(79_100_180/0.4)]" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-1">
          <div>
            <NeoLogo name={t("app.name")} />
            <p className="mt-1 pl-14 text-[11px] font-bold text-neo-ink-soft">{tr("tagline", uiLang)}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("header.closeMenu")}
            className="neo-icon-btn size-10 lg:hidden"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <nav className="mt-6 flex-1 space-y-3 overflow-y-auto px-1 py-1 [scrollbar-width:thin]">
          {items.map(({ href, icon: Icon, labelKey }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-2xl px-4 font-bold transition-[box-shadow,color] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neo-sky-ink ${
                  early ? "min-h-14 text-lg" : "min-h-12 text-[0.95rem]"
                } ${
                  active
                    ? "bg-linear-to-r from-[#3b82f6] to-[#2563eb] text-white shadow-[0_10px_20px_rgb(37_99_235/0.35)]"
                    : "text-neo-ink hover:bg-[#eaf1ff]"
                }`}
              >
                <Icon
                  className={`shrink-0 ${early ? "size-6" : "size-5"} ${active ? "" : "text-[#3b82f6]"}`}
                  aria-hidden
                />
                <span>{t(labelKey)}</span>
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenTutor();
          }}
          aria-haspopup="dialog"
          aria-label={tr("openTutor", uiLang)}
          className="neo-raised mx-1 mt-3 flex flex-col items-center gap-1 p-3 text-center transition-transform hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-neo-sky-ink"
        >
          <TutorAvatar mood="idle" lang={uiLang} size={84} className="[&_figcaption]:hidden" />
          <span className="text-sm font-bold text-neo-ink-soft">{tr("needHelp", uiLang)}</span>
          <span className="neo-primary min-h-10 px-5 text-sm">{tr("askTutor", uiLang)}</span>
        </button>
      </aside>
    </>
  );
}

/** Bottom navigation for phones and small tablets; scrolls sideways if the labels do not fit. */
export function StudentBottomNav() {
  const { t, uiLang } = useLanguage();
  const isActive = useIsActive();
  return (
    <nav
      aria-label={tr("mobileNav", uiLang)}
      className="fixed inset-x-0 bottom-0 z-30 rounded-t-3xl bg-white/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_24px_-10px_rgb(79_100_180/0.35)] lg:hidden"
    >
      <div className="flex gap-1 overflow-x-auto [scrollbar-width:none]">
        {items.map(({ href, icon: Icon, labelKey }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-14 min-w-[4.5rem] flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl px-1 text-center transition-shadow focus-visible:outline-3 focus-visible:outline-neo-sky-ink ${
                active
                  ? "bg-linear-to-r from-[#3b82f6] to-[#2563eb] text-white shadow-[0_6px_14px_rgb(37_99_235/0.35)]"
                  : "text-neo-ink-soft"
              }`}
            >
              <Icon className="size-5 shrink-0" aria-hidden />
              <span className="max-w-full truncate text-[11px] font-bold leading-tight">{t(labelKey)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
