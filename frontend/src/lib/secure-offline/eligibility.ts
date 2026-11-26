import type { Book } from "@/types";

/** Scanned SCERT textbooks live under this public folder as page-NNN.webp files. */
export const SECURE_TEXTBOOK_PREFIX = "/textbooks/";

/**
 * True when a book has a secure in-app offline edition (encrypted page store).
 *
 * Pure and dependency-free so server components can call it too. It mirrors the server
 * rule in `src/lib/server/offline-keys.ts` (`listBookPages`): the cover image sits in the
 * folder that holds the book's scanned pages.
 */
export function hasSecureOfflineEdition(book: Pick<Book, "coverUrl"> | null | undefined): boolean {
  return typeof book?.coverUrl === "string" && book.coverUrl.startsWith(SECURE_TEXTBOOK_PREFIX);
}

/** Fills `{name}` placeholders in a translated string. */
export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/** Bytes as a short megabyte figure, e.g. 12.4. */
export function bytesToMb(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  return mb >= 10 ? String(Math.round(mb)) : mb.toFixed(1);
}
