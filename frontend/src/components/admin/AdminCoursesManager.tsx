"use client";

import { useEffect, useState, type FormEvent } from "react";
import { BookOpen, BookText, Plus } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import type { ClassGrade } from "@/types/rag";

interface CurriculumSubjectRow {
  id: string;
  classGrade: ClassGrade;
  nameEn: string;
  nameTe: string;
  nameHi: string | null;
  medium: "en" | "te" | "hi";
  textbookTitle: string;
  lessonCount: number;
  status: "active" | "draft";
}

interface ChapterRow {
  id: string;
  subjectId: string;
  chapterOrder: number;
  titleEn: string;
  titleTe: string;
  summaryEn: string;
  status: string;
}

export function AdminCoursesManager() {
  const [subjects, setSubjects] = useState<CurriculumSubjectRow[]>([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>("");
  const [chapters, setChapters] = useState<ChapterRow[]>([]);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Add Chapter Form
  const [chapterTitleEn, setChapterTitleEn] = useState("");
  const [chapterTitleTe, setChapterTitleTe] = useState("");
  const [chapterSummaryEn, setChapterSummaryEn] = useState("");

  // Add Subject Form
  const [classGrade, setClassGrade] = useState<ClassGrade>(6);
  const [subjNameEn, setSubjNameEn] = useState("");
  const [subjNameTe, setSubjNameTe] = useState("");
  const [textbookTitle, setTextbookTitle] = useState("");
  const [medium, setMedium] = useState<"en" | "te" | "hi">("en");

  const selectSubject = async (id: string) => {
    setSelectedSubjectId(id);
    const res = await fetch(`/api/admin/curriculum?subjectId=${encodeURIComponent(id)}`, {
      cache: "no-store",
    });
    if (!res.ok) return;
    const data = (await res.json()) as { chapters?: ChapterRow[] };
    setChapters(data.chapters ?? []);
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await fetch("/api/admin/curriculum", { cache: "no-store" });
      if (!res.ok || cancelled) return;
      const data = (await res.json()) as { subjects?: CurriculumSubjectRow[] };
      const list = data.subjects ?? [];
      if (cancelled) return;
      setSubjects(list);
      if (list.length > 0) {
        setSelectedSubjectId(list[0].id);
        const chapRes = await fetch(
          `/api/admin/curriculum?subjectId=${encodeURIComponent(list[0].id)}`,
          { cache: "no-store" },
        );
        if (chapRes.ok && !cancelled) {
          const chapData = (await chapRes.json()) as { chapters?: ChapterRow[] };
          setChapters(chapData.chapters ?? []);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleAddSubject = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    const res = await fetch("/api/admin/curriculum", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "upsert-subject",
        classGrade,
        nameEn: subjNameEn,
        nameTe: subjNameTe || subjNameEn,
        medium,
        textbookTitle,
        status: "active",
      }),
    });
    const data = (await res.json()) as { error?: string; subjects?: CurriculumSubjectRow[] };
    if (!res.ok) {
      setError(data.error ?? "Failed to create curriculum subject.");
      return;
    }
    if (data.subjects) setSubjects(data.subjects);
    setSubjNameEn("");
    setSubjNameTe("");
    setTextbookTitle("");
    setNotice("Curriculum subject added to SCERT registry.");
  };

  const handleAddChapter = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSubjectId) return;
    setError(null);
    setNotice(null);
    const res = await fetch("/api/admin/curriculum", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "add-chapter",
        subjectId: selectedSubjectId,
        titleEn: chapterTitleEn,
        titleTe: chapterTitleTe || chapterTitleEn,
        summaryEn: chapterSummaryEn,
      }),
    });
    const data = (await res.json()) as {
      error?: string;
      chapters?: ChapterRow[];
      subjects?: CurriculumSubjectRow[];
    };
    if (!res.ok) {
      setError(data.error ?? "Failed to add chapter.");
      return;
    }
    if (data.chapters) setChapters(data.chapters);
    if (data.subjects) setSubjects(data.subjects);
    setChapterTitleEn("");
    setChapterTitleTe("");
    setChapterSummaryEn("");
    setNotice("Chapter added and synced with subject outline.");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="SCERT Courses & Chapter Management (Classes 1–10)"
        subtitle="Inspect active Telangana SCERT subjects, add supplementary units, and expand instructional chapters."
      />

      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
          {notice}
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-900">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Card title={`SCERT Subjects (${subjects.length})`}>
          <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
            {subjects.map((sub) => {
              const active = sub.id === selectedSubjectId;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => void selectSubject(sub.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition ${
                    active
                      ? "border-primary bg-primary-soft/60"
                      : "border-line bg-background hover:border-primary/40"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="info">Class {sub.classGrade}</Badge>
                      <Badge variant="info">{sub.medium.toUpperCase()}</Badge>
                      <span className="font-bold text-foreground">{sub.nameEn}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted">{sub.textbookTitle}</p>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-primary">
                    {sub.lessonCount} Chapters
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        <div className="space-y-6">
          <Card
            title={`Chapters (${chapters.length})`}
            action={
              <BookOpen className="size-4 text-primary" aria-hidden />
            }
          >
            {chapters.length === 0 ? (
              <p className="text-sm text-muted">
                Built-in SCERT chapters load dynamically per class; add supplementary chapters below.
              </p>
            ) : (
              <ul className="mb-4 space-y-2">
                {chapters.map((ch) => (
                  <li key={ch.id} className="rounded-xl border border-line bg-background p-3">
                    <p className="text-sm font-bold text-foreground">
                      {ch.chapterOrder}. {ch.titleEn}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{ch.summaryEn}</p>
                  </li>
                ))}
              </ul>
            )}

            <form onSubmit={handleAddChapter} className="space-y-3 border-t border-line pt-4">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">
                Add Chapter to Selected Subject
              </p>
              <input
                type="text"
                value={chapterTitleEn}
                onChange={(e) => setChapterTitleEn(e.target.value)}
                required
                placeholder="Chapter title (English)"
                className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm"
              />
              <input
                type="text"
                value={chapterTitleTe}
                onChange={(e) => setChapterTitleTe(e.target.value)}
                placeholder="Chapter title in Telugu (optional)"
                className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm"
              />
              <textarea
                rows={2}
                value={chapterSummaryEn}
                onChange={(e) => setChapterSummaryEn(e.target.value)}
                required
                placeholder="Core learning concepts covered in this chapter..."
                className="w-full rounded-xl border border-line bg-background p-3 text-sm"
              />
              <button
                type="submit"
                disabled={!selectedSubjectId}
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white hover:bg-primary/90 disabled:opacity-50"
              >
                <Plus className="size-4" aria-hidden />
                Add Chapter
              </button>
            </form>
          </Card>

          <Card title="Register New Course / Subject">
            <form onSubmit={handleAddSubject} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={classGrade}
                  onChange={(e) => setClassGrade(Number(e.target.value) as ClassGrade)}
                  className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((g) => (
                    <option key={g} value={g}>
                      Class {g}
                    </option>
                  ))}
                </select>
                <select
                  value={medium}
                  onChange={(e) => setMedium(e.target.value as "en" | "te" | "hi")}
                  className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
                >
                  <option value="en">English</option>
                  <option value="te">Telugu</option>
                  <option value="hi">Hindi</option>
                </select>
              </div>
              <input
                type="text"
                value={subjNameEn}
                onChange={(e) => setSubjNameEn(e.target.value)}
                required
                placeholder="Subject Name (e.g. Computer Foundations)"
                className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm"
              />
              <input
                type="text"
                value={textbookTitle}
                onChange={(e) => setTextbookTitle(e.target.value)}
                required
                placeholder="Textbook / Curriculum Source Title"
                className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm"
              />
              <button
                type="submit"
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-secondary px-4 text-sm font-semibold text-white hover:bg-secondary/90"
              >
                <BookText className="size-4" aria-hidden />
                Save Subject
              </button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
