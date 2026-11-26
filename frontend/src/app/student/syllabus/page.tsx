import { Suspense } from "react";
import { SyllabusBrowser } from "@/components/syllabus/SyllabusBrowser";

export const instant = false;

export default function StudentSyllabusPage() {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          aria-label="Loading syllabus"
          className="h-96 animate-pulse rounded-2xl border border-line bg-card"
        />
      }
    >
      <SyllabusBrowser />
    </Suspense>
  );
}
