import type {
  ClassGrade,
  GradeVisualComplexityBand,
  QuickCheckPrompt,
  RealWorldExampleCard,
  SyllabusLesson,
  SyllabusSubject,
  SyllabusTopic,
  SyncedTeachingStep,
  TeachingLanguage,
  VideoSceneItem,
  VisualCueFrame,
  VisualFormatType,
  VisualHotspot,
  VisualTheme,
} from "@/types/rag";
import { extractHindiPhrase } from "@/lib/concept-teacher-engine";

export interface VisualComplexityProfile {
  band: GradeVisualComplexityBand;
  label: string;
  description: string;
  maxCuesPerScene: number;
  labelDensity: "minimal" | "standard" | "detailed" | "analytical";
  transitionHint: "gentle" | "step-by-step" | "process" | "model";
}

export function getGradeVisualBand(classGrade: ClassGrade): GradeVisualComplexityBand {
  if (classGrade <= 3) return "1-3";
  if (classGrade <= 6) return "4-6";
  if (classGrade <= 8) return "7-8";
  return "9-10";
}

export function getVisualComplexityProfile(
  band: GradeVisualComplexityBand,
  lang: TeachingLanguage,
): VisualComplexityProfile {
  if (band === "1-3") {
    return {
      band,
      label:
        lang === "te"
          ? "తరగతులు 1–3: పెద్ద రంగుల బొమ్మలు & సరళ దృశ్యాలు"
          : lang === "hi"
            ? "कक्षा 1–3: बड़े रंगीन चित्र और सरल दृश्य"
            : "Classes 1–3: Large Colorful Visuals",
      description:
        lang === "te"
          ? "ఒక్కోసారి ఒకే భావన, పెద్ద బొమ్మలు మరియు తక్కువ పదాలు."
          : lang === "hi"
            ? "एक समय में एक सरल विचार, बड़े चित्र और कम शब्द।"
            : "One clear concept at a time with large colorful visuals and simple labels.",
      maxCuesPerScene: 2,
      labelDensity: "minimal",
      transitionHint: "gentle",
    };
  }
  if (band === "4-6") {
    return {
      band,
      label:
        lang === "te"
          ? "తరగతులు 4–6: దశలవారీ యానిమేషన్ & నిజ జీవిత ఉదాహరణలు"
          : lang === "hi"
            ? "कक्षा 4–6: चरणबद्ध एनिमेशन व वास्तविक उदाहरण"
            : "Classes 4–6: Step-by-Step Diagrams & Demos",
      description:
        lang === "te"
          ? "లేబుల్ చేసిన చిత్రాలు, క్రమ ప్రదర్శనలు మరియు రోజువారీ జీవిత ఉదాహరణలు."
          : lang === "hi"
            ? "लेबल वाले आरेख, चरण-दर-चरण एनिमेशन और दैनिक जीवन के उदाहरण।"
            : "Labelled diagrams, sequential animations, and relatable real-life demonstrations.",
      maxCuesPerScene: 4,
      labelDensity: "standard",
      transitionHint: "step-by-step",
    };
  }
  if (band === "7-8") {
    return {
      band,
      label:
        lang === "te"
          ? "తరగతులు 7–8: శాస్త్రీయ ప్రక్రియ దృశ్యీకరణ"
          : lang === "hi"
            ? "कक्षा 7–8: वैज्ञानिक प्रक्रिया आरेख"
            : "Classes 7–8: Detailed Scientific Process Visuals",
      description:
        lang === "te"
          ? "వివరణాత్మక భాగాలు, ప్రక్రియ క్రమం మరియు కారణ–ఫలిత చిత్రాలు."
          : lang === "hi"
            ? "विस्तृत वैज्ञानिक भाग, प्रक्रिया चरण और कारण-परिणाम आरेख।"
            : "Detailed scientific component diagrams with cause-and-effect breakdowns.",
      maxCuesPerScene: 4,
      labelDensity: "detailed",
      transitionHint: "process",
    };
  }
  return {
    band,
    label:
      lang === "te"
        ? "తరగతులు 9–10: విశ్లేషణాత్మక నమూనాలు, గ్రాఫ్‌లు & సూత్రాలు"
        : lang === "hi"
          ? "कक्षा 9–10: विश्लेषणात्मक मॉडल, ग्राफ और समीकरण"
          : "Classes 9–10: Analytical Models, Graphs & Equations",
    description:
      lang === "te"
        ? "3D/గణిత నమూనాలు, సమీకరణాలు, గ్రాఫ్‌లు మరియు బహుళ-దశల విశ్లేషణ."
        : lang === "hi"
          ? "3D/गणितीय मॉडल, समीकरण, ग्राफ और बहु-चरणीय विश्लेषण।"
          : "Analytical models, mathematical graphs, formulas, and multi-stage breakdowns.",
    maxCuesPerScene: 4,
    labelDensity: "analytical",
    transitionHint: "model",
  };
}

export function formatVisualBadge(format: VisualFormatType, lang: TeachingLanguage): string {
  const labels: Record<VisualFormatType, Record<TeachingLanguage, string>> = {
    "educational-video": {
      en: "Educational Video",
      te: "విద్యా వీడియో",
      hi: "शैक्षिक वीडियो",
    },
    "animated-demo": {
      en: "Animated Demonstration",
      te: "యానిమేటెడ్ ప్రదర్శన",
      hi: "एनिमेटेड प्रदर्शन",
    },
    "sequential-images": {
      en: "Illustrated Sequence",
      te: "చిత్రాల క్రమం",
      hi: "क्रमिक चित्र",
    },
    "interactive-diagram": {
      en: "Interactive Diagram",
      te: "ఇంటరాక్టివ్ చిత్రం",
      hi: "इंटरैक्टिव आरेख",
    },
    "real-life-photo": {
      en: "Real-Life Visual",
      te: "నిజ జీవిత ఉదాహరణ",
      hi: "वास्तविक जीवन उदाहरण",
    },
    "3d-model": {
      en: "3D Visual Model",
      te: "3D నమూనా",
      hi: "3D मॉडल",
    },
    "map-timeline": {
      en: "Map & Timeline",
      te: "మ్యాప్ & కాలరేఖ",
      hi: "मानचित्र व समयरेखा",
    },
  };
  return labels[format][lang];
}

export function selectBestVisualFormat(
  theme: VisualTheme,
  sceneRole: VideoSceneItem["sceneType"],
  hasRealVideo: boolean,
  classGrade: ClassGrade,
): VisualFormatType {
  if (hasRealVideo && sceneRole === "application") {
    return "educational-video";
  }
  if (
    theme === "social-maps-directions" ||
    theme === "social-globe-earth" ||
    theme === "social-telangana-landforms" ||
    theme === "social-history-leaders" ||
    theme === "social-village-panchayat"
  ) {
    return "map-timeline";
  }
  if (sceneRole === "real-life") {
    return "real-life-photo";
  }
  if (
    classGrade >= 9 &&
    (theme === "physics-optics-rays" ||
      theme === "physics-electromagnetism" ||
      theme === "physics-ohms-law" ||
      theme === "geometry-rectangle" ||
      theme === "geometry-lines-angles") &&
    (sceneRole === "mechanism" || sceneRole === "application")
  ) {
    return "3d-model";
  }
  if (sceneRole === "mechanism") {
    return "animated-demo";
  }
  if (sceneRole === "intro") {
    return "sequential-images";
  }
  return "interactive-diagram";
}

function tokenizeForCueMatch(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[\s,.;:!?()[\]{}"'|\-/]+/)
    .map((token) => token.trim())
    .filter((token) => token.length >= 2);
}

/**
 * Selects the visual cue index that best corresponds to the currently spoken phrase
 * using trigger keyword / highlight label matching first, then proportional sentence position.
 */
export function pickVisualCueForPhrase(
  scene: VideoSceneItem,
  phraseIdx: number,
  totalPhrases: number,
  phraseText?: string,
): number {
  const cues = scene.visualCues;
  if (!cues || cues.length <= 1) return 0;

  if (phraseText && phraseText.trim().length > 0) {
    const normalized = phraseText.toLowerCase();
    const phraseTokens = new Set(tokenizeForCueMatch(normalized));
    let bestIndex = -1;
    let bestScore = 0;

    cues.forEach((cue, idx) => {
      let score = 0;
      if (cue.triggerSentenceMatch) {
        const triggers = cue.triggerSentenceMatch
          .toLowerCase()
          .split("|")
          .map((t) => t.trim())
          .filter(Boolean);
        for (const trigger of triggers) {
          if (normalized.includes(trigger) || phraseTokens.has(trigger)) {
            score += trigger.includes(" ") ? 4 : 3;
          }
        }
      }
      for (const label of cue.highlightLabels) {
        const l = label.toLowerCase().trim();
        if (l.length >= 2 && (normalized.includes(l) || phraseTokens.has(l))) {
          score += 2;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestIndex = idx;
      }
    });

    if (bestIndex >= 0 && bestScore > 0) {
      return bestIndex;
    }
  }

  const safeTotal = Math.max(1, totalPhrases);
  const clampedIdx = Math.max(0, Math.min(phraseIdx, safeTotal - 1));
  return Math.min(
    cues.length - 1,
    Math.floor((clampedIdx / safeTotal) * cues.length),
  );
}

function makeCue(params: {
  id: string;
  cueOrder: number;
  visualFormat: VisualFormatType;
  lang: TeachingLanguage;
  visualDescription: string;
  visualKey: string;
  caption: string;
  triggerSentenceMatch: string;
  highlightLabels: string[];
  startSec: number;
  endSec: number;
  assetRef?: string;
  isReadingBeat?: boolean;
  textbookText?: string;
}): VisualCueFrame {
  return {
    id: params.id,
    cueOrder: params.cueOrder,
    visualFormat: params.visualFormat,
    formatBadge: formatVisualBadge(params.visualFormat, params.lang),
    visualDescription: params.visualDescription,
    visualKey: params.visualKey,
    caption: params.caption,
    triggerSentenceMatch: params.triggerSentenceMatch,
    highlightLabels: params.highlightLabels,
    startSec: params.startSec,
    endSec: params.endSec,
    assetRef: params.assetRef,
    isReadingBeat: params.isReadingBeat,
    textbookText: params.textbookText,
    validatedConceptMatch: true,
  };
}

/**
 * Generates the dedicated 7-scene synchronized visual progression for the Water Cycle:
 * 1. Introduction (2 cues)
 * 2. Evaporation (4 cues: sun on lake, molecules heating, vapour rising, wet clothes drying)
 * 3. Condensation (4 cues: vapour rising to cool air, tiny droplets, clouds forming, cold glass droplets)
 * 4. Precipitation (3 cues: heavy clouds, falling rain, reaching ground)
 * 5. Collection (3 cues: small streams, rivers, lakes & oceans)
 * 6. Complete Water Cycle (unified cycle + verified WebM video cue if present)
 * 7. Understanding Check (interactive prompt)
 */
export function buildWaterCycleDynamicScenes(params: {
  topicId: string;
  classGrade: ClassGrade;
  lang: TeachingLanguage;
  realVideoUrl?: string;
}): VideoSceneItem[] {
  const { topicId, classGrade, lang, realVideoUrl } = params;
  const band = getGradeVisualBand(classGrade);
  const profile = getVisualComplexityProfile(band, lang);
  const gradeNote =
    band === "1-3"
      ? lang === "te"
        ? "సరళ పదాలు & పెద్ద బొమ్మలు"
        : lang === "hi"
          ? "सरल शब्द व बड़े चित्र"
          : "Simple visual story"
      : band === "9-10" || band === "7-8"
        ? lang === "te"
          ? "ఉష్ణ బదిలీ & వాతావరణ శాస్త్రం"
          : lang === "hi"
            ? "ऊष्मा स्थानांतरण व वायुमंडलीय विज्ञान"
            : "Heat transfer & atmospheric phase model"
        : lang === "te"
          ? "దశలవారీ సైన్స్ ప్రదర్శన"
          : lang === "hi"
            ? "चरणबद्ध विज्ञान प्रदर्शन"
            : "Step-by-step science demo";

  const hasWebm = Boolean(realVideoUrl);

  const quickCheck: QuickCheckPrompt =
    lang === "te"
      ? {
          question:
            "సూర్యరశ్మి చెరువు నీటిని వేడి చేసి, నీరు ఆవిరిగా మారి పైకి లేచే ప్రక్రియను ఏమంటారు?",
          options: ["బాష్పీభవనం (Evaporation)", "సంక్షేపణం (Condensation)", "వర్షపాతం (Precipitation)"],
          correctIndex: 0,
          explanation:
            "బాష్పీభవనంలో సూర్యరశ్మి వేడి వల్ల ద్రవ నీరు నీటి ఆవిరిగా మారి గాలిలోకి పైకి లేస్తుంది; ఆ తర్వాత ఆవిరి చల్లబడి మేఘాలు (సంక్షేపణం), వర్షం (వర్షపాతం) ఏర్పడతాయి.",
          adaptiveSupport: {
            misconceptionNote:
              "బాష్పీభవనం వేడి వల్ల నీరు ఆవిరిగా మారడం; సంక్షేపణం చల్లబడి చుక్కలుగా మారడం.",
            alternateSimpleExplanation:
              "ఎండలో తడి బట్టలు ఆరడం గుర్తుంచుకోండి — ఆ నీరు వేడికి ఆవిరై గాలిలోకి వెళ్ళడమే బాష్పీభవనం.",
            alternateExample: "వేడి పాన్ మీద నీటి చుక్క ఆవిరై పోవడం.",
            gentlerCheckQuestion: "తడి బట్టలు ఎండలో ఎందుకు ఆరుతాయి?",
            gentlerOptions: ["నీరు ఆవిరై గాలిలోకి వెళుతుంది", "నీరు రాయిగా మారుతుంది"],
            gentlerCorrectIndex: 0,
            correctPraise: "అద్భుతం! బాష్పీభవనం, సంక్షేపణం, వర్షపాతం క్రమాన్ని మీరు చక్కగా అర్థం చేసుకున్నారు!",
          },
        }
      : lang === "hi"
        ? {
            question:
              "सूरज की गर्मी से झील का पानी गरम होकर जलवाष्प बनकर ऊपर उठने की क्रिया को क्या कहते हैं?",
            options: ["वाष्पीकरण (Evaporation)", "संघनन (Condensation)", "वर्षण / वर्षा (Precipitation)"],
            correctIndex: 0,
            explanation:
              "वाष्पीकरण में सूरज की ऊष्मा से पानी भाप बनकर ऊपर उठता है। ऊपर ठंडी हवा में संघनन से बादल बनते हैं और भारी होने पर वर्षण के रूप में बारिश होती है।",
            adaptiveSupport: {
              misconceptionNote: "वाष्पीकरण गर्मी से होता है, जबकि संघनन ठंडक से।",
              alternateSimpleExplanation:
                "धूप में गीले कपड़ों का सूखना याद रखें — पानी गर्मी पाकर भाप बन जाता है।",
              alternateExample: "धूप में आँगन का पानी धीरे-धीरे सूख जाना।",
              gentlerCheckQuestion: "धूप में गीले कपड़े क्यों सूख जाते हैं?",
              gentlerOptions: ["पानी भाप बनकर हवा में उड़ जाता है", "पानी बर्फ बन जाता है"],
              gentlerCorrectIndex: 0,
              correctPraise: "शाबाश! आपने वाष्पीकरण, संघनन और वर्षण को सही पहचाना!",
            },
          }
        : {
            question:
              "Which stage of the Water Cycle happens when the Sun heats river and lake water into rising water vapour?",
            options: ["Evaporation", "Condensation", "Precipitation"],
            correctIndex: 0,
            explanation:
              "During Evaporation, the Sun's heat warms water in rivers and lakes until it turns into invisible water vapour and rises; next, Condensation forms clouds and Precipitation returns water as rain.",
            adaptiveSupport: {
              misconceptionNote:
                "Evaporation uses heat to turn liquid water into vapour, whereas condensation uses cooling to form droplets.",
              alternateSimpleExplanation:
                "Think about wet clothes drying on a sunny line — heat turns liquid water into invisible vapour in the air.",
              alternateExample: "A shallow puddle disappearing under bright afternoon sunlight.",
              gentlerCheckQuestion: "What does sunlight do to water in a lake?",
              gentlerOptions: [
                "Warms it so it turns into rising water vapour",
                "Turns it into solid rocks",
              ],
              gentlerCorrectIndex: 0,
              correctPraise:
                "Excellent work! You clearly identified Evaporation, Condensation, and Precipitation in the Water Cycle!",
            },
          };

  return [
    {
      id: `${topicId}-sc-1-intro`,
      sceneNumber: 1,
      sceneType: "intro",
      conceptId: "wc-intro",
      conceptLabel:
        lang === "te" ? "పరిచయం: భూమిపై నీటి ప్రయాణం" : lang === "hi" ? "परिचय: पृथ्वी पर जल की यात्रा" : "Introduction: Water on Earth",
      title:
        lang === "te"
          ? "దృశ్యం 1: జల చక్రం పరిచయం"
          : lang === "hi"
            ? "दृश्य 1: जल चक्र का परिचय"
            : "Scene 1: Introduction to the Water Cycle",
      explanation:
        lang === "te"
          ? "మన భూమిపై నదులు, సరస్సులు, కొండలు, మేఘాలు అన్నీ ఒక అద్భుతమైన ప్రకృతి దృశ్యంలో కనిపిస్తాయి. నదుల్లోని నీరు ఆకాశంలోకి వెళ్లి మళ్లీ వర్షంగా ఎలా తిరిగి వస్తుంది?"
          : lang === "hi"
            ? "हमारी पृथ्वी पर सूरज, नदी, झील, पहाड़ और बादल एक सुंदर प्राकृतिक दृश्य बनाते हैं। झीलों और नदियों का पानी आसमान में जाकर फिर बारिश बनकर कैसे लौटता है?"
            : "Across Earth's landscape, the Sun shines over lakes, rivers, mountains, and clouds. Have you wondered how water travels from rivers up into the sky and returns as rain?",
      narration:
        lang === "te"
          ? "మన భూమిపై నదులు, సరస్సులు, కొండలు మరియు మేఘాలు కనిపిస్తాయి. నదుల్లోని నీరు ఆకాశంలోకి ఎగిరి మళ్లీ వర్షంగా ఎలా వస్తుందో ఈ జల చక్రం పాఠంలో చూద్దాం."
          : lang === "hi"
            ? "पृथ्वी पर सूरज, नदी, झील, पहाड़ और बादल दिखाई देते हैं। आइए देखें कि धरती का पानी आसमान में जाकर बारिश बनकर कैसे वापस आता है।"
            : "Look at Earth's landscape with the bright Sun, rivers, lakes, mountains, and clouds. Let us watch how nature moves water continuously in a cycle.",
      caption:
        lang === "te"
          ? "సూర్యుడు, నది, సరస్సు, కొండలు మరియు మేఘాల మధ్య నీటి ప్రయాణం"
          : lang === "hi"
            ? "सूरज, नदी, झील, पहाड़ और बादलों के बीच पानी की निरंतर यात्रा"
            : "The Sun, rivers, lakes, mountains, and clouds connect in Earth's Water Cycle",
      realLifeExample:
        lang === "te"
          ? "వర్షాకాలంలో మేఘాలు రావడం మరియు వేసవిలో చెరువు నీరు తగ్గడం మనం చూస్తాము."
          : lang === "hi"
            ? "गर्मियों में तालाब का पानी घटना और मानसून में बारिश आना इसी चक्र का हिस्सा है।"
            : "Lakes shrinking in hot summers and filling back up during monsoon rains.",
      keywords:
        lang === "te"
          ? ["జల చక్రం", "సూర్యుడు", "నది", "సరస్సు"]
          : lang === "hi"
            ? ["जल चक्र", "सूरज", "नदी", "बादल"]
            : ["Water Cycle", "Sun", "Lakes", "Clouds"],
      visualFocus: gradeNote,
      startSec: 0,
      endSec: 12,
      animationPreset: "science-water-cycle",
      visualFormat: "sequential-images",
      formatBadge: formatVisualBadge("sequential-images", lang),
      visualDescription:
        lang === "te"
          ? "సూర్యుడు, నది, సరస్సు, పర్వతాలు, మేఘాలతో ప్రకృతి దృశ్యం"
          : lang === "hi"
            ? "सूरज, नदी, झील, पहाड़ों और बादलों का प्राकृतिक दृश्य"
            : "Scenic Earth landscape featuring the Sun, river, lake, mountains, and clouds",
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      bilingualHelper:
        lang !== "te"
          ? "Telugu term: జల చక్రం (Jala Chakram)"
          : undefined,
      visualCues: [
        makeCue({
          id: `${topicId}-c1-1`,
          cueOrder: 1,
          visualFormat: "sequential-images",
          lang,
          visualDescription:
            lang === "te"
              ? "సూర్యుడు, సరస్సు, నది, పర్వతాలు మరియు మేఘాలతో కూడిన భూమి దృశ్యం"
              : lang === "hi"
                ? "सूरज, झील, नदी, पहाड़ और बादलों का संपूर्ण दृश्य"
                : "Earth landscape showing the Sun, lake, river, mountains, and clouds",
          visualKey: "wc-intro-landscape",
          caption:
            lang === "te"
              ? "సూర్యుడు, నదులు, సరస్సులు, కొండలు & మేఘాలు"
              : lang === "hi"
                ? "सूरज, नदी, झील, पहाड़ और बादल"
                : "Sun, river, lake, mountains, and clouds",
          triggerSentenceMatch: "landscape|earth|river|lake|mountains|సూర్యుడు|నదులు|సరస్సులు|కొండలు|पृथ्वी|नदी|झील|पहाड़",
          highlightLabels:
            lang === "te"
              ? ["సూర్యుడు", "నది", "సరస్సు", "మేఘాలు"]
              : lang === "hi"
                ? ["सूरज", "नदी", "झील", "बादल"]
                : ["Sun", "River", "Lake", "Clouds"],
          startSec: 0,
          endSec: 7,
        }),
        makeCue({
          id: `${topicId}-c1-2`,
          cueOrder: 2,
          visualFormat: "animated-demo",
          lang,
          visualDescription:
            lang === "te"
              ? "నీరు ఆకాశం నుండి భూమికి తిరిగి ఎలా వస్తుందో చూపే ప్రశ్న దృశ్యం"
              : lang === "hi"
                ? "पानी ऊपर से बारिश बनकर कैसे लौटता है — जिज्ञासा दृश्य"
                : "Curiosity visual tracing water rising upward and returning as rain",
          visualKey: "wc-intro-question",
          caption:
            lang === "te"
              ? "నీరు పైకి వెళ్లి వర్షంగా ఎలా వస్తుంది?"
              : lang === "hi"
                ? "पानी ऊपर जाकर बारिश बनकर कैसे लौटता है?"
                : "How does water go up into the sky and come back as rain?",
          triggerSentenceMatch: "wondered|travels|return|rain|ఎలా|వర్షం|తిరిగి|कैसे|लौटता|बारिश",
          highlightLabels:
            lang === "te"
              ? ["ఆవిరి పైకి", "వర్షం కిందకు"]
              : lang === "hi"
                ? ["ऊपर उठना", "बारिश"]
                : ["Water Rising", "Rain Return"],
          startSec: 7,
          endSec: 12,
        }),
      ],
    },
    {
      id: `${topicId}-sc-2-evaporation`,
      sceneNumber: 2,
      sceneType: "mechanism",
      conceptId: "wc-evaporation",
      conceptLabel:
        lang === "te" ? "దశ 1: బాష్పీభవనం (Evaporation)" : lang === "hi" ? "चरण 1: वाष्पीकरण (Evaporation)" : "Stage 1: Evaporation",
      title:
        lang === "te"
          ? "దృశ్యం 2: బాష్పీభవనం — ఎండకు నీరు ఆవిరవడం"
          : lang === "hi"
            ? "दृश्य 2: वाष्पीकरण — धूप से पानी का भाप बनना"
            : "Scene 2: Evaporation — Heat Turns Water to Vapour",
      explanation:
        lang === "te"
          ? "ప్రకాశవంతమైన సూర్యరశ్మి సరస్సులు మరియు నదులలోని నీటిని వేడి చేస్తుంది. ఆ వేడిని అందుకున్న నీటి అణువులు వేగంగా కదులుతూ పైకి విడిపోతాయి. అప్పుడు ద్రవ నీరు నెమ్మదిగా కనిపించని నీటి ఆవిరిగా మారి గాలిలోకి పైకి లేస్తుంది. ఎండలో తడి బట్టలు త్వరగా ఆరిపోవడానికి ఇదే కారణం."
          : lang === "hi"
            ? "तेज़ सूरज झीलों और नदियों के पानी को गरम करता है। ऊष्मा पाकर पानी के अणु तेज़ी से हिलते हैं और अलग होने लगते हैं। तब पानी धीरे-धीरे अदृश्य जलवाष्प बनकर हवा में ऊपर उठता है। ठीक इसी तरह धूप में गीले कपड़े सूख जाते हैं।"
            : "The Sun shines on lakes and rivers and warms the surface water. As water molecules absorb heat energy, they vibrate faster and break free. Slowly, liquid water changes into invisible water vapour and rises upward into the sky. In real life, sunlight dries wet clothes on a clothesline in the very same way.",
      narration:
        lang === "te"
          ? "సూర్యరశ్మి సరస్సులోని నీటిని వేడి చేస్తుంది. వేడి వల్ల నీటి అణువులు వేగంగా కదులుతాయి. ద్రవ నీరు నీటి ఆవిరిగా మారి పైకి లేస్తుంది. ఎండలో తడి బట్టలు కూడా ఇలాగే ఆరుతాయి."
          : lang === "hi"
            ? "सूरज की रोशनी झील के पानी को गरम करती है। गर्मी पाकर पानी के अणु तेज़ी से गति करते हैं। पानी धीरे-धीरे जलवाष्प बनकर हवा में ऊपर उठता है। धूप में गीले कपड़े भी इसी कारण सूखते हैं।"
            : "The Sun shines brightly and heats water in rivers and lakes. Tiny water molecules absorb this heat energy and move rapidly. Soon water changes into water vapour and rises into the air. Just like sunlight dries wet clothes hanging outside.",
      caption:
        lang === "te"
          ? "సూర్యరశ్మి → అణువుల కదలిక → నీటి ఆవిరి పైకి → తడి బట్టలు ఆరడం"
          : lang === "hi"
            ? "सूरज की गर्मी → अणुओं की गति → जलवाष्प का उठना → गीले कपड़ों का सूखना"
            : "Sun heats lake → Molecules energize → Vapour rises → Wet clothes dry",
      realLifeExample:
        lang === "te"
          ? "ఎండలో వేసిన తడి బట్టలలోని నీరు బాష్పీభవనం వల్ల గాలిలోకి వెళ్లి బట్టలు ఆరుతాయి."
          : lang === "hi"
            ? "धूप में सूखते गीले कपड़ों से पानी भाप बनकर हवा में मिल जाता है।"
            : "Wet laundry drying under bright morning sunlight on a backyard clothesline.",
      keywords:
        lang === "te"
          ? ["బాష్పీభవనం", "సూర్యరశ్మి", "నీటి అణువులు", "నీటి ఆవిరి"]
          : lang === "hi"
            ? ["वाष्पीकरण", "सूरज की ऊष्मा", "जलवाष्प", "गीले कपड़े"]
            : ["Evaporation", "Heat Energy", "Water Vapour", "Molecules"],
      visualFocus:
        lang === "te"
          ? "4 సమకాలీకరించబడిన బాష్పీభవన దృశ్యాలు"
          : lang === "hi"
            ? "वाष्पीकरण के 4 क्रमिक दृश्य"
            : "4 synchronized Evaporation visual transitions",
      startSec: 12,
      endSec: 32,
      animationPreset: "science-water-cycle",
      visualFormat: "animated-demo",
      formatBadge: formatVisualBadge("animated-demo", lang),
      visualDescription:
        lang === "te"
          ? "1) సరస్సుపై ఎండ 2) అణువుల వేడి కదలిక 3) ఆవిరి పైకి 4) ఎండలో తడి బట్టలు"
          : lang === "hi"
            ? "1) झील पर धूप 2) अणुओं की ऊष्मा 3) भाप का उठना 4) धूप में गीले कपड़े"
            : "1) Sun on lake, 2) Molecules heating, 3) Vapour rising, 4) Wet clothes drying",
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      bilingualHelper:
        lang !== "te" ? "Telugu term: బాష్పీభవనం (Bashpeebhavanam)" : undefined,
      visualCues: [
        makeCue({
          id: `${topicId}-c2-1`,
          cueOrder: 1,
          visualFormat: "animated-demo",
          lang,
          visualDescription:
            lang === "te"
              ? "సరస్సు మరియు నది నీటిపై ప్రకాశవంతమైన సూర్యకిరణాలు పడటం"
              : lang === "hi"
                ? "झील और नदी के पानी पर पड़ती चमकती धूप"
                : "Bright golden rays from the Sun warming the surface of a blue lake",
          visualKey: "wc-evap-sun-lake",
          caption:
            lang === "te"
              ? "సూర్యుడు సరస్సులు, నదుల నీటిని వేడి చేస్తున్నాడు"
              : lang === "hi"
                ? "सूरज झीलों और नदियों के पानी को गरम कर रहा है"
                : "The Sun shines warmly on lake and river water",
          triggerSentenceMatch: "sun shines|lake|rivers|warms|heats|సూర్యరశ్మి|సరస్సు|వేడి|सूरज|झील|गरम",
          highlightLabels:
            lang === "te"
              ? ["సూర్యకిరణాలు", "సరస్సు ఉపరితలం"]
              : lang === "hi"
                ? ["सूर्य किरणें", "झील सतह"]
                : ["Solar Rays", "Lake Surface"],
          startSec: 12,
          endSec: 17,
        }),
        makeCue({
          id: `${topicId}-c2-2`,
          cueOrder: 2,
          visualFormat: "animated-demo",
          lang,
          visualDescription:
            lang === "te"
              ? "వేడి శక్తిని పొంది వేగంగా కంపిస్తున్న నీటి అణువులు (H2O)"
              : lang === "hi"
                ? "ऊष्मा ऊर्जा पाकर तेज़ी से गति करते पानी के अणु"
                : "Zoom-in showing water molecules receiving heat energy and vibrating rapidly",
          visualKey: "wc-evap-molecules",
          caption:
            lang === "te"
              ? "నీటి అణువులు వేడి శక్తిని పొంది వేగంగా కదులుతాయి"
              : lang === "hi"
                ? "पानी के अणु ऊष्मा पाकर तेज़ी से हिलने लगते हैं"
                : "Water molecules absorb heat energy and vibrate faster",
          triggerSentenceMatch: "molecules|absorb|heat energy|vibrate|move|అణువులు|కదులుతాయి|अणु|ऊष्मा|गति",
          highlightLabels:
            lang === "te"
              ? ["నీటి అణువులు", "వేడి శక్తి"]
              : lang === "hi"
                ? ["जल अणु", "ऊष्मा ऊर्जा"]
                : ["Water Molecules", "Heat Energy"],
          startSec: 17,
          endSec: 22,
        }),
        makeCue({
          id: `${topicId}-c2-3`,
          cueOrder: 3,
          visualFormat: "animated-demo",
          lang,
          visualDescription:
            lang === "te"
              ? "ద్రవ నీరు కనిపించని నీటి ఆవిరిగా మారి ఆకాశం వైపు పైకి లేవడం"
              : lang === "hi"
                ? "पानी का जलवाष्प में बदलकर ऊपर हवा में उठना"
                : "Liquid water transforming into shimmering water vapour streams rising upward",
          visualKey: "wc-evap-vapour-rise",
          caption:
            lang === "te"
              ? "నీరు నీటి ఆవిరిగా మారి గాలిలోకి పైకి లేస్తుంది"
              : lang === "hi"
                ? "पानी जलवाष्प बनकर हवा में ऊपर उठता है"
                : "Water changes into invisible water vapour and rises into the air",
          triggerSentenceMatch: "vapour|changes into|turns into|rises|invisible|ఆవిరిగా|పైకి లేస్తుంది|जलवाष्प|ऊपर उठता",
          highlightLabels:
            lang === "te"
              ? ["నీటి ఆవిరి", "పైకి కదలిక"]
              : lang === "hi"
                ? ["जलवाष्प", "ऊपर उठना"]
                : ["Water Vapour", "Rising Steam"],
          startSec: 22,
          endSec: 27,
        }),
        makeCue({
          id: `${topicId}-c2-4`,
          cueOrder: 4,
          visualFormat: "real-life-photo",
          lang,
          visualDescription:
            lang === "te"
              ? "నిజ జీవిత ఉదాహరణ: ఎండలో ఆరుతున్న తడి బట్టలు"
              : lang === "hi"
                ? "वास्तविक जीवन उदाहरण: धूप में सूखते हुए गीले कपड़े"
                : "Real-life demonstration of wet clothes drying on a sunny clothesline",
          visualKey: "wc-evap-wet-clothes",
          caption:
            lang === "te"
              ? "నిజ జీవిత ఉదాహరణ: ఎండలో తడి బట్టలు ఆరడం"
              : lang === "hi"
                ? "वास्तविक उदाहरण: धूप में गीले कपड़ों का सूखना"
                : "Real-life demo: Wet clothes drying in warm sunlight",
          triggerSentenceMatch: "clothes|clothesline|real life|dries|బట్టలు|ఆరుతాయి|ఆరడం|कपड़े|सूख",
          highlightLabels:
            lang === "te"
              ? ["తడి బట్టలు", "సూర్యరశ్మి"]
              : lang === "hi"
                ? ["गीले कपड़े", "धूप"]
                : ["Wet Clothes", "Sunlight Drying"],
          startSec: 27,
          endSec: 32,
        }),
      ],
    },
    {
      id: `${topicId}-sc-3-condensation`,
      sceneNumber: 3,
      sceneType: "mechanism",
      conceptId: "wc-condensation",
      conceptLabel:
        lang === "te" ? "దశ 2: సంక్షేపణం (Condensation)" : lang === "hi" ? "चरण 2: संघनन (Condensation)" : "Stage 2: Condensation",
      title:
        lang === "te"
          ? "దృశ్యం 3: సంక్షేపణం — మేఘాల నిర్మాణం"
          : lang === "hi"
            ? "दृश्य 3: संघनन — भाप से बादल बनना"
            : "Scene 3: Condensation — Vapour Cools Into Clouds",
      explanation:
        lang === "te"
          ? "వెచ్చని నీటి ఆవిరి ఆకాశంలో చాలా ఎత్తుకు, చల్లటి గాలిలోకి చేరుతుంది. అక్కడ చల్లబడిన ఆవిరి చిన్న నీటి బిందువులుగా మారుతుంది. కోట్లాది చిన్న నీటి బిందువులు కలిసి ఆకాశంలో తెల్లటి మేఘాలను ఏర్పరుస్తాయి. మంచు నీరు ఉన్న చల్లటి గ్లాసు బయట నీటి బిందువులు ఏర్పడటం దీని నిజ జీవిత ఉదాహరణ."
          : lang === "hi"
            ? "हल्की जलवाष्प ऊपर जाकर ठंडी हवा से मिलती है। ठंडक पाकर यह जलवाष्प नन्ही पानी की बूँदों में बदल जाती है। लाखों छोटी बूँदें आपस में जुड़कर आसमान में बादल बनाती हैं। ठंडे गिलास के बाहर पानी की बूँदें बनना इसका सबसे अच्छा उदाहरण है।"
            : "Warm water vapour rises high into cooler upper air layers. As it cools down, the vapour turns back into tiny liquid water droplets. Millions of tiny droplets gather together around dust specks to form floating clouds. Similarly, droplets appear on the outside of an ice-cold glass on a warm day.",
      narration:
        lang === "te"
          ? "నీటి ఆవిరి ఎత్తుకు ఎగిరి చల్లటి గాలిలోకి చేరుతుంది. చల్లబడటం వల్ల అది చిన్న నీటి బిందువులుగా మారుతుంది. ఈ బిందువులు కలిసి ఆకాశంలో మేఘాలుగా ఏర్పడతాయి. చల్లటి గ్లాసు బయట కూడా ఇలాగే నీటి చుక్కలు కనిపిస్తాయి."
          : lang === "hi"
            ? "जलवाष्प ऊपर उठकर ठंडी हवा में पहुँचती है। ठंडा होकर भाप नन्ही पानी की बूँदों में बदल जाती है। करोड़ों छोटी बूँदें मिलकर बादल बनाती हैं। ठीक वैसे ही जैसे ठंडे गिलास के बाहर बूँदें बनती हैं।"
            : "Water vapour rises high into cooler air above Earth. As the air cools it, the vapour turns into tiny water droplets. Many droplets cluster together to form fluffy clouds in the sky. Just like water droplets forming on the outside of a cold glass.",
      caption:
        lang === "te"
          ? "చల్లటి గాలి → చిన్న బిందువులు → మేఘాల ఏర్పాటు → చల్లటి గ్లాసు బయట చుక్కలు"
          : lang === "hi"
            ? "ठंडी हवा → नन्ही बूँदें → बादल बनना → ठंडे गिलास पर बूँदें"
            : "Cooler air → Tiny droplets → Clouds form → Cold glass droplets",
      realLifeExample:
        lang === "te"
          ? "చల్లటి ఐస్ వాటర్ గ్లాసు బయట గాలిలోని ఆవిరి చల్లబడి నీటి బిందువులుగా చేరడం."
          : lang === "hi"
            ? "बर्फ़ के ठंडे पानी से भरे गिलास की बाहरी सतह पर बूँदें दिखना।"
            : "Water droplets forming on the outside of an ice-cold glass on a humid day.",
      keywords:
        lang === "te"
          ? ["సంక్షేపణం", "చల్లటి గాలి", "నీటి బిందువులు", "మేఘాలు"]
          : lang === "hi"
            ? ["संघनन", "ठंडी हवा", "पानी की बूँदें", "बादल"]
            : ["Condensation", "Cooler Air", "Droplets", "Clouds"],
      visualFocus:
        lang === "te"
          ? "4 సమకాలీకరించబడిన సంక్షేపణ దృశ్యాలు"
          : lang === "hi"
            ? "संघनन के 4 क्रमिक दृश्य"
            : "4 synchronized Condensation visual transitions",
      startSec: 32,
      endSec: 52,
      animationPreset: "science-water-cycle",
      visualFormat: "animated-demo",
      formatBadge: formatVisualBadge("animated-demo", lang),
      visualDescription:
        lang === "te"
          ? "1) చల్లటి గాలి 2) నీటి బిందువులు 3) మేఘాలు 4) చల్లటి గ్లాసు ఉదాహరణ"
          : lang === "hi"
            ? "1) ठंडी हवा 2) नन्ही बूँदें 3) बादल निर्माण 4) ठंडा गिलास उदाहरण"
            : "1) Vapour rising to cool air, 2) Tiny droplets forming, 3) Clouds forming, 4) Cold glass droplets",
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      bilingualHelper:
        lang !== "te" ? "Telugu term: సంక్షేపణం (Sankshepanam)" : undefined,
      visualCues: [
        makeCue({
          id: `${topicId}-c3-1`,
          cueOrder: 1,
          visualFormat: "animated-demo",
          lang,
          visualDescription:
            lang === "te"
              ? "వెచ్చని ఆవిరి ఆకాశంలోని చల్లటి వాతావరణంలోకి ప్రవేశించడం"
              : lang === "hi"
                ? "जलवाष्प का ऊपर ठंडी हवा की परत में पहुँचना"
                : "Warm vapour plumes drifting upward into blue cooling atmospheric air",
          visualKey: "wc-cond-cool-air",
          caption:
            lang === "te"
              ? "నీటి ఆవిరి ఎత్తుకు వెళ్లి చల్లటి గాలిని చేరుతుంది"
              : lang === "hi"
                ? "जलवाष्प ऊपर ठंडी हवा में पहुँचती है"
                : "Water vapour rises high into cooler air",
          triggerSentenceMatch: "cooler|cool air|high|upper|చల్లటి గాలి|ఎత్తుకు|ठंडी हवा|ऊपर",
          highlightLabels:
            lang === "te"
              ? ["చల్లటి వాతావరణం", "పైకి కదిలే ఆవిరి"]
              : lang === "hi"
                ? ["ठंडी वायु परत", "उठती भाप"]
                : ["Cooler Altitude", "Cooling Vapour"],
          startSec: 32,
          endSec: 37,
        }),
        makeCue({
          id: `${topicId}-c3-2`,
          cueOrder: 2,
          visualFormat: "animated-demo",
          lang,
          visualDescription:
            lang === "te"
              ? "చల్లబడిన ఆవిరి సూక్ష్మ నీటి బిందువులుగా రూపాంతరం చెందడం"
              : lang === "hi"
                ? "भाप का ठंडा होकर नन्ही जल बूँदों में बदलना"
                : "Cooling vapour condensing into glittering tiny spherical water droplets",
          visualKey: "wc-cond-droplets",
          caption:
            lang === "te"
              ? "చల్లబడిన ఆవిరి చిన్న నీటి బిందువులుగా మారుతుంది"
              : lang === "hi"
                ? "ठंडी होकर वाष्प छोटी बूँदों में बदलती है"
                : "Cooling vapour turns back into tiny water droplets",
          triggerSentenceMatch: "tiny|droplets|turns into|condenses|బిందువులుగా|చుక్కలు|बूँदों|छोटी बूँदें",
          highlightLabels:
            lang === "te"
              ? ["సూక్ష్మ బిందువులు", "శీతలీకరణ"]
              : lang === "hi"
                ? ["सूक्ष्म बूँदें", "संघनन"]
                : ["Tiny Droplets", "Cooling Condensation"],
          startSec: 37,
          endSec: 42,
        }),
        makeCue({
          id: `${topicId}-c3-3`,
          cueOrder: 3,
          visualFormat: "sequential-images",
          lang,
          visualDescription:
            lang === "te"
              ? "కోట్లాది బిందువులు కలిసి ఆకాశంలో మేఘాలుగా ఏర్పడటం"
              : lang === "hi"
                ? "अनेक बूँदों का मिलकर आसमान में बादल बनाना"
                : "Tiny suspended water droplets gathering together to build fluffy white clouds",
          visualKey: "wc-cond-clouds-form",
          caption:
            lang === "te"
              ? "అనేక బిందువులు కలిసి ఆకాశంలో మేఘాలను ఏర్పరుస్తాయి"
              : lang === "hi"
                ? "नन्ही बूँदें जुड़कर आसमान में बादल बनाती हैं"
                : "Millions of droplets cluster together to form clouds",
          triggerSentenceMatch: "clouds|cluster|gather|fluffy|మేఘాలు|మేఘాలను|बादल",
          highlightLabels:
            lang === "te"
              ? ["మేఘ నిర్మాణం", "బిందువుల కలయిక"]
              : lang === "hi"
                ? ["बादल निर्माण", "बूँद समूह"]
                : ["Cloud Formation", "Droplet Cluster"],
          startSec: 42,
          endSec: 47,
        }),
        makeCue({
          id: `${topicId}-c3-4`,
          cueOrder: 4,
          visualFormat: "real-life-photo",
          lang,
          visualDescription:
            lang === "te"
              ? "నిజ జీవిత ఉదాహరణ: చల్లటి ఐస్ గ్లాసు బయట ఏర్పడే నీటి చుక్కలు"
              : lang === "hi"
                ? "वास्तविक उदाहरण: ठंडे पानी के गिलास के बाहर जमी बूँदें"
                : "Real-life demonstration showing water droplets beading on the outside of a cold glass",
          visualKey: "wc-cond-cold-glass",
          caption:
            lang === "te"
              ? "నిజ జీవిత ఉదాహరణ: చల్లటి గ్లాసు బయట నీటి బిందువులు"
              : lang === "hi"
                ? "वास्तविक उदाहरण: ठंडे गिलास के बाहर पानी की बूँदें"
                : "Real-life demo: Water droplets forming outside a cold glass",
          triggerSentenceMatch: "glass|cold|outside|similarly|గ్లాసు|బయట|गिलास|बाहर|बर्फ़",
          highlightLabels:
            lang === "te"
              ? ["చల్లటి గ్లాసు", "బయటి చుక్కలు"]
              : lang === "hi"
                ? ["ठंडा गिलास", "बाहरी बूँदें"]
                : ["Cold Glass", "Condensed Drops"],
          startSec: 47,
          endSec: 52,
        }),
      ],
    },
    {
      id: `${topicId}-sc-4-precipitation`,
      sceneNumber: 4,
      sceneType: "mechanism",
      conceptId: "wc-precipitation",
      conceptLabel:
        lang === "te" ? "దశ 3: వర్షపాతం (Precipitation)" : lang === "hi" ? "चरण 3: वर्षण (Precipitation)" : "Stage 3: Precipitation",
      title:
        lang === "te"
          ? "దృశ్యం 4: వర్షపాతం — మేఘాల నుండి వర్షం పడటం"
          : lang === "hi"
            ? "दृश्य 4: वर्षण — भारी बादलों से बारिश होना"
            : "Scene 4: Precipitation — Rain Falls to Earth",
      explanation:
        lang === "te"
          ? "మేఘాలలోని చిన్న నీటి బిందువులు ఒకదానితో ఒకటి కలిసి పెద్దగా, బరువుగా మారుతాయి. మేఘాలు అంత బరువును గాలిలో పట్టుకోలేక పోయినప్పుడు నీరు వర్షంగా కిందకు పడుతుంది. ఆ వర్షపు చుక్కలు మన నేల, చెట్లు, పొలాలపైకి చేరుతాయి."
          : lang === "hi"
            ? "बादलों के अंदर बूँदें आपस में मिलकर बड़ी और भारी हो जाती हैं। जब बादल इतना भार नहीं संभाल पाते तो पानी बारिश बनकर नीचे गिरता है। वर्षा की बूँदें धरती, पेड़ों और खेतों तक पहुँचती हैं।"
            : "Inside growing clouds, droplets join together until the clouds become heavy with water. When droplets grow too heavy to float, gravity pulls them down as falling rain. The rain reaches the ground, watering plants, soil, and rooftops across the land.",
      narration:
        lang === "te"
          ? "మేఘాలు నీటి బిందువులతో బరువుగా మారుతాయి. ఆ బరువైన చుక్కలు ఆకాశం నుండి వర్షంగా కిందకు పడతాయి. వర్షం భూమి, చెట్లు మరియు నేలపైకి చేరుతుంది."
          : lang === "hi"
            ? "बादल पानी की बूँदों से बहुत भारी हो जाते हैं। तब बादलों से पानी बारिश बनकर नीचे गिरने लगता है। बारिश की बूँदें ज़मीन, पेड़ों और खेतों तक पहुँचती हैं।"
            : "Clouds become dark and heavy as water droplets merge together. Soon rain begins falling downward from the heavy clouds. Steady rain reaches the ground, soaking soil and refreshing plants.",
      caption:
        lang === "te"
          ? "బరువైన మేఘాలు → వర్షపు చుక్కలు → భూమిపై వర్షం"
          : lang === "hi"
            ? "भारी बादल → गिरती बारिश → धरती पर वर्षा"
            : "Heavy clouds → Falling rain → Rain reaches ground",
      realLifeExample:
        lang === "te"
          ? "రుతుపవనాల సమయంలో నల్లటి మేఘాలు కమ్ముకుని వర్షం కురవడం."
          : lang === "hi"
            ? "मानसून के दिनों में घने काले बादलों से तेज़ बारिश होना।"
            : "Dark monsoon clouds bursting into refreshing rain showers across schoolyards and farms.",
      keywords:
        lang === "te"
          ? ["వర్షపాతం", "బరువైన మేఘాలు", "వర్షం", "భూమి"]
          : lang === "hi"
            ? ["वर्षण", "भारी बादल", "बारिश", "ज़मीन"]
            : ["Precipitation", "Heavy Clouds", "Rainfall", "Ground"],
      visualFocus:
        lang === "te"
          ? "3 సమకాలీకరించబడిన వర్షపాత దృశ్యాలు"
          : lang === "hi"
            ? "वर्षण के 3 क्रमिक दृश्य"
            : "3 synchronized Precipitation visual transitions",
      startSec: 52,
      endSec: 67,
      animationPreset: "science-water-cycle",
      visualFormat: "animated-demo",
      formatBadge: formatVisualBadge("animated-demo", lang),
      visualDescription:
        lang === "te"
          ? "1) బరువైన మేఘాలు 2) వర్షం పడటం 3) నేలపై వర్షం చేరడం"
          : lang === "hi"
            ? "1) भारी बादल 2) बादलों से वर्षा 3) ज़मीन तक बारिश"
            : "1) Heavy clouds, 2) Rain falling from clouds, 3) Rain reaching the ground",
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      bilingualHelper:
        lang !== "te" ? "Telugu term: వర్షపాతం (Varshapaatam)" : undefined,
      visualCues: [
        makeCue({
          id: `${topicId}-c4-1`,
          cueOrder: 1,
          visualFormat: "animated-demo",
          lang,
          visualDescription:
            lang === "te"
              ? "పెద్ద నీటి చుక్కలతో బరువుగా మారిన దట్టమైన మేఘాలు"
              : lang === "hi"
                ? "बड़ी बूँदों से लदे घने व भारी बादल"
                : "Thick slate-blue clouds packed heavy with merging water droplets",
          visualKey: "wc-precip-heavy-cloud",
          caption:
            lang === "te"
              ? "నీటి చుక్కలు పెరిగి మేఘాలు బరువుగా మారుతాయి"
              : lang === "hi"
                ? "बूँदों के मिलने से बादल भारी हो जाते हैं"
                : "Clouds become heavy as droplets merge inside them",
          triggerSentenceMatch: "heavy|merge|dark|packed|బరువుగా|దట్టమైన|भारी|घने",
          highlightLabels:
            lang === "te"
              ? ["బరువైన మేఘాలు", "పెద్ద చుక్కలు"]
              : lang === "hi"
                ? ["भारी बादल", "बड़ी बूँदें"]
                : ["Heavy Clouds", "Merged Droplets"],
          startSec: 52,
          endSec: 57,
        }),
        makeCue({
          id: `${topicId}-c4-2`,
          cueOrder: 2,
          visualFormat: "animated-demo",
          lang,
          visualDescription:
            lang === "te"
              ? "గురుత్వాకర్షణ వల్ల మేఘాల నుండి వర్షపు చుక్కలు కిందకు పడటం"
              : lang === "hi"
                ? "बादलों से नीचे गिरती हुई बारिश की धारें"
                : "Animated raindrops cascading downward through the air from clouds",
          visualKey: "wc-precip-rain-fall",
          caption:
            lang === "te"
              ? "మేఘాల నుండి వర్షం కిందకు కురుస్తుంది"
              : lang === "hi"
                ? "बादलों से बारिश नीचे गिरती है"
                : "Rain falls downward from heavy clouds",
          triggerSentenceMatch: "falling|falls|raindrops|gravity|కురుస్తుంది|పడతాయి|गिरने|गिरता",
          highlightLabels:
            lang === "te"
              ? ["వర్షపు చుక్కలు", "గురుత్వాకర్షణ"]
              : lang === "hi"
                ? ["गिरती बूँदें", "वर्षण"]
                : ["Falling Raindrops", "Precipitation"],
          startSec: 57,
          endSec: 62,
        }),
        makeCue({
          id: `${topicId}-c4-3`,
          cueOrder: 3,
          visualFormat: "sequential-images",
          lang,
          visualDescription:
            lang === "te"
              ? "వర్షపు నీరు భూమి, చెట్లు, పొలాలపైకి చేరుతున్న దృశ్యం"
              : lang === "hi"
                ? "ज़मीन, पेड़ों और खेतों पर पहुँचता वर्षा का पानी"
                : "Rainwater landing across green hills, soil, trees, and houses on Earth",
          visualKey: "wc-precip-rain-ground",
          caption:
            lang === "te"
              ? "వర్షం నేలపై, చెట్లపై మరియు పొలాల్లో చేరుతుంది"
              : lang === "hi"
                ? "बारिश ज़मीन, पेड़ों और खेतों तक पहुँचती है"
                : "Rain reaches the ground, soil, and plants",
          triggerSentenceMatch: "ground|soil|plants|reaches|భూమి|నేలపై|చెట్లు|ज़मीन|पेड़ों|खेतों",
          highlightLabels:
            lang === "te"
              ? ["నేల & చెట్లు", "వర్షపు నీరు"]
              : lang === "hi"
                ? ["ज़मीन व पौधे", "वर्षा जल"]
                : ["Ground & Soil", "Fresh Rainwater"],
          startSec: 62,
          endSec: 67,
        }),
      ],
    },
    {
      id: `${topicId}-sc-5-collection`,
      sceneNumber: 5,
      sceneType: "real-life",
      conceptId: "wc-collection",
      conceptLabel:
        lang === "te" ? "దశ 4: నీటి సేకరణ (Collection)" : lang === "hi" ? "चरण 4: जल संग्रहण (Collection)" : "Stage 4: Collection",
      title:
        lang === "te"
          ? "దృశ్యం 5: నీటి సేకరణ — వాగుల నుండి సముద్రాల వరకు"
          : lang === "hi"
            ? "दृश्य 5: संग्रहण — झरनों से नदियों और सागर तक"
            : "Scene 5: Collection — Streams, Rivers & Oceans",
      explanation:
        lang === "te"
          ? "భూమిపై పడిన వర్షపు నీరు కొండల నుండి చిన్న వాగులుగా ప్రవహిస్తుంది. ఆ చిన్న వాగులన్నీ కలిసి పెద్ద నదులుగా మారతాయి. చివరకు నదులు ఆ నీటిని సరస్సులు, మహాసముద్రాలలోకి చేర్చుతాయి."
          : lang === "hi"
            ? "ज़मीन पर गिरा वर्षा जल ढलानों से छोटे झरनों और नालों में बहता है। ये छोटे जल-स्रोत मिलकर बड़ी नदियों का रूप लेते हैं। अंत में नदियाँ यह सारा पानी झीलों और महासागरों में पहुँचा देती हैं।"
            : "Rainwater running over hills flows into tiny mountain streams. Small streams meet and merge together into wide flowing rivers. Finally, rivers carry the water back into lakes and vast oceans.",
      narration:
        lang === "te"
          ? "వర్షపు నీరు ముందుగా చిన్న వాగులుగా ప్రవహిస్తుంది. వాగులన్నీ కలిసి పెద్ద నదులలోకి చేరుతాయి. నదులు ఈ నీటిని తిరిగి చెరువులు, సరస్సులు మరియు సముద్రాలలో సేకరిస్తాయి."
          : lang === "hi"
            ? "बारिश का पानी पहले छोटे झरनों में बहता है। ये झरने आगे जाकर बड़ी नदियों में मिल जाते हैं। अंततः नदियाँ झीलों और सागरों में यह पानी इकट्ठा कर देती हैं।"
            : "Rainwater flows down slopes into small streams. Streams gradually join together into wide rivers. Rivers carry the water back into lakes and deep oceans.",
      caption:
        lang === "te"
          ? "చిన్న వాగులు → పెద్ద నదులు → సరస్సులు & సముద్రాలు"
          : lang === "hi"
            ? "छोटे झरने → बड़ी नदियाँ → झीलें व महासागर"
            : "Small streams → Wide rivers → Lakes and oceans",
      realLifeExample:
        lang === "te"
          ? "వాన పడిన తర్వాత కొండ వాగులు గోదావరి, కృష్ణా వంటి నదుల్లో కలవడం."
          : lang === "hi"
            ? "पहाड़ी झरनों का पानी मैदानी नदियों से होकर समुद्र में मिलना।"
            : "Hillside streams feeding rivers that flow steadily toward lakes and seas.",
      keywords:
        lang === "te"
          ? ["సేకరణ", "వాగులు", "నదులు", "సముద్రాలు"]
          : lang === "hi"
            ? ["संग्रहण", "झरने", "नदियाँ", "सागर"]
            : ["Collection", "Streams", "Rivers", "Oceans"],
      visualFocus:
        lang === "te"
          ? "3 సమకాలీకరించబడిన సేకరణ దృశ్యాలు"
          : lang === "hi"
            ? "जल संग्रहण के 3 क्रमिक दृश्य"
            : "3 synchronized Collection visual transitions",
      startSec: 67,
      endSec: 82,
      animationPreset: "science-water-cycle",
      visualFormat: "map-timeline",
      formatBadge: formatVisualBadge("map-timeline", lang),
      visualDescription:
        lang === "te"
          ? "1) చిన్న వాగులు 2) వాగులు నదుల్లో కలవడం 3) సరస్సులు & సముద్రాలు"
          : lang === "hi"
            ? "1) छोटे झरने 2) नदियों में मिलन 3) झील व महासागर"
            : "1) Small streams, 2) Streams joining rivers, 3) Lakes and oceans",
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      bilingualHelper:
        lang !== "te" ? "Telugu term: నీటి సేకరణ (Neeti Sekarana)" : undefined,
      visualCues: [
        makeCue({
          id: `${topicId}-c5-1`,
          cueOrder: 1,
          visualFormat: "sequential-images",
          lang,
          visualDescription:
            lang === "te"
              ? "కొండ వాలుల నుండి ప్రవహిస్తున్న చిన్న వర్షపు వాగులు"
              : lang === "hi"
                ? "पहाड़ी ढलानों से बहते हुए छोटे जल झरने"
                : "Rainwater trickling down green slopes into sparkling small streams",
          visualKey: "wc-collect-streams",
          caption:
            lang === "te"
              ? "వర్షపు నీరు చిన్న వాగులుగా ప్రవహిస్తుంది"
              : lang === "hi"
                ? "बारिश का पानी छोटे झरनों में बहता है"
                : "Rainwater flows into small hillside streams",
          triggerSentenceMatch: "streams|slopes|trickling|small|వాగులు|వాగులుగా|झरनों|छोटे",
          highlightLabels:
            lang === "te"
              ? ["కొండ వాగులు", "ప్రవాహం"]
              : lang === "hi"
                ? ["पहाड़ी झरने", "बहाव"]
                : ["Small Streams", "Runoff Flow"],
          startSec: 67,
          endSec: 72,
        }),
        makeCue({
          id: `${topicId}-c5-2`,
          cueOrder: 2,
          visualFormat: "map-timeline",
          lang,
          visualDescription:
            lang === "te"
              ? "చిన్న వాగులన్నీ కలిసి వెడల్పైన నదులుగా మారుతున్న దృశ్యం"
              : lang === "hi"
                ? "छोटे झरनों का बड़ी नदियों में मिलने का नक्शा दृश्य"
                : "Multiple tributary streams joining together to swell a wide flowing river",
          visualKey: "wc-collect-rivers",
          caption:
            lang === "te"
              ? "వాగులు కలిసి పెద్ద నదులుగా ప్రవహిస్తాయి"
              : lang === "hi"
                ? "छोटे झरने मिलकर बड़ी नदियाँ बनते हैं"
                : "Streams join together into wide rivers",
          triggerSentenceMatch: "join|wide|river|rivers|నదులు|నదులలోకి|నదులుగా|नदियों|नदियाँ",
          highlightLabels:
            lang === "te"
              ? ["నదీ ప్రవాహం", "ఉపనదులు"]
              : lang === "hi"
                ? ["नदी संगम", "मुख्य नदी"]
                : ["Wide River", "Tributaries"],
          startSec: 72,
          endSec: 77,
        }),
        makeCue({
          id: `${topicId}-c5-3`,
          cueOrder: 3,
          visualFormat: "real-life-photo",
          lang,
          visualDescription:
            lang === "te"
              ? "నదుల నీరు పెద్ద సరస్సులు మరియు మహాసముద్రాలలో సేకరించబడటం"
              : lang === "hi"
                ? "झीलों और विशाल महासागरों में पानी का संग्रहण"
                : "Rivers emptying water into deep lakes and vast blue oceans",
          visualKey: "wc-collect-oceans",
          caption:
            lang === "te"
              ? "సరస్సులు మరియు సముద్రాలలో నీరు చేరుతుంది"
              : lang === "hi"
                ? "पानी झीलों और सागरों में इकट्ठा होता है"
                : "Water collects in lakes and deep oceans",
          triggerSentenceMatch: "lakes|oceans|collect|vast|deep|సరస్సులు|సముద్రాలలో|సముద్రాలు|झीलों|सागर|महासागर",
          highlightLabels:
            lang === "te"
              ? ["సరస్సులు", "మహాసముద్రాలు"]
              : lang === "hi"
                ? ["झील", "महासागर"]
                : ["Lakes", "Oceans"],
          startSec: 77,
          endSec: 82,
        }),
      ],
    },
    {
      id: `${topicId}-sc-6-complete`,
      sceneNumber: 6,
      sceneType: "application",
      conceptId: "wc-complete-cycle",
      conceptLabel:
        lang === "te" ? "పూర్తి జల చక్రం" : lang === "hi" ? "संपूर्ण जल चक्र" : "The Complete Water Cycle",
      title:
        lang === "te"
          ? "దృశ్యం 6: నిరంతర జల చక్రం (మొత్తం ప్రక్రియ)"
          : lang === "hi"
            ? "दृश्य 6: संपूर्ण जल चक्र — निरंतर प्रक्रिया"
            : "Scene 6: The Complete Water Cycle Loop",
      explanation:
        lang === "te"
          ? "ఇప్పుడు నాలుగు దశలను కలిపి చూడండి: బాష్పీభవనం నీటిని పైకి పంపుతుంది, సంక్షేపణం మేఘాలను తయారు చేస్తుంది, వర్షపాతం వర్షాన్ని కురిపిస్తుంది, సేకరణ నీటిని తిరిగి నదులు సముద్రాలకు చేరుస్తుంది — ఈ చక్రం ఎప్పటికీ ఆగదు!"
          : lang === "hi"
            ? "अब चारों चरण एक साथ देखें: वाष्पीकरण पानी ऊपर ले जाता है, संघनन बादल बनाता है, वर्षण बारिश लाता है, और संग्रहण पानी को फिर से धरती के स्रोतों में भर देता है — यह चक्र कभी नहीं रुकता!"
            : "Now see all four stages connected in one continuous loop: Evaporation lifts vapour, Condensation builds clouds, Precipitation drops rain, and Collection returns water to rivers and oceans — repeating endlessly!",
      narration:
        lang === "te"
          ? "బాష్పీభవనం, సంక్షేపణం, వర్షపాతం మరియు సేకరణ — ఈ నాలుగు దశలు కలిపి ఒక అద్భుతమైన నిరంతర జల చక్రంగా భూమిపై జీవాన్ని కాపాడుతున్నాయి."
          : lang === "hi"
            ? "वाष्पीकरण, संघनन, वर्षण और संग्रहण मिलकर एक अटूट जल चक्र बनाते हैं जो पृथ्वी पर जीवन को बनाए रखता है।"
            : "Evaporation, Condensation, Precipitation, and Collection form one continuous cycle that sustains all life on Earth.",
      caption:
        lang === "te"
          ? "పూర్తి జల చక్రం: బాష్పీభవనం → సంక్షేపణం → వర్షపాతం → సేకరణ"
          : lang === "hi"
            ? "संपूर्ण जल चक्र: वाष्पीकरण → संघनन → वर्षण → संग्रहण"
            : "Continuous Loop: Evaporation → Condensation → Precipitation → Collection",
      realLifeExample:
        lang === "te"
          ? "భూమిపై కోట్ల సంవత్సరాలుగా అదే నీరు ఈ చక్రం ద్వారా మళ్లీ మళ్లీ శుభ్రమవుతోంది."
          : lang === "hi"
            ? "पृथ्वी का वही पानी लाखों वर्षों से इसी चक्र द्वारा बार-बार घूमता और शुद्ध होता है।"
            : "Earth naturally recycles the exact same water supply over and over for millions of years.",
      keywords:
        lang === "te"
          ? ["బాష్పీభవనం", "సంక్షేపణం", "వర్షపాతం", "సేకరణ"]
          : lang === "hi"
            ? ["वाष्पीकरण", "संघनन", "वर्षण", "संग्रहण"]
            : ["Evaporation", "Condensation", "Precipitation", "Collection"],
      visualFocus: hasWebm
        ? lang === "te"
          ? "పూర్తి జల చక్రం వీడియో & యానిమేషన్"
          : lang === "hi"
            ? "संपूर्ण जल चक्र वीडियो व एनिमेशन"
            : "Complete Water Cycle Video & Unified Diagram"
        : lang === "te"
          ? "పూర్తి జల చక్రం యానిమేషన్"
          : lang === "hi"
            ? "संपूर्ण जल चक्र एनिमेशन"
            : "Unified Animated Water Cycle Loop",
      startSec: 82,
      endSec: 94,
      animationPreset: "science-water-cycle",
      visualFormat: hasWebm ? "educational-video" : "animated-demo",
      formatBadge: formatVisualBadge(hasWebm ? "educational-video" : "animated-demo", lang),
      visualDescription:
        lang === "te"
          ? "మొత్తం నాలుగు దశలను చూపే ఏకీకృత జల చక్ర దృశ్యం"
          : lang === "hi"
            ? "सभी चार चरणों को जोड़ता हुआ संपूर्ण जल चक्र दृश्य"
            : "Unified 4-stage Water Cycle motion view connecting sky, land, and water",
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      visualCues: [
        makeCue({
          id: `${topicId}-c6-1`,
          cueOrder: 1,
          visualFormat: hasWebm ? "educational-video" : "animated-demo",
          lang,
          visualDescription: hasWebm
            ? lang === "te"
              ? "జల చక్రం యొక్క నాలుగు దశలను చూపే విద్యా వీడియో"
              : lang === "hi"
                ? "जल चक्र के चारों चरणों का शैक्षिक वीडियो"
                : "Verified educational video clip demonstrating all four Water Cycle stages"
            : lang === "te"
              ? "జల చక్రం యొక్క నాలుగు దశలను చూపే పూర్తి యానిమేషన్"
              : lang === "hi"
                ? "जल चक्र के चारों चरणों का संपूर्ण एनिमेशन"
                : "Complete animated diagram showing all four stages connected smoothly",
          visualKey: "wc-full-cycle",
          caption:
            lang === "te"
              ? "నాలుగు దశల సమన్వయ జల చక్రం"
              : lang === "hi"
                ? "चारों चरणों का एकीकृत जल चक्र"
                : "All four Water Cycle stages working continuously",
          triggerSentenceMatch: "four|continuous|loop|evaporation|నాలుగు|నిరంతర|चारों|निरंतर",
          highlightLabels:
            lang === "te"
              ? ["బాష్పీభవనం", "సంక్షేపణం", "వర్షపాతం", "సేకరణ"]
              : lang === "hi"
                ? ["वाष्पीकरण", "संघनन", "वर्षण", "संग्रहण"]
                : ["Evaporation", "Condensation", "Precipitation", "Collection"],
          startSec: 82,
          endSec: 94,
          assetRef: realVideoUrl,
        }),
      ],
    },
    {
      id: `${topicId}-sc-7-check`,
      sceneNumber: 7,
      sceneType: "check",
      conceptId: "wc-understanding-check",
      conceptLabel:
        lang === "te" ? "అవగాహన పరీక్ష" : lang === "hi" ? "समझ की जाँच" : "Understanding Check",
      title:
        lang === "te"
          ? "దృశ్యం 7: జల చక్రం — మీ అవగాహన పరీక్ష"
          : lang === "hi"
            ? "दृश्य 7: जल चक्र — अभ्यास प्रश्न"
            : "Scene 7: Interactive Understanding Check",
      explanation:
        lang === "te"
          ? "ఇప్పుడు మనం నేర్చుకున్న దృశ్యాలను గుర్తు చేసుకోండి! కింది చిత్రంలో బాష్పీభవనం, సంక్షేపణం మరియు వర్షపాతాన్ని గుర్తించి సమాధానం ఎంచుకోండి."
          : lang === "hi"
            ? "आइए अब जाँचें कि हमने क्या सीखा! नीचे दिए चित्र में वाष्पीकरण, संघनन और वर्षण को पहचानकर सही उत्तर चुनें।"
            : "Let us check your understanding! Look at the Water Cycle stage diagram and identify where Evaporation, Condensation, and Precipitation take place.",
      narration:
        lang === "te"
          ? "ఇప్పుడు ఒక చిన్న ప్రశ్నకు సమాధానం చెప్పండి: ఎండ వేడికి నది నీరు ఆవిరిగా మారి పైకి లేచే ప్రక్రియ ఏమిటి?"
          : lang === "hi"
            ? "अब एक छोटे प्रश्न का उत्तर दें: सूरज की गर्मी से नदी का पानी भाप बनकर ऊपर उठने की प्रक्रिया क्या कहलाती है?"
            : "Let us check your understanding with a quick question about how the Sun begins the Water Cycle.",
      caption:
        lang === "te"
          ? "దశలను గుర్తించి సమాధానం ఎంచుకోండి"
          : lang === "hi"
            ? "जल चक्र के चरण पहचानकर उत्तर चुनें"
            : "Identify Evaporation, Condensation, and Precipitation to complete the lesson",
      realLifeExample:
        lang === "te"
          ? "రోజువారీ వాతావరణ మార్పులను ఈ మూడు దశలతో గుర్తించవచ్చు."
          : lang === "hi"
            ? "दैनिक मौसम में भाप, बादल और बारिश को इन चरणों से पहचानना।"
            : "Spotting sunny evaporation, cloudy condensation, and rainy precipitation outdoors.",
      keywords:
        lang === "te"
          ? ["బాష్పీభవనం", "సంక్షేపణం", "వర్షపాతం"]
          : lang === "hi"
            ? ["वाष्पीकरण", "संघनन", "वर्षण"]
            : ["Evaporation", "Condensation", "Precipitation"],
      visualFocus:
        lang === "te"
          ? "ఇంటరాక్టివ్ దశల గుర్తింపు"
          : lang === "hi"
            ? "इंटरैक्टिव चरण पहचान"
            : "Interactive stage identification quiz",
      startSec: 94,
      endSec: 108,
      animationPreset: "science-water-cycle",
      visualFormat: "interactive-diagram",
      formatBadge: formatVisualBadge("interactive-diagram", lang),
      visualDescription:
        lang === "te"
          ? "బాష్పీభవనం, సంక్షేపణం, వర్షపాత దశలను గుర్తించే ఇంటరాక్టివ్ చిత్రం"
          : lang === "hi"
            ? "वाष्पीकरण, संघनन और वर्षण पहचानने वाला इंटरैक्टिव आरेख"
            : "Interactive Water Cycle stage diagram prompting students to identify each phase",
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      visualCues: [
        makeCue({
          id: `${topicId}-c7-1`,
          cueOrder: 1,
          visualFormat: "interactive-diagram",
          lang,
          visualDescription:
            lang === "te"
              ? "బాష్పీభవనం, సంక్షేపణం, వర్షపాత గుర్తులు చూపే ఇంటరాక్టివ్ పటం"
              : lang === "hi"
                ? "वाष्पीकरण, संघनन व वर्षण के बिंदुओं वाला इंटरैक्टिव आरेख"
                : "Interactive Water Cycle quiz view highlighting heating, cloud condensation, and rainfall",
          visualKey: "wc-quiz-check",
          caption:
            lang === "te"
              ? "బాష్పీభవనం, సంక్షేపణం & వర్షపాతం గుర్తించండి"
              : lang === "hi"
                ? "वाष्पीकरण, संघनन व वर्षण की पहचान करें"
                : "Identify Evaporation, Condensation, and Precipitation",
          triggerSentenceMatch: "identify|check|question|ఎంచుకోండి|ప్రశ్న|पहचान|प्रश्न",
          highlightLabels:
            lang === "te"
              ? ["బాష్పీభవనం", "సంక్షేపణం", "వర్షపాతం"]
              : lang === "hi"
                ? ["वाष्पीकरण", "संघनन", "वर्षण"]
                : ["Evaporation", "Condensation", "Precipitation"],
          startSec: 94,
          endSec: 108,
        }),
      ],
      quickCheck,
    },
  ];
}

export interface SceneVisualDebugEvent {
  lessonId: string;
  topicId?: string;
  sceneId: string;
  sceneIndex: number;
  assetId: string;
  assetType: VisualFormatType;
  narrationTimestamp?: number;
  transitionEvent:
    | "lesson-init"
    | "scene-render"
    | "scene-switch"
    | "cue-transition"
    | "playback-start"
    | "playback-pause"
    | "replay"
    | "asset-retry"
    | "asset-fallback"
    | "asset-error";
  detail?: string;
}

/**
 * Emits structured development-mode telemetry so engineers can trace scene-to-asset
 * transitions without polluting production consoles.
 */
export function logSceneVisualDebug(event: SceneVisualDebugEvent): void {
  if (typeof process !== "undefined" && process.env?.NODE_ENV === "production") {
    return;
  }
  console.debug("[EduSphere VisualDebug]", {
    lessonId: event.lessonId,
    topicId: event.topicId ?? event.lessonId,
    sceneId: event.sceneId,
    sceneIndex: event.sceneIndex,
    assetId: event.assetId,
    assetType: event.assetType,
    narrationTimestamp: Number((event.narrationTimestamp ?? 0).toFixed(2)),
    transitionEvent: event.transitionEvent,
    ...(event.detail ? { detail: event.detail } : {}),
  });
}

export interface SceneValidationIssue {
  sceneId: string;
  sceneIndex: number;
  code:
    | "empty-scenes"
    | "duplicate-scene-id"
    | "missing-cues"
    | "duplicate-consecutive-asset"
    | "missing-narrative-text"
    | "language-script-mismatch"
    | "invalid-video-asset";
  message: string;
}

export interface SceneValidationResult {
  valid: boolean;
  issues: SceneValidationIssue[];
  distinctSceneCount: number;
  distinctAssetCount: number;
}

/**
 * Validates that every generated scene owns distinct, subject/language-appropriate,
 * playable visual assets and never repeats the previous scene's asset blindly.
 */
export function validateSceneVisualAssets(
  scenes: VideoSceneItem[],
  context: {
    topicId?: string;
    classGrade: ClassGrade;
    lang: TeachingLanguage;
  },
): SceneValidationResult {
  const issues: SceneValidationIssue[] = [];
  if (!scenes || scenes.length === 0) {
    return {
      valid: false,
      issues: [
        {
          sceneId: "none",
          sceneIndex: -1,
          code: "empty-scenes",
          message: "No teaching scenes were generated for this lesson.",
        },
      ],
      distinctSceneCount: 0,
      distinctAssetCount: 0,
    };
  }

  const seenSceneIds = new Set<string>();
  const assetSet = new Set<string>();
  let prevPrimaryKey = "";

  scenes.forEach((scene, idx) => {
    if (seenSceneIds.has(scene.id)) {
      issues.push({
        sceneId: scene.id,
        sceneIndex: idx,
        code: "duplicate-scene-id",
        message: `Scene ID "${scene.id}" is duplicated.`,
      });
    }
    seenSceneIds.add(scene.id);

    if (!scene.explanation?.trim() || !scene.narration?.trim() || !scene.caption?.trim()) {
      issues.push({
        sceneId: scene.id,
        sceneIndex: idx,
        code: "missing-narrative-text",
        message: `Scene ${idx + 1} is missing explanation, narration, or caption text.`,
      });
    }

    const cues = scene.visualCues ?? [];
    if (cues.length === 0) {
      issues.push({
        sceneId: scene.id,
        sceneIndex: idx,
        code: "missing-cues",
        message: `Scene ${idx + 1} (${scene.title}) has no visual cues.`,
      });
    } else {
      const primaryKey = cues[0].visualKey;
      if (idx > 0 && primaryKey === prevPrimaryKey) {
        issues.push({
          sceneId: scene.id,
          sceneIndex: idx,
          code: "duplicate-consecutive-asset",
          message: `Scene ${idx + 1} reuses visualKey "${primaryKey}" from the previous scene.`,
        });
      }
      prevPrimaryKey = primaryKey;

      for (const cue of cues) {
        assetSet.add(cue.visualKey);
        if (cue.visualFormat === "educational-video") {
          const ref = cue.assetRef ?? "";
          if (!ref || (!ref.endsWith(".webm") && !ref.endsWith(".mp4"))) {
            issues.push({
              sceneId: scene.id,
              sceneIndex: idx,
              code: "invalid-video-asset",
              message: `Video cue "${cue.id}" is marked educational-video without a valid video stream URL.`,
            });
          }
        }
      }
    }

    if (context.lang === "te") {
      const sample = `${scene.title} ${scene.explanation} ${scene.caption}`;
      const hasTelugu = /[\u0C00-\u0C7F]/.test(sample);
      if (!hasTelugu) {
        issues.push({
          sceneId: scene.id,
          sceneIndex: idx,
          code: "language-script-mismatch",
          message: `Scene ${idx + 1} lacks Telugu script while teaching language is Telugu.`,
        });
      }
    }
  });

  return {
    valid: issues.length === 0,
    issues,
    distinctSceneCount: seenSceneIds.size,
    distinctAssetCount: assetSet.size,
  };
}

/**
 * Dedicated 7-scene visual progression for Fractions topics:
 * 1. Whole to Fractions (Overview)
 * 2. Equal Parts vs Unequal Parts
 * 3. Numerator (Selected / Shaded Parts)
 * 4. Denominator (Total Equal Parts)
 * 5. Equivalent Fractions (1/2 = 2/4 = 4/8)
 * 6. Practical Everyday Fractions (Rotis, Pizza, Water Jug)
 * 7. Interactive Understanding Check
 */
export function buildFractionsDynamicScenes(params: {
  topicId: string;
  classGrade: ClassGrade;
  lang: TeachingLanguage;
  realVideoUrl?: string;
}): VideoSceneItem[] {
  const { topicId, classGrade, lang, realVideoUrl } = params;
  const band = getGradeVisualBand(classGrade);
  const profile = getVisualComplexityProfile(band, lang);

  const T = {
    s1Title:
      lang === "te"
        ? "దృశ్యం 1: పూర్ణాంకం నుండి భిన్నాలు"
        : lang === "hi"
          ? "दृश्य 1: पूर्ण से भिन्न की ओर"
          : "Scene 1: From a Whole to Fractions",
    s1Concept:
      lang === "te" ? "భిన్నం పరిచయం" : lang === "hi" ? "भिन्न परिचय" : "Fraction Introduction",
    s1Expl:
      lang === "te"
        ? "ఒక పూర్తి వస్తువును లేదా సమూహాన్ని సమాన భాగాలుగా విభజించినప్పుడు వచ్చే ప్రతి భాగమే భిన్నం."
        : lang === "hi"
          ? "जब किसी पूरी वस्तु को बराबर भागों में बाँटा जाता है, तो प्रत्येक भाग भिन्न कहलाता है।"
          : "When a complete whole is divided into fair equal shares, we describe any portion of it using a fraction.",
    s1Narr:
      lang === "te"
        ? "ఒక పూర్తి ఆపిల్ లేదా రొట్టెను అందరికీ సమానంగా పంచాలని అనుకుందాం. ఇలా పూర్తి వస్తువులోని సమాన భాగాన్ని చూపించడానికి మనం భిన్నాలను వాడతాము."
        : lang === "hi"
          ? "मान लीजिए हमें एक पूरी रोटी या सेब बराबर बाँटना है। किसी पूरे के हिस्से को दर्शाने के लिए भिन्न का उपयोग होता है।"
          : "Imagine sharing one whole roti or fruit fairly among friends. Fractions help us write exact parts of a whole.",

    s2Title:
      lang === "te"
        ? "దృశ్యం 2: సమాన భాగాలు ముఖ్యం"
        : lang === "hi"
          ? "दृश्य 2: बराबर भागों का महत्व"
          : "Scene 2: Equal Parts Make a Valid Fraction",
    s2Concept:
      lang === "te" ? "సమాన భాగాలు" : lang === "hi" ? "समान भाग" : "Equal Parts Rule",
    s2Expl:
      lang === "te"
        ? "భిన్నంగా చెప్పాలంటే అన్ని భాగాలు తప్పనిసరిగా ఒకే పరిమాణంలో సమానంగా ఉండాలి; అసమాన ముక్కలు భిన్నం కావు."
        : lang === "hi"
          ? "भिन्न तभी सही होती है जब सभी टुकड़े बिल्कुल बराबर हों; असमान टुकड़े भिन्न नहीं होते।"
          : "Every piece in a fraction model must have identical size and area. Unequal cuts cannot be written as equal unit fractions.",
    s2Narr:
      lang === "te"
        ? "ఈ రెండు చిత్రాలను చూడండి. ఎడమ వైపున ఉన్న వృత్తంలో అన్ని భాగాలు సమానంగా ఉన్నాయి. కానీ కుడి వైపున ఉన్న ముక్కలు అసమానంగా ఉన్నాయి కాబట్టి అది సరియైన భిన్న విభజన కాదు."
        : lang === "hi"
          ? "इन दोनों आकृतियों को देखें। बाईं ओर के हिस्से बराबर हैं, लेकिन दाईं ओर के टुकड़े छोटे-बड़े हैं इसलिए वे समान भिन्न नहीं हैं।"
          : "Compare these two shapes: on the left, all four quarters have equal area. On the right, one slice is huge and another is tiny—only equal parts form a fraction!",

    s3Title:
      lang === "te"
        ? "దృశ్యం 3: లవం (Numerator)"
        : lang === "hi"
          ? "दृश्य 3: अंश (Numerator)"
          : "Scene 3: Numerator — The Parts We Count",
    s3Concept:
      lang === "te" ? "లవం (పై సంఖ్య)" : lang === "hi" ? "अंश (ऊपरी संख्या)" : "Numerator (Top Number)",
    s3Expl:
      lang === "te"
        ? "భిన్నంలో గీత పైన ఉండే సంఖ్యను 'లవం' అంటారు. ఇది మొత్తం సమాన భాగాలలో మనం తీసుకున్న లేదా రంగు వేసిన భాగాల సంఖ్యను సూచిస్తుంది."
        : lang === "hi"
          ? "भिन्न रेखा के ऊपर लिखी संख्या को 'अंश' कहते हैं। यह चुने या रंगे हुए भागों की संख्या बताती है।"
          : "The top number above the fraction bar is the Numerator. It counts how many equal parts are shaded, eaten, or selected.",
    s3Narr:
      lang === "te"
        ? "ఇప్పుడు 3/4 భిన్నంలో పైన ఉన్న సంఖ్య 3 ను గమనించండి. దీన్నే లవం అంటారు. అంటే 4 సమాన ముక్కలలో మనం 3 ముక్కలను తీసుకున్నాము."
        : lang === "hi"
          ? "3/4 में ऊपर लिखा अंक 3 अंश कहलाता है। यह दिखाता है कि 4 बराबर भागों में से 3 भाग लिए गए हैं।"
          : "Look at the top number 3 in 3/4—the numerator is glowing at the top because it counts the 3 shaded slices out of 4.",

    s4Title:
      lang === "te"
        ? "దృశ్యం 4: హారం (Denominator)"
        : lang === "hi"
          ? "दृश्य 4: हर (Denominator)"
          : "Scene 4: Denominator — Total Equal Parts",
    s4Concept:
      lang === "te" ? "హారం (క్రింది సంఖ్య)" : lang === "hi" ? "हर (निचली संख्या)" : "Denominator (Bottom Number)",
    s4Expl:
      lang === "te"
        ? "భిన్నంలో గీత క్రింద ఉండే సంఖ్యను 'హారం' అంటారు. ఇది ఒక పూర్తి వస్తువును ఎన్ని సమాన భాగాలుగా కత్తిరించామో తెలియజేస్తుంది."
        : lang === "hi"
          ? "भिन्न रेखा के नीचे की संख्या 'हर' होती है। यह बताती है कि पूरे को कुल कितने बराबर भागों में बाँटा गया है।"
          : "The bottom number below the fraction bar is the Denominator. It tells how many equal slices make one complete whole.",
    s4Narr:
      lang === "te"
        ? "క్రింద ఉన్న సంఖ్య 4 ను హారం అంటారు. ఒక పూర్తి వస్తువు మొత్తం 4 సమాన భాగాలుగా విభజించబడిందని హారం తెలియజేస్తుంది."
        : lang === "hi"
          ? "नीचे लिखी संख्या 4 हर है। यह दर्शाती है कि पूरी वस्तु को कुल 4 बराबर टुकड़ों में बाँटा गया है।"
          : "Look below the bar at 4—the denominator names the total equal pieces in the whole, whether shaded or unshaded.",

    s5Title:
      lang === "te"
        ? "దృశ్యం 5: సమాన భిన్నాలు (Equivalent Fractions)"
        : lang === "hi"
          ? "दृश्य 5: समतुल्य भिन्न (Equivalent Fractions)"
          : "Scene 5: Equivalent Fractions — Same Value, Different Cuts",
    s5Concept:
      lang === "te" ? "సమాన భిన్నాలు" : lang === "hi" ? "समतुल्य भिन्न" : "Equivalent Fractions",
    s5Expl:
      lang === "te"
        ? "లవం మరియు హారం రెండింటినీ ఒకే సంఖ్యతో గుణిస్తే సమాన భిన్నాలు ఏర్పడతాయి: 1/2 = 2/4 = 4/8. ఆక్రమిత భాగం మారదు."
        : lang === "hi"
          ? "अंश और हर दोनों को एक ही संख्या से गुणा करने पर समतुल्य भिन्न बनती है: 1/2 = 2/4 = 4/8।"
          : "Multiplying numerator and denominator by the same number splits slices finer without changing the total shaded amount: 1/2 = 2/4 = 4/8.",
    s5Narr:
      lang === "te"
        ? "ఈ మూడు పట్టీలను పక్కపక్కనే చూడండి: 1/2, 2/4 మరియు 4/8 మూడూ సరిగ్గా సగం భాగాన్నే చూపిస్తున్నాయి. వీటిని సమాన భిన్నాలు అంటారు."
        : lang === "hi"
          ? "इन तीनों पट्टियों की तुलना करें: 1/2, 2/4 और 4/8 ठीक बराबर हिस्सा घेरती हैं। इन्हें समतुल्य भिन्न कहते हैं।"
          : "Line up the fraction bars side by side: 1/2, 2/4, and 4/8 cover the exact same half of the bar—they are equivalent fractions!",

    s6Title:
      lang === "te"
        ? "దృశ్యం 6: నిజ జీవిత ఉదాహరణలు"
        : lang === "hi"
          ? "दृश्य 6: दैनिक जीवन के उदाहरण"
          : "Scene 6: Fractions in Everyday Life",
    s6Concept:
      lang === "te" ? "రోజువారీ ఉదాహరణలు" : lang === "hi" ? "व्यावहारिक उदाहरण" : "Practical Real-Life Examples",
    s6Expl:
      lang === "te"
        ? "3 జొన్న రొట్టెలను 4 గురు స్నేహితులకు పంచడం (3/4), గడియారంలో 15 నిమిషాలు (1/4 గంట) మరియు నీటి జాడీ కొలతలు భిన్నాలకు చక్కని ఉదాహరణలు."
        : lang === "hi"
          ? "4 मित्रों में 3 रोटियाँ बाँटना (3/4), घड़ी में चौथाई घंटा (1/4), और मापक गिलास में आधा लीटर पानी भिन्न के व्यावहारिक उदाहरण हैं।"
          : "Sharing 3 jowar rotis among 4 friends (3/4 each), a quarter hour on a clock (15/60 = 1/4), and measuring 3/4 cup of water all use fractions daily.",
    s6Narr:
      lang === "te"
        ? "ఇంట్లో రొట్టెలు పంచుకునేటప్పుడు 3/4 భాగం, గడియారంలో పావుగంట 1/4 భాగంగా మన నిత్య జీవితంలో భిన్నాలను రోజూ చూస్తుంటాము."
        : lang === "hi"
          ? "रसोई में रोटी बाँटते समय 3/4 भाग और घड़ी में 15 मिनट यानी 1/4 घंटा—हर जगह भिन्न काम आती है।"
          : "From sharing jowar rotis at lunch (3/4) to reading a quarter past the hour on a clock (1/4), fractions are everywhere in daily life.",

    s7Title:
      lang === "te"
        ? "దృశ్యం 7: త్వరిత అవగాహన పరీక్ష"
        : lang === "hi"
          ? "दृश्य 7: समझ की जाँच"
          : "Scene 7: Quick Understanding Check",
    s7Concept:
      lang === "te" ? "అవగాహన పరీక్ష" : lang === "hi" ? "अभ्यास प्रश्न" : "Fraction Check",
  };

  const quickCheck: QuickCheckPrompt =
    lang === "te"
      ? {
          question: "ఒక పిజ్జాను 8 సమాన ముక్కలుగా కోసి, 5 ముక్కలు తింటే తిన్న భాగం భిన్నం ఏమిటి?",
          options: ["5/8 (లవం 5, హారం 8)", "8/5", "3/5", "1/8"],
          correctIndex: 0,
          explanation: "మొత్తం సమాన భాగాలు (హారం) = 8, తిన్న భాగాలు (లవం) = 5 కాబట్టి సరియైన భిన్నం 5/8.",
          adaptiveSupport: {
            misconceptionNote: "లవం మరియు హారం స్థానాలు తారుమారు కావడం సాధారణ పొరపాటు.",
            alternateSimpleExplanation: "మొత్తం 8 ముక్కలు గీత క్రింద (హారం) ఉంటాయి; మనం తిన్న 5 ముక్కలు పైన (లవం) ఉంటాయి.",
            alternateExample: "4 రొట్టె ముక్కలలో 3 తింటే = 3/4.",
            gentlerCheckQuestion: "2 సమాన ముక్కలలో 1 తీసుకుంటే ఏ భిన్నం వస్తుంది?",
            gentlerOptions: ["1/2", "2/1", "1/4"],
            gentlerCorrectIndex: 0,
            correctPraise: "అద్భుతం! లవం మరియు హారం రెండింటినీ సరిగ్గా గుర్తించారు.",
            challengePrompt: "2/4 కు సమాన భిన్నం ఏది?",
          },
        }
      : lang === "hi"
        ? {
            question: "यदि एक पिज़्ज़ा के 8 बराबर टुकड़ों में से 5 टुकड़े खा लिए गए, तो खाए गए भाग की भिन्न क्या है?",
            options: ["5/8 (अंश 5, हर 8)", "8/5", "3/5", "1/8"],
            correctIndex: 0,
            explanation: "कुल बराबर भाग (हर) = 8 और खाए गए भाग (अंश) = 5, इसलिए सही भिन्न 5/8 है।",
            adaptiveSupport: {
              misconceptionNote: "अंश और हर को उल्टा लिख देना आम भ्रम है।",
              alternateSimpleExplanation: "कुल 8 टुकड़े नीचे (हर) और चुने हुए 5 टुकड़े ऊपर (अंश) लिखे जाते हैं।",
              alternateExample: "4 बराबर भागों में से 3 लेने पर 3/4 बनता है।",
              gentlerCheckQuestion: "2 बराबर भागों में से 1 भाग की भिन्न क्या होगी?",
              gentlerOptions: ["1/2", "2/1", "1/4"],
              gentlerCorrectIndex: 0,
              correctPraise: "शाबाश! आपने अंश और हर दोनों को बिल्कुल सही पहचाना।",
              challengePrompt: "1/2 के बराबर समतुल्य भिन्न बताइए।",
            },
          }
        : {
            question: "If a chapati is cut into 8 equal slices and you eat 5 slices, which fraction did you eat?",
            options: ["5/8 (Numerator 5, Denominator 8)", "8/5", "3/5", "1/8"],
            correctIndex: 0,
            explanation: "Total equal parts = 8 (Denominator, bottom) and eaten parts = 5 (Numerator, top), giving 5/8.",
            adaptiveSupport: {
              misconceptionNote: "Mixing up numerator (top) and denominator (bottom) reverses the fraction.",
              alternateSimpleExplanation: "Count total equal pieces first for the bottom (8), then count the eaten pieces for the top (5).",
              alternateExample: "Eating 3 out of 4 equal pieces of a roti equals 3/4.",
              gentlerCheckQuestion: "Taking 1 out of 2 equal halves gives which fraction?",
              gentlerOptions: ["1/2", "2/1", "1/4"],
              gentlerCorrectIndex: 0,
              correctPraise: "Spot on! You placed parts counted in the numerator and total equal parts in the denominator.",
              challengePrompt: "Can you name an equivalent fraction for 1/2?",
            },
          };

  const scenes: VideoSceneItem[] = [
    {
      id: `${topicId}-frac-s1-whole`,
      sceneNumber: 1,
      sceneType: "intro",
      conceptId: "frac-whole-intro",
      conceptLabel: T.s1Concept,
      title: T.s1Title,
      explanation: T.s1Expl,
      narration: T.s1Narr,
      caption: T.s1Concept,
      realLifeExample: T.s6Expl,
      keywords: ["Whole", "Part", "Fraction", "Share"],
      visualFocus: "frac-intro-whole",
      startSec: 0,
      endSec: 12,
      animationPreset: "math-fractions",
      visualFormat: "animated-demo",
      formatBadge: formatVisualBadge("animated-demo", lang),
      visualDescription: T.s1Title,
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      visualCues: [
        makeCue({
          id: `${topicId}-frac-c1-1`,
          cueOrder: 1,
          visualFormat: "animated-demo",
          lang,
          visualDescription: T.s1Expl,
          visualKey: "frac-intro-whole",
          caption: T.s1Concept,
          triggerSentenceMatch: "whole|rotis|apple|పూర్తి|రోటీ|रौटी",
          highlightLabels: ["1 Whole", "Equal Share"],
          startSec: 0,
          endSec: 12,
        }),
      ],
    },
    {
      id: `${topicId}-frac-s2-equal`,
      sceneNumber: 2,
      sceneType: "concept",
      conceptId: "frac-equal-parts",
      conceptLabel: T.s2Concept,
      title: T.s2Title,
      explanation: T.s2Expl,
      narration: T.s2Narr,
      caption: T.s2Concept,
      realLifeExample: T.s2Expl,
      keywords: ["Equal Parts", "Fair Share", "Same Size"],
      visualFocus: "frac-equal-parts",
      startSec: 12,
      endSec: 26,
      animationPreset: "math-fractions",
      visualFormat: "interactive-diagram",
      formatBadge: formatVisualBadge("interactive-diagram", lang),
      visualDescription: T.s2Title,
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      visualCues: [
        makeCue({
          id: `${topicId}-frac-c2-1`,
          cueOrder: 1,
          visualFormat: "interactive-diagram",
          lang,
          visualDescription: T.s2Expl,
          visualKey: "frac-equal-parts",
          caption: T.s2Concept,
          triggerSentenceMatch: "equal|unequal|identical|సమాన|बराबर",
          highlightLabels: ["Equal Cuts ✓", "Unequal Cuts ✗"],
          startSec: 12,
          endSec: 26,
        }),
      ],
    },
    {
      id: `${topicId}-frac-s3-numerator`,
      sceneNumber: 3,
      sceneType: "mechanism",
      conceptId: "frac-numerator",
      conceptLabel: T.s3Concept,
      title: T.s3Title,
      explanation: T.s3Expl,
      narration: T.s3Narr,
      caption: T.s3Concept,
      realLifeExample: T.s3Expl,
      keywords: ["Numerator", "Top Number", "Shaded Parts"],
      visualFocus: "frac-numerator",
      startSec: 26,
      endSec: 40,
      animationPreset: "math-fractions",
      visualFormat: "animated-demo",
      formatBadge: formatVisualBadge("animated-demo", lang),
      visualDescription: T.s3Title,
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      visualCues: [
        makeCue({
          id: `${topicId}-frac-c3-1`,
          cueOrder: 1,
          visualFormat: "animated-demo",
          lang,
          visualDescription: T.s3Expl,
          visualKey: "frac-numerator",
          caption: T.s3Concept,
          triggerSentenceMatch: "numerator|top|shaded|count|లవం|अंश",
          highlightLabels: ["Numerator (3)", "Shaded Count"],
          startSec: 26,
          endSec: 40,
        }),
      ],
    },
    {
      id: `${topicId}-frac-s4-denominator`,
      sceneNumber: 4,
      sceneType: "mechanism",
      conceptId: "frac-denominator",
      conceptLabel: T.s4Concept,
      title: T.s4Title,
      explanation: T.s4Expl,
      narration: T.s4Narr,
      caption: T.s4Concept,
      realLifeExample: T.s4Expl,
      keywords: ["Denominator", "Bottom Number", "Total Parts"],
      visualFocus: "frac-denominator",
      startSec: 40,
      endSec: 54,
      animationPreset: "math-fractions",
      visualFormat: "animated-demo",
      formatBadge: formatVisualBadge("animated-demo", lang),
      visualDescription: T.s4Title,
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      visualCues: [
        makeCue({
          id: `${topicId}-frac-c4-1`,
          cueOrder: 1,
          visualFormat: "animated-demo",
          lang,
          visualDescription: T.s4Expl,
          visualKey: "frac-denominator",
          caption: T.s4Concept,
          triggerSentenceMatch: "denominator|bottom|total|హారం|हर",
          highlightLabels: ["Denominator (4)", "All Equal Parts"],
          startSec: 40,
          endSec: 54,
        }),
      ],
    },
    {
      id: `${topicId}-frac-s5-equivalent`,
      sceneNumber: 5,
      sceneType: "application",
      conceptId: "frac-equivalent",
      conceptLabel: T.s5Concept,
      title: T.s5Title,
      explanation: T.s5Expl,
      narration: T.s5Narr,
      caption: T.s5Concept,
      realLifeExample: T.s5Expl,
      keywords: ["Equivalent", "1/2 = 2/4 = 4/8", "Fraction Bar"],
      visualFocus: "frac-equivalent",
      startSec: 54,
      endSec: 70,
      animationPreset: "math-fractions",
      visualFormat: "interactive-diagram",
      formatBadge: formatVisualBadge("interactive-diagram", lang),
      visualDescription: T.s5Title,
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      visualCues: [
        makeCue({
          id: `${topicId}-frac-c5-1`,
          cueOrder: 1,
          visualFormat: "interactive-diagram",
          lang,
          visualDescription: T.s5Expl,
          visualKey: "frac-equivalent",
          caption: T.s5Concept,
          triggerSentenceMatch: "equivalent|1/2|2/4|4/8|సమాన భిన్న|समतुल्य",
          highlightLabels: ["1/2", "2/4", "4/8"],
          startSec: 54,
          endSec: 70,
        }),
      ],
    },
    {
      id: `${topicId}-frac-s6-reallife`,
      sceneNumber: 6,
      sceneType: "real-life",
      conceptId: "frac-real-life",
      conceptLabel: T.s6Concept,
      title: T.s6Title,
      explanation: T.s6Expl,
      narration: T.s6Narr,
      caption: T.s6Concept,
      realLifeExample: T.s6Expl,
      keywords: ["Jowar Roti", "Quarter Hour", "Water Jug"],
      visualFocus: "frac-real-life",
      startSec: 70,
      endSec: 84,
      animationPreset: "math-fractions",
      visualFormat: realVideoUrl ? "educational-video" : "real-life-photo",
      formatBadge: formatVisualBadge(
        realVideoUrl ? "educational-video" : "real-life-photo",
        lang,
      ),
      visualDescription: T.s6Title,
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      visualCues: [
        makeCue({
          id: `${topicId}-frac-c6-1`,
          cueOrder: 1,
          visualFormat: "real-life-photo",
          lang,
          visualDescription: T.s6Expl,
          visualKey: "frac-real-life",
          caption: T.s6Concept,
          triggerSentenceMatch: "roti|clock|quarter|daily|రొట్టె|गिलास",
          highlightLabels: ["3/4 Roti Share", "1/4 Clock Hour"],
          startSec: 70,
          endSec: 84,
        }),
      ],
    },
    {
      id: `${topicId}-frac-s7-check`,
      sceneNumber: 7,
      sceneType: "check",
      conceptId: "frac-check",
      conceptLabel: T.s7Concept,
      title: T.s7Title,
      explanation: quickCheck.question,
      narration: quickCheck.question,
      caption: quickCheck.question,
      realLifeExample: quickCheck.explanation,
      keywords: ["5/8", "Numerator", "Denominator"],
      visualFocus: "frac-check",
      startSec: 84,
      endSec: 96,
      animationPreset: "math-fractions",
      visualFormat: "interactive-diagram",
      formatBadge: formatVisualBadge("interactive-diagram", lang),
      visualDescription: T.s7Title,
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      visualCues: [
        makeCue({
          id: `${topicId}-frac-c7-1`,
          cueOrder: 1,
          visualFormat: "interactive-diagram",
          lang,
          visualDescription: quickCheck.question,
          visualKey: "frac-check",
          caption: T.s7Concept,
          triggerSentenceMatch: "slices|eaten|numerator|denominator",
          highlightLabels: ["5/8 Challenge"],
          startSec: 84,
          endSec: 96,
        }),
      ],
      quickCheck,
    },
  ];

  return scenes;
}

function splitCleanSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?।\n])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/**
 * Builds variable-length dynamic teaching scenes for ANY topic in the EduSphere curriculum.
 * Scene count adapts organically (4–7 scenes) based on topic structure, grade band, hotspots,
 * real-world examples, and mathematical/scientific formulas — never forcing uniform scene counts.
 */
export function buildDynamicTopicScenes(params: {
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
  theme: VisualTheme;
  classGrade: ClassGrade;
  lang: TeachingLanguage;
  steps: SyncedTeachingStep[];
  hotspots: VisualHotspot[];
  realWorldExamples: RealWorldExampleCard[];
  formulaSheet?: { title: string; expression: string; note: string }[];
  realVideoUrl?: string;
}): VideoSceneItem[] {
  const {
    subject,
    topic,
    lesson,
    theme,
    classGrade,
    lang,
    steps,
    hotspots,
    realWorldExamples,
    formulaSheet,
    realVideoUrl,
  } = params;

  if (
    theme === "science-water-cycle" ||
    topic.id === "6-sci-l3-t1" ||
    topic.id === "6-sci-l3-t2"
  ) {
    return buildWaterCycleDynamicScenes({
      topicId: topic.id,
      classGrade,
      lang,
      realVideoUrl,
    });
  }

  if (
    theme === "math-fractions" ||
    topic.id === "6-math-l7-t1" ||
    topic.id === "6-math-l7-t2"
  ) {
    return buildFractionsDynamicScenes({
      topicId: topic.id,
      classGrade,
      lang,
      realVideoUrl,
    });
  }

  const band = getGradeVisualBand(classGrade);
  const profile = getVisualComplexityProfile(band, lang);

  const hasTextbook = Boolean(
    (topic.textbookPages && topic.textbookPages.length > 0) ||
    topic.primaryTextbookImage
  );
  const textbookPages = topic.textbookPages && topic.textbookPages.length > 0
    ? topic.textbookPages
    : topic.primaryTextbookImage
      ? [topic.primaryTextbookImage]
      : [];
  const primaryPage = topic.primaryTextbookImage || textbookPages[0];

  const topicTitle =
    lang === "te"
      ? topic.title.te || topic.title.en
      : lang === "hi"
        ? extractHindiPhrase(topic.title.hi ?? topic.title.en, "हिन्दी दृश्य पाठ")
        : topic.title.en;

  const chapterTitle =
    lang === "te"
      ? lesson.title.te || lesson.title.en
      : lang === "hi"
        ? extractHindiPhrase(lesson.title.hi ?? lesson.title.en, "हिन्दी अध्याय")
        : lesson.title.en;

  const rawPageText =
    lang === "te"
      ? (topic.textbookPageText?.te || topic.textbookPageText?.en)
      : lang === "hi"
        ? (topic.textbookPageText?.hi || topic.textbookPageText?.en)
        : (topic.textbookPageText?.en || topic.textbookPageText?.te);
  const cleanPageText = rawPageText ? rawPageText.trim() : "";

  const rawStandardExpl =
    lang === "te"
      ? (topic.standardExplanation?.te || topic.standardExplanation?.en)
      : lang === "hi"
        ? (topic.standardExplanation?.hi || topic.standardExplanation?.en)
        : (topic.standardExplanation?.en || topic.standardExplanation?.te);
  const cleanStandardExpl = rawStandardExpl ? rawStandardExpl.trim() : "";

  const scenes: VideoSceneItem[] = [];
  let cursorSec = 0;

  // Scene 1: Dedicated Introduction & Visual Hook (or Textbook Page Reading Beat)
  const firstStep = steps[0];
  const introExample = realWorldExamples[0];
  const introDuration = band === "1-3" ? (hasTextbook ? 14 : 10) : 12;
  const introFormat: VisualFormatType = hasTextbook
    ? "sequential-images"
    : selectBestVisualFormat(theme, "intro", false, classGrade);

  const readFormatBadge =
    lang === "te"
      ? "📖 పుస్తకం చదవండి"
      : lang === "hi"
        ? "📖 किताब पढ़ें"
        : "📖 Read the Page";
  const readConceptLabel =
    lang === "te" ? "పుస్తక పఠనం" : lang === "hi" ? "किताब का पठन" : "Read the Page";
  const readTitle =
    lang === "te"
      ? `దృశ్యం 1: పుస్తకం చదవండి — ${topicTitle}`
      : lang === "hi"
        ? `दृश्य 1: किताब पढ़ें — ${topicTitle}`
        : `Scene 1: Read the Page — ${topicTitle}`;
  const readNarration =
    lang === "te"
      ? `నమస్కారం పిల్లలు! రండి, మన తెలంగాణ పాఠ్యపుస్తకంలోని ఈ పేజీని కలిసి చదువుదాం. పుస్తకంలోని పదాలను శ్రద్ధగా చూస్తూ నాతో పాటు చదవండి: ${cleanPageText || topicTitle}`
      : lang === "hi"
        ? `नमस्ते बच्चों! आइए, हमारी पाठ्यपुस्तक के इस पृष्ठ को साथ मिलकर पढ़ते हैं। पुस्तक के शब्दों को ध्यान से देखिए और मेरे साथ पढ़िए: ${cleanPageText || topicTitle}`
        : `Hello! Let's read this textbook page together. Follow each word on the page carefully with me: ${cleanPageText || topicTitle}`;

  const introCues: VisualCueFrame[] = [
    makeCue({
      id: `${topic.id}-dyn-s1-c1`,
      cueOrder: 1,
      visualFormat: introFormat,
      lang,
      visualDescription: hasTextbook
        ? (cleanPageText || `${topicTitle} — ${subject.textbookTitle || "Telangana SCERT Textbook"}`)
        : `${topicTitle} — ${chapterTitle}`,
      visualKey: `concept:${topic.id}:${theme}:s1-overview:beat-0`,
      caption: hasTextbook
        ? (lang === "te" ? `${topicTitle}: పుస్తకం చదవండి` : lang === "hi" ? `${topicTitle}: पाठ्यपुस्तक पठन` : `${topicTitle} — Read the Page`)
        : (lang === "te" ? `${topicTitle}: పాఠ్యపుస్తక పరిచయం` : lang === "hi" ? `${topicTitle}: पाठ्यपुस्तक परिचय` : `${topicTitle} — Textbook Overview`),
      triggerSentenceMatch: (firstStep?.keywords ?? []).slice(0, 2).join("|") || topicTitle.toLowerCase(),
      highlightLabels: (firstStep?.keywords ?? [topicTitle]).slice(0, 3),
      startSec: cursorSec,
      endSec: cursorSec + (hasTextbook ? introDuration : Math.floor(introDuration * 0.55)),
      assetRef: primaryPage,
      isReadingBeat: hasTextbook ? true : undefined,
      textbookText: hasTextbook ? (cleanPageText || topicTitle) : undefined,
    }),
  ];

  if (!hasTextbook && (band !== "1-3" || introExample)) {
    introCues.push(
      makeCue({
        id: `${topic.id}-dyn-s1-c2`,
        cueOrder: 2,
        visualFormat: introExample ? "real-life-photo" : "animated-demo",
        lang,
        visualDescription: introExample?.scenario ?? firstStep?.whyItMatters ?? topicTitle,
        visualKey: `concept:${topic.id}:${theme}:s1-hook:beat-1`,
        caption: introExample?.title ?? firstStep?.conceptTitle ?? topicTitle,
        triggerSentenceMatch:
          (firstStep?.keywords ?? []).slice(1, 3).join("|") || "example|life|why|ఎందుకు|क्यों|उदाहरण",
        highlightLabels: [introExample?.tag ?? firstStep?.conceptTitle ?? topicTitle],
        startSec: cursorSec + Math.floor(introDuration * 0.55),
        endSec: cursorSec + introDuration,
      }),
    );
  }

  scenes.push({
    id: `${topic.id}-dyn-sc-1-intro`,
    sceneNumber: 1,
    sceneType: hasTextbook ? "concept" : "intro",
    conceptId: `${topic.id}-intro`,
    conceptLabel: hasTextbook
      ? readConceptLabel
      : (lang === "te" ? "పరిచయం & లక్ష్యం" : lang === "hi" ? "परिचय व लक्ष्य" : "Introduction & Hook"),
    title: hasTextbook
      ? readTitle
      : (lang === "te" ? `దృశ్యం 1: ${topicTitle}` : lang === "hi" ? `दृश्य 1: ${topicTitle}` : `Scene 1: Introducing ${topicTitle}`),
    explanation: hasTextbook
      ? (cleanPageText || firstStep?.explanationText || topicTitle)
      : (firstStep?.whyItMatters || firstStep?.explanationText || `${topicTitle} builds directly from everyday observation.`),
    narration: hasTextbook
      ? readNarration
      : (firstStep?.whyItMatters || firstStep?.spokenNarration || topicTitle),
    caption: hasTextbook
      ? (lang === "te" ? `${chapterTitle} — పుస్తకం చదవండి` : lang === "hi" ? `${chapterTitle} — किताब पढ़ें` : `${chapterTitle}: Read Along`)
      : (lang === "te" ? `${chapterTitle} — ${topicTitle}` : lang === "hi" ? `${chapterTitle} — ${topicTitle}` : `${chapterTitle}: ${topicTitle}`),
    realLifeExample: introExample?.scenario ?? firstStep?.whyItMatters ?? topicTitle,
    keywords: (firstStep?.keywords ?? [topicTitle]).slice(0, 4),
    visualFocus: hasTextbook ? (cleanPageText || profile.description) : profile.description,
    startSec: cursorSec,
    endSec: cursorSec + introDuration,
    animationPreset: theme,
    visualFormat: introFormat,
    formatBadge: hasTextbook ? readFormatBadge : formatVisualBadge(introFormat, lang),
    visualDescription: hasTextbook ? `${topicTitle} textbook reading scene` : `${topicTitle} introductory scene`,
    gradeComplexityBand: band,
    gradeComplexityLabel: profile.label,
    bilingualHelper: firstStep?.bilingualHelperNote,
    visualCues: introCues,
    assetRef: primaryPage,
    isReadingBeat: hasTextbook ? true : undefined,
    textbookText: hasTextbook ? (cleanPageText || topicTitle) : undefined,
  });
  cursorSec += introDuration;

  // Dynamic Concept & Mechanism Scenes derived from teaching steps
  // For grades 1-3 keep 2 core scenes; for richer lessons keep all non-quiz core steps
  const coreSteps = band === "1-3" ? steps.slice(0, 2) : steps.slice(0, 3);
  coreSteps.forEach((step, idx) => {
    const stepRole: VideoSceneItem["sceneType"] =
      idx === 0 ? "concept" : "mechanism";
    const defaultFmt = selectBestVisualFormat(theme, stepRole, false, classGrade);
    const stepPageIndex =
      textbookPages.length > 1
        ? Math.min(idx, textbookPages.length - 1)
        : 0;
    const stepPage = hasTextbook
      ? (textbookPages[stepPageIndex] || primaryPage)
      : undefined;
    const fmt: VisualFormatType = hasTextbook ? "sequential-images" : defaultFmt;
    const sentences = splitCleanSentences(step.explanationText);
    const stepHotspots = hotspots.filter((h) => h.beatIndex === step.visualBeat);
    const relatedHotspots =
      stepHotspots.length > 0
        ? stepHotspots
        : hotspots.slice(idx % Math.max(1, hotspots.length), (idx % Math.max(1, hotspots.length)) + 2);

    const cueTargetCount = Math.min(
      profile.maxCuesPerScene,
      Math.max(2, Math.min(3, Math.max(sentences.length, relatedHotspots.length || 2))),
    );
    const sceneDuration = 11 + cueTargetCount * 2;
    const stepCues: VisualCueFrame[] = [];

    for (let c = 0; c < cueTargetCount; c++) {
      const cueStart = cursorSec + Math.floor((c / cueTargetCount) * sceneDuration);
      const cueEnd = cursorSec + Math.floor(((c + 1) / cueTargetCount) * sceneDuration);
      const hs = relatedHotspots[c % Math.max(1, relatedHotspots.length)];
      const matchedSentence = sentences[c] ?? step.conceptTitle;
      const cuePageIndex =
        textbookPages.length > 1
          ? Math.min(stepPageIndex + (c > 0 ? 1 : 0), textbookPages.length - 1)
          : 0;
      const cuePage = hasTextbook
        ? (textbookPages[cuePageIndex] || stepPage || primaryPage)
        : undefined;
      const cueFormat: VisualFormatType = hasTextbook
        ? "sequential-images"
        : (c === cueTargetCount - 1 && realWorldExamples[idx + 1]
            ? "real-life-photo"
            : c === 1 && stepRole === "mechanism"
              ? "animated-demo"
              : fmt);

      stepCues.push(
        makeCue({
          id: `${topic.id}-dyn-s${scenes.length + 1}-c${c + 1}`,
          cueOrder: c + 1,
          visualFormat: cueFormat,
          lang,
          visualDescription: hs?.explanation ?? matchedSentence,
          visualKey: `concept:${topic.id}:${theme}:s${scenes.length + 1}-step${idx}-c${c}:beat-${(step.visualBeat + c) % 4}`,
          caption: hs?.shortTitle
            ? `${hs.label}: ${hs.shortTitle}`
            : matchedSentence.slice(0, 72),
          triggerSentenceMatch: [
            ...(hs ? [hs.label, hs.shortTitle] : []),
            ...(step.keywords.slice(c, c + 2)),
            ...tokenizeForCueMatch(matchedSentence).slice(0, 3),
          ]
            .filter(Boolean)
            .join("|"),
          highlightLabels: [
            hs?.label ?? step.highlightTerm ?? step.conceptTitle,
            ...(step.keywords.slice(c, c + 2)),
          ].slice(0, 3),
          startSec: cueStart,
          endSec: cueEnd,
          assetRef: cuePage,
        }),
      );
    }

    const sceneNum = scenes.length + 1;
    const textbookExplBadge =
      lang === "te"
        ? "💡 గురువుగారి వివరణ"
        : lang === "hi"
          ? "💡 शिक्षक की समझ"
          : "💡 Teacher's Explanation";
    const textbookExplLabel =
      lang === "te" ? "సులభ వివరణ" : lang === "hi" ? "सरल व्याख्या" : "Teacher's Explanation";
    const textbookExplTitle =
      lang === "te"
        ? `దృశ్యం ${sceneNum}: సరళ వివరణ — ${topicTitle}`
        : lang === "hi"
          ? `दृश्य ${sceneNum}: सरल व्याख्या — ${topicTitle}`
          : `Scene ${sceneNum}: Simple Explanation — ${topicTitle}`;
    const textbookExplNarration =
      lang === "te"
        ? `ఇప్పుడు ఈ పేజీలోని ముఖ్య భావాన్ని మన తరగతికి తగినట్లుగా సులభంగా అర్థం చేసుకుందాం: ${cleanStandardExpl || step.spokenNarration}`
        : lang === "hi"
          ? `अब इस पृष्ठ के मुख्य अर्थ को आसान शब्दों में समझते हैं: ${cleanStandardExpl || step.spokenNarration}`
          : `Now let's understand what this page teaches us in simple words: ${cleanStandardExpl || step.spokenNarration}`;

    const textbookActBadge =
      lang === "te"
        ? "🎯 పదాలు & అభ్యాసం"
        : lang === "hi"
          ? "🎯 शब्द व अभ्यास"
          : "🎯 Words & Activity";
    const textbookActLabel =
      lang === "te" ? "అభ్యాసం" : lang === "hi" ? "अभ्यास" : "Words & Activity";
    const textbookActTitle =
      lang === "te"
        ? `దృశ్యం ${sceneNum}: పదాలు & అభ్యాసం`
        : lang === "hi"
          ? `दृश्य ${sceneNum}: शब्द और अभ्यास`
          : `Scene ${sceneNum}: Words & Activity`;

    scenes.push({
      id: `${topic.id}-dyn-sc-${sceneNum}`,
      sceneNumber: sceneNum,
      sceneType: stepRole,
      conceptId: `${topic.id}-step-${idx}`,
      conceptLabel: hasTextbook
        ? (idx === 0 ? textbookExplLabel : textbookActLabel)
        : step.conceptTitle,
      title: hasTextbook
        ? (idx === 0 ? textbookExplTitle : textbookActTitle)
        : (lang === "te"
            ? `దృశ్యం ${sceneNum}: ${step.conceptTitle}`
            : lang === "hi"
              ? `दृश्य ${sceneNum}: ${step.conceptTitle}`
              : `Scene ${sceneNum}: ${step.conceptTitle}`),
      explanation: hasTextbook && idx === 0 && cleanStandardExpl ? cleanStandardExpl : step.explanationText,
      narration: hasTextbook && idx === 0 ? textbookExplNarration : step.spokenNarration,
      caption: step.videoChapter.caption || step.conceptTitle,
      realLifeExample:
        relatedHotspots[0]?.realLifeHint ??
        realWorldExamples[idx % Math.max(1, realWorldExamples.length)]?.scenario ??
        step.whyItMatters ??
        step.conceptTitle,
      keywords: step.keywords.slice(0, 4),
      visualFocus: step.videoChapter.visualFocus || step.conceptTitle,
      startSec: cursorSec,
      endSec: cursorSec + sceneDuration,
      animationPreset: theme,
      visualFormat: fmt,
      formatBadge: hasTextbook
        ? (idx === 0 ? textbookExplBadge : textbookActBadge)
        : formatVisualBadge(fmt, lang),
      visualDescription: `${step.conceptTitle} — ${step.videoChapter.visualFocus}`,
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      bilingualHelper: step.bilingualHelperNote,
      visualCues: stepCues,
      assetRef: stepPage,
      isReadingBeat: false,
      textbookText: hasTextbook && idx === 0 ? cleanStandardExpl : undefined,
    });
    cursorSec += sceneDuration;
  });

  // Optional Formula / Analytical 3D Scene (only when lesson has formulas or Grade 9-10 model)
  if ((formulaSheet && formulaSheet.length > 0) || (band === "9-10" && steps.length >= 4)) {
    const sceneNum = scenes.length + 1;
    const formulaDuration = 14;
    const analyticalFormat = selectBestVisualFormat(
      theme,
      "application",
      false,
      classGrade,
    );
    const items = formulaSheet && formulaSheet.length > 0
      ? formulaSheet.slice(0, 3)
      : [
          {
            title: steps[2]?.conceptTitle ?? topicTitle,
            expression: steps[2]?.whiteboardLines?.[0]?.text ?? topicTitle,
            note: steps[2]?.whyItMatters ?? topicTitle,
          },
        ];

    const formulaCues = items.map((item, idx) =>
      makeCue({
        id: `${topic.id}-dyn-sf-c${idx + 1}`,
        cueOrder: idx + 1,
        visualFormat: analyticalFormat,
        lang,
        visualDescription: `${item.title}: ${item.expression}`,
        visualKey: `concept:${topic.id}:${theme}:s${sceneNum}-formula-${idx}:beat-2`,
        caption: `${item.title} (${item.expression})`,
        triggerSentenceMatch: `${item.title.toLowerCase()}|${item.expression.toLowerCase()}`,
        highlightLabels: [item.title, item.expression],
        startSec: cursorSec + Math.floor((idx / items.length) * formulaDuration),
        endSec: cursorSec + Math.floor(((idx + 1) / items.length) * formulaDuration),
      }),
    );

    scenes.push({
      id: `${topic.id}-dyn-sc-${sceneNum}-model`,
      sceneNumber: sceneNum,
      sceneType: "application",
      conceptId: `${topic.id}-analytical-model`,
      conceptLabel:
        lang === "te"
          ? "సూత్రాలు & విశ్లేషణ"
          : lang === "hi"
            ? "समीकरण व विश्लेषण"
            : "Equations & Analytical Model",
      title:
        lang === "te"
          ? `దృశ్యం ${sceneNum}: సూత్రం & గణిత నమూనా`
          : lang === "hi"
            ? `दृश्य ${sceneNum}: सूत्र व विश्लेषणात्मक मॉडल`
            : `Scene ${sceneNum}: Key Formulas & Analytical View`,
      explanation: items
        .map((it) => `${it.title}: ${it.expression}. ${it.note}`)
        .join(" "),
      narration: items.map((it) => `${it.title}. ${it.note}`).join(" "),
      caption: items.map((it) => `${it.title}: ${it.expression}`).join(" • "),
      realLifeExample: realWorldExamples[realWorldExamples.length - 1]?.scenario ?? topicTitle,
      keywords: items.map((it) => it.title).slice(0, 4),
      visualFocus: items[0]?.expression ?? topicTitle,
      startSec: cursorSec,
      endSec: cursorSec + formulaDuration,
      animationPreset: theme,
      visualFormat: analyticalFormat,
      formatBadge: formatVisualBadge(analyticalFormat, lang),
      visualDescription: items.map((it) => it.title).join(", "),
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      visualCues: formulaCues,
    });
    cursorSec += formulaDuration;
  }

  // Real-Life Application / Verified Video Scene (when real examples exist or verified WebM video is linked)
  if (realWorldExamples.length >= 2 || realVideoUrl) {
    const sceneNum = scenes.length + 1;
    const appDuration = 12;
    const examplesSubset = realWorldExamples.slice(0, band === "1-3" ? 1 : 3);
    const sceneFmt: VisualFormatType = realVideoUrl
      ? "educational-video"
      : "real-life-photo";
    const appCues: VisualCueFrame[] = [];

    if (realVideoUrl) {
      appCues.push(
        makeCue({
          id: `${topic.id}-dyn-app-vid`,
          cueOrder: 1,
          visualFormat: "educational-video",
          lang,
          visualDescription:
            lang === "te"
              ? `${topicTitle} కోసం ధృవీకరించబడిన విద్యా వీడియో`
              : lang === "hi"
                ? `${topicTitle} का सत्यापित शैक्षिक वीडियो`
                : `Verified educational video demonstrating ${topicTitle}`,
          visualKey: `concept:${topic.id}:${theme}:s${sceneNum}-video:beat-2`,
          caption: topicTitle,
          triggerSentenceMatch: topicTitle.toLowerCase(),
          highlightLabels: [topicTitle],
          startSec: cursorSec,
          endSec: cursorSec + 6,
          assetRef: realVideoUrl,
        }),
      );
    }

    examplesSubset.forEach((ex, i) => {
      const cueIndex = appCues.length + 1;
      const totalItems = examplesSubset.length + (realVideoUrl ? 1 : 0);
      appCues.push(
        makeCue({
          id: `${topic.id}-dyn-app-ex-${i + 1}`,
          cueOrder: cueIndex,
          visualFormat: "real-life-photo",
          lang,
          visualDescription: ex.scenario,
          visualKey: `concept:${topic.id}:${theme}:s${sceneNum}-reallife-${i + 1}:beat-${(i + 2) % 4}`,
          caption: ex.title,
          triggerSentenceMatch: `${ex.title.toLowerCase()}|${ex.tag.toLowerCase()}`,
          highlightLabels: [ex.title, ex.tag],
          startSec: cursorSec + Math.floor(((cueIndex - 1) / totalItems) * appDuration),
          endSec: cursorSec + Math.floor((cueIndex / totalItems) * appDuration),
        }),
      );
    });

    scenes.push({
      id: `${topic.id}-dyn-sc-${sceneNum}-reallife`,
      sceneNumber: sceneNum,
      sceneType: "real-life",
      conceptId: `${topic.id}-real-life`,
      conceptLabel:
        lang === "te"
          ? "నిజ జీవిత అనువర్తనం"
          : lang === "hi"
            ? "वास्तविक जीवन उपयोग"
            : "Real-Life Applications",
      title:
        lang === "te"
          ? `దృశ్యం ${sceneNum}: నిజ జీవితంలో ${topicTitle}`
          : lang === "hi"
            ? `दृश्य ${sceneNum}: दैनिक जीवन में ${topicTitle}`
            : `Scene ${sceneNum}: ${topicTitle} in Everyday Life`,
      explanation: examplesSubset
        .map((e) => `${e.title}: ${e.scenario} (${e.connection})`)
        .join(" "),
      narration: examplesSubset.map((e) => `${e.title}. ${e.scenario}`).join(" "),
      caption: examplesSubset.map((e) => e.title).join(" • ") || topicTitle,
      realLifeExample: examplesSubset[0]?.scenario ?? topicTitle,
      keywords: examplesSubset.map((e) => e.tag).slice(0, 4),
      visualFocus: examplesSubset[0]?.title ?? topicTitle,
      startSec: cursorSec,
      endSec: cursorSec + appDuration,
      animationPreset: theme,
      visualFormat: sceneFmt,
      formatBadge: formatVisualBadge(sceneFmt, lang),
      visualDescription: examplesSubset.map((e) => e.title).join(" / ") || topicTitle,
      gradeComplexityBand: band,
      gradeComplexityLabel: profile.label,
      visualCues: appCues,
    });
    cursorSec += appDuration;
  }

  // Final Understanding Check Scene
  const checkStep = steps.find((s) => Boolean(s.quickCheck)) ?? steps[steps.length - 1];
  const checkDuration = 10;
  const finalNum = scenes.length + 1;
  scenes.push({
    id: `${topic.id}-dyn-sc-${finalNum}-check`,
    sceneNumber: finalNum,
    sceneType: "check",
    conceptId: `${topic.id}-check`,
    conceptLabel:
      lang === "te" ? "అవగాహన పరీక్ష" : lang === "hi" ? "समझ की जाँच" : "Understanding Check",
    title:
      lang === "te"
        ? `దృశ్యం ${finalNum}: త్వరిత అవగాహన పరీక్ష`
        : lang === "hi"
          ? `दृश्य ${finalNum}: त्वरित समझ जाँच`
          : `Scene ${finalNum}: Understanding Check`,
    explanation:
      checkStep?.quickCheck?.question ??
      checkStep?.explanationText ??
      topicTitle,
    narration:
      checkStep?.quickCheck?.question ??
      checkStep?.spokenNarration ??
      topicTitle,
    caption:
      checkStep?.quickCheck?.question ??
      (lang === "te"
        ? `${topicTitle} — అభ్యాస ప్రశ్న`
        : lang === "hi"
          ? `${topicTitle} — अभ्यास प्रश्न`
          : `Check your understanding of ${topicTitle}`),
    realLifeExample: checkStep?.quickCheck?.explanation ?? topicTitle,
    keywords: (checkStep?.keywords ?? [topicTitle]).slice(0, 4),
    visualFocus:
      lang === "te"
        ? "సమాధానం ఎంచుకోండి"
        : lang === "hi"
          ? "सही उत्तर चुनें"
          : "Interactive concept verification",
    startSec: cursorSec,
    endSec: cursorSec + checkDuration,
    animationPreset: theme,
    visualFormat: "interactive-diagram",
    formatBadge: formatVisualBadge("interactive-diagram", lang),
    visualDescription:
      lang === "te"
        ? `${topicTitle} పై అవగాహన ప్రశ్న & చిత్రం`
        : lang === "hi"
          ? `${topicTitle} पर समझ की जाँच आरेख`
          : `Interactive understanding check diagram for ${topicTitle}`,
    gradeComplexityBand: band,
    gradeComplexityLabel: profile.label,
    visualCues: [
      makeCue({
        id: `${topic.id}-dyn-chk-1`,
        cueOrder: 1,
        visualFormat: "interactive-diagram",
        lang,
        visualDescription: checkStep?.quickCheck?.question ?? topicTitle,
        visualKey: `concept:${topic.id}:${theme}:s${finalNum}-check:beat-3`,
        caption: checkStep?.quickCheck?.question ?? topicTitle,
        triggerSentenceMatch: checkStep?.keywords.join("|") || topicTitle.toLowerCase(),
        highlightLabels: (checkStep?.keywords ?? [topicTitle]).slice(0, 3),
        startSec: cursorSec,
        endSec: cursorSec + checkDuration,
      }),
    ],
    quickCheck: checkStep?.quickCheck,
  });

  return scenes;
}
