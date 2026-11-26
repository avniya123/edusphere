"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpen, Check, Download, GraduationCap, Loader2, LockKeyhole, Play, Trash2 } from "lucide-react";
import { NeoCard } from "@/components/neo/Neo";
import { SecureOfflineButton } from "@/components/library/SecureOfflineButton";
import { books } from "@/data/books";
import { useLanguage } from "@/lib/language";
import { useActiveRagStudent } from "@/lib/rag-store";
import { hasSecureOfflineEdition } from "@/lib/secure-offline/eligibility";
import { downloadBookSecurely, listOfflineBooks } from "@/lib/secure-offline/manager";
import { useSession } from "@/lib/session";
import { useStudent } from "@/lib/student";
import { loc } from "@/lib/student-ui-strings";
import { removeSavedLesson, useSavedLessons } from "@/lib/lesson-downloads";
import type { TeachingLanguage } from "@/types";

const T = {
  title: { en: "My Downloads", te: "నా డౌన్‌లోడ్‌లు", hi: "मेरे डाउनलोड" },
  intro: {
    en: "Save your textbooks and the tutor's lessons here to learn without internet. They stay inside EduSphere and can't be shared or copied out.",
    te: "ఇంటర్నెట్ లేకుండా నేర్చుకోవడానికి మీ పాఠ్యపుస్తకాలు, ట్యూటర్ పాఠాలను ఇక్కడ సేవ్ చేయండి. అవి EduSphere లోపలే ఉంటాయి, వాటిని షేర్ చేయలేరు లేదా బయటకు కాపీ చేయలేరు.",
    hi: "बिना इंटरनेट के सीखने के लिए अपनी पाठ्यपुस्तकें और ट्यूटर के पाठ यहाँ सहेजें। वे EduSphere के अंदर ही रहते हैं और साझा या बाहर कॉपी नहीं किए जा सकते।",
  },
  books: { en: "Textbooks for your class", te: "మీ తరగతి పాఠ్యపుస్తకాలు", hi: "आपकी कक्षा की पाठ्यपुस्तकें" },
  lessons: { en: "Lessons saved from the tutor", te: "ట్యూటర్ నుండి సేవ్ చేసిన పాఠాలు", hi: "ट्यूटर से सहेजे गए पाठ" },
  noLessons: {
    en: "Nothing here yet. In My Subjects, tap Download beside a topic to save the tutor's explanation.",
    te: "ఇంకా ఏమీ లేవు. నా విషయాలలో, అంశం పక్కన Download నొక్కి ట్యూటర్ వివరణను సేవ్ చేయండి.",
    hi: "अभी कुछ नहीं है। मेरे विषय में किसी विषय-बिंदु के पास Download दबाकर ट्यूटर की समझाइश सहेजें।",
  },
  open: { en: "Open", te: "తెరవండి", hi: "खोलें" },
  withVideo: { en: "with video", te: "వీడియోతో", hi: "वीडियो सहित" },
  all: { en: "Download all books", te: "అన్ని పుస్తకాలు డౌన్‌లోడ్", hi: "सभी किताबें डाउनलोड करें" },
  working: { en: "Downloading {a} of {b}…", te: "{b} లో {a} డౌన్‌లోడ్ అవుతోంది…", hi: "{b} में से {a} डाउनलोड हो रही है…" },
  allDone: { en: "All saved", te: "అన్నీ సేవ్ అయ్యాయి", hi: "सब सहेजा गया" },
  signIn: { en: "Sign in to save books for offline use.", te: "ఆఫ్‌లైన్ కోసం పుస్తకాలు సేవ్ చేయడానికి సైన్ ఇన్ చేయండి.", hi: "ऑफ़लाइन के लिए किताबें सहेजने हेतु साइन इन करें।" },
  noBooks: { en: "No offline textbooks for your class yet.", te: "మీ తరగతికి ఇంకా ఆఫ్‌లైన్ పాఠ్యపుస్తకాలు లేవు.", hi: "आपकी कक्षा के लिए अभी कोई ऑफ़लाइन पाठ्यपुस्तक नहीं है।" },
  download: { en: "Download", te: "డౌన్‌లోడ్", hi: "डाउनलोड" },
  remove: { en: "Remove", te: "తొలగించు", hi: "हटाएँ" },
} as const;
const t = (k: keyof typeof T, l: TeachingLanguage) => T[k][l];
const fill = (s: string, v: Record<string, number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ""));

function Section({ icon, title, action, children }: { icon: React.ReactNode; title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <NeoCard className="!p-4 sm:!p-6">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-[#e0ebff] text-[#1d4ed8]">{icon}</span>
        <h2 className="flex-1 text-lg font-extrabold text-neo-ink">{title}</h2>
        {action}
      </div>
      {children}
    </NeoCard>
  );
}

/* ------------------------------------------------------------------ books */

function BooksSection({ lang, grade }: { lang: TeachingLanguage; grade: number }) {
  const session = useSession();
  const list = books.filter((b) => b.isScertTextbook && b.classGrade === grade && hasSecureOfflineEdition(b));
  const userId = session.status === "signed-in" && session.identityChecked ? session.user.id : null;
  const [batch, setBatch] = useState<{ a: number; b: number } | null>(null);
  const [done, setDone] = useState(false);

  const downloadAll = async () => {
    if (!userId || batch) return;
    setDone(false);
    const have = new Set((await listOfflineBooks()).filter((b) => b.complete && b.userId === userId).map((b) => b.bookId));
    const todo = list.filter((b) => !have.has(b.id));
    for (let i = 0; i < todo.length; i++) {
      setBatch({ a: i + 1, b: todo.length });
      try {
        await downloadBookSecurely(todo[i].id, userId);
      } catch {
        // keep going: one failed book should not stop the rest; its own row shows the error
      }
    }
    setBatch(null);
    setDone(true);
  };

  return (
    <Section
      icon={<BookOpen className="size-5" aria-hidden />}
      title={`${t("books", lang)} · ${grade}`}
      action={
        list.length > 1 && userId ? (
          <button type="button" onClick={() => void downloadAll()} disabled={!!batch} className="neo-primary min-h-11 gap-2 px-4 text-sm disabled:opacity-70">
            {batch ? <Loader2 className="size-4 animate-spin" aria-hidden /> : done ? <Check className="size-4" aria-hidden /> : <Download className="size-4" aria-hidden />}
            {batch ? fill(t("working", lang), batch) : done ? t("allDone", lang) : t("all", lang)}
          </button>
        ) : undefined
      }
    >
      {list.length === 0 ? (
        <p className="py-4 text-sm font-bold text-neo-ink-soft">{t("noBooks", lang)}</p>
      ) : (
        <>
          {!userId && session.status !== "loading" && <p className="mb-3 text-sm font-bold text-neo-ink-soft">{t("signIn", lang)}</p>}
          <ul className="space-y-3">
            {list.map((b) => (
              <li key={b.id} className="flex flex-wrap items-center gap-3 rounded-2xl bg-[#f3f7ff] p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {b.coverUrl && <img src={b.coverUrl} alt="" className="h-16 w-12 shrink-0 rounded-lg bg-white object-cover object-right shadow-sm" loading="lazy" />}
                <div className="min-w-0 flex-1 basis-40">
                  <p className="line-clamp-2 text-sm font-extrabold leading-snug text-neo-ink">{loc(b.title, lang)}</p>
                  <p className="mt-0.5 text-xs font-bold text-neo-ink-soft">
                    {b.pages} p · ~{b.sizeMb} MB
                  </p>
                </div>
                <div className="w-full sm:w-auto sm:min-w-52">
                  <SecureOfflineButton book={b} compact />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
}

/* ------------------------------------------------------------------ lessons */

function LessonsSection({ lang }: { lang: TeachingLanguage }) {
  const saved = useSavedLessons();
  return (
    <Section icon={<GraduationCap className="size-5" aria-hidden />} title={t("lessons", lang)}>
      {saved === null ? null : saved.length === 0 ? (
        <p className="py-2 text-sm font-bold text-neo-ink-soft">{t("noLessons", lang)}</p>
      ) : (
        <ul className="space-y-3">
          {saved.map((s) => (
            <li key={`${s.lang}-${s.topicId}`} className="flex flex-wrap items-center gap-3 rounded-2xl bg-[#f3f7ff] p-3">
              <div className="min-w-0 flex-1 basis-40">
                <p className="line-clamp-2 text-sm font-extrabold leading-snug text-neo-ink">{s.title}</p>
                <p className="text-xs font-bold text-neo-ink-soft">
                  {s.lang === "te" ? "తెలుగు" : s.lang === "hi" ? "हिन्दी" : "English"}
                  {s.video ? ` · ${t("withVideo", lang)} (${Math.floor(s.video.durationSec / 60)}:${String(Math.round(s.video.durationSec % 60)).padStart(2, "0")}, ${(s.video.bytes / 1048576).toFixed(1)} MB)` : ""}
                </p>
              </div>
              <Link href={`/student/tutor/${s.subjectId}/${s.lessonId}/${s.topicId}`} className="neo-primary min-h-10 gap-1.5 px-4 text-xs">
                <Play className="size-4" aria-hidden />
                {t("open", lang)}
              </Link>
              <button type="button" onClick={() => void removeSavedLesson(s.topicId, s.lang)} aria-label={`${t("remove", lang)}: ${s.title}`} className="neo-icon-btn size-10">
                <Trash2 className="size-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

/* ------------------------------------------------------------------ page */

export function DownloadsPage() {
  const { uiLang } = useLanguage();
  const student = useStudent();
  const { student: ragStudent } = useActiveRagStudent();
  const grade = ragStudent?.classGrade ?? student.grade ?? 6;

  return (
    <div className="space-y-4">
      <NeoCard className="!p-4 sm:!p-6">
        <h1 className="text-xl font-extrabold text-neo-ink sm:text-2xl">{t("title", uiLang)}</h1>
        <p className="mt-2 flex items-start gap-2 text-sm font-bold text-neo-ink-soft">
          <LockKeyhole className="mt-0.5 size-4 shrink-0" aria-hidden />
          {t("intro", uiLang)}
        </p>
      </NeoCard>
      <BooksSection lang={uiLang} grade={grade} />
      <LessonsSection lang={uiLang} />
    </div>
  );
}
