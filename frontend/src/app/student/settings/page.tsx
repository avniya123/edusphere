"use client";

import { useRouter } from "next/navigation";
import {
  Captions,
  Eye,
  GraduationCap,
  Languages,
  LogOut,
  RotateCcw,
  User,
  Volume2,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLanguage } from "@/lib/language";
import { useActiveRagStudent } from "@/lib/rag-store";
import { signOut } from "@/lib/session";
import { useStudent } from "@/lib/student";
import {
  getSettingsLabels,
  useStudentSettings,
} from "@/lib/student-settings";
import type { TeachingLanguage } from "@/types";

export default function StudentSettingsPage() {
  const router = useRouter();
  const { lang, setLang } = useLanguage();
  const demoStudent = useStudent();
  const { student: ragStudent } = useActiveRagStudent();

  const studentId = ragStudent?.id ?? demoStudent.id;
  const studentName = ragStudent?.name ?? demoStudent.name;
  const classGrade = ragStudent?.classGrade ?? demoStudent.grade ?? 6;
  const studentUsername = ragStudent?.username ?? demoStudent.id;

  const { settings, updateSettings, resetSettings } = useStudentSettings(studentId);
  const labels = getSettingsLabels(lang as TeachingLanguage);

  const handleSignOut = () => {
    signOut();
    router.replace("/");
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader title={labels.title} subtitle={labels.subtitle} />

      {/* 1. Student Profile */}
      <Card title={labels.profileSection}>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary-soft text-lg font-extrabold text-primary">
              {studentName.charAt(0)}
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-foreground">{studentName}</h2>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
                <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2.5 py-0.5 font-bold text-primary">
                  <GraduationCap className="size-3.5" aria-hidden />
                  Class {classGrade}
                </span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <User className="size-3.5" aria-hidden />
                  {studentUsername}
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs text-muted">
            {lang === "te"
              ? "తరగతి మరియు నమోదు వివరాలు మీ పాఠశాల ఖాతాలో సేవ్ చేయబడ్డాయి."
              : "Your class and curriculum track are set by your school account."}
          </p>
        </div>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {/* 2. Language Preferences */}
        <Card title={labels.languageSection}>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-muted">
              <Languages className="size-4 text-primary" aria-hidden />
              <span>
                {lang === "te"
                  ? "యాప్ మెనూ మరియు సాధారణ పాఠ్య భాషను ఎంచుకోండి"
                  : "Choose your preferred display and lesson language"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-2xl border px-4 py-3 text-sm font-bold transition ${
                  lang === "en"
                    ? "border-primary bg-primary-soft text-primary"
                    : "border-line bg-white text-muted hover:text-foreground"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang("te")}
                className={`rounded-2xl border px-4 py-3 text-sm font-bold transition ${
                  lang === "te"
                    ? "border-primary bg-primary-soft text-primary"
                    : "border-line bg-white text-muted hover:text-foreground"
                }`}
              >
                తెలుగు (Telugu)
              </button>
            </div>
          </div>
        </Card>

        {/* 3. Sound & Narration Controls */}
        <Card title={labels.audioSection}>
          <div className="space-y-4">
            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-line bg-background/60 p-3.5">
              <span className="flex items-center gap-2.5">
                <Volume2 className="size-5 text-primary" aria-hidden />
                <span>
                  <span className="block text-sm font-bold text-foreground">
                    {lang === "te" ? "వాయిస్ వివరణ" : "Voice Narration"}
                  </span>
                  <span className="block text-xs text-muted">
                    {lang === "te"
                      ? "AI టీచర్ పాఠాలను చదివి వినిపిస్తారు"
                      : "Read explanations aloud in lessons"}
                  </span>
                </span>
              </span>
              <input
                type="checkbox"
                checked={settings.narrationEnabled}
                onChange={(e) =>
                  updateSettings({ narrationEnabled: e.target.checked })
                }
                className="size-5 accent-primary"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-line bg-background/60 p-3.5">
              <span className="flex items-center gap-2.5">
                <Captions className="size-5 text-primary" aria-hidden />
                <span>
                  <span className="block text-sm font-bold text-foreground">
                    {lang === "te" ? "తెరపై క్యాప్షన్లు" : "Lesson Captions"}
                  </span>
                  <span className="block text-xs text-muted">
                    {lang === "te"
                      ? "వివరణతో పాటు క్యాప్షన్లను చూపించు"
                      : "Show synchronized captions on visuals"}
                  </span>
                </span>
              </span>
              <input
                type="checkbox"
                checked={settings.captionsEnabled}
                onChange={(e) =>
                  updateSettings({ captionsEnabled: e.target.checked })
                }
                className="size-5 accent-primary"
              />
            </label>

            <div>
              <p className="mb-2 text-xs font-bold text-muted">
                {lang === "te" ? "మాట్లాడే వేగం" : "Narration Speed"}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {([0.75, 1, 1.25] as const).map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => updateSettings({ narrationSpeed: rate })}
                    className={`rounded-xl border py-2 text-xs font-bold transition ${
                      settings.narrationSpeed === rate
                        ? "border-primary bg-primary text-white"
                        : "border-line bg-white text-muted hover:text-foreground"
                    }`}
                  >
                    {rate === 0.75 ? "0.75x Slow" : rate === 1 ? "1.0x Normal" : "1.25x Fast"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* 4. Accessibility Options */}
      <Card title={labels.accessibilitySection}>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-line bg-background/60 p-4">
            <span className="flex items-center gap-2.5">
              <Eye className="size-5 text-primary" aria-hidden />
              <span>
                <span className="block text-sm font-bold text-foreground">
                  {lang === "te" ? "పెద్ద అక్షరాలు" : "Larger Reading Text"}
                </span>
                <span className="block text-xs text-muted">
                  Increase text comfort across lessons
                </span>
              </span>
            </span>
            <input
              type="checkbox"
              checked={settings.largeText}
              onChange={(e) => updateSettings({ largeText: e.target.checked })}
              className="size-5 accent-primary"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-line bg-background/60 p-4">
            <span className="flex items-center gap-2.5">
              <Eye className="size-5 text-primary" aria-hidden />
              <span>
                <span className="block text-sm font-bold text-foreground">
                  {lang === "te" ? "అధిక స్పష్టత" : "High Contrast Display"}
                </span>
                <span className="block text-xs text-muted">
                  Sharper borders and text contrast
                </span>
              </span>
            </span>
            <input
              type="checkbox"
              checked={settings.highContrast}
              onChange={(e) => updateSettings({ highContrast: e.target.checked })}
              className="size-5 accent-primary"
            />
          </label>
        </div>
      </Card>

      {/* 5. Account */}
      <Card title={labels.accountSection}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={resetSettings}
            className="inline-flex items-center gap-2 rounded-2xl border border-line bg-white px-4 py-2.5 text-xs font-bold text-muted hover:text-foreground"
          >
            <RotateCcw className="size-4" aria-hidden />
            {lang === "te" ? "సెట్టింగ్‌లు రీసెట్ చేయండి" : "Reset Preferences"}
          </button>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 rounded-2xl border border-danger/30 bg-coral-soft px-5 py-2.5 text-sm font-bold text-danger transition hover:bg-danger hover:text-white"
          >
            <LogOut className="size-4" aria-hidden />
            {lang === "te" ? "సైన్ అవుట్" : "Sign Out"}
          </button>
        </div>
      </Card>
    </div>
  );
}

