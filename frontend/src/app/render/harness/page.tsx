import type { Metadata } from "next";
import { RenderHarness } from "@/components/video-render/RenderHarness";

export const metadata: Metadata = { title: "EduSphere video renderer", robots: { index: false, follow: false } };

/** Drawing board used by the lesson-video renderer (backend/lesson_video). Not linked from the app. */
export default function Page() {
  return <RenderHarness />;
}
