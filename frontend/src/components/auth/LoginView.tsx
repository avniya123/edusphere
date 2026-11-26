"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FlaskConical,
  GraduationCap,
  KeyRound,
  Lock,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { Logo } from "@/components/ui/Logo";
import { dashboardPath } from "@/data/users";
import type { TranslationKey } from "@/lib/i18n";
import { useLanguage } from "@/lib/language";
import { signInWithCredentials } from "@/lib/session";
import type { Role } from "@/types";

const highlights: { icon: LucideIcon; textKey: TranslationKey }[] = [
  { icon: BookOpen, textKey: "login.hl1" },
  { icon: FlaskConical, textKey: "login.hl2" },
  { icon: WifiOff, textKey: "login.hl3" },
];

interface DemoRosterPayload {
  students: Array<{
    id: string;
    name: string;
    username: string;
    classGrade: number | null;
    rollNumber?: string;
  }>;
  teachers: Array<{
    id: string;
    name: string;
    username: string;
    subjectSpecialty?: string;
  }>;
  admins: Array<{
    id: string;
    name: string;
    username: string;
  }>;
}

/** Credential-based server-verified sign-in for Student, Teacher, and Master Admin roles. */
export function LoginView() {
  const router = useRouter();
  const { t, lang } = useLanguage();
  const passwordInputRef = useRef<HTMLInputElement>(null);

  const [role, setRole] = useState<Role>("student");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDemoHelp, setShowDemoHelp] = useState(false);
  const [demoRoster, setDemoRoster] = useState<DemoRosterPayload | null>(null);
  const [demoEnabled, setDemoEnabled] = useState(false);

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const res = await fetch("/api/auth/session", { cache: "no-store" });
        if (!res.ok || !active) return;
        const data = (await res.json()) as {
          authenticated?: boolean;
          user?: { role: Role };
          demoQuickLoginEnabled?: boolean;
          demoRoster?: DemoRosterPayload | null;
        };
        if (data.authenticated && data.user?.role) {
          router.replace(dashboardPath[data.user.role]);
          return;
        }
        setDemoEnabled(Boolean(data.demoQuickLoginEnabled));
        setDemoRoster(data.demoRoster ?? null);
      } catch {
        // Ignore network failure during initial session probe
      }
    })();
    return () => {
      active = false;
    };
  }, [router]);

  const switchRole = (nextRole: Role) => {
    setRole(nextRole);
    setError(null);
    setUsername("");
    setPassword("");
    setShowPassword(false);
  };

  const selectDemoUsername = (nextUsername: string) => {
    setUsername(nextUsername);
    setError(null);
    passwordInputRef.current?.focus();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedUser = username.trim();
    if (!trimmedUser || !password.trim()) {
      setError(
        lang === "te"
          ? "దయచేసి యూజర్‌నేమ్ మరియు పాస్‌వర్డ్ నమోదు చేయండి."
          : "Please enter both username and password.",
      );
      return;
    }

    setSubmitting(true);
    const res = await signInWithCredentials(trimmedUser, password, role);
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error);
      return;
    }

    router.push(dashboardPath[res.user.role]);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.15fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-12 text-white lg:flex">
        <span
          className="pointer-events-none absolute -right-16 top-20 size-64 rounded-full bg-secondary/35"
          aria-hidden
        />
        <span
          className="pointer-events-none absolute -bottom-20 left-10 size-56 rounded-full bg-accent/30"
          aria-hidden
        />
        <span
          className="pointer-events-none absolute bottom-40 right-16 size-20 rounded-full bg-coral/45"
          aria-hidden
        />
        <div className="relative">
          <Logo name={t("app.name")} light />
        </div>
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white/95">
            <Sparkles className="size-3.5" aria-hidden />
            Telangana SCERT · Classes 1–10 Visual AI Tutor
          </span>
          <h1 className="mt-4 max-w-md text-4xl font-bold leading-tight tracking-tight">
            {t("app.tagline")}
          </h1>
          <ul className="mt-8 space-y-4 text-sm text-white/90">
            {highlights.map(({ icon: Icon, textKey }) => (
              <li key={textKey} className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-white/15">
                  <Icon className="size-4" aria-hidden />
                </span>
                {t(textKey)}
              </li>
            ))}
          </ul>
        </div>
        <span className="relative h-1 w-16 rounded-full bg-accent" />
      </aside>

      <main className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between lg:justify-end">
          <span className="lg:hidden">
            <Logo name={t("app.name")} />
          </span>
          <LanguageSwitch />
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t("login.heading")}
          </h2>
          <p className="mt-1.5 text-sm text-muted sm:text-base">
            {lang === "te"
              ? "విద్యార్థి, ఉపాధ్యాయుడు లేదా మాస్టర్ అడ్మిన్ ఖాతాతో సైన్ ఇన్ చేయండి."
              : "Sign in with your verified Student, Teacher, or Administrator credentials."}
          </p>

          {/* 3-Role Selector Tabs */}
          <div
            role="tablist"
            aria-label="Account role"
            className="mt-6 grid grid-cols-3 gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={role === "student"}
              onClick={() => switchRole("student")}
              className={`flex flex-col items-center justify-center gap-1 rounded-2xl border-2 px-3 py-3 text-center transition-all ${
                role === "student"
                  ? "border-primary bg-primary-soft text-primary shadow-sm"
                  : "border-line bg-card text-muted hover:border-primary/40 hover:text-foreground"
              }`}
            >
              <GraduationCap className="size-5" aria-hidden />
              <span className="text-xs font-bold sm:text-sm">Student</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={role === "teacher"}
              onClick={() => switchRole("teacher")}
              className={`flex flex-col items-center justify-center gap-1 rounded-2xl border-2 px-3 py-3 text-center transition-all ${
                role === "teacher"
                  ? "border-secondary bg-secondary-soft text-secondary shadow-sm"
                  : "border-line bg-card text-muted hover:border-secondary/40 hover:text-foreground"
              }`}
            >
              <Users className="size-5" aria-hidden />
              <span className="text-xs font-bold sm:text-sm">Teacher</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={role === "admin"}
              onClick={() => switchRole("admin")}
              className={`flex flex-col items-center justify-center gap-1 rounded-2xl border-2 px-3 py-3 text-center transition-all ${
                role === "admin"
                  ? "border-accent bg-accent-soft text-[#6b4700] shadow-sm"
                  : "border-line bg-card text-muted hover:border-accent/40 hover:text-foreground"
              }`}
            >
              <ShieldCheck className="size-5" aria-hidden />
              <span className="text-xs font-bold sm:text-sm">Admin</span>
            </button>
          </div>

          {/* Sign-In Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-username"
                className="block text-sm font-medium text-foreground"
              >
                {role === "student"
                  ? lang === "te"
                    ? "యూజర్‌నేమ్ లేదా రోల్ నంబర్"
                    : "Student Username or Roll Number"
                  : role === "teacher"
                    ? "Teacher Username"
                    : "Master Admin Username"}
              </label>
              <div className="relative mt-1.5">
                <User
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                  aria-hidden
                />
                <input
                  id="login-username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder={
                    role === "student"
                      ? "e.g. ananya3 or TS-03-01"
                      : role === "teacher"
                        ? "e.g. teacher or kavya.rao"
                        : "admin"
                  }
                  className="h-12 w-full rounded-xl border border-line bg-card pl-10 pr-4 text-sm font-medium text-foreground outline-none transition-shadow focus:border-primary focus:ring-4 focus:ring-primary-soft"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-foreground"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                  aria-hidden
                />
                <input
                  ref={passwordInputRef}
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="h-12 w-full rounded-xl border border-line bg-card pl-10 pr-11 text-sm font-medium text-foreground outline-none transition-shadow focus:border-primary focus:ring-4 focus:ring-primary-soft"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" aria-hidden />
                  ) : (
                    <Eye className="size-4" aria-hidden />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary/90 disabled:opacity-60"
            >
              {submitting
                ? "Verifying..."
                : `Sign In as ${
                    role === "student"
                      ? "Student"
                      : role === "teacher"
                        ? "Teacher"
                        : "Master Admin"
                  }`}
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </form>

          {/* Non-secret Account Username Roster Directory */}
          {demoEnabled && demoRoster && (
            <div className="mt-5 rounded-2xl border border-line bg-card/70 p-3.5 text-xs">
              <button
                type="button"
                onClick={() => setShowDemoHelp((v) => !v)}
                aria-expanded={showDemoHelp}
                className="flex w-full items-center justify-between gap-2 text-left font-semibold text-foreground"
              >
                <span className="flex items-center gap-2">
                  <KeyRound className="size-3.5 text-primary" aria-hidden />
                  Registered {role === "student" ? "Student" : role === "teacher" ? "Teacher" : "Admin"} Accounts Directory
                </span>
                {showDemoHelp ? (
                  <ChevronUp className="size-4 text-muted" aria-hidden />
                ) : (
                  <ChevronDown className="size-4 text-muted" aria-hidden />
                )}
              </button>

              {role === "student" && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {demoRoster.students.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => selectDemoUsername(s.username)}
                      className="rounded-lg bg-primary-soft px-2.5 py-1 font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
                    >
                      {s.username} (Class {s.classGrade})
                    </button>
                  ))}
                </div>
              )}

              {role === "teacher" && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {demoRoster.teachers.map((tch) => (
                    <button
                      key={tch.id}
                      type="button"
                      onClick={() => selectDemoUsername(tch.username)}
                      className="rounded-lg bg-secondary-soft px-2.5 py-1 font-semibold text-secondary transition-colors hover:bg-secondary hover:text-white"
                    >
                      {tch.username} ({tch.name})
                    </button>
                  ))}
                </div>
              )}

              {role === "admin" && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {demoRoster.admins.map((adm) => (
                    <button
                      key={adm.id}
                      type="button"
                      onClick={() => selectDemoUsername(adm.username)}
                      className="rounded-lg bg-accent-soft px-2.5 py-1 font-semibold text-[#6b4700] transition-colors hover:bg-accent hover:text-white"
                    >
                      {adm.username} ({adm.name})
                    </button>
                  ))}
                </div>
              )}

              {showDemoHelp && (
                <p className="mt-2.5 rounded-xl bg-background px-3 py-2 leading-relaxed text-muted">
                  Click any username badge above to fill the username field. Initial seeded setup passwords are documented in <code>README.md</code>, and Master Admin can issue or reset passwords in <strong>Students / Teachers</strong>.
                </p>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
