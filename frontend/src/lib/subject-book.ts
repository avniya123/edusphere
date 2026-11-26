import { books } from "@/data/books";
import type { Book } from "@/types";
import type { SyllabusSubject } from "@/types/rag";

/**
 * The scanned SCERT textbook that belongs to a syllabus subject. Books say `5-mathematics` while
 * the syllabus says `5-maths`, so both spellings match.
 */
export function bookForSubject(subject: Pick<SyllabusSubject, "id">): Book | undefined {
  const alt = subject.id.replace(/-maths$/, "-mathematics");
  return books.find((b) => b.scertSubjectId === subject.id || b.scertSubjectId === alt);
}
