"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { navigation } from "@/config/navigation";
import { useLanguage } from "@/lib/language";
import { Logo } from "@/components/ui/Logo";
import type { Role } from "@/types";

interface SidebarProps {
  role: Role;
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ role, open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const items = navigation[role];

  const within = (path: string, href: string) => path === href || path.startsWith(href + "/");
  const isActive = (href: string) =>
    href === items[0]?.href
      ? pathname === href
      : within(pathname, href) && !items.some((o) => o.href.length > href.length && within(pathname, o.href));

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-foreground/30 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-card transition-transform duration-200 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Primary"
      >
        <div className="flex h-16 items-center justify-between border-b border-line/70 px-5">
          <Logo name={t("app.name")} />
          <button
            type="button"
            onClick={onClose}
            aria-label={t("header.closeMenu")}
            className="rounded-xl p-2 text-muted hover:bg-background lg:hidden"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4 [scrollbar-width:thin]">
          {items.map(({ href, icon: Icon, labelKey, sectionKey }) => {
            const active = isActive(href);
            return (
              <div key={href}>
                {sectionKey && (
                  <p className="px-3 pb-1 pt-3 text-xs font-semibold text-muted">
                    {t(sectionKey)}
                  </p>
                )}
                <Link
                  href={href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-primary text-white shadow-xs"
                      : "text-muted hover:bg-primary-soft hover:text-primary"
                  }`}
                >
                  <Icon className="size-5 shrink-0" aria-hidden />
                  <span>{t(labelKey)}</span>
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="border-t border-line/70 px-5 py-4 text-xs text-muted">
          <p>{t("app.tagline")}</p>
        </div>
      </aside>
    </>
  );
}
