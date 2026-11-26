import type { TeachingLanguage } from "@/types";
import type { ClassGrade, GradeBandTier, GradeTier } from "@/types/rag";

export type LessonNavigationMode =
  | "linear-simple"
  | "learn-practice"
  | "four-phase";

export type PracticeWorkspaceMode =
  | "picture-single"
  | "simple-quiz"
  | "multi-lab"
  | "exam-workspace";

export interface GradeFeatureConfig {
  showSimplifiedDashboard: boolean;
  showAnalyticsCharts: boolean;
  lessonNavigationMode: LessonNavigationMode;
  showMindMap: boolean;
  showStepBoardTab: boolean;
  showRealLifeTab: boolean;
  showFormulasAndNotes: boolean;
  showSimulationControls: boolean;
  showVideoSection: boolean;
  showAskAiButton: boolean;
  showSimplerWordsToggle: boolean;
  showVoiceSpeedAndGender: boolean;
  showExamTips: boolean;
  showExamSuite: boolean;
  showMockTests: boolean;
  showWeakTopicAnalytics: boolean;
  showTextbookCitations: boolean;
  practiceMode: PracticeWorkspaceMode;
}

export interface GradeAdaptationProfile {
  tier: GradeTier;
  bandTier: GradeBandTier;
  classGrade: ClassGrade;
  features: GradeFeatureConfig;
  badgeText: string;
  learningStyleTitle: string;
  learningStyleDescription: string;
  defaultSimpleMode: boolean;
  preferAudioFirst: boolean;
  showSimulationControls: boolean;
  showExamTips: boolean;
  explanationHeadingClass: string;
  bodyTextClass: string;
  controlSizeClass: string;
  visualCanvasHeightClass: string;
  tabOrderHint: string;
}

export type StudentUiStage = "1-2" | "3-5" | "6-8" | "9-10";

/** Maps student class grade (1-10) into the 4 clean UI stages. */
export function getStudentUiStage(grade: number): StudentUiStage {
  if (grade <= 2) return "1-2";
  if (grade <= 5) return "3-5";
  if (grade <= 8) return "6-8";
  return "9-10";
}

/** Resolves grade band tier aligned with Classes 1-2, 3-5, 6-8, and 9-10. */
export function getGradeBandTier(grade: number): GradeBandTier {
  if (grade <= 2) return "early-primary";
  if (grade <= 5) return "upper-primary";
  if (grade <= 6) return "middle";
  if (grade <= 8) return "high-foundation";
  return "secondary-exam";
}

/**
 * Coarse 3-tier pedagogical mapping preserved for backward compatibility:
 * - foundational (1-3)
 * - intermediate (4-6)
 * - advanced (7-10)
 */
export function getGradeTier(grade: number): GradeTier {
  if (grade <= 3) return "foundational";
  if (grade <= 6) return "intermediate";
  return "advanced";
}

export function getGradeBadgeLabel(
  classGrade: ClassGrade,
  bandTier: GradeBandTier,
  lang: TeachingLanguage = "en",
): string {
  if (lang === "te") {
    switch (bandTier) {
      case "early-primary":
        return `తరగతి ${classGrade} • చిత్రాలు & కథల బోధన`;
      case "upper-primary":
        return `తరగతి ${classGrade} • సులభ దృశ్య అభ్యాసం`;
      case "middle":
        return `తరగతి ${classGrade} • చిత్రపటాలు & అన్వేషణ`;
      case "high-foundation":
        return `తరగతి ${classGrade} • ప్రయోగశాల & లోతైన అభ్యాసం`;
      case "secondary-exam":
        return `తరగతి ${classGrade} • సైన్స్ ప్రయోగాలు & పరీక్షా సాధన`;
    }
  }
  if (lang === "hi") {
    switch (bandTier) {
      case "early-primary":
        return `कक्षा ${classGrade} • सरल चित्र और कहानी`;
      case "upper-primary":
        return `कक्षा ${classGrade} • रोचक दृश्य शिक्षण`;
      case "middle":
        return `कक्षा ${classGrade} • आरेख और अवधारणा मानचित्र`;
      case "high-foundation":
        return `कक्षा ${classGrade} • सिमुलेशन और गहन अध्ययन`;
      case "secondary-exam":
        return `कक्षा ${classGrade} • प्रयोगशाला और परीक्षा तैयारी`;
    }
  }
  switch (bandTier) {
    case "early-primary":
      return `Class ${classGrade} • Picture & Voice Mode`;
    case "upper-primary":
      return `Class ${classGrade} • Simple Interactive Mode`;
    case "middle":
      return `Class ${classGrade} • Visual Diagram Mode`;
    case "high-foundation":
      return `Class ${classGrade} • Concept Simulation Mode`;
    case "secondary-exam":
      return `Class ${classGrade} • Simulation & Exam Mastery`;
  }
}

/**
 * Single configurable grade-based feature system driving UI structure,
 * complexity, navigation tabs, interactive tools, and depth for Classes 1-10.
 */
export function getGradeAdaptationProfile(
  classGrade: ClassGrade,
  lang: TeachingLanguage = "en",
): GradeAdaptationProfile {
  const tier = getGradeTier(classGrade);
  const bandTier = getGradeBandTier(classGrade);
  const badgeText = getGradeBadgeLabel(classGrade, bandTier, lang);

  if (bandTier === "early-primary") {
    return {
      tier,
      bandTier,
      classGrade,
      features: {
        showSimplifiedDashboard: true,
        showAnalyticsCharts: false,
        lessonNavigationMode: "linear-simple",
        showMindMap: false,
        showStepBoardTab: false,
        showRealLifeTab: false,
        showFormulasAndNotes: false,
        showSimulationControls: false,
        showVideoSection: false,
        showAskAiButton: true,
        showSimplerWordsToggle: false,
        showVoiceSpeedAndGender: false,
        showExamTips: false,
        showExamSuite: false,
        showMockTests: false,
        showWeakTopicAnalytics: false,
        showTextbookCitations: false,
        practiceMode: "picture-single",
      },
      badgeText,
      learningStyleTitle:
        lang === "te" ? "చిత్రాలు & కథా విధానం" : lang === "hi" ? "चित्र और कहानी" : "Picture & Voice Learner",
      learningStyleDescription:
        lang === "te"
          ? "పెద్ద రంగుల బొమ్మలు, చిన్న మాటలు మరియు సులభమైన ఆడియో పాఠాలు."
          : "Big colourful pictures, simple story voice, and easy next/previous buttons.",
      defaultSimpleMode: true,
      preferAudioFirst: true,
      showSimulationControls: false,
      showExamTips: false,
      explanationHeadingClass: "text-2xl sm:text-3xl",
      bodyTextClass: "text-base sm:text-lg leading-relaxed",
      controlSizeClass: "min-h-12 px-5 text-sm sm:text-base font-extrabold",
      visualCanvasHeightClass: "min-h-[320px] sm:min-h-[380px]",
      tabOrderHint: "Tap a colourful picture to see and listen!",
    };
  }

  if (bandTier === "upper-primary") {
    return {
      tier,
      bandTier,
      classGrade,
      features: {
        showSimplifiedDashboard: true,
        showAnalyticsCharts: false,
        lessonNavigationMode: "learn-practice",
        showMindMap: false,
        showStepBoardTab: false,
        showRealLifeTab: true,
        showFormulasAndNotes: false,
        showSimulationControls: false,
        showVideoSection: true,
        showAskAiButton: true,
        showSimplerWordsToggle: true,
        showVoiceSpeedAndGender: true,
        showExamTips: false,
        showExamSuite: false,
        showMockTests: false,
        showWeakTopicAnalytics: false,
        showTextbookCitations: false,
        practiceMode: "simple-quiz",
      },
      badgeText,
      learningStyleTitle:
        lang === "te"
          ? "సులభ దృశ్య & కథా విధానం"
          : lang === "hi"
            ? "सरल दृश्य अध्ययन"
            : "Simple Interactive Explorer",
      learningStyleDescription:
        lang === "te"
          ? "బొమ్మల వివరణలు, ఉదాహరణలు, చిన్న వీడియోలు మరియు సులభమైన క్విజ్."
          : "Clear labelled visuals, everyday examples, topic videos, and short quizzes.",
      defaultSimpleMode: false,
      preferAudioFirst: true,
      showSimulationControls: false,
      showExamTips: false,
      explanationHeadingClass: "text-xl sm:text-2xl",
      bodyTextClass: "text-sm sm:text-base leading-relaxed",
      controlSizeClass: "min-h-11 px-4 text-sm font-bold",
      visualCanvasHeightClass: "min-h-[290px] sm:min-h-[350px]",
      tabOrderHint: "Tap diagram labels to explore how things work!",
    };
  }

  if (bandTier === "middle") {
    return {
      tier,
      bandTier,
      classGrade,
      features: {
        showSimplifiedDashboard: false,
        showAnalyticsCharts: true,
        lessonNavigationMode: "four-phase",
        showMindMap: true,
        showStepBoardTab: true,
        showRealLifeTab: true,
        showFormulasAndNotes: true,
        showSimulationControls: true,
        showVideoSection: true,
        showAskAiButton: true,
        showSimplerWordsToggle: true,
        showVoiceSpeedAndGender: true,
        showExamTips: true,
        showExamSuite: false,
        showMockTests: false,
        showWeakTopicAnalytics: false,
        showTextbookCitations: false,
        practiceMode: "multi-lab",
      },
      badgeText,
      learningStyleTitle:
        lang === "te"
          ? "ఇంటరాక్టివ్ చిత్రపటం & మైండ్ మ్యాప్"
          : lang === "hi"
            ? "संवादात्मक आरेख और मानचित्र"
            : "Interactive Diagram & Concept Map",
      learningStyleDescription:
        lang === "te"
          ? "ఇంటరాక్టివ్ చిత్రపటాలు, దశలవారీ వివరణలు, నోట్స్ మరియు ప్రాక్టీస్."
          : "Interactive diagrams, concept maps, animations, chapter notes, and revision cards.",
      defaultSimpleMode: false,
      preferAudioFirst: false,
      showSimulationControls: true,
      showExamTips: true,
      explanationHeadingClass: "text-lg sm:text-xl",
      bodyTextClass: "text-sm sm:text-base leading-relaxed",
      controlSizeClass: "min-h-10 px-3.5 text-xs sm:text-sm font-bold",
      visualCanvasHeightClass: "min-h-[290px] sm:min-h-[350px]",
      tabOrderHint: "Click labelled parts on the diagram or try interactive controls.",
    };
  }

  if (bandTier === "high-foundation") {
    return {
      tier,
      bandTier,
      classGrade,
      features: {
        showSimplifiedDashboard: false,
        showAnalyticsCharts: true,
        lessonNavigationMode: "four-phase",
        showMindMap: true,
        showStepBoardTab: true,
        showRealLifeTab: true,
        showFormulasAndNotes: true,
        showSimulationControls: true,
        showVideoSection: true,
        showAskAiButton: true,
        showSimplerWordsToggle: true,
        showVoiceSpeedAndGender: true,
        showExamTips: true,
        showExamSuite: false,
        showMockTests: false,
        showWeakTopicAnalytics: true,
        showTextbookCitations: true,
        practiceMode: "multi-lab",
      },
      badgeText,
      learningStyleTitle: "Simulations & Structured Concepts",
      learningStyleDescription:
        "Detailed diagrams, interactive simulations, structured summaries, and revision tools.",
      defaultSimpleMode: false,
      preferAudioFirst: false,
      showSimulationControls: true,
      showExamTips: true,
      explanationHeadingClass: "text-lg sm:text-xl",
      bodyTextClass: "text-sm leading-relaxed",
      controlSizeClass: "min-h-10 px-3.5 text-xs font-bold",
      visualCanvasHeightClass: "min-h-[290px] sm:min-h-[350px]",
      tabOrderHint: "Adjust simulation variables and inspect step-by-step derivations.",
    };
  }

  // secondary-exam (Classes 9-10): clean default screen + progressive Exam Mastery Suite
  return {
    tier,
    bandTier,
    classGrade,
    features: {
      showSimplifiedDashboard: false,
      showAnalyticsCharts: true,
      lessonNavigationMode: "four-phase",
      showMindMap: true,
      showStepBoardTab: true,
      showRealLifeTab: true,
      showFormulasAndNotes: true,
      showSimulationControls: true,
      showVideoSection: true,
      showAskAiButton: true,
      showSimplerWordsToggle: true,
      showVoiceSpeedAndGender: true,
      showExamTips: true,
      showExamSuite: true,
      showMockTests: true,
      showWeakTopicAnalytics: true,
      showTextbookCitations: true,
      practiceMode: "exam-workspace",
    },
    badgeText,
    learningStyleTitle: "Scientific Simulation & Exam Mastery",
    learningStyleDescription:
      "Interactive 2D simulations, step-by-step derivations, formula sheets, mock tests, and analytics.",
    defaultSimpleMode: false,
    preferAudioFirst: false,
    showSimulationControls: true,
    showExamTips: true,
    explanationHeadingClass: "text-lg sm:text-xl",
    bodyTextClass: "text-sm leading-relaxed",
    controlSizeClass: "min-h-10 px-3.5 text-xs font-bold",
    visualCanvasHeightClass: "min-h-[300px] sm:min-h-[360px]",
    tabOrderHint: "Experiment with live physics/math variables or open Exam Mastery tools.",
  };
}
