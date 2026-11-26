import { Suspense } from "react";
import { Atkinson_Hyperlegible, Noto_Sans_Devanagari, Noto_Sans_Telugu } from "next/font/google";
import { TutorFocusView } from "@/components/tutor/TutorFocusView";

export const instant = false;

// Atkinson Hyperlegible was designed for low-vision readers and keeps easily confused
// letters (b/d, I/l/1) distinct. next/font self-hosts the files at build time, so the
// tutor stays readable offline. Noto covers the Telugu and Devanagari scripts.
const reading = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-reading" });
const telugu = Noto_Sans_Telugu({ subsets: ["telugu"], variable: "--font-telugu-reading" });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva-reading" });

async function FocusRoute({
  params,
}: {
  params: Promise<{ subjectId: string; lessonId: string; topicId: string }>;
}) {
  const { subjectId, lessonId, topicId } = await params;
  return <TutorFocusView subjectId={subjectId} lessonId={lessonId} topicId={topicId} />;
}

export default function TutorFocusPage(props: PageProps<"/student/tutor/[subjectId]/[lessonId]/[topicId]">) {
  return (
    <div className={`${reading.variable} ${telugu.variable} ${deva.variable}`}>
      <Suspense
        fallback={<div role="status" aria-label="Loading tutor" className="neo-raised m-6 h-96 animate-pulse" />}
      >
        <FocusRoute params={props.params} />
      </Suspense>
    </div>
  );
}
