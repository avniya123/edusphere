import { findAuthor } from "@/data/books";
import { sampleContent } from "@/data/reader-content";
import { findSubjectById } from "@/data/telangana-syllabus";
import type { Book, Language, ReaderPage } from "@/types";

/** Language the reader displays: the UI language if the book has it, otherwise the book's own. */
export function readingLanguage(book: Book, uiLang: Language): Language {
  return book.languages.includes(uiLang) ? uiLang : book.languages[0];
}

function detectIllustrationType(subjectId: string, lessonTitle: string, concepts: string[]): string {
  const text = `${subjectId} ${lessonTitle} ${concepts.join(" ")}`.toLowerCase();
  if (text.includes("rectangle") || text.includes("geometry") || text.includes("shape") || text.includes("area") || text.includes("perimeter")) {
    return "math-geometry";
  }
  if (text.includes("number") || text.includes("digit") || text.includes("place value") || text.includes("addition")) {
    return "math-numbers";
  }
  if (text.includes("fraction") || text.includes("decimal") || text.includes("ratio")) {
    return "math-fractions";
  }
  if (text.includes("water") || text.includes("rain") || text.includes("cheruvu") || text.includes("cycle")) {
    return "science-water";
  }
  if (text.includes("digest") || text.includes("organ") || text.includes("stomach") || text.includes("food")) {
    return "science-digestive";
  }
  if (text.includes("mixture") || text.includes("chemical") || text.includes("substance") || text.includes("solution")) {
    return "science-mixture";
  }
  return "language-story";
}

/**
 * Builds complete, comprehensive textbook pages for any Telangana SCERT book.
 * Generates full multi-chapter content directly from the official state curriculum syllabus
 * with lesson illustrations, key vocabulary, study notes, and practice problems.
 */
export function getReaderPages(
  book: Book,
  lang: Language,
  fallback: { aboutHeading: string; noteHeading: string; noteBody: string },
): { pages: ReaderPage[]; isBespoke: boolean } {
  // If book has explicitly curated bespoke pages in sampleContent, use them or supplement them
  const bespoke = sampleContent[book.id]?.[lang];

  // If this is an official Telangana SCERT textbook with a syllabus link, generate all full chapters!
  if (book.isScertTextbook && book.scertSubjectId) {
    const scertSubject = findSubjectById(book.scertSubjectId);
    if (scertSubject && scertSubject.lessons.length > 0) {
      const generatedPages: ReaderPage[] = [];

      // If bespoke introductory pages exist, prepend them
      if (bespoke && bespoke.length > 0) {
        generatedPages.push(...bespoke);
      }

      // Generate complete pages for every lesson in the textbook
      scertSubject.lessons.forEach((lesson, lIdx) => {
        const lessonNum = lIdx + 1;
        const lessonTitle = lesson.title[lang] || lesson.title.en;

        lesson.topics.forEach((topic, tIdx) => {
          const topicTitle = topic.title[lang] || topic.title.en;
          const illustrationType = detectIllustrationType(book.scertSubjectId!, lesson.title.en, topic.concepts);

          // Page 1: Lesson Concepts & Main Reading Text
          generatedPages.push({
            chapterNumber: lessonNum,
            chapterTitle: lessonTitle,
            heading: `${lessonNum}.${tIdx + 1} ${topicTitle}`,
            paragraphs: [
              topic.summary[lang] || topic.summary.en,
              topic.ragContent,
              ...(topic.keyPoints && topic.keyPoints.length > 0
                ? [
                    lang === "te" ? "ముఖ్య భావనలు (Key Concepts):" : "Core Concepts to Understand:",
                    ...topic.keyPoints.slice(0, 3).map((kp) => `• ${kp}`),
                  ]
                : []),
            ],
            illustration: illustrationType,
            scertLessonId: lesson.id,
          });

          // Page 2: Real-World Applications, Key Vocabulary & Practice Question
          if (topic.examples && topic.examples.length > 0) {
            generatedPages.push({
              chapterNumber: lessonNum,
              chapterTitle: lessonTitle,
              heading: `${lessonNum}.${tIdx + 1} ${lang === "te" ? "ఉదాహరణలు మరియు అభ్యాసం" : "Real-World Examples & Practice"}`,
              paragraphs: [
                lang === "te"
                  ? "ఈ పాఠ్యాంశం మన రోజువారీ జీవితంలో ఎలా ఉపయోగపడుతుందో కింద చూడండి:"
                  : "Here is how this concept applies in our daily life and Telangana surroundings:",
                ...topic.examples.map((ex, eIdx) => `${eIdx + 1}. ${ex}`),
              ],
              keyTerms: topic.concepts.map((c) => ({
                term: c,
                meaning: `Official Telangana SCERT curriculum core standard for ${topic.title.en}.`,
              })),
              practiceQuestion: {
                question:
                  lang === "te"
                    ? `ఈ పాఠం నుండి మీరు ఏమి నేర్చుకున్నారు? "${topic.title.te || topic.title.en}" యొక్క ప్రాముఖ్యత ఏమిటి?`
                    : `What is the key takeaway from "${topic.title.en}"? How does it apply in practice?`,
                answer: topic.summary[lang] || topic.summary.en,
              },
              scertLessonId: lesson.id,
            });
          }
        });
      });

      if (generatedPages.length > 0) {
        return { pages: generatedPages, isBespoke: true };
      }
    }
  }

  if (bespoke && bespoke.length > 0) {
    return { pages: bespoke, isBespoke: true };
  }

  const author = findAuthor(book.authorId)?.name ?? "";
  return {
    isBespoke: false,
    pages: [
      {
        heading: fallback.aboutHeading,
        paragraphs: [book.description[lang], author],
        illustration: "language-story",
      },
      {
        heading: fallback.noteHeading,
        paragraphs: [fallback.noteBody],
      },
    ],
  };
}
