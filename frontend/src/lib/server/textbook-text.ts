import fs from "node:fs";
import { dataDir } from "@/lib/server/paths";
import type { TeachingLanguage } from "@/types";
import type { SyllabusTopic } from "@/types/rag";

/**
 * Page text of the textbooks, extracted once from the PDFs by backend/pipelines/extract-textbook-text.py into
 * data/textbook-text/class-<n>-<subject>.json. Used by the "Read with tutor" and "Explain" modes.
 */

const cache = new Map<string, Record<string, string> | null>();

function load(grade: number, folder: string): Record<string, string> | null {
  const key = `${grade}-${folder}`;
  if (cache.has(key)) return cache.get(key) ?? null;
  let pages: Record<string, string> | null = null;
  try {
    const file = dataDir("textbook-text", `class-${grade}-${folder}.json`);
    pages = (JSON.parse(fs.readFileSync(file, "utf8")) as { pages: Record<string, string> }).pages;
  } catch {
    pages = null;
  }
  cache.set(key, pages);
  return pages;
}

export interface TopicPageText {
  lang: TeachingLanguage;
  pages: { n: number; text: string }[];
}

/** The textbook pages of a topic with their text (empty text = the page is a picture or an un-extractable script). */
export function topicPageText(topic: SyllabusTopic): TopicPageText {
  const urls = topic.textbookPages?.length ? topic.textbookPages : topic.primaryTextbookImage ? [topic.primaryTextbookImage] : [];
  const parsed = urls.flatMap((u) => {
    const m = /\/textbooks\/class-(\d+)\/([a-z]+)\/page-0*(\d+)/.exec(u);
    return m ? [{ grade: Number(m[1]), folder: m[2], n: Number(m[3]) }] : [];
  });
  const folder = parsed[0]?.folder ?? "";
  const lang: TeachingLanguage = folder === "telugu" ? "te" : folder === "hindi" ? "hi" : "en";
  const pages = parsed.map((p) => ({ n: p.n, text: load(p.grade, p.folder)?.[String(p.n)] ?? "" }));
  return { lang, pages };
}
