"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Bell, LogOut, Menu, ShieldCheck } from "lucide-react";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { Badge } from "@/components/ui/Badge";
import { useLanguage } from "@/lib/language";
import { useSessionNotifications } from "@/lib/rag-store";
import { signOut } from "@/lib/session";
import type { DemoUser } from "@/types";

interface HeaderProps {
  user: DemoUser;
  onOpenMenu: () => void;
}

export function Header({ user, onOpenMenu }: HeaderProps) {
  const router = useRouter();
  const { t, lang } = useLanguage();
  const [bellOpen, setBellOpen] = useState(false);
  const bellRef = useRef<HTMLDivElement>(null);
  const items = useSessionNotifications();

  useEffect(() => {
    if (!bellOpen) return;
    const close = (e: MouseEvent) => {
      if (!bellRef.current?.contains(e.target as Node)) setBellOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBellOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [bellOpen]);

  const handleSignOut = () => {
    signOut();
    router.replace("/");
  };

  const roleBadgeLabel =
    user.role === "admin"
      ? lang === "te"
        ? "అడ్మిన్ కన్సోల్"
        : "Master Admin"
      : lang === "te"
        ? "టీచర్ పోర్టల్"
        : "Teacher Workspace";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-card/90 px-4 backdrop-blur sm:px-6">
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label={t("header.openMenu")}
        className="rounded-lg p-2 text-muted hover:bg-background lg:hidden"
      >
        <Menu className="size-5" aria-hidden />
      </button>

      <Badge variant={user.role === "admin" ? "warning" : "info"}>
        <ShieldCheck className="mr-1 inline size-3.5" aria-hidden />
        {roleBadgeLabel}
      </Badge>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <LanguageSwitch />

        <div className="relative" ref={bellRef}>
          <button
            type="button"
            onClick={() => setBellOpen((v) => !v)}
            aria-label={t("header.notifications")}
            aria-expanded={bellOpen}
            className="relative rounded-full p-2 text-muted hover:bg-background"
          >
            <Bell className="size-5" aria-hidden />
            {items.length > 0 && (
              <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-accent" />
            )}
          </button>
          {bellOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-line bg-card p-3 shadow-card">
              <p className="px-2 pb-2 text-sm font-semibold">
                {t("header.notifications")}
              </p>
              {items.length === 0 ? (
                <p className="px-2 py-3 text-sm text-muted">
                  {t("header.noNotifications")}
                </p>
              ) : (
                <ul className="space-y-1">
                  {items.map((n) => (
                    <li key={n.id}>
                      {n.href ? (
                        <Link
                          href={n.href}
                          onClick={() => setBellOpen(false)}
                          className="block rounded-lg px-2 py-2 text-sm hover:bg-background"
                        >
                          {n.message}
                        </Link>
                      ) : (
                        <div className="rounded-lg px-2 py-2 text-sm hover:bg-background">
                          {n.message}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="hidden items-center gap-2.5 border-l border-line pl-3 sm:flex">
          <div className="grid size-9 place-items-center rounded-full bg-primary-soft text-xs font-bold text-primary">
            {user.initials}
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold">{user.name}</p>
            <p className="text-xs text-muted">{user.title}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          aria-label={t("header.signOut")}
          className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-sm font-medium text-muted hover:bg-background hover:text-foreground"
        >
          <LogOut className="size-4" aria-hidden />
          <span className="hidden md:inline">{t("header.signOut")}</span>
        </button>
      </div>
    </header>
  );
}
