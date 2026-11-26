import type {
  ClassGrade,
  RagChunk,
  SyllabusLesson,
  SyllabusSubject,
  SyllabusTopic,
} from "@/types/rag";
import existingPagesList from "./existing-textbook-pages.json";
import textbookTopicIndex from "./textbook-topics.generated.json";
import { class1Subjects } from "./telangana-syllabus-class1";
import { class2Subjects } from "./telangana-syllabus-class2";
import { class3Subjects } from "./telangana-syllabus-class3";
import { class4Subjects } from "./telangana-syllabus-class4";
import { class5Subjects } from "./telangana-syllabus-class5";
import { class6Subjects } from "./telangana-syllabus-class6";
import { class7Subjects } from "./telangana-syllabus-class7";
import { class8Subjects } from "./telangana-syllabus-class8";
import { class9Subjects } from "./telangana-syllabus-class9";
import { class10Subjects } from "./telangana-syllabus-class10";

const existingPagesSet = new Set<string>(existingPagesList);

function enrichSubjectsWithTextbookPages(subjects: SyllabusSubject[]): SyllabusSubject[] {
  return subjects.map((subject) => {
    const defaultCover = `/textbooks/class-${subject.classGrade}/${subject.id}/page-001.webp`;
    return {
      ...subject,
      textbookCoverImage:
        subject.textbookCoverImage || (existingPagesSet.has(defaultCover) ? defaultCover : undefined),
      lessons: subject.lessons.map((lesson) => {
      const enrichedTopics = lesson.topics.map((topic, i) => {
        const nextTopic = lesson.topics[i + 1];
        const start = topic.textbookPageStart;
        const primary = topic.primaryTextbookImage || topic.textbookPages?.[0];
        if (!start || !primary) return topic;

        const basePath = primary.replace(/page-\d+\.webp$/, "");
        const nextStart = nextTopic?.textbookPageStart;
        const maxP =
          nextStart && nextStart > start
            ? Math.min(start + 4, nextStart - 1)
            : start + 2;

        const pages: string[] =
          topic.textbookPages && topic.textbookPages.length > 0
            ? [...topic.textbookPages]
            : [primary];

        for (let p = start; p <= maxP; p++) {
          const pUrl = `${basePath}page-${String(p).padStart(3, "0")}.webp`;
          if (existingPagesSet.has(pUrl) && !pages.includes(pUrl)) {
            pages.push(pUrl);
          }
        }

        return {
          ...topic,
          textbookPages: pages,
          primaryTextbookImage: pages[0] || primary,
        };
      });

      return {
        ...lesson,
        topics: enrichedTopics,
      };
    }),
  };
});
}

/** One topic of a chapter as written by `scripts/build-textbook-topics.mjs`. */
interface TopicSpec {
  n: number;
  /** Heading text, when it came from the textbook itself. */
  t?: string;
  /** Index of the existing topic whose title and notes this part reuses (Telugu/Hindi books). */
  ti?: number;
  /** "2/3" when a long section is split into parts. */
  part?: string;
  /** "a" for an Activity, "h" for a heading. */
  k?: "h" | "a";
  /** First and last textbook page (PDF page numbers). */
  s: number;
  e: number;
  /** First sentences under the heading. */
  sn?: string;
}

const topicIndex = textbookTopicIndex as unknown as Record<
  string,
  { folder: string; lessons: Record<string, TopicSpec[]> }
>;

const pad3 = (n: number) => String(n).padStart(3, "0");

/**
 * Replaces each chapter's few placeholder topics with the full list found in the textbook (every
 * section and activity), and gives each topic its own page range so that every page of the
 * chapter can be opened from some topic. Chapters, ids of chapters and subjects are unchanged.
 */
function applyTextbookTopics(subject: SyllabusSubject): SyllabusSubject {
  // Classes 1 and 2 keep their hand-checked topic structure (Parts I-VI etc.); all their pages exist already.
  if (subject.classGrade <= 2) return subject;
  const entry = topicIndex[subject.id];
  if (!entry) return subject;
  const base = `/textbooks/class-${subject.classGrade}/${entry.folder}/`;
  return {
    ...subject,
    lessons: subject.lessons.map((lesson) => {
      const specs = entry.lessons[lesson.id];
      if (!specs || specs.length === 0) return lesson;
      const topics: SyllabusTopic[] = specs.map((spec) => {
        const orig = spec.ti !== undefined ? lesson.topics[spec.ti] : undefined;
        const pages: string[] = [];
        for (let p = spec.s; p <= spec.e; p++) pages.push(`${base}page-${pad3(p)}.webp`);
        const snippet = (spec.sn ?? "").trim();
        const title = orig
          ? spec.part
            ? {
                en: `${orig.title.en} (${spec.part})`,
                te: `${orig.title.te} (${spec.part})`,
                ...(orig.title.hi ? { hi: `${orig.title.hi} (${spec.part})` } : {}),
              }
            : orig.title
          : { en: spec.t ?? "", te: spec.t ?? "", hi: spec.t ?? "" };
        const summaryText = snippet || `${spec.t ?? orig?.title.en ?? ""} (textbook pages ${spec.s}-${spec.e}).`;
        const sentences = snippet.split(/(?<=[.!?])\s+/).filter((x) => x.length > 25).slice(0, 3);
        if (sentences.length === 0) sentences.push(summaryText);
        return {
          ...(orig ?? {}),
          id: `${lesson.id}-t${spec.n}`,
          order: spec.n,
          title,
          summary: orig?.summary ?? { en: summaryText, te: summaryText, hi: summaryText },
          concepts: orig?.concepts ?? (spec.t ? [spec.t] : []),
          keyPoints: orig?.keyPoints ?? sentences.map((x) => ({ en: x, te: x, hi: x })),
          examples: orig?.examples ?? sentences.map((x) => ({ en: x, te: x, hi: x })),
          ragContent: orig?.ragContent ?? (snippet || summaryText),
          estimatedMinutes: Math.max(5, pages.length * 3),
          textbookPages: pages,
          textbookPageStart: spec.s,
          primaryTextbookImage: pages[0],
          // text printed under the heading (English books), or the original topic's own page text
          textbookPageText: orig?.textbookPageText ?? { en: summaryText, te: summaryText, hi: summaryText },
          standardExplanation: orig?.standardExplanation ?? { en: summaryText, te: summaryText, hi: summaryText },
          sectionLabel: spec.k === "a" ? "Activity" : orig?.sectionLabel ?? `Section ${spec.n}`,
        } satisfies SyllabusTopic;
      });
      return { ...lesson, topics };
    }),
  };
}

const withFullTopics = (subjects: SyllabusSubject[]) => enrichSubjectsWithTextbookPages(subjects).map(applyTextbookTopics);

export const telanganaSyllabusByClass: Record<ClassGrade, SyllabusSubject[]> = {
  1: withFullTopics(class1Subjects),
  2: withFullTopics(class2Subjects),
  3: withFullTopics(class3Subjects),
  4: withFullTopics(class4Subjects),
  5: withFullTopics(class5Subjects),
  6: withFullTopics(class6Subjects),
  7: withFullTopics(class7Subjects),
  8: withFullTopics(class8Subjects),
  9: withFullTopics(class9Subjects),
  10: withFullTopics(class10Subjects),
};

export const allSyllabusSubjects: SyllabusSubject[] = [
  ...telanganaSyllabusByClass[1],
  ...telanganaSyllabusByClass[2],
  ...telanganaSyllabusByClass[3],
  ...telanganaSyllabusByClass[4],
  ...telanganaSyllabusByClass[5],
  ...telanganaSyllabusByClass[6],
  ...telanganaSyllabusByClass[7],
  ...telanganaSyllabusByClass[8],
  ...telanganaSyllabusByClass[9],
  ...telanganaSyllabusByClass[10],
];

/**
 * Returns the exact Telangana SCERT subjects for any class from Class 1 to Class 10.
 * Ingested directly from official State Syllabus textbooks with full page readings,
 * age-adapted pedagogical explanations, and high-resolution scanned textbook cues.
 */
export function getSubjectsForClass(grade: ClassGrade): {
  subjects: SyllabusSubject[];
  isExactClass: boolean;
  sourceClass: ClassGrade;
} {
  const subjects = telanganaSyllabusByClass[grade] ?? class10Subjects;
  return {
    subjects,
    isExactClass: Boolean(telanganaSyllabusByClass[grade]),
    sourceClass: grade,
  };
}

export function findSubjectById(subjectId: string): SyllabusSubject | undefined {
  return allSyllabusSubjects.find((s) => s.id === subjectId);
}

export function findLessonAndTopic(
  subjectId: string,
  lessonId: string,
  topicId?: string,
): {
  subject?: SyllabusSubject;
  lesson?: SyllabusLesson;
  topic?: SyllabusTopic;
} {
  const subject = findSubjectById(subjectId);
  if (!subject) return {};
  const lesson = subject.lessons.find((l) => l.id === lessonId);
  if (!lesson) return { subject };
  if (!topicId) return { subject, lesson };
  const topic = lesson.topics.find((t) => t.id === topicId);
  return { subject, lesson, topic };
}

let cachedChunks: RagChunk[] | null = null;

/**
 * Flattens all Telangana SCERT syllabus topics into indexed RAG knowledge chunks.
 */
export function getAllSyllabusChunks(): RagChunk[] {
  if (cachedChunks) return cachedChunks;
  const chunks: RagChunk[] = [];

  for (const subject of allSyllabusSubjects) {
    for (const lesson of subject.lessons) {
      for (const topic of lesson.topics) {
        chunks.push({
          id: `chunk-${topic.id}`,
          classGrade: subject.classGrade,
          subjectId: subject.id,
          subjectName: subject.name.en,
          lessonId: lesson.id,
          lessonOrder: lesson.order,
          lessonTitle: lesson.title.en,
          topicId: topic.id,
          topicOrder: topic.order,
          topicTitle: topic.title.en,
          text: `${topic.title.en}. ${topic.summary.en} ${topic.ragContent}`,
          keywords: topic.concepts,
          keyPoints: topic.keyPoints.map((kp) => kp.en),
          examples: topic.examples.map((ex) => ex.en),
        });
      }
    }
  }

  cachedChunks = chunks;
  return chunks;
}

