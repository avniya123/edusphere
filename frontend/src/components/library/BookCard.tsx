"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { findAuthor } from "@/data/books";
import { offlineItemForBook } from "@/data/offline-items";
import { useLanguage } from "@/lib/language";
import { hasSecureOfflineEdition } from "@/lib/secure-offline/eligibility";
import type { Book } from "@/types";
import { BookCover } from "./BookCover";
import { DownloadButton } from "./DownloadButton";
import { FavouriteButton } from "./FavouriteButton";
import { SecureOfflineButton } from "./SecureOfflineButton";

interface BookCardProps {
  book: Book;
  onDetails: (book: Book) => void;
}

/** Library tile: cover, title, author, badges, short description and actions. */
export function BookCard({ book, onDetails }: BookCardProps) {
  const { lang, t } = useLanguage();
  const author = findAuthor(book.authorId);
  const offlineItem = offlineItemForBook(book.id);
  const secureOffline = hasSecureOfflineEdition(book);

  return (
    <article className="flex flex-col rounded-2xl border border-line bg-card p-4 shadow-card transition-shadow duration-200 hover:shadow-[0_8px_24px_rgb(32_40_68/0.12)]">
      <div className="relative mx-auto w-full max-w-[11rem]">
        <BookCover book={book} />
        <FavouriteButton bookId={book.id} className="absolute right-2 top-2" />
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="line-clamp-2 text-base font-semibold leading-snug">{book.title[lang]}</h3>
        <p className="mt-0.5 text-sm text-muted">
          {t("lib.by")} {author?.name}
        </p>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {book.classGrade && (
            <Badge variant="success">
              Class {book.classGrade} SCERT
            </Badge>
          )}
          {book.languages.map((l) => (
            <Badge key={l} variant="info">
              {t(l === "en" ? "lang.en" : "lang.te")}
            </Badge>
          ))}
          {book.bands.map((b) => (
            <Badge key={b} variant="neutral">
              {t(b === "7-9" ? "lib.age.7-9" : "lib.age.10-12")}
            </Badge>
          ))}
        </div>

        <p className="mt-3 line-clamp-3 text-sm text-muted">{book.description[lang]}</p>

        <button
          type="button"
          onClick={() => onDetails(book)}
          className="mt-2 self-start text-sm font-semibold text-primary hover:underline"
        >
          {t("lib.details")}
        </button>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
          <Link
            href={`/student/reader/${book.id}`}
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-primary px-4 text-xs font-bold text-white transition-colors hover:bg-primary/90 shadow-sm"
          >
            {t("lib.read")}
          </Link>
          {book.scertSubjectId && (
            <Link
              href={`/student/syllabus?subject=${book.scertSubjectId}`}
              className="inline-flex min-h-10 items-center justify-center gap-1 rounded-full border border-teal-500/30 bg-teal-50 px-3.5 text-xs font-bold text-teal-800 transition-colors hover:bg-teal-100 dark:bg-teal-950/40 dark:text-teal-300"
              title="Launch AI Visual Tutor for this textbook"
            >
              ✨ Visual Tutor
            </Link>
          )}
          {secureOffline ? (
            <SecureOfflineButton book={book} compact />
          ) : (
            offlineItem && <DownloadButton item={offlineItem} compact />
          )}
        </div>
      </div>
    </article>
  );
}
