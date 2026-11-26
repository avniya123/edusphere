import type { ScenePlan } from "./types";

/**
 * A hand-written lesson that uses six of the templates. It is the worked example shown to the
 * model in the authoring prompt (small local models follow an example far better than a spec)
 * and a fixture for the validator tests.
 */
export const EXAMPLE_PLAN: ScenePlan = {
  version: 1,
  topicId: "example-fractions",
  lang: "en",
  source: "reference",
  grounded: false,
  scenes: [
    {
      id: "example-fractions:en:s1",
      title: "Sharing a pizza",
      narration:
        "Imagine you and your friends share one pizza. Each of you gets a part of the whole pizza. Today we will learn about fractions.",
      visual: { kind: "hero", emoji: ["🍕", "👧", "👦"], caption: "Parts of a whole" },
    },
    {
      id: "example-fractions:en:s2",
      title: "What is a fraction?",
      narration:
        "A fraction tells us how much of a whole we have. Cut the whole into equal parts, and each part is a fraction of it.",
      visual: { kind: "definition", term: "Fraction", meaning: "A part of a whole", emoji: "🍕" },
    },
    {
      id: "example-fractions:en:s3",
      title: "Numerator and denominator",
      narration:
        "This pizza is cut into four equal slices, so the bottom number, the denominator, is four. We ate three slices, so the top number, the numerator, is three. We say three by four.",
      visual: { kind: "pie", parts: 4, shaded: 3, label: "3 of the 4 slices" },
    },
    {
      id: "example-fractions:en:s4",
      title: "Fractions on a number line",
      narration:
        "Fractions live between whole numbers. Half is exactly in the middle between zero and one, and three by four is a little further on.",
      visual: {
        kind: "numberline",
        min: 0,
        max: 1,
        step: 0.25,
        marks: [
          { at: 0.5, label: "1/2" },
          { at: 0.75, label: "3/4" },
        ],
      },
    },
    {
      id: "example-fractions:en:s5",
      title: "Quick quiz",
      narration: "Your turn! A chocolate bar has eight equal pieces and you eat two of them. What fraction did you eat?",
      visual: {
        kind: "quiz",
        question: "You eat 2 of 8 equal pieces. What fraction is that?",
        options: ["2/8", "8/2", "6/8", "2/6"],
        answer: 0,
        explain: "2 pieces out of 8 equal pieces is 2/8.",
      },
    },
    {
      id: "example-fractions:en:s6",
      title: "Let us remember",
      narration:
        "A fraction is a part of a whole. The denominator tells how many equal parts there are, and the numerator tells how many parts we take.",
      visual: {
        kind: "recap",
        points: ["A fraction is a part of a whole", "Denominator: equal parts in all", "Numerator: parts we take"],
      },
    },
  ],
};
