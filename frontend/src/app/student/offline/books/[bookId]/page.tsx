import { Suspense } from "react";
import { SecureBookViewer } from "@/components/offline/SecureBookViewer";
import { books } from "@/data/books";
import { hasSecureOfflineEdition } from "@/lib/secure-offline/eligibility";

export const instant = false;

export function generateStaticParams() {
  return books.filter((b) => hasSecureOfflineEdition(b)).map((b) => ({ bookId: b.id }));
}

async function SecureReaderRoute({ params }: { params: Promise<{ bookId: string }> }) {
  const { bookId } = await params;
  // Keyed so switching books never shows the previous book's pages or state.
  return <SecureBookViewer key={bookId} bookId={bookId} />;
}

export default function Page(props: PageProps<"/student/offline/books/[bookId]">) {
  return (
    <Suspense
      fallback={<div role="status" aria-label="Opening your book" className="neo-raised h-96 animate-pulse" />}
    >
      <SecureReaderRoute params={props.params} />
    </Suspense>
  );
}
