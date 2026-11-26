"use client";

import {
  CheckCircle2,
  Lock,
  Medal,
  Star,
  Trophy,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLanguage } from "@/lib/language";
import { useStudent } from "@/lib/student";

interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  category: "Curriculum" | "Math" | "Science" | "Reading" | "Streak";
  iconEmoji: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number; // 0..100
  xpReward: number;
}

export default function StudentAchievementsPage() {
  const { lang } = useLanguage();
  const student = useStudent();
  const classGrade = student.grade === 6 ? 6 : 3;

  const badges: AchievementBadge[] = [
    {
      id: "b-scert-scholar",
      title: "SCERT Curriculum Scholar",
      description: "Complete 5 Telangana SCERT lesson topics with passing quiz scores.",
      category: "Curriculum",
      iconEmoji: "🎓",
      unlocked: true,
      unlockedAt: "Yesterday",
      progress: 100,
      xpReward: 100,
    },
    {
      id: "b-math-wizard",
      title: classGrade === 6 ? "Geometry & Rectangle Master" : "Number Sense Champion",
      description:
        classGrade === 6
          ? "Master the Perimeter and Area formulas (8 × 5 = 40 cm²) with 100% accuracy."
          : "Master 3-digit place value and carrying addition in Math Magic.",
      category: "Math",
      iconEmoji: "📐",
      unlocked: true,
      unlockedAt: "Today",
      progress: 100,
      xpReward: 150,
    },
    {
      id: "b-science-explorer",
      title: classGrade === 6 ? "Chemical Solutions Explorer" : "Nature & Cheruvu Guardian",
      description:
        classGrade === 6
          ? "Successfully explain solute, solvent, and homogeneous solution separation."
          : "Study the Telangana water cycle and village cheruvu conservation.",
      category: "Science",
      iconEmoji: "🧪",
      unlocked: true,
      unlockedAt: "2 days ago",
      progress: 100,
      xpReward: 120,
    },
    {
      id: "b-streak-champion",
      title: "5-Day Learning Streak",
      description: "Log in and learn with the AI Visual Tutor for 5 days in a row.",
      category: "Streak",
      iconEmoji: "🔥",
      unlocked: true,
      unlockedAt: "Today",
      progress: 100,
      xpReward: 80,
    },
    {
      id: "b-digital-reader",
      title: "Digital Library Explorer",
      description: "Read more than 20 pages across prescribed SCERT textbooks.",
      category: "Reading",
      iconEmoji: "📚",
      unlocked: false,
      progress: 65,
      xpReward: 100,
    },
    {
      id: "b-telugu-velugu",
      title: "Telugu Sahiti Ratna",
      description: "Read Telugu poems (Vemana Satakam / Bathukamma) and answer questions.",
      category: "Curriculum",
      iconEmoji: "🌸",
      unlocked: false,
      progress: 40,
      xpReward: 120,
    },
  ];

  const unlockedCount = badges.filter((b) => b.unlocked).length;
  const totalXpEarned = badges
    .filter((b) => b.unlocked)
    .reduce((acc, b) => acc + b.xpReward, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title={lang === "te" ? "నా విజయాలు & అవార్డు బ్యాడ్జ్‌లు" : "My Achievements & Honors"}
        subtitle={
          lang === "te"
            ? `${student.name} (${classGrade}వ తరగతి) - తెలంగాణ సిలబస్ పాఠాలు చదివి గెలుచుకున్న మెడల్స్ మరియు ట్రోఫీలు`
            : `${student.name} (Class ${classGrade}) • Badges, trophies, and academic milestones earned across your assigned curriculum`
        }
      />

      {/* Summary Banner */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="flex items-center gap-4 bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-amber-500/15 p-4 border-amber-500/30">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-md">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-amber-900 dark:text-amber-200">
              {lang === "te" ? "గెలుచుకున్న బ్యాడ్జ్‌లు" : "Badges Unlocked"}
            </span>
            <p className="text-xl font-black text-foreground">
              {unlockedCount} of {badges.length} Unlocked
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-4 bg-gradient-to-r from-teal-500/15 via-emerald-500/10 to-teal-500/15 p-4 border-teal-500/30">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-md">
            <Medal className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-teal-900 dark:text-teal-200">
              {lang === "te" ? "బ్యాడ్జ్ బోనస్ XP" : "Achievement Bonus XP"}
            </span>
            <p className="text-xl font-black text-foreground">
              +{totalXpEarned} Bonus XP
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-4 bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-indigo-500/15 p-4 border-indigo-500/30">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md">
            <Star className="h-6 w-6 fill-white" />
          </div>
          <div>
            <span className="text-xs font-bold text-indigo-900 dark:text-indigo-200">
              {lang === "te" ? "అకడమిక్ ర్యాంక్" : "Curriculum Rank"}
            </span>
            <p className="text-xl font-black text-foreground">
              Star Student ⭐
            </p>
          </div>
        </Card>
      </div>

      {/* Badges Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {badges.map((b) => (
          <Card
            key={b.id}
            className={`flex flex-col justify-between p-5 transition-all ${
              b.unlocked
                ? "border-amber-500/40 bg-gradient-to-b from-card to-amber-500/5 shadow-sm"
                : "opacity-75"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 text-2xl shadow-md">
                  {b.iconEmoji}
                </span>

                <div className="flex flex-col items-end gap-1">
                  {b.unlocked ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Unlocked
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      <Lock className="h-3 w-3" />
                      Locked
                    </span>
                  )}
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                    +{b.xpReward} XP
                  </span>
                </div>
              </div>

              <h3 className="text-base font-bold text-foreground leading-snug">
                {b.title}
              </h3>

              <p className="mt-1.5 text-xs text-muted leading-relaxed">
                {b.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-line/60">
              {b.unlocked ? (
                <p className="text-[11px] font-medium text-muted">
                  Earned: <span className="font-semibold text-foreground">{b.unlockedAt}</span>
                </p>
              ) : (
                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-muted mb-1">
                    <span>Progress</span>
                    <span>{b.progress}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-teal-500"
                      style={{ width: `${b.progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
