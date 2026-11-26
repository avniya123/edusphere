"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { dashboardPath } from "@/data/users";
import { useLanguage } from "@/lib/language";
import { useSession } from "@/lib/session";
import { tr } from "@/lib/student-ui-strings";
import { useStudentSettings } from "@/lib/student-settings";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import type { Role } from "@/types";
import { TutorAvatar } from "@/components/tutor/TutorAvatar";
import { TutorDrawer } from "@/components/tutor/TutorDrawer";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { StudentBottomNav, StudentSidebar } from "./StudentSidebar";
import { StudentTopHeader } from "./StudentTopHeader";

/**
 * Wraps every portal route with role-based session verification, responsive
 * desktop sidebar, mobile navigation bar, and student accessibility settings.
 */
export function PortalShell({
  role,
  children,
}: {
  role: Role;
  children: ReactNode;
}) {
  const router = useRouter();
  const session = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const [tutorOpen, setTutorOpen] = useState(false);
  const { uiLang } = useLanguage();

  const activeUserId = session.status === "signed-in" ? session.user.id : "guest";
  const { settings } = useStudentSettings(activeUserId);

  useEffect(() => {
    if (session.status === "signed-out") router.replace("/");
    else if (session.status === "signed-in" && session.role !== role)
      router.replace(dashboardPath[session.role]);
  }, [session, role, router]);

  if (session.status !== "signed-in" || session.role !== role) {
    return (
      <div className="relative min-h-screen bg-background">
        <LoadingScreen />
        <div className="hidden" aria-hidden="true">
          {children}
        </div>
      </div>
    );
  }

  const accessibilityClasses =
    role === "student"
      ? [
          settings.largeText ? "text-[17px] leading-relaxed" : "",
          settings.highContrast ? "contrast-125" : "",
        ]
          .filter(Boolean)
          .join(" ")
      : "";

  if (role === "student") {
    return (
      <div data-portal className={`min-h-screen bg-neo-bg text-neo-ink ${accessibilityClasses}`}>
        <StudentSidebar
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          onOpenTutor={() => setTutorOpen(true)}
        />
        <div className="lg:pl-64">
          <StudentTopHeader user={session.user} onOpenMenu={() => setMenuOpen(true)} />
          <main className="mx-auto max-w-6xl px-4 pb-32 pt-4 sm:px-6 lg:pb-12">{children}</main>
        </div>
        <button
          type="button"
          onClick={() => setTutorOpen(true)}
          aria-haspopup="dialog"
          aria-label={tr("openTutor", uiLang)}
          className="neo-raised fixed bottom-24 right-4 z-30 grid size-16 place-items-center !rounded-full lg:hidden"
        >
          <TutorAvatar mood="idle" lang={uiLang} size={48} className="[&_figcaption]:hidden" />
        </button>
        <StudentBottomNav />
        {tutorOpen && <TutorDrawer onClose={() => setTutorOpen(false)} />}
      </div>
    );
  }

  return (
    <div data-portal className="min-h-screen bg-background">
      <Sidebar role={role} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="lg:pl-64">
        <Header user={session.user} onOpenMenu={() => setMenuOpen(true)} />
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      </div>
    </div>
  );
}
