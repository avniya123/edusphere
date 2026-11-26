"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { TutorAvatar } from "@/components/tutor/TutorAvatar";

/** Route error boundary: a child-friendly fallback instead of a blank or crashed lesson. */
export default function TutorError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error("[EduSphere tutor]", error);
  }, [error]);

  return (
    <div className="grid min-h-[70vh] place-items-center bg-neo-bg p-6 text-neo-ink">
      <div className="neo-raised max-w-md p-6 text-center">
        <TutorAvatar mood="thinking" lang="en" size={160} className="mx-auto" />
        <h2 className="mt-4 text-xl font-extrabold">Oops! Vidya dropped her chalk.</h2>
        <p className="mt-2 text-neo-ink-soft">
          Something went wrong loading this lesson. Your progress is safe.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button type="button" className="neo-btn bg-neo-mint text-neo-mint-ink" onClick={() => retry()}>
            <RotateCcw className="size-4" aria-hidden /> Try again
          </button>
          <Link href="/student/syllabus" className="neo-btn">
            Back to lessons
          </Link>
        </div>
      </div>
    </div>
  );
}
