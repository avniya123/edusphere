// Exports every syllabus topic (Classes 1-10) as en/te/hi text records for the local RAG index.
//   node scripts/export-curriculum.mjs [outFile]
// Output: data/rag-source/curriculum.json (consumed by backend/build_rag_index.py)
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createJiti } from "jiti";

const rootDir = process.cwd();
const jiti = createJiti(pathToFileURL(path.join(rootDir, "package.json")).href, {
  alias: { "@": path.join(rootDir, "src") },
});

const { allSyllabusSubjects } = await jiti.import("./src/data/telangana-syllabus.ts");
const outFile = path.resolve(process.argv[2] ?? path.join(rootDir, "..", "data", "rag-source", "curriculum.json"));
const LANGS = ["en", "te", "hi"];

const pick = (localized, lang) => (localized && typeof localized === "object" ? localized[lang] : undefined);

const records = [];
for (const subject of allSyllabusSubjects) {
  for (const lesson of subject.lessons) {
    for (const topic of lesson.topics) {
      for (const lang of LANGS) {
        const title = pick(topic.title, lang);
        if (!title) continue;
        const parts = [
          `${pick(subject.name, lang) ?? subject.name.en} - ${pick(lesson.title, lang) ?? lesson.title.en}: ${title}.`,
          pick(topic.summary, lang),
          pick(topic.standardExplanation, lang),
          pick(topic.textbookPageText, lang),
          ...(topic.keyPoints ?? []).map((kp) => pick(kp, lang)),
          ...(topic.examples ?? []).map((ex) => pick(ex, lang)),
          lang === "en" ? topic.ragContent : undefined,
        ].filter((p) => typeof p === "string" && p.trim());
        records.push({
          id: `${topic.id}:${lang}`,
          classGrade: subject.classGrade,
          subjectId: subject.id,
          topicId: topic.id,
          title,
          lang,
          kind: "curriculum",
          text: [...new Set(parts)].join("\n\n"),
        });
      }
    }
  }
}

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(records));
console.log(`Exported ${records.length} curriculum records -> ${path.relative(rootDir, outFile)}`);
