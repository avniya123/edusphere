import { buildConceptTeachingSteps } from "@/lib/concept-teacher-engine";
import { getGradeAdaptationProfile } from "@/lib/grade-adapter";
import { getSubjectDefaultLanguage } from "@/lib/language-intelligence";
import { getGradeVisualBand } from "@/lib/scene-teaching-engine";
import { buildTopicVideoAsset } from "@/lib/video-pipeline";
import type { TeachingLanguage } from "@/types";
import type {
  ClassGrade,
  DiagramSpotQuestion,
  DragSequenceItem,
  ExamBankQuestion,
  FillBlankItem,
  MatchPair,
  MindMapBranch,
  RagTeacherResponse,
  RealWorldExampleCard,
  SyllabusLesson,
  SyllabusSubject,
  SyllabusTopic,
  SyncedLessonPlan,
  SyncedTeachingStep,
  TrueFalseItem,
  VisualHotspot,
  VisualTheme,
} from "@/types/rag";

function stripEnglishInParentheses(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const cleaned = raw
    .replace(/\([^)]*[A-Za-z][^)]*\)/g, "")
    .replace(/[A-Za-z]{2,}(?:\s+[A-Za-z0-9.,:-]+)*/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  return cleaned || fallback;
}

/**
 * Maps any syllabus subject/lesson/topic to its most accurate educational
 * visual diagram and simulation theme.
 */
export function detectVisualTheme(
  subject: SyllabusSubject,
  lesson: SyllabusLesson,
  topic: SyllabusTopic,
): VisualTheme {
  const hay = [
    subject.id,
    lesson.title.en,
    lesson.title.te,
    topic.title.en,
    topic.title.te,
    topic.summary.en,
    ...topic.concepts,
  ]
    .join(" ")
    .toLowerCase();

  const isMath = subject.id.includes("math");
  const isScience =
    subject.id.includes("science") ||
    subject.id.includes("biology") ||
    subject.id.includes("physics") ||
    subject.id.includes("evs");
  const isSocial = subject.id.includes("social");
  const isTelugu = subject.id.includes("telugu");
  const isHindi = subject.id.includes("hindi");
  const isEnglish = subject.id.includes("english");

  // 0. Class 9-10 Physics Dedicated Visual Labs
  if (
    (subject.id.includes("physics") || subject.id.includes("science")) &&
    (/\b(ohm|ohms|voltage|resistance|current|resistor)\b/i.test(hay))
  ) {
    return "physics-ohms-law";
  }
  if (
    (subject.id.includes("physics") || subject.id.includes("science")) &&
    (/\b(mirror|mirrors|focal|concave|convex|ray diagram|optics)\b/i.test(hay))
  ) {
    return "physics-optics-rays";
  }
  if (
    (subject.id.includes("physics") || subject.id.includes("science")) &&
    (/\b(electromagnet|faraday|solenoid|induction|magnetic field)\b/i.test(hay))
  ) {
    return "physics-electromagnetism";
  }

  // 1. Languages (English, Telugu, Hindi)
  if (isHindi || hay.includes("आम") || hay.includes("गाँव") || hay.includes("स्वर") || hay.includes("बादल")) {
    return "hindi-varnamala-story";
  }
  if (
    isTelugu ||
    hay.includes("vinayaka") ||
    hay.includes("bathukamma") ||
    hay.includes("vemana") ||
    hay.includes("satakam") ||
    hay.includes("తెలుగు") ||
    hay.includes("పండుగ")
  ) {
    return "telugu-culture-festivals";
  }
  if (isEnglish) {
    return "story-english-peace";
  }

  // 2. Mathematics
  if (isMath) {
    if (/\b(rectangle|perimeter|area|mensuration|వైశాల్యం|చుట్టుకొలత)\b/i.test(hay)) {
      return "geometry-rectangle";
    }
    if (/\b(angle|angles|triangle|triangles|polygon|lines?|rays?|geometrical ideas?|కోణం|త్రిభుజం)\b/i.test(hay)) {
      return "geometry-lines-angles";
    }
    if (/\b(fraction|fractions|decimal|decimals|ratio|ratios|half|quarter|భిన్నం|దశంశం)\b/i.test(hay)) {
      return "math-fractions";
    }
    if (/\b(integer|integers|negative numbers?|positive numbers?|పూర్ణ సంఖ్య)\b/i.test(hay)) {
      return "math-integers";
    }
    if (/\b(algebra|variable|variables|equation|equations|quadratic|సమీకరణం)\b/i.test(hay)) {
      return "math-algebra-balance";
    }
    if (/\b(data|graph|graphs|tally|pictograph|bar chart|దత్తాంశం|గ్రాఫ్)\b/i.test(hay)) {
      return "math-data-handling";
    }
    if (/\b(addition|carrying|sum|add|కూడిక|సంకలనం)\b/i.test(hay)) {
      return "math-addition";
    }
    if (/\b(subtraction|borrowing|difference|subtract|తీసివేత|వ్యవకలనం)\b/i.test(hay)) {
      return "math-subtraction";
    }
    if (/\b(multiplication|multiply|table|tables|product|గుణకారం)\b/i.test(hay)) {
      return "math-multiplication";
    }
    if (/\b(division|divide|sharing|quotient|భాగహారం)\b/i.test(hay)) {
      return "math-division";
    }
    if (/\b(knowing our numbers|place value|whole numbers?|3-digit|4-digit|సంఖ్యలు)\b/i.test(hay)) {
      return "math-place-value";
    }
    return "math-place-value";
  }

  // 3. Science & EVS
  if (isScience) {
    if (/\b(photosynthesis|chlorophyll|plant|plants|leaf|leaves|root|roots|stomata|కిరణజన్య సంయోగ క్రియ)\b/i.test(hay)) {
      return "science-photosynthesis";
    }
    if (/\b(water cycle|rain|rains|rainfall|evaporation|condensation|precipitation|cheruvu|tank|varsham|జల చక్రం|బాష్పీభవనం)\b/i.test(hay)) {
      return "science-water-cycle";
    }
    if (/\b(electric|electricity|circuit|circuits|bulb|bulbs|switch|switches|cell|cells|విద్యుత్)\b/i.test(hay)) {
      return "science-circuits";
    }
    if (/\b(magnet|magnets|pole|poles|attract|attraction|repel|repulsion|compass|అయస్కాంతం)\b/i.test(hay)) {
      return "science-magnets";
    }
    if (/\b(light|shadow|shadows|pinhole|reflection|కాంతి|నీడ)\b/i.test(hay)) {
      return "science-light-shadows";
    }
    if (/\b(mixture|separation|solution|solute|solvent|chemical|matter|substance|మిశ్రమం)\b/i.test(hay)) {
      return "science-chemical-mixture";
    }
    if (/\b(digest|digestion|stomach|intestine|esophagus|saliva|mouth & teeth|జీర్ణ)\b/i.test(hay)) {
      return "science-digestive-system";
    }
    if (/\b(food|foods|nutrient|nutrients|carbohydrate|protein|vitamin|diet|ఆహారం|పోషకాలు)\b/i.test(hay)) {
      return "science-food-nutrition";
    }
    if (/\b(animal|animals|habitat|habitats|living|forest|adaptation|creature|creatures|జంతువులు|ఆవాసం)\b/i.test(hay)) {
      return "science-habitats-animals";
    }
    if (/\b(family|families|community|village|games|shelter|sanitation|మారుతున్న కుటుంబాలు|ఆటలు)\b/i.test(hay)) {
      return "social-village-panchayat";
    }
    return "science-photosynthesis";
  }

  // 4. Social Studies
  if (isSocial) {
    if (/\b(map|maps|direction|directions|scale|north|south|east|west|పటాలు|దిక్కులు)\b/i.test(hay)) {
      return "social-maps-directions";
    }
    if (/\b(globe|earth|equator|hemisphere|latitude|longitude|భూగోళం|అక్షాంశాలు)\b/i.test(hay)) {
      return "social-globe-earth";
    }
    if (/\b(landform|landforms|plateau|plain|godavari|krishna|deccan|నదులు|పీఠభూమి)\b/i.test(hay)) {
      return "social-telangana-landforms";
    }
    if (/\b(panchayat|village|villages|government|democratic|helper|community|గ్రామ పంచాయతీ|ప్రభుత్వం)\b/i.test(hay)) {
      return "social-village-panchayat";
    }
    if (/\b(ambedkar|ashoka|maurya|early human|civilization|kalpana chawla|చరిత్ర|నాయకులు)\b/i.test(hay)) {
      return "social-history-leaders";
    }
    return "social-village-panchayat";
  }

  return "story-english-peace";
}

/**
 * Generates localized captions for the 4 synchronized teaching beats & video chapters.
 * Ensures Telugu lessons never display English captions and Hindi lessons use Devanagari.
 */
export function getBeatCaptions(
  theme: VisualTheme,
  lang: TeachingLanguage = "en",
): [string, string, string, string] {
  if (lang === "te") {
    switch (theme) {
      case "science-water-cycle":
        return [
          "1. సూర్యుని ఎండ చెరువులు, నదులలోని నీటిని వెచ్చబరచడం",
          "2. వేడికి నీరు ఆవిరై ఆకాశం వైపు పైకి వెళ్లడం (బాష్పీభవనం)",
          "3. చల్లటి ఆకాశంలో ఆవిరి చుక్కలుగా మారి మేఘాలు కావడం (సాంద్రీకరణం)",
          "4. బరువెక్కిన మేఘాల నుండి వర్షం పడి చెరువులు నిండటం",
        ];
      case "science-digestive-system":
        return [
          "1. నోరు & దంతాలు: ఆహారాన్ని నమిలి లాలాజలంతో మృదువుగా చేయడం",
          "2. కడుపు: ఆమ్ల రసాలు ఆహారాన్ని చిన్న కణాలుగా విడగొట్టడం",
          "3. చిన్న ప్రేగు: విల్లీల ద్వారా పోషకాలు రక్తంలోకి చేరడం",
          "4. పెద్ద ప్రేగు & శక్తి: నీరు పీల్చుకుని శరీరానికి శక్తినివ్వడం",
        ];
      case "geometry-rectangle":
        return [
          "1. నాలుగు సమకోణాలతో దీర్ఘచతురస్ర ఆకారాన్ని గీయడం",
          "2. పొడవు (l) అంచులను గుర్తించి కొలవడం",
          "3. వెడల్పు (b) అంచులను గుర్తించి కొలవడం",
          "4. లోపలి గడులతో విస్తీర్ణం (l × b) మరియు చుట్టుకొలత తెలుసుకోవడం",
        ];
      case "telugu-culture-festivals":
        return [
          "1. తెలుగు సంస్కృతి, ప్రకృతి మరియు కవిత్వం పరిచయం",
          "2. పాఠ్య భావం మరియు కొత్త పదాల అర్థాన్ని విడమరచడం",
          "3. మన ఊరి పండుగలు, నదులు మరియు రోజువారీ ఉదాహరణలు",
          "4. ముఖ్య నీతి మరియు సొంత వాక్యాల పునశ్చరణ",
        ];
      default:
        return [
          "1. పాఠంలోని ముఖ్య అంశాన్ని సులభంగా పరిచయం చేయడం",
          "2. బొమ్మ సహాయంతో అసలు కారణాన్ని దశలవారీగా చూడటం",
          "3. మన చుట్టూ ఉన్న నిజ జీవిత ఉదాహరణలతో పోల్చి చూడటం",
          "4. ముఖ్య సారాంశాన్ని మరియు సూత్రాలను గుర్తుంచుకోవడం",
        ];
    }
  }

  if (lang === "hi") {
    switch (theme) {
      case "hindi-varnamala-story":
        return [
          "1. पाठ का चित्रमय दृश्य और मुख्य विषय का परिचय",
          "2. नए शब्दों, मात्राओं और शिरोरेखा को ध्यान से समझना",
          "3. बाज़ार, गाँव और स्कूल से जुड़े रोज़मर्रा के उदाहरण",
          "4. पूरे पाठ का सारांश और सही उच्चारण दोहराना",
        ];
      case "science-water-cycle":
        return [
          "1. सूर्य की गर्मी से नदी और तालाब के पानी का गर्म होना",
          "2. पानी का भाप बनकर ऊपर उठना (वाष्पीकरण)",
          "3. ऊपर ठंडी हवा से बादल बनना (संघनन)",
          "4. बारिश के रूप में पानी का धरती पर वापस लौटना",
        ];
      default:
        return [
          "1. पाठ के मुख्य विचार का सरल और रोचक परिचय",
          "2. चित्रों के साथ चरण-दर-चरण कारण और अर्थ समझना",
          "3. दैनिक जीवन के परिचित उदाहरणों से विषय को जोड़ना",
          "4. मुख्य सारांश और अभ्यास बिंदुओं को दोहराना",
        ];
    }
  }

  switch (theme) {
    case "physics-ohms-law":
      return [
        "1. Comparing Voltage push (V) and Resistance opposition (R)",
        "2. Observing current I rising linearly with Voltage in Ohm's Circuit Lab",
        "3. Contrasting single-path Series vs independent-branch Parallel wiring",
        "4. Reviewing V = I × R graph slope and household safety rules",
      ];
    case "physics-optics-rays":
      return [
        "1. Identifying Pole (P), Principal Focus (F), and Center (C) on a curved mirror",
        "2. Tracing Parallel-in Focus-out ray & Center-through straight-back ray",
        "3. Comparing inverted Real images vs magnified upright Virtual images",
        "4. Applying Mirror Formula 1/f = 1/v + 1/u and magnification signs",
      ];
    case "physics-electromagnetism":
      return [
        "1. Observing magnetic field loops around a current-carrying copper coil",
        "2. Increasing field strength inside a coiled Solenoid electromagnet",
        "3. Moving magnets near a coil to induce EMF (Faraday's Law)",
        "4. Comparing electric motors vs turbine power generators",
      ];
    case "geometry-rectangle":
      return [
        "1. Drawing the 2D Rectangle with four 90° right-angle corners",
        "2. Highlighting Length (l) along the top and bottom sides",
        "3. Highlighting Breadth / Height (b) along the vertical sides",
        "4. Counting unit square tiles: Area = l × b and Perimeter = 2 × (l + b)",
      ];
    case "math-place-value":
      return [
        "1. Building Place Value columns: Thousands, Hundreds, Tens, Ones",
        "2. Placing each digit into its color-coded value tower",
        "3. Expanding into sum notation: 4,000 + 700 + 80 + 5",
        "4. Combining back into the standard numeral 4,785",
      ];
    case "math-addition":
      return [
        "1. Aligning digits vertically in Hundreds, Tens, and Ones columns",
        "2. Adding Ones (8 + 5 = 13): Write 3, carry +1 to Tens",
        "3. Adding Tens (1 + 7 + 6 = 14): Write 4, carry +1 to Hundreds",
        "4. Adding Hundreds (1 + 4 + 3 = 8): Complete Answer = 843",
      ];
    case "math-subtraction":
      return [
        "1. Aligning top and bottom numbers cleanly by place value",
        "2. Borrowing 1 Ten (= 10 Ones) when top digit is smaller",
        "3. Subtracting tens cleanly after regrouping",
        "4. Completing Hundreds difference and verifying",
      ];
    case "math-multiplication":
      return [
        "1. Arranging objects into equal rows and columns",
        "2. Connecting repeated addition to multiplication",
        "3. Stepping equal jumps along the number line",
        "4. Computing total product: Rows × Columns",
      ];
    case "math-division":
      return [
        "1. Starting with total items to share equally",
        "2. Dealing equal shares into groups one by one",
        "3. Checking each basket holds the exact same number",
        "4. Writing Dividend ÷ Divisor = Quotient",
      ];
    case "math-fractions":
      return [
        "1. Starting with one complete whole split into equal slices",
        "2. Shading selected Numerator slices out of total Denominator slices",
        "3. Comparing fraction size on equal visual bars",
        "4. Converting cleanly to decimal and percent forms",
      ];
    case "math-integers":
      return [
        "1. Finding Zero (0) as the neutral midpoint on the number line",
        "2. Moving upward/right into Positive numbers (+1, +2, +3...)",
        "3. Moving downward/left into Negative numbers (−1, −2, −3...)",
        "4. Comparing signed values: further right is always greater",
      ];
    case "geometry-lines-angles":
      return [
        "1. Distinguishing Point, Line Segment, Ray, and Endless Line",
        "2. Opening two rays from a shared Vertex to build an Angle",
        "3. Classifying Acute (<90°), Right (90°), and Obtuse (>90°) angles",
        "4. Closing segments into Triangles and Polygons",
      ];
    case "math-data-handling":
      return [
        "1. Recording survey tallies neatly in groups of 5",
        "2. Labelling categories along the horizontal base",
        "3. Drawing proportional bars for easy visual comparison",
        "4. Finding highest, lowest, and total counts directly from bars",
      ];
    case "math-algebra-balance":
      return [
        "1. Visualizing an unknown box (x) balanced against known weights",
        "2. Subtracting equal weights from both sides to stay balanced",
        "3. Isolating x cleanly on the Left-Hand Side",
        "4. Checking our solution by substituting back into the equation",
      ];
    case "science-digestive-system":
      return [
        "1. Mouth & Teeth: Chewing food and mixing saliva to soften starch",
        "2. Stomach Churning: Muscular walls and juices turning food creamy",
        "3. Small Intestine Villi: Soaking good nutrients into the bloodstream",
        "4. Large Intestine & Fuel: Saving water and sending energy everywhere",
      ];
    case "science-chemical-mixture":
      return [
        "1. Comparing the Solute substance and Solvent liquid",
        "2. Combining components steadily inside a clear beaker",
        "3. Stirring to spread microscopic solute particles evenly",
        "4. Separating or inspecting molecular H₂O structures",
      ];
    case "science-water-cycle":
      return [
        "1. Warm sunlight gently heating water in lakes, shirts, and ponds",
        "2. Liquid water changing into invisible gas vapour rising upward",
        "3. Cooling high above turns invisible vapour into cloud droplets",
        "4. Heavy cloud drops fall as rain, refilling tanks and soil",
      ];
    case "science-photosynthesis":
      return [
        "1. Sunlight energizes green chlorophyll pigments inside leaves",
        "2. Roots pull water upward while stomata breathe in CO₂ gas",
        "3. Leaves cook sunlight, water, and CO₂ into Glucose food",
        "4. Fresh Oxygen gas releases back into the air for us",
      ];
    case "science-magnets":
      return [
        "1. Locating strongest magnetic pull at North (N) and South (S) poles",
        "2. Seeing invisible magnetic field curves around the bar magnet",
        "3. Watching opposite poles (N ↔ S) snap together (Attract)",
        "4. Watching identical poles (N ⇄ N) push sharply apart (Repel)",
      ];
    case "science-circuits":
      return [
        "1. Dry cell pushes charge between (+) cap and (−) base",
        "2. Copper conductors carry electricity safely inside plastic jacket",
        "3. Switch bridges the circuit ON or opens an air gap OFF",
        "4. Closed loop heats the bulb filament to glow bright",
      ];
    case "science-light-shadows":
      return [
        "1. Light travels outward in perfectly straight rays",
        "2. Testing Transparent glass, Translucent butter paper, and Opaque wood",
        "3. Blocking light behind an opaque object creates a crisp Shadow",
        "4. Seeing inverted pinhole images flip naturally",
      ];
    case "science-food-nutrition":
      return [
        "1. Energy Foods: Carbohydrates like rice, chapati, and millets",
        "2. Body-Building Proteins: Dal, milk, pulses, and eggs",
        "3. Protective Vitamins & Minerals: Fresh fruits and green vegetables",
        "4. Balancing water, roughage, and all groups on one plate",
      ];
    case "science-habitats-animals":
      return [
        "1. Pond & Cheruvu water habitat homes for fish, lotus, and frogs",
        "2. Forest & Land habitat homes for deer, birds, and trees",
        "3. How body features adapt cleanly to water, air, or land",
        "4. Following interdependent food chains in nature",
      ];
    case "telugu-culture-festivals":
      return [
        "1. Discovering seasonal harmony, flowers, and community joy",
        "2. Understanding heartfelt verses and cultural values",
        "3. Exploring Telangana heritage scenes and nature care",
        "4. Summarizing the moral message in everyday life",
      ];
    case "hindi-varnamala-story":
      return [
        "1. Picturing the lively fruit market and village setting",
        "2. Exploring vowels, consonants, and descriptive words",
        "3. Practicing polite everyday Hindi conversation",
        "4. Wrapping up with confident reading and expression",
      ];
    default:
      return [
        "1. Setting the story scene, characters, and opening question",
        "2. Following key actions and new vocabulary clearly",
        "3. Connecting real-life wisdom to home and classroom",
        "4. Reviewing the heart of the lesson in our own words",
      ];
  }
}

export function getThemeHotspots(
  theme: VisualTheme,
  topic: SyllabusTopic,
  lang: TeachingLanguage = "en",
): VisualHotspot[] {
  if (lang === "te") {
    switch (theme) {
      case "science-water-cycle":
        return [
          {
            id: "hs-wc-sun",
            beatIndex: 0,
            label: "1. సూర్యుని ఎండ",
            shortTitle: "సూర్యతాపం",
            explanation: "సూర్యుడి వేడి చెరువులు, నదులు మరియు తడి బట్టల్లోని నీటిని వెచ్చబరుస్తుంది.",
            realLifeHint: "ఎండలో ఆరబెట్టిన బట్టలు త్వరగా ఆరిపోవడానికి ఇదే కారణం!",
          },
          {
            id: "hs-wc-evap",
            beatIndex: 1,
            label: "2. బాష్పీభవనం (ఆవిరి)",
            shortTitle: "ఆవిరి",
            explanation: "వేడెక్కిన నీరు కంటికి కనిపించని నీటి ఆవిరిగా మారి ఆకాశం వైపు పైకి వెళ్తుంది.",
            realLifeHint: "వేడి నీళ్ల గిన్నెలో నుండి ఆవిరి పైకి వెళ్లడం గమనించవచ్చు.",
          },
          {
            id: "hs-wc-cond",
            beatIndex: 2,
            label: "3. సాంద్రీకరణం (మేఘాలు)",
            shortTitle: "మేఘాలు",
            explanation: "ఆకాశంలో చల్లని గాలిని తాకిన ఆవిరి తిరిగి సూక్ష్మ నీటి బిందువులుగా మారి మేఘాలు అవుతాయి.",
            realLifeHint: "చల్లటి నీళ్ల గ్లాసు బయట నీటి బిందువులు కట్టడం లాంటిదే!",
          },
          {
            id: "hs-wc-rain",
            beatIndex: 3,
            label: "4. వర్షపాతం & చెరువులు",
            shortTitle: "వర్షం",
            explanation: "మేఘంలో నీటి బిందువులు బరువెక్కి వర్షంగా కురిసి చెరువులు, బావులను నింపుతాయి.",
            realLifeHint: "వర్షం మన పంటలకు, తాగునీటికి ప్రాణాధారం.",
          },
        ];
      case "geometry-rectangle":
        return [
          {
            id: "hs-rect-frame",
            beatIndex: 0,
            label: "1. నాలుగు 90° మూలలు",
            shortTitle: "సమకోణాలు",
            explanation: "దీర్ఘచతురస్రానికి నాలుగు సరళ భుజాలు, ఎదురెదురు భుజాలు సమానంగా ఉండి నాలుగు సమకోణాలు ఉంటాయి.",
            realLifeHint: "మీ నోట్‌బుక్ మరియు తరగతి బోర్డు ఆకారాన్ని చూడండి!",
          },
          {
            id: "hs-rect-len",
            beatIndex: 1,
            label: "2. పొడవు (l)",
            shortTitle: "పొడవు",
            explanation: "దీర్ఘచతురస్రం యొక్క పెద్ద అంచును పొడవు అంటారు.",
            realLifeHint: "స్కేలుతో టేబుల్ పై అంచును కొలిచి చూడండి.",
          },
          {
            id: "hs-rect-brd",
            beatIndex: 2,
            label: "3. వెడల్పు (b)",
            shortTitle: "వెడల్పు",
            explanation: "పొడవుకు లంబంగా ఉండే చిన్న అంచును వెడల్పు అంటారు.",
            realLifeHint: "తలుపు లేదా కిటికీ పక్క అంచు వెడల్పు అవుతుంది.",
          },
          {
            id: "hs-rect-area",
            beatIndex: 3,
            label: "4. విస్తీర్ణం & చుట్టుకొలత",
            shortTitle: "విస్తీర్ణం",
            explanation: "లోపలి వైశాల్యం విస్తీర్ణం = పొడవు × వెడల్పు; బయటి అంచు చుట్టుకొలత = 2 × (పొడవు + వెడల్పు).",
            realLifeHint: "నేల టైల్స్ కోసం విస్తీర్ణం, కంచె వేయడానికి చుట్టుకొలత ఉపయోగిస్తారు.",
          },
        ];
      default: {
        const titleTe = stripEnglishInParentheses(topic.title.te, "పాఠ్యాంశం");
        const kp0Te = stripEnglishInParentheses(topic.keyPoints[0]?.te, topic.summary.te);
        const kp1Te = stripEnglishInParentheses(topic.keyPoints[1]?.te, kp0Te);
        const ex0Te = stripEnglishInParentheses(topic.examples[0]?.te, "రోజువారీ జీవిత ఉదాహరణ");
        return [
          {
            id: "hs-te-0",
            beatIndex: 0,
            label: `1. ${titleTe}`,
            shortTitle: "పరిచయం",
            explanation: stripEnglishInParentheses(topic.summary.te, titleTe),
            realLifeHint: ex0Te,
          },
          {
            id: "hs-te-1",
            beatIndex: 1,
            label: "2. ముఖ్య భావన",
            shortTitle: "వివరణ",
            explanation: kp0Te,
            realLifeHint: "బొమ్మలోని ఈ దశను గమనించండి.",
          },
          {
            id: "hs-te-2",
            beatIndex: 2,
            label: "3. లోతైన అర్థం",
            shortTitle: "ఉదాహరణ",
            explanation: kp1Te,
            realLifeHint: ex0Te,
          },
          {
            id: "hs-te-3",
            beatIndex: 3,
            label: "4. సారాంశం",
            shortTitle: "ముగింపు",
            explanation: kp0Te,
            realLifeHint: "ఇప్పుడు మీ సొంత మాటల్లో చెప్పి చూడండి!",
          },
        ];
      }
    }
  }

  if (lang === "hi") {
    return [
      {
        id: "hs-hi-0",
        beatIndex: 0,
        label: "1. पाठ का दृश्य परिचय",
        shortTitle: "परिचय",
        explanation: "चित्र और रोज़मर्रा के दृश्य की मदद से मुख्य विषय को समझना।",
        realLifeHint: "अपने घर और स्कूल के आसपास ऐसे दृश्य खोजें!",
      },
      {
        id: "hs-hi-1",
        beatIndex: 1,
        label: "2. मुख्य शब्द और मात्रा",
        shortTitle: "शब्दावली",
        explanation: "नए शब्दों के सही अर्थ, रंग-स्वाद या मात्राओं को पहचानना।",
        realLifeHint: "शिरोरेखा के साथ शब्दों को साफ़ पढ़कर अभ्यास करें।",
      },
      {
        id: "hs-hi-2",
        beatIndex: 2,
        label: "3. दैनिक जीवन उदाहरण",
        shortTitle: "उदाहरण",
        explanation: "बाज़ार, गाँव और स्कूल में सीखे शब्दों को बोलकर प्रयोग करना।",
        realLifeHint: "परिवार के साथ विनम्र हिन्दी वाक्यों का अभ्यास करें।",
      },
      {
        id: "hs-hi-3",
        beatIndex: 3,
        label: "4. पाठ का सार",
        shortTitle: "सारांश",
        explanation: "पूरे पाठ के मुख्य भाव को अपने शब्दों में दोहराना।",
        realLifeHint: "अब छोटे प्रश्न हल करके अपनी समझ जांचें!",
      },
    ];
  }

  switch (theme) {
    case "physics-ohms-law":
      return [
        {
          id: "hs-ohm-v",
          beatIndex: 0,
          label: "1. Battery Push (Voltage V)",
          shortTitle: "Voltage (V)",
          explanation: "Potential difference V provides electrical energy pressure driving free electrons through the closed wire.",
          realLifeHint: "Double-cell 3 V torches push twice as much energy per Coulomb as single 1.5 V cells.",
        },
        {
          id: "hs-ohm-r",
          beatIndex: 1,
          label: "2. Wire Opposition (Resistance R)",
          shortTitle: "Resistance (R)",
          explanation: "Atoms in thin filaments collide with moving charges, opposing current flow (measured in Ohms Ω).",
          realLifeHint: "Long thin heating coils get hot precisely because their higher resistance converts electrical energy to heat.",
        },
        {
          id: "hs-ohm-i",
          beatIndex: 2,
          label: "3. Current Flow (I = V ÷ R)",
          shortTitle: "Ohm's Law",
          explanation: "Higher Voltage raises Current proportionally; higher Resistance shrinks Current when V stays constant.",
          realLifeHint: "If Voltage stays fixed at 12 V and R increases from 2 Ω to 6 Ω, Current drops from 6 A to 2 A!",
        },
        {
          id: "hs-ohm-par",
          beatIndex: 3,
          label: "4. Parallel Home Wiring",
          shortTitle: "Parallel Loop",
          explanation: "Every room bulb gets independent 230 V mains in parallel so one switch off leaves every other room bright.",
          realLifeHint: "Kitchen fridge, ceiling fan, and study lamp run independently thanks to parallel circuit branches.",
        },
      ];
    case "physics-optics-rays":
      return [
        {
          id: "hs-opt-pole",
          beatIndex: 0,
          label: "1. Pole (P) & Principal Axis",
          shortTitle: "Pole & Axis",
          explanation: "The central symmetry line passing straight through mirror midpoint P and Center C.",
          realLifeHint: "All mirror distances u, v, and f are measured from Pole P along this axis.",
        },
        {
          id: "hs-opt-focus",
          beatIndex: 1,
          label: "2. Principal Focus (F)",
          shortTitle: "Focus (F)",
          explanation: "Parallel light rays converge precisely at Focus F located halfway between P and C (R = 2f).",
          realLifeHint: "Holding paper at Focus F of a concave shaving mirror under sunlight quickly scorches a tiny bright spot!",
        },
        {
          id: "hs-opt-center",
          beatIndex: 2,
          label: "3. Center of Curvature (C)",
          shortTitle: "Center (C)",
          explanation: "A ray heading through Center C hits the mirror squarely along the normal and bounces right back.",
          realLifeHint: "Place an object at C and its real inverted image forms right below at the exact same size!",
        },
        {
          id: "hs-opt-eq",
          beatIndex: 3,
          label: "4. Mirror Formula & Virtual Zoom",
          shortTitle: "1/f = 1/v + 1/u",
          explanation: "When object sits closer than Focus F (between P and F), reflected rays diverge and form an enlarged upright image.",
          realLifeHint: "Dentists hold tiny concave mirrors closer than F to magnify teeth clearly!",
        },
      ];
    case "science-digestive-system":
      return [
        {
          id: "hs-mouth",
          beatIndex: 0,
          label: "1. Mouth & Saliva",
          shortTitle: "Mouth",
          explanation: "Teeth grind food into small pieces while salivary amylase begins breaking starch into simple sugars.",
          realLifeHint: "Notice how plain cooked rice tastes slightly sweet when you chew it 25 times!",
        },
        {
          id: "hs-stomach",
          beatIndex: 1,
          label: "2. Esophagus & Stomach",
          shortTitle: "Stomach",
          explanation: "Muscular wave contractions push food into the J-shaped stomach where juices mix it into creamy liquid.",
          realLifeHint: "Stomach churning mixes food gently whether you sit upright or rest.",
        },
        {
          id: "hs-small",
          beatIndex: 2,
          label: "3. Small Intestine & Villi",
          shortTitle: "Small Intestine",
          explanation: "Millions of tiny finger-like villi soak up digested glucose, amino acids, and vitamins into bloodstream capillaries.",
          realLifeHint: "Stretched flat, tiny villi create an absorption surface as wide as a badminton court!",
        },
        {
          id: "hs-large",
          beatIndex: 3,
          label: "4. Large Intestine & Body Energy",
          shortTitle: "Large Intestine",
          explanation: "Colon reclaims clean water back for hydration while bloodstream delivers nutrients to running muscles and brain.",
          realLifeHint: "Drinking plenty of clean water keeps digestion healthy every day.",
        },
      ];
    case "geometry-rectangle":
      return [
        {
          id: "hs-rect-frame",
          beatIndex: 0,
          label: "1. Four 90° Right Corners",
          shortTitle: "Right Angles",
          explanation: "A rectangle has four straight edges, opposite sides equal, and every corner measuring exactly 90°.",
          realLifeHint: "Look at the corners of your textbook, blackboard, or wooden door!",
        },
        {
          id: "hs-rect-len",
          beatIndex: 1,
          label: "2. Length (l)",
          shortTitle: "Length",
          explanation: "Length runs along the longer parallel edges of the rectangle.",
          realLifeHint: "Measure across the top width of your study desk with a centimeter scale.",
        },
        {
          id: "hs-rect-brd",
          beatIndex: 2,
          label: "3. Breadth (b)",
          shortTitle: "Breadth",
          explanation: "Breadth (height) runs perpendicular to length along the shorter sides.",
          realLifeHint: "Turning any corner on a rectangular playground walks from length onto breadth.",
        },
        {
          id: "hs-rect-area",
          beatIndex: 3,
          label: "4. Area Tiles & Perimeter",
          shortTitle: "Area = l × b",
          explanation: "Area counts total 1 cm² interior squares (l × b); Perimeter sums the outer boundary fence 2 × (l + b).",
          realLifeHint: "Tiling a floor uses Area; buying border wire around a garden uses Perimeter!",
        },
      ];
    case "science-water-cycle":
      return [
        {
          id: "hs-wc-sun",
          beatIndex: 0,
          label: "1. Solar Heating",
          shortTitle: "Sun Heat",
          explanation: "Sunlight warms surface water molecules inside puddles, rivers, ponds, and wet clothes.",
          realLifeHint: "Sunny windy afternoons dry wet laundry dramatically faster than shady rooms.",
        },
        {
          id: "hs-wc-evap",
          beatIndex: 1,
          label: "2. Evaporation",
          shortTitle: "Evaporation",
          explanation: "Warmed water slowly escapes into air as light invisible water vapour rising upward.",
          realLifeHint: "Shallow puddle water disappears into invisible gas without boiling!",
        },
        {
          id: "hs-wc-cond",
          beatIndex: 2,
          label: "3. Condensation (Clouds)",
          shortTitle: "Condensation",
          explanation: "Cool upper air chills rising vapour back into millions of tiny floating liquid drops called clouds.",
          realLifeHint: "Identical to misty water drops beading outside an ice-cold steel tumbler!",
        },
        {
          id: "hs-wc-rain",
          beatIndex: 3,
          label: "4. Precipitation & Cheruvus",
          shortTitle: "Rain",
          explanation: "Droplets merge until too heavy for wind, showering down as rain into soil, wells, and rivers.",
          realLifeHint: "Earth recycles the exact same water continuously through rain and rivers!",
        },
      ];
    case "science-circuits":
      return [
        {
          id: "hs-cir-cell",
          beatIndex: 0,
          label: "1. Dry Cell (+ / −)",
          shortTitle: "Power Cell",
          explanation: "Chemical reactions push electric charge from Positive (+) metal cap around to Negative (−) flat base.",
          realLifeHint: "Match torchlight cells carefully (+) to (−) so charge flows!",
        },
        {
          id: "hs-cir-wire",
          beatIndex: 1,
          label: "2. Copper Conductors",
          shortTitle: "Copper Path",
          explanation: "Copper core guides charge freely while coloured plastic sleeve safely insulates our hands.",
          realLifeHint: "Metals conduct cleanly; rubber and dry wood block current safely.",
        },
        {
          id: "hs-cir-switch",
          beatIndex: 2,
          label: "3. Switch Gate (ON / OFF)",
          shortTitle: "Switch",
          explanation: "Closing a switch joins the loop (ON); opening creates an air gap stopping current instantly (OFF).",
          realLifeHint: "Click the circuit switch simulator above to watch current start and pause!",
        },
        {
          id: "hs-cir-bulb",
          beatIndex: 3,
          label: "4. Glowing Tungsten Filament",
          shortTitle: "Bulb Light",
          explanation: "Flowing current heats the coiled tungsten wire inside glass until it shines brightly.",
          realLifeHint: "If the fine coiled filament snaps, no current passes and the bulb stops glowing.",
        },
      ];
    case "science-magnets":
      return [
        {
          id: "hs-mag-poles",
          beatIndex: 0,
          label: "1. North & South Poles",
          shortTitle: "Two Poles",
          explanation: "Every magnet focuses strongest pull near its two ends—North (N) and South (S).",
          realLifeHint: "Break any bar magnet in two, and both halves still carry N and S poles!",
        },
        {
          id: "hs-mag-field",
          beatIndex: 1,
          label: "2. Magnetic Field Arcs",
          shortTitle: "Field Lines",
          explanation: "Invisible loops arch from North around to South, pulling magnetic metals cleanly across air.",
          realLifeHint: "Iron filings tapped lightly over paper line up along these curved arcs!",
        },
        {
          id: "hs-mag-attract",
          beatIndex: 2,
          label: "3. Unlike Poles Attract (N↔S)",
          shortTitle: "Attraction",
          explanation: "North facing South pulls firmly together across empty space.",
          realLifeHint: "Compass needles twist toward Earth's magnetic poles using attraction!",
        },
        {
          id: "hs-mag-repel",
          beatIndex: 3,
          label: "4. Like Poles Repel (N⇄N)",
          shortTitle: "Repulsion",
          explanation: "Facing identical poles (N against N or S against S) pushes apart reliably.",
          realLifeHint: "Repulsion is the sure test distinguishing a true magnet from plain iron!",
        },
      ];
    default:
      return [
        {
          id: "hs-def-0",
          beatIndex: 0,
          label: `1. ${topic.concepts[0] ?? topic.title.en}`,
          shortTitle: topic.concepts[0] ?? "Introduction",
          explanation: topic.summary.en,
          realLifeHint: topic.examples[0]?.en ?? `Spot ${topic.title.en} in daily surroundings.`,
        },
        {
          id: "hs-def-1",
          beatIndex: 1,
          label: `2. How It Works`,
          shortTitle: topic.concepts[1] ?? "Mechanism",
          explanation: topic.keyPoints[0]?.en ?? topic.summary.en,
          realLifeHint: topic.examples[1]?.en ?? topic.examples[0]?.en ?? "Trace step by step.",
        },
        {
          id: "hs-def-2",
          beatIndex: 2,
          label: `3. Real-Life Application`,
          shortTitle: topic.concepts[2] ?? "Example",
          explanation: topic.keyPoints[1]?.en ?? topic.keyPoints[0]?.en ?? topic.summary.en,
          realLifeHint: "Notice how textbook ideas mirror our world outside.",
        },
        {
          id: "hs-def-3",
          beatIndex: 3,
          label: `4. Key Takeaway`,
          shortTitle: "Recap",
          explanation: topic.keyPoints[topic.keyPoints.length - 1]?.en ?? topic.summary.en,
          realLifeHint: "Explain this concept aloud in your own words to lock it in!",
        },
      ];
  }
}

function buildRealWorldExamples(
  theme: VisualTheme,
  topic: SyllabusTopic,
  lang: TeachingLanguage,
): RealWorldExampleCard[] {
  if (lang === "te") {
    return topic.examples.slice(0, 3).map((ex, i) => {
      const exText = stripEnglishInParentheses(ex.te, topic.summary.te);
      const tTitle = stripEnglishInParentheses(topic.title.te, "పాఠం");
      return {
        id: `ex-te-${i}`,
        title: `ఉదాహరణ ${i + 1}`,
        scenario: exText,
        connection: `"${tTitle}" భావన మన రోజువారీ జీవితంలో ఎలా పనిచేస్తుందో ఇది చూపిస్తుంది.`,
        tag: "రోజువారీ ఉదాహరణ",
      };
    });
  }

  if (lang === "hi") {
    return [
      {
        id: "ex-hi-1",
        title: "बाज़ार और घर का उदाहरण",
        scenario: "बाज़ार में फल खरीदते समय या घर पर परिवार से बातचीत में विनम्र हिन्दी शब्दों का उपयोग करना।",
        connection: "सीखे गए नए शब्द तुरंत बोलचाल में काम आते हैं।",
        tag: "दैनिक जीवन",
      },
      {
        id: "ex-hi-2",
        title: "रेलवे स्टेशन व सड़क बोर्ड",
        scenario: "स्टेशन, बस स्टैंड या दुकानों पर लगे हिन्दी नामपट्ट को अक्षर और मात्रा जोड़कर पढ़ना।",
        connection: "शिरोरेखा और मात्राओं की पहचान से पढ़ना बहुत आसान हो जाता है।",
        tag: "आसपास की दुनिया",
      },
    ];
  }

  const fromTopic: RealWorldExampleCard[] = topic.examples.slice(0, 2).map((ex, i) => ({
    id: `ex-topic-${i}`,
    title: topic.concepts[i] ?? `Real-Life Application ${i + 1}`,
    scenario: ex.en,
    connection: `Connects "${topic.title.en}" directly to familiar scenes around you.`,
    tag: "Everyday Connection",
  }));

  const extras: Record<string, RealWorldExampleCard[]> = {
    "science-water-cycle": [
      {
        id: "ex-wc-1",
        title: "Wet Laundry & Cold Steel Glass",
        scenario: "Sunlight evaporates water from wet clothes, while an ice-cold steel glass beads drops outside—showing both Evaporation and Condensation right at home!",
        connection: "Exactly the same two phase changes power monsoon clouds.",
        tag: "Try At Home",
      },
    ],
    "physics-ohms-law": [
      {
        id: "ex-ohm-1",
        title: "Phone Charger & Parallel Sockets",
        scenario: "Multi-plug parallel extension strips run laptops and lamps simultaneously at full voltage without one switch turning off all devices.",
        connection: "Demonstrates V = IR & parallel branch independence in home wiring.",
        tag: "Everyday Engineering",
      },
    ],
  };

  const specific = extras[theme] ?? [];
  return [...fromTopic, ...specific].slice(0, 3);
}

function buildMindMap(
  topic: SyllabusTopic,
  hotspots: VisualHotspot[],
  lang: TeachingLanguage,
): MindMapBranch[] {
  if (lang === "te") {
    return [
      {
        id: "mm-core",
        title: "ముఖ్య భావనలు",
        items: hotspots.map((h) => h.shortTitle),
        color: "purple",
      },
      {
        id: "mm-rules",
        title: "కీలక అంశాలు",
        items: topic.keyPoints.slice(0, 3).map((kp) => stripEnglishInParentheses(kp.te, topic.summary.te)),
        color: "teal",
      },
      {
        id: "mm-life",
        title: "నిత్యజీవిత ఉదాహరణలు",
        items: topic.examples.slice(0, 2).map((ex) => stripEnglishInParentheses(ex.te, topic.summary.te)),
        color: "amber",
      },
    ];
  }

  if (lang === "hi") {
    return [
      {
        id: "mm-core",
        title: "मुख्य बिंदु",
        items: hotspots.map((h) => h.shortTitle),
        color: "purple",
      },
      {
        id: "mm-rules",
        title: "याद रखने योग्य बातें",
        items: ["सही उच्चारण और अर्थ समझें", "चित्र से अवधारणा जोड़ें", "शिरोरेखा सहित स्पष्ट लिखें"],
        color: "teal",
      },
    ];
  }

  return [
    {
      id: "mm-core",
      title: "Core Concepts",
      items: topic.concepts.slice(0, 4),
      color: "purple",
    },
    {
      id: "mm-visual",
      title: "Visual Parts",
      items: hotspots.map((h) => h.shortTitle),
      color: "teal",
    },
    {
      id: "mm-rules",
      title: "Key Takeaways",
      items: topic.keyPoints.slice(0, 3).map((kp) => kp.en),
      color: "sky",
    },
    {
      id: "mm-life",
      title: "Real-Life Uses",
      items: topic.examples.slice(0, 3).map((ex) => ex.en),
      color: "amber",
    },
  ];
}

function buildInteractiveActivities(
  topic: SyllabusTopic,
  hotspots: VisualHotspot[],
  steps: SyncedTeachingStep[],
  lang: TeachingLanguage,
): {
  diagramSpotQuestion: DiagramSpotQuestion;
  matchPairs: MatchPair[];
  fillBlankItem: FillBlankItem;
  trueFalseItems: TrueFalseItem[];
  dragSequence: DragSequenceItem[];
} {
  const targetHotspot = hotspots[Math.min(1, hotspots.length - 1)] ?? hotspots[0];

  if (lang === "te") {
    const tTitle = stripEnglishInParentheses(topic.title.te, "పాఠ్యాంశం");
    const kp0 = stripEnglishInParentheses(topic.keyPoints[0]?.te, topic.summary.te);
    const word0 = hotspots[0]?.shortTitle || "ముఖ్య భాగం";
    const diagramSpotQuestion: DiagramSpotQuestion = {
      id: `diag-${topic.id}`,
      prompt: `చిత్రంలో ఈ వివరణకు సరిపోయే భాగాన్ని ఎంచుకోండి: "${targetHotspot.explanation}"`,
      targetHotspotId: targetHotspot.id,
      hint: targetHotspot.realLifeHint,
      explanation: `సరిగ్గా గుర్తించారు! "${targetHotspot.label}" అంటే: ${targetHotspot.explanation}`,
    };
    const matchPairs: MatchPair[] = hotspots.slice(0, 4).map((h, i) => ({
      id: `pair-${i}`,
      left: h.shortTitle,
      right: h.explanation,
    }));
    const fillBlankItem: FillBlankItem = {
      id: `fb-${topic.id}`,
      sentenceBefore: `"${tTitle}" పాఠంలో `,
      sentenceAfter: ` అనే దశ చాలా కీలకమైన పాత్ర పోషిస్తుంది.`,
      answer: word0,
      wordBank: Array.from(new Set([word0, hotspots[1]?.shortTitle ?? "వివరణ", hotspots[2]?.shortTitle ?? "ఉదాహరణ", "కల్పన"])).slice(0, 4),
      explanation: `"${word0}" ఈ ప్రక్రియలో ముఖ్యమైన భాగం!`,
    };
    const trueFalseItems: TrueFalseItem[] = [
      {
        id: `tf-${topic.id}-1`,
        statement: kp0,
        isTrue: true,
        explanation: `నిజం! పాఠంలో నేర్చుకున్నట్లుగా: ${kp0}`,
      },
      {
        id: `tf-${topic.id}-2`,
        statement: `"${tTitle}" ప్రక్రియ మన భూమిపై ఎన్నడూ జరగదు.`,
        isTrue: false,
        explanation: `తప్పు! "${tTitle}" మన రోజువారీ పరిసరాల్లో నిరంతరం జరుగుతుంది.`,
      },
    ];
    const dragSequence: DragSequenceItem[] = steps.map((st, idx) => ({
      id: `seq-${idx}`,
      label: st.conceptTitle,
      detail: hotspots[idx]?.explanation ?? st.explanationText.slice(0, 90),
      correctOrder: idx,
    }));
    return { diagramSpotQuestion, matchPairs, fillBlankItem, trueFalseItems, dragSequence };
  }

  if (lang === "hi") {
    const targetWord = hotspots[0]?.shortTitle ?? "परिचय";
    return {
      diagramSpotQuestion: {
        id: `diag-${topic.id}`,
        prompt: `इस विवरण से मेल खाने वाला चित्र भाग चुनें: "${targetHotspot.explanation}"`,
        targetHotspotId: targetHotspot.id,
        hint: targetHotspot.realLifeHint,
        explanation: `बहुत अच्छे! "${targetHotspot.label}" बिल्कुल सही उत्तर है।`,
      },
      matchPairs: hotspots.slice(0, 4).map((h, i) => ({
        id: `pair-${i}`,
        left: h.shortTitle,
        right: h.explanation,
      })),
      fillBlankItem: {
        id: `fb-${topic.id}`,
        sentenceBefore: "इस हिन्दी पाठ में ",
        sentenceAfter: " को समझना सबसे महत्वपूर्ण पहला कदम है।",
        answer: targetWord,
        wordBank: Array.from(new Set([targetWord, hotspots[1]?.shortTitle ?? "शब्दावली", hotspots[2]?.shortTitle ?? "उदाहरण", "कल्पना"])).slice(0, 4),
        explanation: `"${targetWord}" इस पाठ की मुख्य कड़ी है!`,
      },
      trueFalseItems: [
        {
          id: `tf-${topic.id}-1`,
          statement: "सही उदाहरण और चित्रों के साथ हिन्दी शब्द जल्दी याद रहते हैं।",
          isTrue: true,
          explanation: "सही! रोज़मर्रा के उदाहरणों से भाषा स्वाभाविक लगती है।",
        },
        {
          id: `tf-${topic.id}-2`,
          statement: "देवनागरी लिपि में शब्दों के ऊपर शिरोरेखा कभी नहीं लगाई जाती।",
          isTrue: false,
          explanation: "गलत! देवनागरी शब्दों के ऊपर शिरोरेखा लगाना आवश्यक नियम है।",
        },
      ],
      dragSequence: steps.map((st, idx) => ({
        id: `seq-${idx}`,
        label: st.conceptTitle,
        detail: hotspots[idx]?.explanation ?? st.explanationText.slice(0, 90),
        correctOrder: idx,
      })),
    };
  }

  const diagramSpotQuestion: DiagramSpotQuestion = {
    id: `diag-${topic.id}`,
    prompt: `Which diagram label matches this description: "${targetHotspot.explanation}"`,
    targetHotspotId: targetHotspot.id,
    hint: targetHotspot.realLifeHint,
    explanation: `Correct! "${targetHotspot.label}" corresponds directly to this role: ${targetHotspot.explanation}`,
  };

  const matchPairs: MatchPair[] = hotspots.slice(0, 4).map((h, i) => ({
    id: `pair-${i}`,
    left: h.shortTitle,
    right: h.explanation,
  }));

  const targetKeyword = topic.concepts[0] || hotspots[0]?.shortTitle || topic.title.en;
  const distractorWords = Array.from(
    new Set([
      targetKeyword,
      topic.concepts[1] ?? hotspots[1]?.shortTitle ?? "Gravity",
      topic.concepts[2] ?? hotspots[2]?.shortTitle ?? "Reflection",
      "Friction",
    ]),
  ).slice(0, 4);

  const fillBlankItem: FillBlankItem = {
    id: `fb-${topic.id}`,
    sentenceBefore: `In "${topic.title.en}", understanding `,
    sentenceAfter: ` helps explain how the process connects to real life (${topic.summary.en}).`,
    answer: targetKeyword,
    wordBank: distractorWords,
    explanation: `"${targetKeyword}" is the key concept connecting how "${topic.title.en}" works step by step.`,
  };

  const trueStatement = topic.keyPoints[0]?.en ?? topic.summary.en;
  const trueFalseItems: TrueFalseItem[] = [
    {
      id: `tf-${topic.id}-1`,
      statement: trueStatement,
      isTrue: true,
      explanation: `True! As shown in the concept guide and diagram: ${trueStatement}`,
    },
    {
      id: `tf-${topic.id}-2`,
      statement: `"${topic.title.en}" never occurs anywhere on Earth or in everyday surroundings.`,
      isTrue: false,
      explanation: `False! We observe "${topic.title.en}" in nature, labs, and daily life around us.`,
    },
  ];

  const dragSequence: DragSequenceItem[] = steps.map((st, idx) => ({
    id: `seq-${idx}`,
    label: st.conceptTitle,
    detail: (hotspots[idx]?.explanation ?? st.explanationText).slice(0, 110),
    correctOrder: idx,
  }));

  return {
    diagramSpotQuestion,
    matchPairs,
    fillBlankItem,
    trueFalseItems,
    dragSequence,
  };
}

function buildClass910FormulaAndExamSuite(
  theme: VisualTheme,
  topic: SyllabusTopic,
  subject: SyllabusSubject,
  lang: TeachingLanguage,
): {
  formulaSheet: { title: string; expression: string; note: string }[];
  examBank: ExamBankQuestion[];
} {
  if (lang === "te") {
    return {
      formulaSheet: [
        {
          title: "ముఖ్య సూత్రం & భావం",
          expression: stripEnglishInParentheses(topic.title.te, "ప్రధాన సూత్రం"),
          note: stripEnglishInParentheses(topic.summary.te, "పాఠ్య సారాంశం"),
        },
      ],
      examBank: [
        {
          id: `exb-te-1`,
          kind: "descriptive",
          marks: 4,
          question: `"${stripEnglishInParentheses(topic.title.te, "ఈ పాఠం")}" యొక్క ముఖ్య ఉద్దేశ్యాన్ని ఉదాహరణలతో వివరించండి.`,
          modelAnswer: stripEnglishInParentheses(topic.keyPoints.map((k) => k.te).join(" "), topic.summary.te),
          examinerTip: "పరీక్షల్లో స్పష్టమైన శీర్షికలు మరియు ఒక రోజువారీ ఉదాహరణ తప్పనిసరిగా రాయండి.",
        },
      ],
    };
  }

  if (theme === "physics-ohms-law") {
    return {
      formulaSheet: [
        { title: "Ohm's Law", expression: "V = I × R", note: "Valid at constant temperature for ohmic conductors" },
        { title: "Series Resistance", expression: "R_eq = R₁ + R₂ + … + Rₙ", note: "Same current I passes through all resistors" },
        { title: "Parallel Resistance", expression: "1/R_eq = 1/R₁ + 1/R₂", note: "Same voltage V maintained across every appliance branch" },
        { title: "Electrical Power", expression: "P = V × I = I²R = V²/R", note: "Unit: Watt (Joule/second)" },
      ],
      examBank: [
        {
          id: "q-phy-ohm-mcq1",
          kind: "mcq",
          marks: 1,
          question: "Two 6 Ω resistors connected in parallel give an equivalent resistance of:",
          options: ["3 Ω", "12 Ω", "6 Ω", "36 Ω"],
          correctIndex: 0,
          modelAnswer: "1/R_eq = 1/6 + 1/6 = 2/6 ⇒ R_eq = 3 Ω.",
          examinerTip: "Parallel identical resistors halve total resistance cleanly (R/n).",
        },
        {
          id: "q-phy-ohm-desc1",
          kind: "descriptive",
          marks: 4,
          question: "Why are domestic electric appliances connected in parallel instead of series? Give 3 physical reasons.",
          modelAnswer:
            "1) Every appliance receives full 230 V mains independently. 2) Switching off or fusing one bulb does not break current to other rooms. 3) Equivalent parallel resistance stays low so rated current reaches heavy loads safely.",
          examinerTip: "State full voltage availability + independent switching + lower total resistance for full marks.",
        },
      ],
    };
  }

  if (theme === "physics-optics-rays") {
    return {
      formulaSheet: [
        { title: "Focal Length Relation", expression: "R = 2f   (f = R / 2)", note: "Focus lies midway between Pole P and Center C" },
        { title: "Mirror Formula", expression: "1/f = 1/v + 1/u", note: "Use New Cartesian sign convention measured from Pole P" },
        { title: "Linear Magnification", expression: "m = hᵢ / hₒ = −v / u", note: "m < 0 for real inverted image; m > 0 for virtual erect image" },
      ],
      examBank: [
        {
          id: "q-phy-opt-mcq1",
          kind: "mcq",
          marks: 1,
          question: "An object placed at the Center of Curvature (C) of a concave mirror forms a:",
          options: [
            "Real, inverted image of same size at C",
            "Virtual, erect, magnified image behind mirror",
            "Diminished image at Focus F",
            "Image at infinity",
          ],
          correctIndex: 0,
          modelAnswer: "When u = −2f = −R, the mirror equation yields v = −2f and m = −1 (real, inverted, equal size).",
          examinerTip: "Memorize C → C (same size) as your quickest sanity anchor!",
        },
        {
          id: "q-phy-opt-desc1",
          kind: "descriptive",
          marks: 4,
          question: "An object sits 15 cm in front of a concave mirror of focal length 10 cm. Find image distance v and magnification m.",
          modelAnswer:
            "Given u = −15 cm, f = −10 cm. Using 1/v = 1/f − 1/u = −1/10 − (−1/15) = (−3 + 2)/30 = −1/30 ⇒ v = −30 cm (real image 30 cm in front). Magnification m = −v/u = −(−30)/(−15) = −2 (inverted & doubled).",
          examinerTip: "Always declare u, f sign clearly in cm before substituting into 1/f = 1/v + 1/u.",
        },
      ],
    };
  }

  return {
    formulaSheet: [
      {
        title: `Key Relationship in ${subject.name.en}`,
        expression: topic.concepts.slice(0, 3).join("  ⇒  ") || topic.title.en,
        note: topic.summary.en,
      },
    ],
    examBank: [
      {
        id: `q-exam-${topic.id}-1`,
        kind: "mcq",
        marks: 1,
        question: `Which statement best summarizes "${topic.title.en}"?`,
        options: [
          topic.keyPoints[0]?.en ?? topic.summary.en,
          "None of these concepts connect to practical systems.",
          "Both variables always stay fixed at zero.",
          "Measurements should omit standard units.",
        ],
        correctIndex: 0,
        modelAnswer: topic.keyPoints[0]?.en ?? topic.summary.en,
        examinerTip: "Anchor MCQ choices directly in fundamental definitions and real-world constraints.",
      },
      {
        id: `q-exam-${topic.id}-2`,
        kind: "descriptive",
        marks: 4,
        question: `Explain the core principle of "${topic.title.en}" with one practical example.`,
        modelAnswer: `${topic.summary.en} Key steps: ${topic.keyPoints.map((k) => k.en).join(" ")} Example: ${topic.examples[0]?.en ?? "Everyday household observation."}`,
        examinerTip: "Score full marks by writing cause → mechanism → concrete everyday example.",
      },
    ],
  };
}

/**
 * Generates a fully synchronized visual teaching plan integrating subject language rules,
 * patient human-teacher steps, grade adaptation (Classes 1-10), localized diagram hotspots,
 * video chapters, mind maps, real-world examples, and adaptive interactive exercises.
 */
export function buildSyncedLessonPlan(
  subject: SyllabusSubject,
  lesson: SyllabusLesson,
  topic: SyllabusTopic,
  teacherData: RagTeacherResponse | null,
  classGrade: ClassGrade,
  lang: TeachingLanguage,
): SyncedLessonPlan {
  const theme = detectVisualTheme(subject, lesson, topic);
  const gradeProfile = getGradeAdaptationProfile(classGrade, lang);
  const subjectDefaultLang = getSubjectDefaultLanguage(subject);
  const hotspots = getThemeHotspots(theme, topic, lang);
  const captions = getBeatCaptions(theme, lang);
  const formulas = teacherData?.studyNotes?.formulasOrEquations;

  // Build pedagogical step-by-step explanations using our Concept Teacher Engine
  const conceptSteps = buildConceptTeachingSteps({
    subject,
    lesson,
    topic,
    theme,
    classGrade,
    lang,
    hotspots,
    customChunks: teacherData?.retrievedChunks,
    formulas,
  });

  // Only merge LLM response segments if they explicitly match the active teaching language and are non-empty
  const useRemoteSegments =
    teacherData?.mode === "llm" &&
    teacherData.teachingLanguage === lang &&
    Array.isArray(teacherData.segments) &&
    teacherData.segments.length === 4;

  const stepStages: ("welcome" | "concept" | "example" | "summary")[] = [
    "welcome",
    "concept",
    "example",
    "summary",
  ];

  const steps: SyncedTeachingStep[] = stepStages.map((stage, idx) => {
    const cStep = conceptSteps[idx] ?? conceptSteps[0];
    const llmSeg = useRemoteSegments ? teacherData?.segments[idx] : undefined;
    const hotspot = hotspots[idx] ?? hotspots[0];
    const explanationText = llmSeg?.spokenText?.trim() ? llmSeg.spokenText : cStep.explanationText;

    return {
      id: llmSeg?.id ?? `step-${topic.id}-${idx}`,
      stepIndex: idx,
      stage,
      conceptTitle: llmSeg?.title?.trim() ? llmSeg.title : cStep.conceptTitle,
      learningObjective: cStep.learningObjective,
      whyItMatters: cStep.whyItMatters,
      difficultWordTip: cStep.difficultWordTip,
      misconceptionCleared: cStep.misconceptionCleared,
      bilingualHelperNote: cStep.bilingualHelperNote,
      explanationText,
      simplerExplanationText: cStep.simplerExplanationText,
      spokenNarration: explanationText,
      simplerSpokenNarration: cStep.simplerSpokenNarration,
      keywords: cStep.keywords,
      visualBeat: idx,
      highlightTerm: llmSeg?.highlightTerm ?? hotspot?.shortTitle ?? cStep.keywords[0],
      videoChapter: {
        id: `vchap-${idx}`,
        stepIndex: idx,
        title: `${idx + 1}. ${hotspot?.shortTitle ?? cStep.conceptTitle}`,
        startSec: idx * 20,
        endSec: (idx + 1) * 20,
        caption: captions[idx],
        visualFocus: hotspot?.label ?? captions[idx],
      },
      whiteboardLines: llmSeg?.whiteboardLines?.length ? llmSeg.whiteboardLines : cStep.whiteboardLines,
      quickCheck: cStep.quickCheck,
    };
  });

  const realWorldExamples = buildRealWorldExamples(theme, topic, lang);
  const mindMapBranches = buildMindMap(topic, hotspots, lang);
  const interactive = buildInteractiveActivities(topic, hotspots, steps, lang);
  const examSuite =
    classGrade >= 9
      ? buildClass910FormulaAndExamSuite(theme, topic, subject, lang)
      : undefined;

  const reasonText =
    lang === "te"
      ? subjectDefaultLang === "te"
        ? "తెలుగు పాఠం — సహజ తెలుగులో బోధన"
        : "విద్యార్థి ఎంచుకున్న తెలుగు మాధ్యమం"
      : lang === "hi"
        ? "हिन्दी पाठ — हिन्दी माध्यम"
        : subjectDefaultLang === "en"
          ? "English Subject Medium"
          : "Selected Learning Medium: English";

  const basePlan: SyncedLessonPlan = {
    topicId: topic.id,
    theme,
    gradeTier: gradeProfile.tier,
    gradeBandTier: gradeProfile.bandTier,
    gradeVisualBand: getGradeVisualBand(classGrade),
    gradeLabel: gradeProfile.badgeText,
    teachingLanguage: lang,
    subjectDefaultLanguage: subjectDefaultLang,
    languageReason: reasonText,
    hasVideoExplanation: gradeProfile.features.showVideoSection,
    durationMinutes: topic.estimatedMinutes || 10,
    contentSource: teacherData?.contentSource ?? (teacherData?.mode === "llm" ? "live-ai" : "pregenerated"),
    steps,
    hotspots,
    mindMapBranches,
    realWorldExamples,
    ...interactive,
    formulaSheet: examSuite?.formulaSheet,
    examBank: examSuite?.examBank,
  };

  basePlan.videoAsset = buildTopicVideoAsset({
    subject,
    lesson,
    topic,
    plan: basePlan,
    hotspots,
    classGrade,
  });
  basePlan.sceneTimeline = basePlan.videoAsset.scenes;

  return basePlan;
}
