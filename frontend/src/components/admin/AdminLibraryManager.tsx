"use client";

import { useEffect, useState, type FormEvent } from "react";
import { BookOpen, Library, Plus, Upload } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { books } from "@/data/books";
import type { TeachingLanguage } from "@/types";
import type { ClassGrade } from "@/types/rag";

interface CustomBookRow {
  id: string;
  titleEn: string;
  titleTe: string;
  author: string;
  subject: string;
  classGrade: ClassGrade;
  language: TeachingLanguage;
  description: string;
  chapters: Array<{ title: string; summary: string }>;
  createdAt: string;
}

export function AdminLibraryManager({ mode = "library" }: { mode?: "library" | "upload" }) {
  const [customBooks, setCustomBooks] = useState<CustomBookRow[]>([]);
  const [titleEn, setTitleEn] = useState("");
  const [titleTe, setTitleTe] = useState("");
  const [author, setAuthor] = useState("SCERT Telangana Faculty");
  const [subject, setSubject] = useState("Science");
  const [classGrade, setClassGrade] = useState<ClassGrade>(6);
  const [language, setLanguage] = useState<TeachingLanguage>("en");
  const [description, setDescription] = useState("");
  const [chapterTitle, setChapterTitle] = useState("");
  const [chapterSummary, setChapterSummary] = useState("");
  const [alsoIndexRag, setAlsoIndexRag] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      const res = await fetch("/api/admin/library", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { customBooks?: CustomBookRow[] };
        setCustomBooks(data.customBooks ?? []);
      }
    })();
  }, []);

  const handlePublishBook = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    const chapters = [
      {
        title: chapterTitle.trim() || "Chapter 1: Concept Overview",
        summary: chapterSummary.trim() || description.trim(),
      },
    ];

    const res = await fetch("/api/admin/library", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titleEn,
        titleTe: titleTe || titleEn,
        author,
        subject,
        classGrade,
        language,
        description,
        chapters,
      }),
    });

    const data = (await res.json()) as { error?: string; customBooks?: CustomBookRow[] };
    if (!res.ok) {
      setError(data.error ?? "Failed to publish textbook / study pack.");
      return;
    }

    if (alsoIndexRag) {
      await fetch("/api/content/rag-chunks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classGrade,
          subjectId: `${classGrade}-${subject.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
          subjectName: subject,
          lessonId: `${classGrade}-upload-l1`,
          lessonOrder: 1,
          lessonTitle: titleEn,
          topicTitle: chapters[0].title,
          text: `${description}\n\n${chapters[0].summary}`,
          keywords: [subject, titleEn.split(" ")[0] ?? "Lesson"],
          keyPoints: [chapters[0].summary.slice(0, 140)],
          examples: [description.slice(0, 140)],
        }),
      });
    }

    if (data.customBooks) setCustomBooks(data.customBooks);
    setTitleEn("");
    setTitleTe("");
    setDescription("");
    setChapterTitle("");
    setChapterSummary("");
    setNotice(
      alsoIndexRag
        ? "Study book published to Digital Library AND indexed into the AI Tutor RAG Knowledge Base!"
        : "Study book published to Digital Library.",
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={
          mode === "upload"
            ? "Upload Study Materials & Index AI Tutor Notes"
            : "Digital Library Catalog & Custom Textbook Manager"
        }
        subtitle="Publish SCERT reference books, chapter notes, and bilingual study guides directly into both the Student Library and AI Tutor."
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

      <Card
        title="Publish Book / Study Pack"
        action={<Upload className="size-4 text-primary" aria-hidden />}
      >
        <form onSubmit={handlePublishBook} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <input
            type="text"
            value={titleEn}
            onChange={(e) => setTitleEn(e.target.value)}
            required
            placeholder="Book / Guide Title (English)"
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
          />
          <input
            type="text"
            value={titleTe}
            onChange={(e) => setTitleTe(e.target.value)}
            placeholder="Telugu Title (optional)"
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
          />
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
            placeholder="Author / Source"
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
          />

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

          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
            placeholder="Subject (Science, Math, Telugu, Hindi...)"
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
          />

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as TeachingLanguage)}
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
          >
            <option value="en">English Medium</option>
            <option value="te">Telugu Medium</option>
            <option value="hi">Hindi Medium</option>
          </select>

          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            placeholder="Book description & overview..."
            className="sm:col-span-2 lg:col-span-3 rounded-xl border border-line bg-background p-3 text-sm"
          />

          <input
            type="text"
            value={chapterTitle}
            onChange={(e) => setChapterTitle(e.target.value)}
            placeholder="Chapter 1 Title (e.g. Separation of Mixtures)"
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
          />
          <textarea
            rows={2}
            value={chapterSummary}
            onChange={(e) => setChapterSummary(e.target.value)}
            placeholder="Full chapter notes & everyday examples for students..."
            className="sm:col-span-2 rounded-xl border border-line bg-background p-3 text-sm"
          />

          <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-foreground">
              <input
                type="checkbox"
                checked={alsoIndexRag}
                onChange={(e) => setAlsoIndexRag(e.target.checked)}
                className="size-4 accent-primary"
              />
              Also index notes into AI Tutor RAG Knowledge Base
            </label>

            <button
              type="submit"
              className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90"
            >
              <Plus className="size-4" aria-hidden />
              Publish Material
            </button>
          </div>
        </form>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title={`Teacher / Admin Uploads (${customBooks.length})`} action={<Library className="size-4 text-primary" />}>
          {customBooks.length === 0 ? (
            <p className="text-sm text-muted">No custom uploaded books yet. Publish one above!</p>
          ) : (
            <ul className="space-y-3">
              {customBooks.map((b) => (
                <li key={b.id} className="rounded-xl border border-line bg-background p-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="info">Class {b.classGrade}</Badge>
                    <Badge variant="success">{b.subject}</Badge>
                    <span className="font-bold text-foreground">{b.titleEn}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">{b.description}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title={`Built-in SCERT Digital Library Catalog (${books.length})`} action={<BookOpen className="size-4 text-secondary" />}>
          <ul className="max-h-96 space-y-2.5 overflow-y-auto pr-1">
            {books.map((b) => (
              <li key={b.id} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-background p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-foreground">{b.title.en}</p>
                  <p className="text-xs text-muted">
                    {b.authorId} · {b.pages} pages
                  </p>
                </div>
                <Badge variant="info">{b.subject}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
