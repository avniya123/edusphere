"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { BookOpen, GraduationCap, SearchX, Sparkles } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { books, collections, findAuthor, getBooksForClass } from "@/data/books";
import { useFavourites, useReadingHistory } from "@/lib/library";
import { useLanguage } from "@/lib/language";
import { useStudent } from "@/lib/student";
import { useActiveRagStudent } from "@/lib/rag-store";
import type { Book } from "@/types";
import { BookCard } from "./BookCard";
import { BookDetailsDialog } from "./BookDetailsDialog";
import { CollectionCards } from "./CollectionCards";
import { defaultFilters, FilterBar, type LibraryFilters } from "./FilterBar";
import { RecentBookCard } from "./RecentBookCard";

const gridClass = "grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 min-[1360px]:grid-cols-4";

function Section({
  title,
  note,
  children,
  badge,
}: {
  title: string;
  note?: string;
  children: ReactNode;
  badge?: ReactNode;
}) {
  return (
    <section>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-foreground">{title}</h2>
          {badge}
        </div>
        {note && <span className="text-sm text-muted" aria-live="polite">{note}</span>}
      </div>
      {children}
    </section>
  );
}

function SkeletonGrid() {
  return (
    <div className={gridClass} role="status" aria-label="Loading">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="h-96 animate-pulse rounded-2xl border border-line bg-card" />
      ))}
    </div>
  );
}

type ClassFilter = "all" | "assigned" | "class3" | "class6";

export function LibraryPage() {
  const { lang, t } = useLanguage();
  const student = useStudent();
  const { student: activeRagStudent } = useActiveRagStudent();
  const { ids: favouriteIds, loaded } = useFavourites(student.id);
  const { entries: history } = useReadingHistory(student.id);

  // Active student assigned grade (prefers active credential-authenticated RAG student)
  const assignedGrade = activeRagStudent?.classGrade ?? (student.grade === 6 ? 6 : 3);

  const [classFilter, setClassFilter] = useState<ClassFilter>("assigned");
  const [filters, setFilters] = useState<LibraryFilters>(defaultFilters);
  const [collectionId, setCollectionId] = useState<string | null>(null);
  const [detailsBook, setDetailsBook] = useState<Book | null>(null);

  // Textbooks specifically prescribed for the logged-in student's assigned class
  const assignedClassBooks = useMemo(() => {
    return getBooksForClass(assignedGrade);
  }, [assignedGrade]);

  const hasFilters =
    classFilter !== "assigned" ||
    filters.query.trim() !== "" ||
    filters.subject !== "all" ||
    filters.language !== "all" ||
    filters.age !== "all" ||
    filters.favouritesOnly ||
    collectionId !== null;

  const results = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const inCollection = collections.find((c) => c.id === collectionId)?.bookIds;

    return books
      .filter((b) => {
        // Class filter
        if (classFilter === "assigned" && b.classGrade !== assignedGrade) return false;
        if (classFilter === "class3" && b.classGrade !== 3) return false;
        if (classFilter === "class6" && b.classGrade !== 6) return false;

        if (filters.subject !== "all" && b.subject !== filters.subject) return false;
        if (filters.language !== "all" && !b.languages.includes(filters.language)) return false;
        if (filters.age !== "all" && !b.bands.includes(filters.age)) return false;
        if (filters.favouritesOnly && !favouriteIds.includes(b.id)) return false;
        if (inCollection && !inCollection.includes(b.id)) return false;
        if (q) {
          const author = findAuthor(b.authorId)?.name ?? "";
          const haystack = `${b.title.en} ${b.title.te} ${author}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        // Prioritize SCERT textbooks
        if (a.isScertTextbook && !b.isScertTextbook) return -1;
        if (!a.isScertTextbook && b.isScertTextbook) return 1;
        return b.popularity - a.popularity;
      });
  }, [classFilter, filters, collectionId, favouriteIds, assignedGrade]);

  const recent = history.filter((h) => books.some((b) => b.id === h.bookId)).slice(0, 3);

  const clearAll = () => {
    setClassFilter("all");
    setFilters(defaultFilters);
    setCollectionId(null);
  };

  return (
    <>
      <PageHeader
        title={t("nav.library")}
        subtitle={
          lang === "te"
            ? `తెలంగాణ స్టేట్ SCERT పాఠ్యపుస్తకాలు మరియు డిజిటల్ లెర్నింగ్ లైబ్రరీ`
            : `Telangana State SCERT Textbooks & Digital Learning Library`
        }
      />

      {/* Student Assigned Class Notification Banner */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-500/30 bg-gradient-to-r from-teal-500/15 via-cyan-500/10 to-indigo-500/15 p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white shadow-md">
            <GraduationCap className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-foreground">
              {lang === "te"
                ? `${student.name} - ${assignedGrade}వ తరగతి పాఠ్యపుస్తకాలు`
                : `${student.name} • Class ${assignedGrade} Assigned Textbooks`}
            </h2>
            <p className="text-xs text-muted">
              {lang === "te"
                ? `మీకు కేటాయించిన తరగతికి సంబంధించిన అన్ని తెలంగాణ రాష్ట్ర SCERT పుస్తకాలు ఇక్కడ అందుబాటులో ఉన్నాయి.`
                : `Official Telangana SCERT syllabus textbooks and lessons prescribed for your assigned class.`}
            </p>
          </div>
        </div>

        <Link
          href={`/student/syllabus`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-teal-700 active:scale-95"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {lang === "te" ? "సిలబస్ & రోబో టీచర్ ఓపెన్ చేయండి" : "Open Syllabus & AI Tutor"}
        </Link>
      </div>

      {/* Quick Class Grade Filter Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setClassFilter("assigned")}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition shadow-xs ${
            classFilter === "assigned"
              ? "bg-teal-600 text-white ring-2 ring-teal-500/50"
              : "bg-card border border-line text-muted hover:text-foreground hover:bg-background"
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          {lang === "te"
            ? `నా తరగతి పాఠ్యపుస్తకాలు (${assignedGrade}వ తరగతి)`
            : `My Assigned Class (Class ${assignedGrade})`}
        </button>

        <button
          type="button"
          onClick={() => setClassFilter("class3")}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition shadow-xs ${
            classFilter === "class3"
              ? "bg-teal-600 text-white ring-2 ring-teal-500/50"
              : "bg-card border border-line text-muted hover:text-foreground hover:bg-background"
          }`}
        >
          {lang === "te" ? "3వ తరగతి పుస్తకాలు (4 SCERT బుక్స్)" : "Class 3 Textbooks (4 SCERT)"}
        </button>

        <button
          type="button"
          onClick={() => setClassFilter("class6")}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition shadow-xs ${
            classFilter === "class6"
              ? "bg-teal-600 text-white ring-2 ring-teal-500/50"
              : "bg-card border border-line text-muted hover:text-foreground hover:bg-background"
          }`}
        >
          {lang === "te" ? "6వ తరగతి పుస్తకాలు (6 SCERT బుక్స్)" : "Class 6 Textbooks (6 SCERT)"}
        </button>

        <button
          type="button"
          onClick={() => setClassFilter("all")}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition shadow-xs ${
            classFilter === "all"
              ? "bg-teal-600 text-white ring-2 ring-teal-500/50"
              : "bg-card border border-line text-muted hover:text-foreground hover:bg-background"
          }`}
        >
          {lang === "te" ? "అన్ని పుస్తకాలు & కథలు" : "All Library Books"}
        </button>
      </div>

      <FilterBar filters={filters} onChange={setFilters} />

      <div className="mt-8 space-y-10">
        {/* If filtering by Assigned or viewing home, feature the Prescribed Textbooks */}
        {classFilter === "assigned" && (
          <Section
            title={
              lang === "te"
                ? `3వ / 6వ తరగతి అధికారిక SCERT పాఠ్యపుస్తకాలు (Class ${assignedGrade})`
                : `Official TS SCERT Prescribed Textbooks (Class ${assignedGrade})`
            }
            badge={
              <span className="rounded-full bg-teal-500/20 px-2.5 py-0.5 text-xs font-bold text-teal-800 dark:text-teal-300">
                {assignedClassBooks.length} Prescribed Books
              </span>
            }
            note={lang === "te" ? "క్లిక్ చేసి చదవండి లేదా AI విజువల్ ట్యూటర్‌తో నేర్చుకోండి" : "Click to read or learn with AI Visual Tutor"}
          >
            <div className={gridClass}>
              {assignedClassBooks.map((b) => (
                <BookCard key={b.id} book={b} onDetails={setDetailsBook} />
              ))}
            </div>
          </Section>
        )}

        {/* Collections */}
        <Section title={t("lib.collections")}>
          <CollectionCards activeId={collectionId} onSelect={setCollectionId} />
        </Section>

        {!hasFilters && recent.length > 0 && (
          <Section title={t("lib.recent")}>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {recent.map((h) => (
                <RecentBookCard key={h.bookId} entry={h} />
              ))}
            </div>
          </Section>
        )}

        {/* Books Grid */}
        <Section
          title={
            classFilter === "assigned"
              ? lang === "te" ? "లైబ్రరీ పుస్తకాలు" : "Assigned Books & Story Readers"
              : classFilter === "class3"
                ? "Class 3 SCERT Textbooks"
                : classFilter === "class6"
                  ? "Class 6 SCERT Textbooks"
                  : t("lib.allBooks")
          }
          note={`${results.length} ${t("lib.booksFound")}`}
        >
          {hasFilters && collectionId && (
            <p className="mb-4 text-sm text-muted">
              {collections.find((c) => c.id === collectionId)?.title[lang]}
            </p>
          )}

          {!loaded ? (
            <SkeletonGrid />
          ) : results.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title={t("lib.noResults")}
              description={t("lib.noResultsBody")}
              action={
                <button
                  type="button"
                  onClick={clearAll}
                  className="min-h-11 rounded-full bg-primary px-6 text-sm font-semibold text-white hover:bg-primary/90"
                >
                  {t("lib.clear")}
                </button>
              }
            />
          ) : (
            <div className={gridClass}>
              {results.map((b) => (
                <BookCard key={b.id} book={b} onDetails={setDetailsBook} />
              ))}
            </div>
          )}

          {hasFilters && results.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 min-h-10 rounded-full border border-line bg-card px-5 text-sm font-semibold text-muted hover:text-foreground"
            >
              {t("lib.clear")}
            </button>
          )}
        </Section>
      </div>

      <BookDetailsDialog book={detailsBook} onClose={() => setDetailsBook(null)} />
    </>
  );
}
