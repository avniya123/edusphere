// Builds src/data/textbook-topics.generated.json: for every chapter of every textbook, a complete
// list of topics and activities whose page ranges cover the whole chapter.
//
//   python backend/pipelines/extract-textbook-headings.py     (once: reads the PDFs)
//   node scripts/build-textbook-topics.mjs          (this script)
//
// Chapters (lessons) and their start pages come from the existing syllabus data, which matches the
// PDF bookmarks. Inside a chapter:
//   - English-script books: the real section headings and numbered Activities found in the PDF.
//   - Telugu/Hindi books (legacy fonts, text does not extract) and chapters with too few headings:
//     the chapter is split into parts of about four pages, reusing the existing topic titles.
// Every page of the chapter belongs to exactly one topic.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createJiti } from "jiti";

const root = process.cwd();
const jiti = createJiti(pathToFileURL(path.join(root, "package.json")).href, { alias: { "@": path.join(root, "src") } });

const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const MAX_SPAN = 6; // pages per topic before it is split
const MAX_TOPICS = 30;
const JUNK = /^(index|contents?|exercises?|keywords?|key words?|do you know\??|think and (say|discuss)|collect and discuss|observe|summary|we learnt|glossary|questions?|let us|try these|improve your learning|project work|suggested projects?|fill in the blanks|answer|write|read|speak|listen|match|choose|true or false)\b/i;
const LATIN_OK = /^[A-Za-z0-9 ,.'’"“”()&:;/\-–?!%+=×÷]+$/;

const wordy = (t) => (t.match(/[A-Za-z]{3,}/g) ?? []).length >= 1 && (t.match(/[A-Za-z]/g) ?? []).length / t.length >= 0.6;
const NUMBERED = /^\d{1,2}(\.\d{1,2}){1,2}\.?\s*[A-Za-z]/;
const clean = (s) => s.replace(/\s+/g, " ").replace(/[\s:\-–.,]+$/g, "").trim();
const isLanguageBook = (folder) => folder === "telugu" || folder === "hindi";

function folderOf(subject) {
  for (const l of subject.lessons) for (const t of l.topics) {
    const m = /\/textbooks\/class-\d+\/([^/]+)\//.exec(t.primaryTextbookImage ?? t.textbookPages?.[0] ?? "");
    if (m) return m[1];
  }
  return null;
}

function split(title, s, e) {
  const n = e - s + 1;
  if (n <= MAX_SPAN) return [{ t: title, s, e }];
  const parts = Math.ceil(n / 5);
  return Array.from({ length: parts }, (_, i) => {
    const ps = s + Math.floor((i * n) / parts);
    const pe = s + Math.floor(((i + 1) * n) / parts) - 1;
    return { t: `${title} (${i + 1}/${parts})`, s: ps, e: pe };
  });
}

function chunked(lesson, s, e) {
  const existing = lesson.topics;
  const L = e - s + 1;
  const k = Math.max(1, Math.min(existing.length, L));
  const out = [];
  for (let i = 0; i < k; i++) {
    const ps = s + Math.floor((i * L) / k);
    const pe = s + Math.floor(((i + 1) * L) / k) - 1;
    // reuse the existing topic's title (it carries the Telugu and Hindi wording); long parts are split
    const pieces = split("", ps, pe);
    pieces.forEach((p, j) => out.push({ ti: i, part: pieces.length > 1 ? `${j + 1}/${pieces.length}` : undefined, s: p.s, e: p.e }));
  }
  return out;
}

const norm = (t) => t.toLowerCase().replace(/^(chapter|unit|lesson)\s*\d*\s*[:.\-–]?\s*/i, "").replace(/[^a-z0-9]+/g, " ").trim();

function fromHeadings(lessonTitle, heads, s, e) {
  // keep real headings inside the chapter, drop furniture and repeats
  const seen = new Map();
  for (const h of heads) seen.set(h.title.toLowerCase(), (seen.get(h.title.toLowerCase()) ?? 0) + 1);
  let cands = heads
    .filter((h) => h.p >= s && h.p <= e)
    .map((h) => ({ ...h, title: clean(h.title) }))
    .filter((h) => h.title.length >= 4 && h.title.length <= 90 && LATIN_OK.test(h.title) && wordy(h.title))
    .filter((h) => !JUNK.test(h.title) && !/^(chapter|unit)\s*\d*$/i.test(h.title))
    .filter((h) => norm(h.title) !== norm(lessonTitle))
    .filter((h) => (seen.get(h.title.toLowerCase()) ?? 0) <= 2)
    .filter((h) => h.kind === "activity" ? /:/.test(h.title) || /^(lab )?activity/i.test(h.title) : true);
  // too many: keep the larger heading levels only
  if (cands.length > MAX_TOPICS) {
    const sizes = [...new Set(cands.map((c) => c.size))].sort((a, b) => b - a);
    for (const cut of sizes) {
      const kept = cands.filter((c) => c.size >= cut || c.kind === "activity");
      if (kept.length >= 3) { cands = kept; if (kept.length <= MAX_TOPICS) break; }
    }
    cands = cands.slice(0, 40);
  }
  // small headings on the same page as the one before them (speech bubbles, side notes) belong to it
  cands = cands.filter((c, i) => {
    const prev = cands.slice(0, i).reverse().find((x) => true);
    if (!prev) return true;
    return !(prev.p === c.p && c.kind !== "activity" && !NUMBERED.test(c.title) && c.size < prev.size);
  });
  if (cands.length < 3) return null;
  // the chapter opening (before the first heading) becomes its own topic
  const items = [];
  if (cands[0].p > s) items.push({ title: clean(lessonTitle), kind: "heading", p: s, snippet: "" });
  items.push(...cands.map((c) => ({ title: c.title, kind: c.kind, p: c.p, snippet: c.snippet ?? "" })));
  const out = [];
  items.forEach((it, i) => {
    const next = items[i + 1];
    const last = next ? Math.max(it.p, next.p > it.p ? next.p - 1 : it.p) : e;
    for (const part of split(it.title, it.p, last)) out.push({ t: part.t, k: it.kind === "activity" ? "a" : "h", s: part.s, e: part.e, sn: it.snippet });
  });
  return out;
}

const result = {};
let totals = { subjects: 0, lessons: 0, topics: 0, fromHeadings: 0, chunked: 0, pagesCovered: 0 };
for (const g of GRADES) {
  const mod = await jiti.import(`./src/data/telangana-syllabus-class${g}.ts`);
  const subjects = mod[`class${g}Subjects`];
  for (const subject of subjects) {
    const folder = folderOf(subject);
    if (!folder) { console.warn("no folder for", subject.id); continue; }
    const file = path.join(root, "..", "data", "textbook-headings", `class-${g}-${folder}.json`);
    const headings = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : { pages: 0, headings: [] };
    const lessons = [...subject.lessons].sort((a, b) => a.order - b.order);
    const starts = lessons.map((l) => Math.min(...l.topics.map((t) => t.textbookPageStart)));
    const entry = { folder, lessons: {} };
    totals.subjects++;
    lessons.forEach((lesson, i) => {
      const s = starts[i];
      const e = i + 1 < lessons.length ? Math.max(s, starts[i + 1] - 1) : Math.max(s, headings.pages || s);
      let topics = isLanguageBook(folder) ? null : fromHeadings(lesson.title.en, headings.headings, s, e);
      if (topics) totals.fromHeadings++; else { topics = chunked(lesson, s, e); totals.chunked++; }
      entry.lessons[lesson.id] = topics.map((t, n) => ({ ...t, n: n + 1 }));
      totals.lessons++;
      totals.topics += topics.length;
      totals.pagesCovered += e - s + 1;
    });
    result[subject.id] = entry;
  }
}

const out = path.join(root, "src", "data", "textbook-topics.generated.json");
fs.writeFileSync(out, JSON.stringify(result));
console.log(totals, `${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
