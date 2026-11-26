import type { Metadata } from "next";
// Self-hosted variable fonts (bundled by the build, so they work offline): Nunito for the
// rounded English UI, Noto Sans Telugu / Devanagari for తెలుగు and हिन्दी.
import "@fontsource-variable/nunito";
import "@fontsource-variable/noto-sans-telugu";
import "@fontsource-variable/noto-sans-devanagari";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduSphere – Digital Learning Platform",
  description:
    "Integrated digital learning and curriculum platform for Telangana State Syllabus (Classes 1–10).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className="h-full antialiased font-sans"
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
