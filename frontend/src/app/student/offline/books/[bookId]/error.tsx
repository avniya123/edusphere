"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Library, RotateCcw } from "lucide-react";
import { useLanguage } from "@/lib/language";

/** Route error boundary for the secure offline reader: friendly, never a blank page. */
export default function SecureReaderError({ error, retry }: { error: unknown; retry: () => void }) {
  const { t } = useLanguage();

  useEffect(() => {
    console.error("[EduSphere secure reader]", error);
  }, [error]);

  return (
    <div className="grid min-h-[70vh] place-items-center bg-neo-bg p-6 text-neo-ink">
      <div className="neo-raised max-w-md p-6 text-center">
        <p className="text-5xl" aria-hidden>
          📚
        </p>
        <h2 className="mt-4 text-xl font-extrabold">{t("secure.reader.errorTitle")}</h2>
        <p className="mt-2 text-neo-ink-soft">{t("secure.reader.errorBody")}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button type="button" className="neo-btn bg-neo-mint text-neo-mint-ink" onClick={() => retry()}>
            <RotateCcw className="size-4" aria-hidden /> {t("secure.retry")}
          </button>
          <Link href="/student/library" className="neo-btn">
            <Library className="size-4" aria-hidden /> {t("secure.reader.back")}
          </Link>
        </div>
      </div>
    </div>
  );
}
