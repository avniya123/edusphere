import { Suspense } from "react";
import { TopicBookView } from "@/components/syllabus/TopicBookView";

export const instant = false;

async function TopicRoute({
  params,
}: {
  params: Promise<{ subjectId: string; lessonId: string; topicId: string }>;
}) {
  const { subjectId, lessonId, topicId } = await params;
  return <TopicBookView subjectId={subjectId} lessonId={lessonId} topicId={topicId} />;
}

export default function TopicPage({
  params,
}: {
  params: Promise<{ subjectId: string; lessonId: string; topicId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          aria-label="Loading"
          className="neo-raised h-96 animate-pulse"
        />
      }
    >
      <TopicRoute params={params} />
    </Suspense>
  );
}
