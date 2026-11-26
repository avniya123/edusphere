"use client";

import Link from "next/link";
import {
  CheckCircle2,
  ChevronRight,
  Flame,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLanguage } from "@/lib/language";
import { addXp, useEarnedXp } from "@/lib/progress";
import { completeChallengeApi, useCompletedChallenges } from "@/lib/rag-store";
import { useStudent } from "@/lib/student";

interface DailyQuest {
  id: string;
  title: string;
  category: "Math" | "Science" | "Reading" | "Teacher";
  xp: number;
  defaultCompleted: boolean;
  progress: string;
  actionHref: string;
  actionLabel: string;
}

export default function StudentChallengesPage() {
  const { lang } = useLanguage();
  const student = useStudent();
  const classGrade = student.grade === 6 ? 6 : 3;
  const completedIds = useCompletedChallenges(student.id);
  const earnedXp = useEarnedXp(student.id);

  const baseQuests: DailyQuest[] = [
    {
      id: "q1",
      title: classGrade === 6 ? "Solve 5 Rectangle Area Problems" : "Practice 3-Digit Addition with Carry",
      category: "Math",
      xp: 60,
      defaultCompleted: true,
      progress: "5 / 5 completed",
      actionHref: `/student/syllabus`,
      actionLabel: "View Lesson",
    },
    {
      id: "q2",
      title: classGrade === 6 ? "Pass the Chemical Mixtures Quiz" : "Complete Village Cheruvu Assignment",
      category: "Science",
      xp: 80,
      defaultCompleted: false,
      progress: "1 / 4 questions",
      actionHref: `/student/syllabus`,
      actionLabel: "Start Quiz",
    },
    {
      id: "q3",
      title: "Read 1 Chapter in Digital Library",
      category: "Reading",
      xp: 50,
      defaultCompleted: false,
      progress: "4 / 12 pages read",
      actionHref: `/student/library`,
      actionLabel: "Open Library",
    },
    {
      id: "q4",
      title: "Ask AI Visual Tutor a Doubt in Class",
      category: "Teacher",
      xp: 40,
      defaultCompleted: true,
      progress: "1 / 1 doubt answered",
      actionHref: `/student/syllabus`,
      actionLabel: "Ask Doubt",
    },
  ];

  const quests = baseQuests.map((q) => ({
    ...q,
    completed: q.defaultCompleted || completedIds.includes(q.id),
  }));

  const handleClaim = async (id: string, xp: number) => {
    addXp(student.id, xp);
    await completeChallengeApi(student.id, id, xp);
  };

  const completedCount = quests.filter((q) => q.completed).length;
  const pct = Math.round((completedCount / quests.length) * 100);

  return (
    <div className="space-y-6">
      <PageHeader
        title={lang === "te" ? "రోజువారీ సవాళ్లు & లెర్నింగ్ క్వెస్ట్స్" : "Daily Learning Quests & Challenges"}
        subtitle={
          lang === "te"
            ? `${student.name} (${classGrade}వ తరగతి) - ప్రతిరోజు పాఠాలు పూర్తి చేసి XP పాయింట్లు మరియు బ్యాడ్జ్‌లు గెలుచుకోండి`
            : `${student.name} (Class ${classGrade}) • Complete daily SCERT learning quests to earn XP, maintain your streak, and unlock badges`
        }
      />

      {/* Streak and Total XP Summary Banner */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="flex items-center gap-4 bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-amber-500/15 p-4 border-amber-500/30">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-md">
            <Flame className="h-6 w-6 animate-bounce" />
          </div>
          <div>
            <span className="text-xs font-bold text-amber-900 dark:text-amber-200">
              {lang === "te" ? "రోజుల స్ట్రీక్" : "Daily Streak"}
            </span>
            <p className="text-xl font-black text-foreground">
              {student.streak || 5} Days Active 🔥
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-4 bg-gradient-to-r from-teal-500/15 via-emerald-500/10 to-teal-500/15 p-4 border-teal-500/30">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-md">
            <Zap className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-teal-900 dark:text-teal-200">
              {lang === "te" ? "మొత్తం లెర్నింగ్ XP" : "Total Learning XP"}
            </span>
            <p className="text-xl font-black text-foreground">
              {student.baseXp + earnedXp} XP Points
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-4 bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-indigo-500/15 p-4 border-indigo-500/30">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-indigo-900 dark:text-indigo-200">
              {lang === "te" ? "ఈరోజు పూర్తి చేసినవి" : "Quests Completed Today"}
            </span>
            <p className="text-xl font-black text-foreground">
              {completedCount} of {quests.length} Done ({pct}%)
            </p>
          </div>
        </Card>
      </div>

      {/* Daily Progress Bar */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-foreground">
            {lang === "te" ? "ఈరోజు లక్ష్యం పురోగతి" : "Today's Quest Goal Progress"}
          </h3>
          <span className="text-xs font-bold text-teal-700 dark:text-teal-300">
            {completedCount} / {quests.length} Quests
          </span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </Card>

      {/* Quests List */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-foreground">
          {lang === "te" ? "నేటి సవాళ్లు (Daily Quests)" : "Available Daily Quests"}
        </h3>

        <div className="grid gap-3 sm:grid-cols-2">
          {quests.map((q) => (
            <Card
              key={q.id}
              className={`flex flex-col justify-between p-4 transition-all ${
                q.completed
                  ? "border-emerald-500/30 bg-emerald-50/20 dark:bg-emerald-950/20"
                  : "hover:border-primary/40 hover:shadow-sm"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <Badge variant={q.completed ? "success" : "info"}>{q.category}</Badge>
                  <span className="flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                    <Sparkles className="h-3 w-3" />
                    +{q.xp} XP
                  </span>
                </div>

                <h4 className="text-sm font-bold text-foreground leading-snug">
                  {q.title}
                </h4>

                <p className="mt-1 text-xs text-muted">
                  Status: {q.progress}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-line/60">
                {q.completed ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    Completed &amp; Claimed ✓
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleClaim(q.id, q.xp)}
                    className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-teal-700 shadow-xs"
                  >
                    Claim Reward
                  </button>
                )}

                <Link
                  href={q.actionHref}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  {q.actionLabel}
                  <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
