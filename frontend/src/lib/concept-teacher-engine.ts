import { getGradeBandTier } from "@/lib/grade-adapter";
import { validateLanguagePurity } from "@/lib/language-intelligence";
import { findOutOfTheBoxAnalogy } from "@/lib/out-of-the-box-examples";
import type { TeachingLanguage } from "@/types";
import type {
  ClassGrade,
  GradeBandTier,
  QuickCheckPrompt,
  RagAskResponse,
  RetrievedChunk,
  SyllabusLesson,
  SyllabusSubject,
  SyllabusTopic,
  TeachingSegment,
  VisualTheme,
  WhiteboardLine,
  WordGlossaryItem,
} from "@/types/rag";

export interface TeacherConceptStepContent {
  conceptTitle: string;
  learningObjective: string;
  whyItMatters: string;
  difficultWordTip?: WordGlossaryItem;
  misconceptionCleared: string;
  bilingualHelperNote?: string;
  explanationText: string;
  simplerExplanationText: string;
  spokenNarration: string;
  simplerSpokenNarration: string;
  keywords: string[];
  whiteboardLines: WhiteboardLine[];
  quickCheck?: QuickCheckPrompt;
}

/** Extracts clean Telugu script phrases from bilingual strings without mixing English words. */
function extractTeluguPhrase(raw: string | undefined, fallbackTe: string): string {
  if (!raw) return fallbackTe;
  // Remove parenthetical English transliterations like "(Mother Telugu)"
  const stripped = raw.replace(/\([^)]*[A-Za-z][^)]*\)/g, "").trim();
  const hasTelugu = /[\u0C00-\u0C7F]/.test(stripped);
  if (!hasTelugu) return fallbackTe;
  // Remove stray 3+ Latin word sequences if any crept into metadata
  const cleaned = stripped.replace(/[A-Za-z]{2,}(?:\s+[A-Za-z0-9.,:-]+)*/g, "").replace(/\s{2,}/g, " ").trim();
  return /[\u0C00-\u0C7F]/.test(cleaned) ? cleaned : fallbackTe;
}

/** Extracts clean Devanagari Hindi phrases from strings, preserving natural Hindi wording without stray Latin or punctuation. */
export function extractHindiPhrase(raw: string | undefined, fallbackHi: string): string {
  if (!raw) return fallbackHi;
  // Prefer pure Devanagari text inside parentheses when paired with an English title, e.g. "Rhyme & Fruit Names (कविता और फलों के नाम)"
  const parenMatch = raw.match(/\(([^)]*[\u0900-\u097F][^)]*)\)/);
  const candidate =
    parenMatch && !/[A-Za-z\u0C00-\u0C7F]/.test(parenMatch[1]) && !/[\u0900-\u097F]/.test(raw.slice(0, parenMatch.index))
      ? parenMatch[1]
      : raw.replace(/\([^)]*[A-Za-z\u0C00-\u0C7F][^)]*\)/g, "");

  if (/[\u0900-\u097F]/.test(candidate)) {
    const cleaned = candidate
      .replace(/^\d+\.\s*/, "")
      .replace(/[A-Za-z]{2,}(?:\s+[A-Za-z0-9.,:&/-]+)*/g, "")
      .replace(/^[\s&•—–:\-/()]+|[\s&•—–:\-/()]+$/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
    if (/[\u0900-\u097F]/.test(cleaned)) return cleaned;
  }
  return fallbackHi;
}

function cleanEnglishTitle(raw: string): string {
  return raw.replace(/^\d+\.\s*/, "").trim();
}

function getTeluguTopicTerms(topic: SyllabusTopic): string[] {
  const src = `${topic.title.te} ${topic.summary.te} ${topic.keyPoints.map((k) => k.te).join(" ")}`;
  const words = src
    .split(/[\s,.;:!?'"‘’“”()\-]+/)
    .map((w) => w.trim())
    .filter((w) => /[\u0C00-\u0C7F]{3,}/.test(w));
  const unique = Array.from(new Set(words));
  return unique.length >= 3 ? unique.slice(0, 4) : ["ప్రధానాంశం", "ఉదాహరణ", "సూత్రం", "అవగాహన"];
}

function getHindiTopicTerms(topic: SyllabusTopic): string[] {
  const src = `${topic.title.en} ${topic.summary.en} ${topic.concepts.join(" ")} ${topic.keyPoints.map((k) => k.en).join(" ")}`;
  const words = src
    .split(/[\s,.;:!?'"()\-]+/)
    .map((w) => w.trim())
    .filter((w) => /[\u0900-\u097F]{2,}/.test(w));
  const unique = Array.from(new Set(words));
  return unique.length >= 2 ? unique.slice(0, 4) : ["मुख्य विचार", "उदाहरण", "अभ्यास"];
}

function makeDepthPrefix(band: GradeBandTier, lang: TeachingLanguage): string {
  if (lang === "te") {
    if (band === "early-primary") return "చిన్నారి నేస్తం, రండి ఈ కథలాంటి పాఠాన్ని బొమ్మలతో ఆడుతూ నేర్చుకుందాం!";
    if (band === "upper-primary") return "హలో! మన చుట్టూ జరిగే ఒక ఆసక్తికరమైన విషయాన్ని ఇప్పుడు సులభంగా తెలుసుకుందాం.";
    if (band === "middle") return "ముందుగా అసలు ఇది ఎలా మరియు ఎందుకు పనిచేస్తుందో మన రోజువారీ జీవితంతో పోల్చి చూద్దాం.";
    return "ఇప్పుడు దీని వెనుక ఉన్న శాస్త్రీయ సూత్రాన్ని, నియమాన్ని మరియు కారణాన్ని వివరంగా పరిశీలిద్దాం.";
  }
  if (lang === "hi") {
    if (band === "early-primary") return "आओ प्यारे बच्चों, मज़ेदार चित्रों और कहानी के ज़रिए आज की नई बात सीखें!";
    if (band === "upper-primary") return "नमस्ते! आइए अपने आसपास के एक रोचक उदाहरण से इस विषय को समझते हैं।";
    return "आइए आज हम केवल रटने के बजाय यह समझें कि यह बात कैसे और क्यों होती है।";
  }
  if (band === "early-primary") return "Let us explore together like a fun picture story!";
  if (band === "upper-primary") return "Let us start with something you have already seen around your home or school.";
  if (band === "middle") return "Rather than memorizing a definition, let us discover the real reason behind how this works step by step.";
  return "Let us build the full concept from first principles—connecting intuitive everyday observation to formal scientific or mathematical reasoning.";
}

/**
 * Generates curated, conversational human-teacher steps when the topic matches
 * high-impact scientific, mathematical, or language themes.
 */
function buildThemePedagogy(
  theme: VisualTheme,
  topic: SyllabusTopic,
  subject: SyllabusSubject,
  lang: TeachingLanguage,
  band: GradeBandTier,
): TeacherConceptStepContent[] | null {
  const isSimple = band === "early-primary" || band === "upper-primary";
  const isAdvanced = band === "high-foundation" || band === "secondary-exam";

  /* ---------------- 1. WATER CYCLE (EN / TE) ---------------- */
  if (theme === "science-water-cycle") {
    if (lang === "te") {
      return [
        {
          conceptTitle: "1. ఎండలో తడి బట్టలు ఎలా ఆరిపోతాయి?",
          learningObjective: "బాష్పీభవనం (నీరు ఆవిరిగా మారడం) ఎందుకు జరుగుతుందో అర్థం చేసుకోవడం.",
          whyItMatters: "భూమిపై చెరువులు, నదులు తిరిగి నిండటానికి ఈ జలచక్రమే ఆధారం.",
          difficultWordTip: {
            word: "బాష్పీభవనం",
            simpleMeaning: "వేడి తగిలినప్పుడు నీరు కంటికి కనిపించని ఆవిరిగా మారే ప్రక్రియ.",
          },
          misconceptionCleared: "బట్టల్లోని నీరు భూమిలోకి లేదా గాలిలో మాయం కాదు — అది ఆవిరి రూపంలో పైకి వెళ్తుంది.",
          explanationText:
            "మీరు ఎండలో ఆరబెట్టిన తడి చొక్కా కాసేపటికి ఎలా పొడిగా మారిందో ఎప్పుడైనా గమనించారా? ఆ చొక్కాలోని నీరు ఎక్కడికి వెళ్లింది? సూర్యుని వేడి ఆ నీటిని నెమ్మదిగా కంటికి కనిపించని నీటి ఆవిరిగా మారుస్తుంది. చెరువులు, కాలువలు, సముద్రాలలో కూడా సరిగ్గా ఇదే జరుగుతుంది.",
          simplerExplanationText:
            "ఎండ వేడి తగలగానే బట్టల్లోని నీరు చిన్న ఆవిరి బిందువులుగా మారి గాలిలోకి పైకి ఎగురుతుంది.",
          spokenNarration:
            "మీరు ఎండలో ఆరబెట్టిన తడి చొక్కా కాసేపటికి ఎందుకు ఆరిపోతుందో ఎప్పుడైనా గమనించారా? ఆ నీరు మాయం కాలేదు. సూర్యుని వేడి తగలడం వల్ల నీరు మెల్లగా కంటికి కనిపించని ఆవిరిగా మారి ఆకాశం వైపు పైకి వెళ్తుంది. దీనినే బాష్పీభవనం అంటారు.",
          simplerSpokenNarration:
            "సూర్యుడి వేడికి నీరు ఆవిరిలా మారి గాలిలోకి పైకి ఎగురుతుంది. అందుకే ఎండలో తడి బట్టలు త్వరగా ఆరిపోతాయి.",
          keywords: ["సూర్యతాపం", "బాష్పీభవనం", "నీటి ఆవిరి"],
          whiteboardLines: [
            { kind: "heading", label: "పరిశీలన", text: "ఎండలో తడి చొక్కా ఎందుకు ఆరుతుంది?" },
            { kind: "step", label: "దశ 1", text: "సూర్యుని వేడి నీటిని వెచ్చబరుస్తుంది." },
            { kind: "rule", label: "అర్థం", text: "నీరు + వేడి → నీటి ఆవిరి (బాష్పీభవనం)" },
          ],
        },
        {
          conceptTitle: "2. ఆకాశంలో మేఘాలు ఎలా ఏర్పడతాయి?",
          learningObjective: "చల్లబడిన నీటి ఆవిరి తిరిగి సూక్ష్మ నీటి బిందువులుగా (సాంద్రీకరణం) మారడాన్ని చూడటం.",
          whyItMatters: "మేఘాలు లేకపోతే ఆకాశం నుండి భూమిపైకి వర్షం పడదు.",
          difficultWordTip: {
            word: "సాంద్రీకరణం",
            simpleMeaning: "వేడి ఆవిరి చల్లబడి మళ్లీ చిన్న నీటి చుక్కలుగా మారడం.",
          },
          misconceptionCleared: "మేఘాలు దూది పింజలు కాదు — అవి కోట్లాది సూక్ష్మ నీటి బిందువుల సమూహం.",
          explanationText:
            "పైకి వెళ్లిన నీటి ఆవిరి ఆకాశంలో చాలా చల్లని గాలిని తాకుతుంది. వేసవిలో చల్లటి నీళ్ల స్టీల్ గ్లాసు బయట చిన్న నీటి బిందువులు ఎలా వస్తాయో చూశారా? అలాగే, ఆవిరి చల్లబడి లక్షలాది చిన్న నీటి చుక్కలుగా మారి మేఘాలుగా తయారవుతుంది.",
          simplerExplanationText:
            "పైకి వెళ్లిన ఆవిరి అక్కడ చల్లగా ఉండటంతో తిరిగి నీటి చుక్కలుగా మారి మేఘంలా కలుస్తుంది.",
          spokenNarration:
            "ఆవిరి ఆకాశంలోకి ఎత్తుకు వెళ్లే కొద్దీ అక్కడ గాలి చల్లగా ఉంటుంది. అప్పుడు ఆ నీటి ఆవిరి తిరిగి చిన్న నీటి చుక్కలుగా మారుతుంది. చల్లటి నీళ్ల గ్లాసు బయట నీటి బిందువులు చేరినట్లే, ఆకాశంలో ఆ చుక్కలన్నీ కలిసి తెల్లని మేఘాలు ఏర్పడతాయి.",
          simplerSpokenNarration:
            "పైకి వెళ్లిన ఆవిరి చల్లబడి చిన్న నీటి చుక్కల మేఘంగా మారుతుంది.",
          keywords: ["సాంద్రీకరణం", "మేఘాలు", "చల్లబడటం"],
          whiteboardLines: [
            { kind: "heading", label: "మేఘాల నిర్మాణం", text: "పైకి వెళ్లే కొద్దీ గాలి చల్లబడుతుంది" },
            { kind: "step", label: "దశ 2", text: "నీటి ఆవిరి చల్లబడి సూక్ష్మ చుక్కలుగా మారుతుంది." },
            { kind: "rule", label: "నియమం", text: "ఆవిరి + చల్లదనం → మేఘాలు (సాంద్రీకరణం)" },
          ],
          quickCheck: {
            question: "ఆకాశంలోకి వెళ్లిన నీటి ఆవిరి చల్లబడి మేఘాలుగా మారే ప్రక్రియను ఏమంటారు?",
            options: [
              "సాంద్రీకరణం (ఆవిరి తిరిగి నీటి చుక్కలుగా మారడం)",
              "నీరు మంచుగడ్డగా గడ్డకట్టడం",
              "నేల నీటిని లోపలికి పీల్చుకోవడం",
            ],
            correctIndex: 0,
            explanation: "సరిగ్గా చెప్పారు! చల్లదనం వల్ల నీటి ఆవిరి తిరిగి చిన్న నీటి చుక్కలుగా మారి మేఘాలు ఏర్పడటాన్ని సాంద్రీకరణం అంటారు.",
            adaptiveSupport: {
              misconceptionNote: "మంచుగడ్డ గడ్డకట్టడం కంటే మేఘాలు చాలా సూక్ష్మ ద్రవ బిందువులతో తయారవుతాయి.",
              alternateSimpleExplanation: "వేడి అన్నం గిన్నెపై మూత పెట్టినప్పుడు, ఆవిరి మూతకు తగిలి మళ్లీ నీటి చుక్కలుగా మారుతుంది కదా — అదే సాంద్రీకరణం.",
              alternateExample: "ఫ్రిజ్‌లో నుండి తీసిన చల్లటి నీళ్ల బాటిల్ బయట గాలిలోని ఆవిరి చల్లబడి నీటి బిందువులు కట్టడం.",
              gentlerCheckQuestion: "వేడి నీళ్ల గిన్నె మూత లోపల నీటి చుక్కలు ఎందుకు చేరుతాయి?",
              gentlerOptions: [
                "వేడి ఆవిరి చల్లటి మూతకు తగిలి నీటి చుక్కలుగా మారడం వల్ల",
                "మూతలో రంధ్రాలు ఉండటం వల్ల",
              ],
              gentlerCorrectIndex: 0,
              correctPraise: "అద్భుతం! మూతపై ఆవిరి చల్లబడి చుక్కలు కట్టినట్లే ఆకాశంలో మేఘాలు ఏర్పడతాయి.",
            },
          },
        },
        {
          conceptTitle: "3. వర్షం మరియు చెరువులలోకి నీరు చేరడం",
          learningObjective: "మేఘాలు బరువెక్కి వర్షంగా పడటం మరియు నీరు తిరిగి చెరువుల్లోకి రావడం చూడటం.",
          whyItMatters: "రైతుల పంటలకు, మన తాగునీటికి వర్షం ప్రాణాధారం.",
          misconceptionCleared: "వర్షం పడిన తర్వాత నీరు వృథా కాదు — అది మళ్లీ నదులు, చెరువులలో చేరి చక్రాన్ని కొనసాగిస్తుంది.",
          explanationText:
            "మేఘంలోని చిన్న చుక్కలు ఒకదానితో ఒకటి కలిసి పెద్దవిగా, బరువుగా మారతాయి. గాలి ఇక వాటిని మోయలేనప్పుడు అవి వర్షపు చినుకులుగా భూమిపైకి పడతాయి. ఆ వర్షపు నీరు వాగులు, చెరువులు, నదులలోకి చేరి మళ్లీ ఎండకు ఆవిరై ఇదే జలచక్రాన్ని కొనసాగిస్తుంది.",
          simplerExplanationText:
            "మేఘంలో నీటి చుక్కలు బరువెక్కి వర్షంగా కిందపడి చెరువుల్లోకి, నదుల్లోకి తిరిగి చేరుతాయి.",
          spokenNarration:
            "మేఘంలోని నీటి చుక్కలన్నీ కలిసి బరువెక్కినప్పుడు అవి వర్షంగా భూమిపై పడతాయి. ఆ నీరు మన ఊరి చెరువులు, నదులలోకి చేరుతుంది. మళ్లీ సూర్యుడి వేడితో ఆవిరై ఆకాశంలోకి వెళ్తుంది. ఇలా నిరంతరం తిరిగే చక్రాన్ని జలచక్రం అంటారు.",
          simplerSpokenNarration:
            "బరువెక్కిన మేఘం నుండి వర్షం పడి చెరువులు నిండుతాయి. మళ్లీ ఎండకు ఆవిరవుతుంది!",
          keywords: ["వర్షపాతం", "చెరువు", "జలచక్రం"],
          whiteboardLines: [
            { kind: "heading", label: "సంపూర్ణ జలచక్రం", text: "ఎండ → ఆవిరి → మేఘాలు → వర్షం → చెరువులు" },
            { kind: "step", label: "ఫలితం", text: "భారీ చుక్కలు భూమిపైకి వర్షంగా పడతాయి." },
          ],
        },
        {
          conceptTitle: "4. పాఠ్య సారాంశం & జ్ఞాపకశక్తి పరీక్ష",
          learningObjective: "మొత్తం జలచక్ర దశలను వరుసగా గుర్తుంచుకోవడం.",
          whyItMatters: "భూమిపై ఎప్పటికీ నీటి కొరత రాకుండా ప్రకృతి చేసే అద్భుత వ్యవస్థ ఇదే.",
          misconceptionCleared: "కొత్త నీరు ఎక్కడి నుండో రాదు; ఉన్న నీరే రూపం మారుతూ చక్రంలా తిరుగుతుంది.",
          explanationText:
            "చూశారా! ప్రకృతి ఒక పెద్ద వృత్తంలా పనిచేస్తుంది: 1) సూర్యుని వేడికి నీరు ఆవిరవుతుంది, 2) చల్లబడి మేఘాలు అవుతాయి, 3) వర్షం కురుస్తుంది, 4) చెరువుల్లో నీరు చేరుతుంది. ఈ నాలుగు దశలు ఆగకుండా తిరుగుతూనే ఉంటాయి.",
          simplerExplanationText:
            "ఎండతో ఆవిరి, చల్లదనంతో మేఘం, బరువుతో వర్షం — ఇదే ప్రకృతి జలచక్రం!",
          spokenNarration:
            "బాగా నేర్చుకున్నారు! సూర్యుని వేడితో ఆవిరి అవ్వడం, పైకి వెళ్లి చల్లబడి మేఘాలుగా మారడం, వర్షం పడి చెరువులు నిండటం — ఈ చక్రం ప్రకృతిలో నిరంతరం జరుగుతూనే ఉంటుంది.",
          simplerSpokenNarration:
            "సూపర్! సూర్యుడు, ఆవిరి, మేఘాలు, వర్షం కలిసి మన జలచక్రం!",
          keywords: ["బాష్పీభవనం", "సాంద్రీకరణం", "వర్షపాతం", "జలచక్రం"],
          whiteboardLines: [
            { kind: "chemical", label: "జలచక్ర సూత్రం", text: "నీరు + వేడి → ఆవిరి → మేఘం → వర్షం" },
          ],
        },
      ];
    }

    if (lang === "en") {
      return [
        {
          conceptTitle: "1. Where Does Water from a Wet Shirt Go?",
          learningObjective: "Understand evaporation as Sun's heat turning liquid water into invisible vapour.",
          whyItMatters: "Without sunlight lifting water into the sky, clouds and monsoon rains could never form.",
          difficultWordTip: {
            word: "Evaporation",
            simpleMeaning: "Slowly changing liquid water into an invisible gas when warmed.",
          },
          misconceptionCleared: "Water in drying clothes does not vanish into nothing—it rises gently into the air as vapour gas.",
          bilingualHelperNote: "తెలుగులో: ఎండ వేడికి నీరు కంటికి కనిపించని ఆవిరిగా మారడాన్ని 'బాష్పీభవనం' (Evaporation) అంటారు.",
          explanationText: isSimple
            ? "Have you ever noticed that a wet shirt dries quickly when you hang it outside in bright sunlight? Where does all that water go? The Sun gently warms the water inside the shirt until it turns into a light, invisible gas called water vapour, which rises upward into the sky. Let us watch our diagram light up as sunlight hits the pond water too!"
            : "Have you ever noticed a wet shirt drying on a sunny balcony or shallow puddles shrinking by afternoon? Where does the water go? Sunlight supplies heat energy to surface water molecules, helping them escape into the air as an invisible gas called water vapour. The very same evaporation happens continuously across rivers, lakes, Telangana cheruvus, and oceans.",
          simplerExplanationText:
            "Imagine the Sun gently tickling water drops until they jump upward like invisible steam balloons into the sky.",
          spokenNarration:
            "Have you ever noticed that a wet shirt dries when you leave it outside in the sunlight? Where does the water go? The Sun heats the water in the shirt. Some of that water slowly changes into an invisible gas called water vapour. The same thing happens in rivers, lakes, and oceans! Let's look at the diagram to see how water rises into the sky.",
          simplerSpokenNarration:
            "Sunlight warms wet clothes and pond water, turning liquid drops into light invisible vapour rising up.",
          keywords: ["Sunlight", "Evaporation", "Water Vapour"],
          whiteboardLines: [
            { kind: "heading", label: "Everyday Question", text: "Why does a wet shirt dry in sunlight?" },
            { kind: "step", label: "How It Works", text: "Heat breaks liquid water surface free as gas." },
            { kind: "chemical", label: "Cycle Step 1", text: "Liquid Water + Sun Heat  →  Invisible Water Vapour ↑" },
          ],
        },
        {
          conceptTitle: "2. How Rising Vapour Builds Clouds High Up",
          learningObjective: "See how cooling high above turns invisible vapour back into tiny cloud droplets.",
          whyItMatters: "Cooling (condensation) turns scattered gas back into visible water that can fall as rain.",
          difficultWordTip: {
            word: "Condensation",
            simpleMeaning: "Invisible water vapour cooling down to become tiny liquid water drops again.",
          },
          misconceptionCleared: "Clouds are NOT solid cotton pillows floating in air—they are millions of tiny floating water droplets!",
          bilingualHelperNote: "తెలుగులో: చల్లబడి ఆవిరి తిరిగి నీటి బిందువులుగా మారడాన్ని 'సాంద్రీకరణం' (Condensation) అంటారు.",
          explanationText:
            "As warm water vapour floats higher into the sky, the surrounding air becomes much cooler. Have you seen tiny water drops form on the outside of a steel tumbler filled with cold ice water? High in the atmosphere, the exact same cooling happens: vapour chills and condenses onto tiny dust specks to form thick white clouds.",
          simplerExplanationText:
            "Cold air high in the sky hugs the rising vapour and turns it back into millions of tiny floating droplets—that makes a cloud!",
          spokenNarration:
            "Now follow the vapour rising higher into the sky. High up, the air grows much cooler! Just like cool droplets gather on a cold steel glass in summer, the invisible vapour cools and turns into millions of tiny liquid droplets. Together, those droplets form fluffy clouds.",
          simplerSpokenNarration:
            "High in the sky it gets cold, so rising vapour turns back into tiny drops and forms a cloud.",
          keywords: ["Cooling", "Condensation", "Clouds"],
          whiteboardLines: [
            { kind: "heading", label: "Kitchen Clues", text: "Steel glass with ice → Water droplets form outside" },
            { kind: "chemical", label: "Cycle Step 2", text: "Water Vapour + Cool Air  →  Tiny Liquid Drops (Clouds)" },
          ],
          quickCheck: {
            question: "When rising water vapour hits cool air high in the sky, what happens next?",
            options: [
              "It cools down and condenses into tiny liquid droplets that form clouds",
              "It freezes instantly into giant metal rocks",
              "Sunlight switches off forever",
            ],
            correctIndex: 0,
            explanation:
              "Exactly right! Just like dew on a cold glass, cooling gas turns back into visible liquid droplets—forming clouds.",
            adaptiveSupport: {
              misconceptionNote:
                "Remember clouds aren't rocks or solid blocks—they start as liquid mist formed when warm vapour cools.",
              alternateSimpleExplanation:
                "Think about breathing onto a cool window glass on a chilly morning—your warm invisible breath turns into a misty wet patch! The sky does the same thing.",
              alternateExample:
                "Look at droplets hanging under the lid of a hot cooking pot—warm steam cooled down on the lid back into liquid drops.",
              gentlerCheckQuestion: "Why do wet drops appear under the lid of a boiling water pot?",
              gentlerOptions: [
                "Warm steam cools on the lid and turns back into water drops",
                "The pot lid melts into water",
              ],
              gentlerCorrectIndex: 0,
              correctPraise: "Spot on! Cooling vapour turns back into water droplets—both under a pot lid and inside clouds!",
              challengePrompt:
                isAdvanced ? "Explain why monsoon winds carrying moist ocean vapour form heavy clouds when forced upward by Western Ghats mountains." : undefined,
            },
          },
        },
        {
          conceptTitle: "3. From Heavy Clouds to Rain & Cheruvus",
          learningObjective: "Understand precipitation when cloud droplets grow too heavy for wind to hold.",
          whyItMatters: "Rain refills soil moisture for crops, village tanks (cheruvus), rivers, and underground wells.",
          misconceptionCleared: "Rainwater doesn't get lost after falling on the ground—it flows into tanks and eventually evaporates again.",
          explanationText:
            "Inside dark clouds, tiny droplets bump into one another and merge into heavier drops. Once drops grow too heavy for rising air currents to hold up, gravity pulls them down as refreshing rain (precipitation). That rain flows into farm fields, village cheruvus, and rivers like the Godavari—ready to warm up and start the cycle again.",
          simplerExplanationText:
            "Little cloud drops bump together until they get heavy, then tumble down as rain to fill ponds and water plants.",
          spokenNarration:
            "Inside big dark clouds, tiny droplets join together until they grow too heavy to float. Down they fall as raindrops! Some rainwater sinks into soil for trees and crops, while streams carry the rest back to village tanks and rivers.",
          simplerSpokenNarration:
            "Cloud drops bump and get heavy, falling as rain that fills rivers and waters green farms!",
          keywords: ["Precipitation", "Rainfall", "Collection"],
          whiteboardLines: [
            { kind: "heading", label: "Step 3 & 4", text: "Drops merge → Gravity pulls → Rain falls ↓" },
            { kind: "step", label: "Real Impact", text: "Replenishes wells, rivers & Telangana farmers' fields" },
          ],
        },
        {
          conceptTitle: "4. Seeing the Whole Endless Circle",
          learningObjective: "Connect all 4 stages into Earth's continuous water recycling system.",
          whyItMatters: "Earth reuses the same precious water over millions of years through solar energy and gravity.",
          misconceptionCleared: "The water you drink today has travelled through countless clouds, oceans, and rains across history.",
          explanationText:
            "Let us look at the complete picture together: 1) Sun warms surface water (Evaporation), 2) Vapour cools in high air (Condensation), 3) Heavy droplets fall as rain (Precipitation), and 4) Streams gather it into lakes and oceans (Collection). Powered by the Sun, nature recycles water endlessly!",
          simplerExplanationText:
            "Sun lifts water up, cold air builds clouds, rain showers down, and ponds collect it—over and over forever!",
          spokenNarration:
            "Wonderful work! Put all four steps together: Sun heats water, vapour rises and cools into clouds, heavy droplets shower down as rain, and ponds gather water back. Earth's water cycle never stops!",
          simplerSpokenNarration:
            "Great job! Sun, vapour, clouds, and rain go round and round like a giant Ferris wheel!",
          keywords: ["Evaporation", "Condensation", "Precipitation", "Water Cycle"],
          whiteboardLines: [
            { kind: "chemical", label: "Complete Loop", text: "Heat → Vapour (Evaporation) → Clouds (Condensation) → Rain (Precipitation)" },
          ],
        },
      ];
    }
  }

  /* ---------------- 2. TELUGU SUBJECTS (3-telugu / 6-telugu / 10-telugu) ---------------- */
  if (subject.id.includes("telugu")) {
    const tTitle = extractTeluguPhrase(topic.title.te, "తెలుగు పాఠం");
    const tSummary = extractTeluguPhrase(topic.summary.te, "ఈ పాఠంలోని ముఖ్య భావాన్ని సులభంగా అర్థం చేసుకుందాం.");
    const tKp1 = extractTeluguPhrase(topic.keyPoints[0]?.te, tSummary);
    const tKp2 = extractTeluguPhrase(topic.keyPoints[1]?.te, tKp1);
    const tEx1 = extractTeluguPhrase(topic.examples[0]?.te, "మన పాఠశాలలో మరియు ఇంటిలో మనం మాట్లాడే చక్కని తెలుగు మాటలే దీనికి మంచి ఉదాహరణ.");
    const tEx2 = extractTeluguPhrase(topic.examples[1]?.te, "తెలుగు పద్యాలను లయతో చదవడం వల్ల మనకు భాషపై పట్టు వస్తుంది.");
    const terms = getTeluguTopicTerms(topic);

    return [
      {
        conceptTitle: `1. పరిచయం: ${tTitle}`,
        learningObjective: `${tTitle} పాఠం దేని గురించి చెబుతుందో మన మాటల్లో అర్థం చేసుకోవడం.`,
        whyItMatters: "మాతృభాషలోని భావాన్ని అర్థం చేసుకుంటే కథలు, పద్యాలు మన హృదయానికి హత్తుకుంటాయి.",
        difficultWordTip: {
          word: terms[0] ?? "భావం",
          simpleMeaning: `ఈ పాఠంలోని అసలు ఉద్దేశం — ${tSummary}`,
        },
        misconceptionCleared: "పద్యాన్ని లేదా పాఠాన్ని కంఠస్థం చేయడం ముఖ్యం కాదు — దాని అసలు భావాన్ని మన జీవితంతో పోల్చి చూడటం ముఖ్యం.",
        explanationText: `నమస్కారం పిల్లలు! ఈరోజు మనం "${tTitle}" గురించి బట్టి కొట్టకుండా కథలా అర్థం చేసుకుందాం. ${makeDepthPrefix(band, "te")} అసలు దీని అర్థం ఏమిటంటే: ${tSummary} మన రోజువారీ జీవితంలో మనం మాట్లాడే ఆత్మీయ మాటల్లో ఈ భావం ఎలా కనిపిస్తుందో గమనించండి.`,
        simplerExplanationText: `చిన్నారి నేస్తం! "${tTitle}" మనకు ఒక చక్కని విషయాన్ని నేర్పుతుంది: ${tSummary}`,
        spokenNarration: `నమస్కారం! ఈరోజు మనం "${tTitle}" పాఠాన్ని ఆడుతూ పాడుతూ నేర్చుకుందాం. కేవలం పుస్తకంలోని వాక్యాలు చదవడం కాకుండా, దీని వెనుక ఉన్న అందమైన భావాన్ని చూద్దాం. ${tSummary}`,
        simplerSpokenNarration: `రండి! "${tTitle}" గురించి సరదాగా తెలుసుకుందాం. ${tSummary}`,
        keywords: terms,
        whiteboardLines: [
          { kind: "heading", label: "నేటి పాఠం", text: tTitle },
          { kind: "note", label: "లక్ష్యం", text: tSummary },
        ],
      },
      {
        conceptTitle: "2. అసలు భావం మరియు లోతైన అర్థం",
        learningObjective: "పాఠంలోని ముఖ్య విషయాలను దశలవారీగా విశ్లేషించి నేర్చుకోవడం.",
        whyItMatters: "ప్రతి పదం వెనుక ఉన్న సత్యాన్ని తెలుసుకుంటే తెలుగు చదవడం, రాయడం చాలా సులభమవుతుంది.",
        misconceptionCleared: "కష్టమైన పదాలను చూసి భయపడవద్దు — వాటిని చిన్న భాగాలుగా విడదీస్తే అర్థం వెంటనే తెలుస్తుంది.",
        explanationText: `ఇప్పుడు దీనిలో దాగి ఉన్న అందమైన అర్థాన్ని విడమర్చి చూద్దాం. మొదటి ముఖ్య విషయం ఏమిటంటే: ${tKp1} అలాగే ఇంకో ముఖ్యమైన అంశాన్ని గమనించండి: ${tKp2} ఈ రెండు విషయాలు కలిసినప్పుడే మనకు ఈ పాఠం పూర్తిగా అర్థమవుతుంది.`,
        simplerExplanationText: `దీనిని రెండు చిన్న భాగాలుగా చూద్దాం: ముందుగా ${tKp1} ఆ తర్వాత ${tKp2}`,
        spokenNarration: `మన పాఠంలోని ముఖ్య అంశాన్ని గమనించండి. ${tKp1} దీనితో పాటు మరొక అందమైన విషయం: ${tKp2} ఇలా అర్థం చేసుకుంటే పద్యమైనా కథైనా ఎప్పటికీ మర్చిపోము.`,
        simplerSpokenNarration: `ముందుగా ఇది గుర్తుంచుకోండి: ${tKp1} మరియు ${tKp2}`,
        keywords: terms,
        whiteboardLines: [
          { kind: "step", label: "భావం 1", text: tKp1 },
          { kind: "step", label: "భావం 2", text: tKp2 },
        ],
        quickCheck: {
          question: `"${tTitle}" పాఠం మనకు ప్రధానంగా ఏ విషయాన్ని వివరిస్తుంది?`,
          options: [
            tKp1,
            "విద్యార్థులు పుస్తకాలు చదవకుండా కేవలం ఆడుకోవాలని చెబుతుంది",
            "ఎవరితోనూ మాట్లాడకుండా మౌనంగా ఉండాలని చెబుతుంది",
          ],
          correctIndex: 0,
          explanation: `చాలా బాగా చెప్పారు! "${tKp1}" అనేది ఈ పాఠం అందించే చక్కని సందేశం.`,
          adaptiveSupport: {
            misconceptionNote: "తెలుగు పాఠాలు ఎప్పుడూ మంచి ప్రవర్తన, ప్రకృతి ప్రేమ లేదా భాషా సౌందర్యాన్ని నేర్పుతాయి.",
            alternateSimpleExplanation: `ఇంకా సులభంగా చెప్పాలంటే, ఈ పాఠం మనకు "${tSummary}" అని నేర్పుతోంది.`,
            alternateExample: tEx1,
            gentlerCheckQuestion: "కింది వాటిలో ఈ పాఠానికి సరిపోయే చక్కని ఉదాహరణ ఏది?",
            gentlerOptions: [tEx1, "రోజూ నిద్రపోతూ పాఠశాలకు వెళ్లకపోవడం"],
            gentlerCorrectIndex: 0,
            correctPraise: "శభాష్! సరిగ్గా గుర్తుపట్టారు. ఉదాహరణ ద్వారా పాఠం ఇంకా బాగా అర్థమైంది!",
          },
        },
      },
      {
        conceptTitle: "3. మన జీవితంలో ఉదాహరణలు",
        learningObjective: "పాఠంలోని విషయాలను ఇంటిలో, ఊరిలో జరిగే సంఘటనలతో అనుసంధానించడం.",
        whyItMatters: "చదివిన మంచి విషయాలను నిజ జీవితంలో పాటించడమే నిజమైన చదువు.",
        misconceptionCleared: "పాఠాలు కేవలం పరీక్షల కోసమే కాదు; మన రోజువారీ అలవాట్లను అందంగా తీర్చిదిద్దడానికి.",
        explanationText: `మన ఇంటిలో, బడిలో దీనిని ఎలా చూస్తామో తెలుసా? మొదటి ఉదాహరణ: ${tEx1} అలాగే మరొక చక్కని సందర్భం చూడండి: ${tEx2} ఇలా మన చుట్టూ జరిగే విషయాలతో పోల్చుకుంటే చదువు ఆటలా మారుతుంది.`,
        simplerExplanationText: `మన ఊరిలో ఇలా చూస్తాం: ${tEx1}`,
        spokenNarration: `ఇప్పుడు మన చుట్టూ ఉన్న జీవితంలో దీనిని చూద్దాం. ఉదాహరణకు, ${tEx1} అలాగే, ${tEx2} మీ ఊరిలో కూడా ఇలాంటి మంచి దృశ్యాలను మీరు చూసి ఉంటారు కదా!`,
        simplerSpokenNarration: `ఉదాహరణ చూడండి: ${tEx1}`,
        keywords: terms,
        whiteboardLines: [
          { kind: "rule", label: "ఉదాహరణ 1", text: tEx1 },
          { kind: "rule", label: "ఉదాహరణ 2", text: tEx2 },
        ],
      },
      {
        conceptTitle: "4. సంక్షిప్త పునశ్చరణ & గుర్తుంచుకోవాల్సిన మాటలు",
        learningObjective: "పాఠంలోని సారాంశాన్ని మరియు కీలక భావాలను ఒక్కసారిగా మననం చేసుకోవడం.",
        whyItMatters: "చదివిన పాఠాన్ని చివరలో ఒకసారి సొంత మాటల్లో చెప్పుకుంటే ఎప్పటికీ గుర్తుంటుంది.",
        misconceptionCleared: "పాఠం పూర్తయిన వెంటనే మూసివేయకండి — ముఖ్యమైన రెండు వాక్యాలు గుర్తుతెచ్చుకోండి.",
        explanationText: `చూశారా ఎంత సులభమో! ఈరోజు మనం నేర్చుకున్న "${tTitle}" సారాంశం: ${tSummary} ముఖ్యంగా గుర్తుంచుకోండి: ${tKp1} ఇక తదుపరి అభ్యాసం చేసి మీ ప్రతిభను చూపించండి!`,
        simplerExplanationText: `మనం నేర్చుకున్న ముఖ్య విషయం: ${tKp1}`,
        spokenNarration: `అభినందనలు! మీరు ఎంతో శ్రద్ధగా విన్నారు. "${tTitle}" నుండి మనం నేర్చుకున్న ముఖ్యమైన విషయం: ${tKp1} ఇప్పుడు కింద ఉన్న అభ్యాస ప్రశ్నలకు సమాధానం ఇవ్వండి!`,
        simplerSpokenNarration: `బాగా చేశారు! ముఖ్య విషయం గుర్తుంచుకోండి: ${tKp1}`,
        keywords: terms,
        whiteboardLines: [
          { kind: "heading", label: "సారాంశం", text: tSummary },
          { kind: "rule", label: "ముఖ్య సందేశం", text: tKp1 },
        ],
      },
    ];
  }

  /* ---------------- 3. HINDI SUBJECTS (6-hindi / 10-hindi) ---------------- */
  if (subject.id.includes("hindi")) {
    const hTitle = extractHindiPhrase(topic.title.en, "हिन्दी पाठ");
    const hSummary = extractHindiPhrase(topic.summary.en, topic.id.includes("l1-t1")
      ? "आम वाले की कविता के माध्यम से फलों के नाम, स्वाद और मीठे शब्दों को समझना।"
      : topic.id.includes("l1-t2")
        ? "हिन्दी स्वर, व्यंजन, मात्रा और शिरोरेखा की बनावट को समझकर नए शब्द बनाना।"
        : topic.id.includes("l2")
          ? "गाँव के हरे-भरे खेतों, किसानों, कुम्हारों और स्वच्छ जीवन को समझना।"
          : topic.id.includes("10-hin")
            ? "सावन के बरसते बादलों और प्रकृति की सुंदरता को समझना।"
            : "पाठ के मुख्य विचार, नए शब्दों के अर्थ और रोज़मर्रा के प्रयोग को समझना।");
    const hTerms = getHindiTopicTerms(topic);
    const isFruitLesson = topic.id.includes("l1-t1");
    const isMatraLesson = topic.id.includes("l1-t2");

    return [
      {
        conceptTitle: `1. परिचय: ${hTitle}`,
        learningObjective: `${hTitle} पाठ के मुख्य भाव को अपने जीवन के अनुभव से जोड़कर समझना।`,
        whyItMatters: "हिन्दी भाषा को रटने के बजाय सुनकर, बोलकर और चित्रों से समझना बहुत आसान होता है।",
        difficultWordTip: {
          word: hTerms[0] ?? "अर्थ",
          simpleMeaning: hSummary,
        },
        misconceptionCleared: "हिन्दी के लंबे शब्द कठिन नहीं होते — अक्षर और मात्रा पहचानते ही वे सरल हो जाते हैं।",
        bilingualHelperNote: `తెలుగులో సహాయం: ${topic.summary.te}`,
        explanationText: isFruitLesson
          ? "नमस्ते बच्चों! क्या आपने कभी गर्मी के दिनों में गली में मीठे पीले आम बेचने वाले की आवाज़ सुनी है? 'आम ले लो आम!' सिर्फ़ एक कविता नहीं है — यह हमें फलों के नाम, रंग, स्वाद और प्यार से बोलने का तरीका सिखाती है। आइए चित्र देखकर इस कविता का आनंद लें!"
          : isMatraLesson
            ? "बच्चों, क्या आपने गौर किया है कि हर हिन्दी शब्द के ऊपर एक सीधी छत जैसी रेखा होती है? इसे शिरोरेखा कहते हैं! और अक्षरों के साथ जुड़ने वाले छोटे-छोटे चिह्नों (जैसे आ की मात्रा 'ा') से शब्दों की आवाज़ बदल जाती है। आइए आज सीखें कि अक्षर और मात्रा मिलकर नए शब्द कैसे बनाते हैं।"
            : `नमस्ते बच्चों! ${makeDepthPrefix(band, "hi")} आज हम "${hTitle}" को रटेंगे नहीं, बल्कि सरल कहानी और चित्रों के साथ समझेंगे। इस पाठ का मुख्य विचार है: ${hSummary}`,
        simplerExplanationText: `आओ चित्रों के साथ आसान हिन्दी में समझें: ${hSummary}`,
        spokenNarration: isFruitLesson
          ? "नमस्ते! सोचिए गर्मी की दोपहर में कोई आवाज़ लगाए — मीठे ताज़े आम ले लो! आज के पाठ में हम इसी मज़ेदार कविता से हिन्दी में फलों के नाम और स्वाद वाले शब्द सीखेंगे।"
          : `नमस्ते बच्चों! आइए आज "${hTitle}" को आसान तरीके से समझते हैं। ${hSummary}`,
        simplerSpokenNarration: `बहुत आसान है! आइए "${hTitle}" के बारे में मज़ेदार बात सीखते हैं।`,
        keywords: hTerms,
        whiteboardLines: [
          { kind: "heading", label: "आज का विषय", text: hTitle },
          { kind: "note", label: "मूल भाव", text: hSummary },
        ],
      },
      {
        conceptTitle: isMatraLesson ? "2. शिरोरेखा और मात्रा का जादू" : "2. पाठ का मुख्य अर्थ और नए शब्द",
        learningObjective: "शब्दावली और मुख्य विचार को स्पष्ट उदाहरणों से समझना।",
        whyItMatters: "सही उच्चारण और अर्थ समझने से आप दुकान, स्टेशन और स्कूल में आत्मविश्वास से हिन्दी बोल पाएंगे।",
        misconceptionCleared: "मात्रा लगाने से अक्षर बदलता नहीं, बस उसका स्वर लंबा या छोटा हो जाता है।",
        bilingualHelperNote: topic.keyPoints[0]?.te ? `తెలుగు పోలిక: ${topic.keyPoints[0].te}` : undefined,
        explanationText: isFruitLesson
          ? "इस पाठ में दो खास बातें समझनी हैं: पहली, चीज़ का नाम — जैसे आम (फल), केला, अमरूद और टोकरी। दूसरी, उस चीज़ की खूबी बताने वाला शब्द — जैसे पीला आम, मीठा आम और ताज़ा आम। जब हम नाम के साथ खूबी जोड़ते हैं, तो सुनने वाले के मन में तुरंत रंगीन तस्वीर बन जाती है!"
          : isMatraLesson
            ? "देखिए 'कल' और 'काल' में कितना बड़ा फर्क सिर्फ़ एक डंडे ('ा' आ की मात्रा) से आ जाता है! इसी तरह 'क + म + ल = कमल' बनता है, और हर शब्द के ऊपर शिरोरेखा इन अक्षरों को एक परिवार की तरह जोड़कर रखती है।"
            : "आइए इसे दो आसान हिस्सों में समझें: पहला, पाठ हमें आसपास की प्रकृति, लोगों और संस्कृति का सम्मान करना सिखाता है। दूसरा, जब हम किसी वाक्य में संज्ञा (नाम) के साथ विशेषण (खूबी) जोड़ते हैं, तो भाषा सुंदर और सजीव बन जाती है।",
        simplerExplanationText: isFruitLesson
          ? "आम, केला, अनार फलों के नाम हैं; मीठा, पीला और रसीला उनके स्वाद और रंग बताते हैं!"
          : "हर शब्द अक्षर और मात्रा के मेल से बनता है, और ऊपर लगी शिरोरेखा पूरे शब्द को जोड़ती है।",
        spokenNarration: isFruitLesson
          ? "जब हम कहते हैं मीठा आम या पीला केला, तो मीठा और पीला शब्द हमें फल का स्वाद और रंग बताते हैं। यही शब्दों की सुंदरता है!"
          : isMatraLesson
            ? "क ल कल का अर्थ अलग है, और आ की मात्रा लगाकर बना क आ ल काल का अर्थ बिल्कुल अलग! मात्राएँ स्वर की आवाज़ को सही रूप देती हैं।"
            : `इस पाठ में हमने देखा कि सही शब्द और मात्रा के प्रयोग से हमारी बात कितनी सुंदर और स्पष्ट हो जाती है।`,
        simplerSpokenNarration: isFruitLesson
          ? "मीठा, पीला और रसीला जैसे शब्द बताते हैं कि फल कैसा है।"
          : "मात्रा बदलने से शब्द की आवाज़ और अर्थ दोनों बदल जाते हैं।",
        keywords: hTerms,
        whiteboardLines: [
          { kind: "step", label: "उदाहरण", text: isFruitLesson ? "मीठा + आम = रसदार स्वाद" : "अ + आ की मात्रा = नया शब्द (कल → काम)" },
          { kind: "rule", label: "याद रखें", text: "शिरोरेखा पूरे हिन्दी शब्द को एक साथ जोड़ती है" },
        ],
        quickCheck: {
          question: isFruitLesson
            ? "यदि कोई फल बहुत मीठा और पीला है, तो इनमें से सही हिन्दी वाक्य कौन-सा होगा?"
            : "हिन्दी शब्द लिखते समय ऊपर खींची जाने वाली सीधी रेखा को क्या कहते हैं?",
          options: isFruitLesson
            ? ["टोकरी में मीठे और पीले आम रखे हैं।", "टोकरी में पत्ते बोल रहे हैं।", "नीला आम पानी में तैरता है।"]
            : ["शिरोरेखा", "विराम चिह्न", "रेत की लकीर"],
          correctIndex: 0,
          explanation: isFruitLesson
            ? "शाबाश! 'मीठे' और 'पीले' विशेषण आम की खूबी और रंग बिल्कुल सही बता रहे हैं।"
            : "बहुत बढ़िया! शब्द के ऊपर की रेखा को ही शिरोरेखा कहते हैं।",
          adaptiveSupport: {
            misconceptionNote: "ध्यान दें: पहले रंग या स्वाद बताने वाला शब्द चुनें और फिर सही नाम चुनें।",
            alternateSimpleExplanation: isFruitLesson
              ? "सोचिए आप दुकान से आम ले रहे हैं — आप भैया से कैसा आम मांगते हैं? पीला और मीठा आम!"
              : "जैसे घर के ऊपर छत होती है, वैसे ही देवनागरी शब्दों के सिर के ऊपर शिरोरेखा होती है।",
            alternateExample: "जैसे — लाल अनार, हरी पत्ती, मीठा गन्ना।",
            gentlerCheckQuestion: "इनमें से कौन-सा शब्द स्वाद बताता है?",
            gentlerOptions: ["मीठा", "मेज़"],
            gentlerCorrectIndex: 0,
            correctPraise: "बिल्कुल सही! मीठा शब्द स्वाद बताता है, बहुत अच्छे!",
          },
        },
      },
      {
        conceptTitle: "3. रोज़मर्रा के जीवन से जुड़ा उदाहरण",
        learningObjective: "सीखे गए हिन्दी शब्दों को बाज़ार, स्कूल और परिवार में बोलकर प्रयोग करना।",
        whyItMatters: "जब हम भाषा को रोज़ की बातचीत में अपनाते हैं, तभी वह हमारी अपनी बनती है।",
        misconceptionCleared: "हिन्दी सिर्फ़ किताब तक सीमित नहीं — रेलवे बोर्ड, दुकानों और दोस्तों से बात करने में हर दिन काम आती है।",
        explanationText:
          "ज़रा सोचिए आप सिकंदराबाद रेलवे स्टेशन या फल मंडी में खड़े हैं। वहाँ साइनबोर्ड और दुकानदार क्या बोलते हैं? 'भैया, एक किलो मीठे आम दीजिए!' देखा आपने, जो शब्द हमने पाठ में सीखे, वे तुरंत रोज़ की बातचीत में काम आते हैं!",
        simplerExplanationText: "बाज़ार में जाकर प्यार से कहिए — भैया, मीठे आम दीजिए!",
        spokenNarration:
          "अब इसे अपने जीवन में जोड़कर देखिए। जब आप परिवार के साथ बाज़ार जाते हैं और विनम्रता से कहते हैं — भैया, ताज़े फल दीजिए — तो वही पाठ की पढ़ाई असल काम आती है!",
        simplerSpokenNarration: "बाज़ार में फल खरीदते समय हिन्दी शब्दों का प्रयोग ज़रूर करें!",
        keywords: hTerms,
        whiteboardLines: [
          { kind: "rule", label: "बातचीत", text: "भैया, एक किलो मीठे आम दीजिए।" },
          { kind: "note", label: "संस्कार", text: "विनम्र और स्पष्ट शब्दों का प्रयोग करें" },
        ],
      },
      {
        conceptTitle: "4. पाठ का सारांश और अभ्यास के लिए तैयारी",
        learningObjective: "पूरे पाठ के मुख्य शब्दों और वाक्यों को दोहराना।",
        whyItMatters: "दोहराने से उच्चारण और लेखन दोनों पक्के हो जाते हैं।",
        misconceptionCleared: "हर शब्द को ध्यान से बोलकर पढ़ने से मात्रा की गलतियाँ अपने आप दूर होती हैं।",
        explanationText: `शाबाश! आज हमने "${hTitle}" से सीखा: ${hSummary} अब आप बिना डर के छोटे हिन्दी वाक्य पढ़ और बोल सकते हैं। आइए अब अभ्यास गतिविधि में अपना ज्ञान परखें!`,
        simplerExplanationText: "बहुत बढ़िया! अब आप आज के पाठ के शब्द पहचानने के लिए तैयार हैं!",
        spokenNarration: `बहुत बढ़िया बच्चों! आपने "${hTitle}" का पूरा अर्थ और उदाहरण समझ लिए हैं। अब नीचे दिए गए मज़ेदार अभ्यास को पूरा करें!`,
        simplerSpokenNarration: "शाबाश! अब अभ्यास करने के लिए आगे बढ़ें।",
        keywords: hTerms,
        whiteboardLines: [
          { kind: "heading", label: "निष्कर्ष", text: hSummary },
        ],
      },
    ];
  }

  /* ---------------- 4. CLASS 10 PHYSICS — OHM'S LAW / OPTICS / ELECTROMAGNETISM ---------------- */
  if (theme === "physics-ohms-law" && lang === "en") {
    return [
      {
        conceptTitle: "1. Why Does Higher Voltage Push More Current?",
        learningObjective: "Understand Potential Difference (V) as electrical push and Resistance (R) as opposition.",
        whyItMatters: "Every charger, LED bulb, and home inverter is engineered using V = I × R to prevent overheating.",
        difficultWordTip: {
          word: "Resistance (R)",
          simpleMeaning: "How strongly a wire or resistor slows down moving electric charges, measured in Ohms (Ω).",
        },
        misconceptionCleared: "A battery does NOT 'use up' electrons like fuel; it supplies electrical energy push (Voltage) that moves electrons around the closed loop.",
        explanationText:
          "Picture water flowing through a garden pipe. Raising the water tank higher creates stronger pressure (Voltage, V). Narrowing the pipe creates friction against the flow (Resistance, R). In an electric wire, current (I) rises cleanly whenever Voltage increases or Resistance drops!",
        simplerExplanationText:
          "Voltage is the push, Resistance is the squeeze on the pipe, and Current is how fast electricity flows!",
        spokenNarration:
          "Think of electricity like water flowing in a pipe. Voltage is the push from the battery, resistance is how narrow the wire feels, and current is the actual flow of charge. When you push harder, current rises!",
        simplerSpokenNarration:
          "Bigger push means faster electrical flow; tighter pipe means slower flow.",
        keywords: ["Voltage (V)", "Current (I)", "Resistance (R)", "Ohm's Law"],
        whiteboardLines: [
          { kind: "heading", label: "Intuition", text: "Electrical Push (V) ÷ Wire Opposition (R) = Current (I)" },
          { kind: "formula", label: "Ohm's Law", text: "V = I × R    (at constant temperature)" },
        ],
      },
      {
        conceptTitle: "2. Deriving & Testing V = I × R in the Circuit Lab",
        learningObjective: "Predict current changes accurately as Voltage and Resistance vary.",
        whyItMatters: "Board numericals and circuit troubleshooting rely on predicting V, I, or R from the other two.",
        misconceptionCleared: "Increasing resistance decreases current; increasing voltage increases current linearly in ohmic conductors.",
        explanationText:
          "Try adjusting the Voltage and Resistance sliders on our live circuit diagram! Double a 6 V battery to 12 V across a fixed 4 Ω resistor, and current doubles from 1.5 A to 3.0 A. This linear proportionality between V and I at constant temperature is Georg Ohm's Law: V = I × R.",
        simplerExplanationText:
          "Keep the wire the same and double the batteries — twice as much current lights the bulb brighter!",
        spokenNarration:
          "Watch the live circuit simulation: when voltage doubles across a fixed 4 Ohm resistor, current doubles from 1.5 Amperes to 3 Amperes. That exact ratio V over I stays constant as the resistance R.",
        simplerSpokenNarration:
          "Double the battery power and current doubles too! That rule is V equals I times R.",
        keywords: ["V = I × R", "1 Volt / 1 Ohm = 1 Amp", "Ammeter"],
        whiteboardLines: [
          { kind: "equation", label: "Formula", text: "I = V ÷ R   |   R = V ÷ I" },
          { kind: "step", label: "Live Case", text: "If V = 12 V and R = 4 Ω → I = 12 ÷ 4 = 3 A" },
        ],
        quickCheck: {
          question: "If a 10 V battery connects across a 5 Ω lamp, what current flows through the filament?",
          options: ["2 A (since I = V ÷ R = 10 ÷ 5)", "50 A", "0.5 A"],
          correctIndex: 0,
          explanation: "Excellent! Dividing Voltage (10 V) by Resistance (5 Ω) yields I = 2 Amperes.",
          adaptiveSupport: {
            misconceptionNote: "Careful—students often accidentally multiply V × R instead of dividing V ÷ R to find I!",
            alternateSimpleExplanation: "Use the Ohm triangle trick: cover I with your thumb—V stays on top divided by R underneath (I = V ÷ R).",
            alternateExample: "Think of splitting ₹10 equally among 5 friends: 10 ÷ 5 = 2 each (not 50!).",
            gentlerCheckQuestion: "Using I = V ÷ R, if V = 8 V and R = 2 Ω, what is 8 divided by 2?",
            gentlerOptions: ["4 A", "16 A"],
            gentlerCorrectIndex: 0,
            correctPraise: "Spot on! 8 ÷ 2 = 4 A. You have mastered Ohm's triangle!",
            challengePrompt: "What happens to total equivalent resistance if two 6 Ω resistors are rewired from series to parallel?",
          },
        },
      },
      {
        conceptTitle: "3. Series vs Parallel Wiring in Our Homes",
        learningObjective: "Distinguish series current-sharing paths from independent parallel household circuits.",
        whyItMatters: "Explains why switching off a bathroom light never turns off the living room refrigerator!",
        misconceptionCleared: "Wiring house lights in series would dim every bulb and turn off the whole house whenever one bulb fails.",
        explanationText:
          "In a Series circuit, electricity has only one road: total resistance grows (R = R1 + R2) and one break stops everything. In Parallel wiring, electricity splits across independent lanes: every appliance gets full voltage independently and overall resistance drops cleanly (1/R = 1/R1 + 1/R2).",
        simplerExplanationText:
          "Series is one single bridge; Parallel is multiple side-by-side lanes so closing one lane leaves traffic flowing!",
        spokenNarration:
          "Why does your ceiling fan keep spinning when you switch off a bedroom bulb? Because home wiring connects appliances in parallel branches—each gets full voltage independently without blocking the others!",
        simplerSpokenNarration:
          "Parallel wires give every light its own lane so switching one off leaves the rest working!",
        keywords: ["Series R = R1+R2", "Parallel 1/R", "230 V Mains"],
        whiteboardLines: [
          { kind: "equation", label: "Series", text: "R_eq = R₁ + R₂  (Same current I)" },
          { kind: "equation", label: "Parallel", text: "1/R_eq = 1/R₁ + 1/R₂  (Same voltage V)" },
        ],
      },
      {
        conceptTitle: "4. Exam-Ready Summary & Derivations Check",
        learningObjective: "Synthesize V = IR graph linearity, series/parallel rules, and units cleanly.",
        whyItMatters: "Locks in high-scoring Physics numericals and circuit reasoning for Class 10 board exams.",
        misconceptionCleared: "Filament lamps bend slightly away from straight-line Ohm graphs only when temperature rises dramatically.",
        explanationText:
          "Recap: 1) V = I × R holds when temperature is constant (V vs I graph is a straight line through the origin). 2) Series adds resistance; Parallel reduces resistance and preserves independent appliance switching. Explore our Class 10 Formula Sheet & Question Bank in Practice/Review next!",
        simplerExplanationText: "Remember: V = I × R, parallel keeps home bulbs independent, and Ohms (Ω) measure resistance!",
        spokenNarration:
          "Fantastic! You now know why current rises with voltage, drops with higher resistance, and why parallel circuits keep every room in your home independent. Test yourself with the Class 10 Exam Mastery tools next!",
        simplerSpokenNarration: "Well done! V equals I times R and parallel home circuits are now crystal clear!",
        keywords: ["Ohm's Law", "Ammeter in Series", "Voltmeter in Parallel"],
        whiteboardLines: [
          { kind: "formula", label: "Board Recap", text: "V = I × R  |  Slope of V–I graph = Resistance R" },
        ],
      },
    ];
  }

  /* ---------------- 5. CLASS 10 PHYSICS — CURVED MIRROR OPTICS ---------------- */
  if (theme === "physics-optics-rays" && lang === "en") {
    return [
      {
        conceptTitle: "1. Why Does a Spoon Reflect You Both Upright and Upside Down?",
        learningObjective: "Understand how curved mirror geometry bends parallel rays toward a focal point.",
        whyItMatters: "Car headlights, dentists' mirrors, solar cookers, and shaving mirrors all rely on curved mirror foci.",
        difficultWordTip: {
          word: "Principal Focus (F)",
          simpleMeaning: "The exact point where parallel rays meet (converge) after bouncing off a concave mirror.",
        },
        misconceptionCleared: "Curved mirrors do not break the Law of Reflection (angle i = angle r); each tiny point tilts inward like a bowl.",
        explanationText:
          "Look at the inner hollow side of a shiny steel spoon: up close your reflection looks huge and upright, yet step back and your face flips upside down! A concave mirror curves inward like a cave so incoming parallel light rays reflect cleanly through one focal point F (at half the Center of Curvature C).",
        simplerExplanationText:
          "A curved spoon bounces light inward toward one bright meeting spot called Focus F!",
        spokenNarration:
          "Have you ever looked into the hollow inside of a shiny spoon? Close up you look giant and upright, but hold it away and you flip upside down! A concave mirror works just like that spoon by bending light rays toward one focal point F.",
        simplerSpokenNarration: "A curved spoon mirror gathers parallel light rays neatly to one focal point!",
        keywords: ["Pole (P)", "Focus (F)", "Center (C)", "R = 2f"],
        whiteboardLines: [
          { kind: "heading", label: "Mirror Geometry", text: "Pole (P)  |  Principal Focus (F)  |  Center (C)" },
          { kind: "formula", label: "Key Relation", text: "Radius of Curvature R = 2 × f" },
        ],
      },
      {
        conceptTitle: "2. Tracing Ray Diagrams & Image Flip",
        learningObjective: "Trace two golden rays to locate real inverted vs virtual erect images.",
        whyItMatters: "Drawing just two rays lets you predict where any image forms without memorizing a huge table!",
        misconceptionCleared: "Images form where TWO reflected rays intersect—not only where parallel lines go.",
        explanationText:
          "You only need two easy rules: Rule 1—a ray entering parallel to the Principal Axis exits through Focus F. Rule 2—a ray passing through Center C hits the mirror perpendicularly and bounces right back along itself. Watch the live simulation slider move the object across C, F, and P!",
        simplerExplanationText:
          "Parallel rays go out through Focus F, and Center rays bounce straight back!",
        spokenNarration:
          "Every ray diagram uses two golden rules: parallel in, focus out; and rays passing through Center C bounce straight back along the same line. Move the object position slider to see the image flip and grow!",
        simplerSpokenNarration: "Follow two rays: parallel rays pass through Focus F, and Center rays bounce back.",
        keywords: ["Ray Diagram", "Real Image", "Virtual Image"],
        whiteboardLines: [
          { kind: "step", label: "Ray 1", text: "Parallel to axis → reflects through Focus (F)" },
          { kind: "step", label: "Ray 2", text: "Through Center (C) → reflects straight back" },
        ],
        quickCheck: {
          question: "Where should a dentist hold a concave mirror to see an enlarged, upright image of a tooth?",
          options: [
            "Very close—between the Pole (P) and Focus (F)",
            "Far beyond the Center of Curvature (C)",
            "Exactly at infinity",
          ],
          correctIndex: 0,
          explanation: "Correct! Placing the object inside the Focal Length (between P and F) produces a virtual, erect, and magnified image.",
          adaptiveSupport: {
            misconceptionNote: "Beyond Focus F, a concave mirror creates real inverted (upside-down) images—not helpful for inspecting teeth!",
            alternateSimpleExplanation: "Think back to the steel spoon: your eye looks enlarged and upright ONLY when you bring the spoon very close to your face (inside Focus F).",
            alternateExample: "Shaving or makeup mirrors also hold your face closer than F so pores look upright and magnified.",
            gentlerCheckQuestion: "With a shiny spoon inside Focus F (very close), how does your nose look?",
            gentlerOptions: ["Upright and enlarged", "Tiny and upside down"],
            gentlerCorrectIndex: 0,
            correctPraise: "Yes! Close inside F makes an upright and enlarged virtual image!",
          },
        },
      },
      {
        conceptTitle: "3. Applying the Mirror Equation & Magnification",
        learningObjective: "Calculate image position v and magnification m using New Cartesian signs.",
        whyItMatters: "Predicts exact numerical positions for telescopes, solar concentrators, and optics problems.",
        misconceptionCleared: "Remember distances measured opposite incoming light are negative—for concave mirrors, f is negative!",
        explanationText:
          "By comparing similar geometric triangles between object height and image height, geometry gives two compact equations: Mirror Formula 1/f = 1/v + 1/u and Magnification m = hᵢ/hₒ = −v/u. Measure every distance cleanly from Pole P.",
        simplerExplanationText: "The Mirror Formula connects object distance u, image distance v, and focal length f!",
        spokenNarration:
          "Geometry turns ray diagrams into one clean formula: one over f equals one over v plus one over u, with distances measured carefully from Pole P.",
        simplerSpokenNarration: "Mirror equation connects focal point f with object and image distances u and v.",
        keywords: ["1/f = 1/v + 1/u", "m = -v/u", "Sign Convention"],
        whiteboardLines: [
          { kind: "formula", label: "Mirror Equation", text: "1/f = 1/v + 1/u   |   m = −v/u" },
        ],
      },
      {
        conceptTitle: "4. Summary & Curved Mirror Comparison",
        learningObjective: "Contrast concave focusing mirrors with convex wide-view mirrors.",
        whyItMatters: "Explains why car side-view mirrors are convex ('Objects in mirror are closer than they appear').",
        misconceptionCleared: "Convex mirrors NEVER make inverted real images—they always give diminished, wide-field upright views.",
        explanationText:
          "Recap: Concave mirrors converge light to Focus F (solar cookers, dentist mirrors, headlights). Convex mirrors diverge rays outward so drivers get an upright, wide rear field of view!",
        simplerExplanationText: "Concave curves inward (focuses rays); Convex bulges outward (gives wide car side views)!",
        spokenNarration:
          "Excellent! Remember: concave curves in to concentrate rays or magnify close objects; convex bulges out to show drivers wide road traffic behind them.",
        simplerSpokenNarration: "Great recap! Concave zooms and focuses; convex gives wide car side views!",
        keywords: ["Concave vs Convex", "Solar Cooker", "Rear-View Mirror"],
        whiteboardLines: [
          { kind: "heading", label: "Comparison", text: "Concave: Converging (R=2f)  |  Convex: Wide upright view" },
        ],
      },
    ];
  }

  return null;
}

/**
 * General Concept Teacher Synthesizer: guarantees EVERY topic (across all classes and subjects)
 * teaches like a warm, patient teacher instead of copying verbatim textbook paragraphs,
 * and enforces strict native language purity (`te`, `hi`, `en`).
 */
export function buildConceptTeachingSteps(params: {
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
  theme: VisualTheme;
  classGrade: ClassGrade;
  lang: TeachingLanguage;
  hotspots: { shortTitle: string; explanation: string; realLifeHint: string }[];
  customChunks?: RetrievedChunk[];
  formulas?: { label: string; expression: string }[];
}): TeacherConceptStepContent[] {
  const { subject, lesson, topic, theme, classGrade, lang, hotspots, formulas } = params;
  const band = getGradeBandTier(classGrade);

  // 1. Check rich curated pedagogy modules first
  const curated = buildThemePedagogy(theme, topic, subject, lang, band);
  if (curated && curated.length === 4) {
    // Double-check strict language purity even on curated output
    const sampleCheck = validateLanguagePurity(curated[0].explanationText, lang);
    if (sampleCheck.isValid) {
      return curated;
    }
  }

  // 2. Dynamic pure native-language teacher synthesis (NEVER dumps raw English ragContent into Telugu/Hindi)
  if (lang === "te") {
    const titleTe = extractTeluguPhrase(topic.title.te, "ఈరోజు పాఠం");
    const summaryTe = extractTeluguPhrase(topic.summary.te, "ఈ ముఖ్యమైన భావాన్ని అర్థం చేసుకుందాం.");
    const kp1Te = extractTeluguPhrase(topic.keyPoints[0]?.te, summaryTe);
    const kp2Te = extractTeluguPhrase(topic.keyPoints[1]?.te, kp1Te);
    const kp3Te = extractTeluguPhrase(topic.keyPoints[2]?.te, kp2Te);
    const ex1Te = extractTeluguPhrase(topic.examples[0]?.te, "మన చుట్టూ ఉన్న నిత్యజీవితంలో దీనిని గమనించవచ్చు.");
    const ex2Te = extractTeluguPhrase(topic.examples[1]?.te, ex1Te);
    const terms = getTeluguTopicTerms(topic);
    const introHook = makeDepthPrefix(band, "te");

    const pageTextTe = topic.textbookPageText?.te ? extractTeluguPhrase(topic.textbookPageText.te, summaryTe) : undefined;
    const stdExplTe = topic.standardExplanation?.te ? extractTeluguPhrase(topic.standardExplanation.te, summaryTe) : undefined;

    if (pageTextTe) {
      return [
        {
          conceptTitle: `1. పాఠ్యపుస్తక పఠనం: ${titleTe}`,
          learningObjective: `${titleTe} పాఠ్యపుస్తక పేజీని శ్రద్ధగా చదవడం మరియు పదాలను గుర్తించడం.`,
          whyItMatters: "ముందుగా పుస్తకాన్ని స్పష్టంగా చదివితే పదాల ఉచ్చారణ మరియు భావం సులభంగా అర్థమవుతాయి.",
          difficultWordTip: {
            word: terms[0],
            simpleMeaning: summaryTe,
          },
          misconceptionCleared: "కంగారుపడకుండా ప్రతీ పదాన్ని శ్రద్ధగా చూస్తూ నాతో కలిసి చదవండి.",
          explanationText: `నమస్కారం! రండి, మన తెలంగాణ పాఠ్యపుస్తకంలోని ఈ పేజీని కలిసి చదువుదాం. పుస్తకంలోని పదాలను శ్రద్ధగా చూస్తూ నాతో పాటు చదవండి: "${pageTextTe}"`,
          simplerExplanationText: `పుస్తకం చదువుదాం: "${pageTextTe}"`,
          spokenNarration: `నమస్కారం పిల్లలు! రండి, ఈ పేజీని నాతో కలిసి చదువుదాం: "${pageTextTe}"`,
          simplerSpokenNarration: `పుస్తకం చదువుదాం: "${pageTextTe}"`,
          keywords: terms.slice(0, 3),
          whiteboardLines: [
            { kind: "heading", label: "పాఠ్యపుస్తకం", text: titleTe },
            { kind: "note", label: "పుస్తకంలోని వాక్యాలు", text: pageTextTe },
          ],
        },
        {
          conceptTitle: `2. గురువుగారి సరళ వివరణ: ${titleTe}`,
          learningObjective: "చదివిన పాఠ్యపుస్తక భాగాన్ని చిన్న పిల్లలకు అర్థమయ్యేలా సులభంగా తెలుసుకోవడం.",
          whyItMatters: "భావం అర్థమైతే బొమ్మలను చూసి సొంతంగా మాట్లాడవచ్చు మరియు ప్రశ్నలకు జవాబులు చెప్పవచ్చు.",
          misconceptionCleared: "బట్టి పట్టడం కంటే బొమ్మలో ఏం జరుగుతుందో చూడటం చాలా ముఖ్యం.",
          explanationText: `ఇప్పుడు ఈ పేజీలోని ముఖ్య భావాన్ని మన తరగతికి తగినట్లుగా సులభంగా అర్థం చేసుకుందాం: ${stdExplTe || kp1Te} పక్కనే ఉన్న బొమ్మలను చూడండి, విషయం స్పష్టమవుతుంది.`,
          simplerExplanationText: `సులభ వివరణ: ${stdExplTe || kp1Te}`,
          spokenNarration: `ఇప్పుడు ఈ పేజీలో ఉన్న విషయాన్ని సులభంగా తెలుసుకుందాం: ${stdExplTe || kp1Te}`,
          simplerSpokenNarration: `సులభంగా గుర్తుంచుకోండి: ${stdExplTe || kp1Te}`,
          keywords: terms.slice(0, 3),
          whiteboardLines: [
            { kind: "step", label: "సులభ వివరణ", text: stdExplTe || kp1Te },
            { kind: "step", label: "ముఖ్య అంశం", text: kp2Te },
          ],
          quickCheck: {
            question: `"${titleTe}" గురించి కింది వాటిలో సరైన వాక్యం ఏది?`,
            options: [
              kp1Te,
              "ఇది మన పుస్తకంలో మరియు జీవితంలో ఎప్పుడూ కనిపించదు",
              "దీనిని అర్థం చేసుకోవడానికి ఎలాంటి బొమ్మ అవసరం లేదు",
            ],
            correctIndex: 0,
            explanation: `భేష్! సరిగ్గా గుర్తించారు: ${kp1Te}`,
            adaptiveSupport: {
              misconceptionNote: "ఒక్క క్షణం ఆలోచించండి — మన చుట్టూ ఉన్న బొమ్మలు మరియు పదాలు ఎప్పుడూ ఒక చక్కని అర్థంతో ఉంటాయి.",
              alternateSimpleExplanation: `ఇంకా తేలికగా చూద్దాం: "${titleTe}" ముఖ్యంగా మనకు "${summaryTe}" గురించి చెబుతోంది.`,
              alternateExample: ex1Te,
              gentlerCheckQuestion: "మన పుస్తకంలో దీనిని ఎలా చూడవచ్చు?",
              gentlerOptions: [ex1Te, "అసలు ఎక్కడా కనిపించదు"],
              gentlerCorrectIndex: 0,
              correctPraise: "శభాష్! సరైన జవాబును గుర్తుపట్టారు!",
            },
          },
        },
        {
          conceptTitle: `3. పదాలు & అభ్యాసం: ${titleTe}`,
          learningObjective: "పాఠ్య భావంలోని పదాలను పలకడం మరియు బొమ్మలతో పోల్చడం.",
          whyItMatters: "పదాలు స్పష్టంగా పలికితే రాయడం మరియు మాట్లాడటం వేగంగా వస్తాయి.",
          misconceptionCleared: "పాఠాలు తరగతి గదికే పరిమితం కాదు; ఇంటిలో, ప్రకృతిలో ప్రతీ చోటా కనిపిస్తాయి.",
          explanationText: `ఇప్పుడు ఈ పేజీలోని పదాలను మరియు బొమ్మలను గమనించండి! ఉదాహరణకు: ${ex1Te} అలాగే: ${ex2Te} మీరు కూడా బొమ్మలోని అంశాలను వేలితో చూపించండి!`,
          simplerExplanationText: `అభ్యాసం: ${ex1Te}`,
          spokenNarration: `ఇప్పుడు అభ్యాసం చేద్దాం. ఉదాహరణకు: ${ex1Te} అలాగే: ${ex2Te} బొమ్మలోని భాగాలను గమనించండి.`,
          simplerSpokenNarration: `చూడండి: ${ex1Te}`,
          keywords: terms.slice(0, 3),
          whiteboardLines: [
            { kind: "rule", label: "ముఖ్య పదం 1", text: ex1Te },
            { kind: "rule", label: "ముఖ్య పదం 2", text: ex2Te },
          ],
        },
        {
          conceptTitle: "4. సారాంశం & ముగింపు",
          learningObjective: "నేర్చుకున్న ముఖ్య అంశాలను ఒక్కసారి గుర్తుకు తెచ్చుకోవడం.",
          whyItMatters: "చివరి పునశ్చరణ వల్ల పాఠం పూర్తిగా మనసులో నిలిచిపోతుంది.",
          misconceptionCleared: "ప్రతి అంశాన్ని చిత్రంతో కలిపి గుర్తుంచుకోవడం బట్టి పట్టడం కంటే పది రెట్లు సులభం.",
          explanationText: `అద్భుతంగా నేర్చుకున్నారు! ఈరోజు "${titleTe}" నుండి మనం గ్రహించిన ముఖ్య సారాంశం: ${kp1Te} మరియు ${kp3Te} ఇప్పుడు మీరు ఈ అంశంపై ప్రశ్నలకు ఆత్మవిశ్వాసంతో సమాధానం ఇవ్వగలరు!`,
          simplerExplanationText: `ముఖ్య సారాంశం: ${kp1Te}`,
          spokenNarration: `చాలా బాగా నేర్చుకున్నారు! చివరగా గుర్తుంచుకోండి: ${kp1Te} అలాగే ${kp3Te} ఇక తదుపరి అభ్యాస ప్రశ్నలను ప్రయత్నించండి!`,
          simplerSpokenNarration: `సూపర్! ${kp1Te} అని గుర్తుంచుకోండి.`,
          keywords: terms,
          whiteboardLines: [
            { kind: "heading", label: "ముఖ్య సారాంశం", text: summaryTe },
            { kind: "rule", label: "గుర్తుంచుకోండి", text: kp1Te },
          ],
        },
      ];
    }

    return [
      {
        conceptTitle: `1. పరిచయం: ${titleTe}`,
        learningObjective: `${titleTe} అంటే ఏమిటో మరియు మన జీవితంలో ఇది ఎందుకు అవసరమో తెలుసుకోవడం.`,
        whyItMatters: "పుస్తకంలోని మాటలను కంఠస్థం చేయకుండా అసలు కారణం తెలుసుకుంటే పరీక్షల్లోనే కాదు జీవితంలోనూ ఉపయోగపడుతుంది.",
        difficultWordTip: {
          word: terms[0],
          simpleMeaning: summaryTe,
        },
        misconceptionCleared: "కేవలం నిర్వచనం చదవడం కంటే — అది ఎందుకు జరుగుతుందో ముందుగా ఊహించి చూడటం చాలా ముఖ్యం.",
        explanationText: `నమస్కారం! ${introHook} ఈరోజు మనం "${titleTe}" గురించి ఆసక్తికరంగా నేర్చుకుందాం. దీని ముఖ్య అర్థం చాలా సులభం: ${summaryTe} పక్కనే ఉన్న బొమ్మలో మొదటి భాగాన్ని గమనించండి.`,
        simplerExplanationText: `చిన్న మాటల్లో: "${titleTe}" అంటే ${summaryTe}`,
        spokenNarration: `నమస్కారం! ${introHook} ఈరోజు మనం "${titleTe}" గురించి కథలాగా తెలుసుకుందాం. అసలు ఇది దేని గురించి అంటే: ${summaryTe}`,
        simplerSpokenNarration: `రండి, "${titleTe}" గురించి సులభంగా నేర్చుకుందాం. ${summaryTe}`,
        keywords: terms.slice(0, 3),
        whiteboardLines: [
          { kind: "heading", label: "పాఠ్యాంశం", text: titleTe },
          { kind: "note", label: "ముఖ్య ఉద్దేశం", text: summaryTe },
        ],
      },
      {
        conceptTitle: "2. ఇది ఎలా పనిచేస్తుంది? (దశలవారీ వివరణ)",
        learningObjective: "భావన వెనుక ఉన్న ప్రధాన నియమం మరియు కారణాన్ని అర్థం చేసుకోవడం.",
        whyItMatters: "విషయం ఎలా పనిచేస్తుందో తెలిస్తే ఎలాంటి కొత్త ప్రశ్నకైనా సులభంగా జవాబు రాయవచ్చు.",
        misconceptionCleared: "ఒక్కసారిగా మొత్తం గుర్తుపెట్టుకోవాలని ఆలోచించకండి — ముందు మొదటి అంశాన్ని అర్థం చేసుకోండి.",
        explanationText: `ఇప్పుడు అసలు "${titleTe}" వెనుక ఉన్న ముఖ్యమైన రహస్యాన్ని దశలవారీగా చూద్దాం. మొదటి దశలో గమనించండి: ${kp1Te} ఆ తర్వాత రెండవ ముఖ్య అంశం ఏమిటంటే: ${kp2Te} ఇలా కారణాలను జతచేసి చదివితే విషయం స్పష్టమవుతుంది.`,
        simplerExplanationText: `రెండు సులభ దశలు: 1) ${kp1Te} 2) ${kp2Te}`,
        spokenNarration: `ఇప్పుడు దీని వెనుక ఉన్న అసలు కారణాన్ని చూద్దాం. ముందుగా గమనించాల్సిన విషయం: ${kp1Te} ఆ తర్వాతి దశలో: ${kp2Te} బొమ్మపై ఉన్న భాగాలను నొక్కి మరొక్కసారి పరిశీలించండి.`,
        simplerSpokenNarration: `మొదట ${kp1Te} అని గుర్తుంచుకోండి, తర్వాత ${kp2Te}`,
        keywords: terms.slice(0, 3),
        whiteboardLines: [
          { kind: "step", label: "దశ 1", text: kp1Te },
          { kind: "step", label: "దశ 2", text: kp2Te },
        ],
        quickCheck: {
          question: `"${titleTe}" గురించి కింది వాటిలో సరైన వాక్యం ఏది?`,
          options: [
            kp1Te,
            "ఇది ప్రకృతిలో మరియు మన జీవితంలో ఎప్పుడూ జరగదు",
            "దీనిని అర్థం చేసుకోవడానికి ఎలాంటి కారణం అవసరం లేదు",
          ],
          correctIndex: 0,
          explanation: `భేష్! సరిగ్గా గుర్తించారు: ${kp1Te}`,
          adaptiveSupport: {
            misconceptionNote: "ఒక్క క్షణం ఆలోచించండి — మన చుట్టూ ఉన్న ప్రకృతి నియమాలు ఎప్పుడూ ఒక ఖచ్చితమైన కారణంతో పనిచేస్తాయి.",
            alternateSimpleExplanation: `ఇంకా తేలికగా చూద్దాం: "${titleTe}" ముఖ్యంగా మనకు "${summaryTe}" గురించి చెబుతోంది.`,
            alternateExample: ex1Te,
            gentlerCheckQuestion: "మన రోజువారీ జీవితంలో దీనిని ఎలా గమనించవచ్చు?",
            gentlerOptions: [ex1Te, "అసలు ఎక్కడా కనిపించదు"],
            gentlerCorrectIndex: 0,
            correctPraise: "శభాష్! రోజువారీ ఉదాహరణతో సరైన జవాబును గుర్తుపట్టారు!",
          },
        },
      },
      {
        conceptTitle: "3. మన చుట్టూ ఉన్న ఉదాహరణలు",
        learningObjective: "పాఠ్య భావాన్ని నిత్యజీవిత సంఘటనలతో సరిపోల్చి చూడటం.",
        whyItMatters: "ఉదాహరణలతో నేర్చుకున్న పాఠం ఎన్నటికీ మర్చిపోము.",
        misconceptionCleared: "పాఠాలు తరగతి గదికే పరిమితం కాదు; ఇంటిలో, పొలంలో, పాఠశాలలో ప్రతీ చోటా కనిపిస్తాయి.",
        explanationText: `ఇప్పుడు దీనిని మన చుట్టూ ఉన్న ప్రపంచంలో చూద్దాం! ఉదాహరణ 1: ${ex1Te} అలాగే మరో చక్కని ఉదాహరణ: ${ex2Te} మీరు కూడా మీ ఇంటి వద్ద ఇలాంటి ఉదాహరణను గమనించవచ్చు!`,
        simplerExplanationText: `నిజ జీవిత ఉదాహరణ: ${ex1Te}`,
        spokenNarration: `ఇప్పుడు మన చుట్టూ జరిగే ఉదాహరణలు చూద్దాం. ఉదాహరణకు: ${ex1Te} అలాగే: ${ex2Te} మీ చుట్టూ ఇలాంటివి ఎక్కడ కనిపించాయో ఆలోచించండి.`,
        simplerSpokenNarration: `ఉదాహరణ చూడండి: ${ex1Te}`,
        keywords: terms.slice(0, 3),
        whiteboardLines: [
          { kind: "rule", label: "ఉదాహరణ 1", text: ex1Te },
          { kind: "rule", label: "ఉదాహరణ 2", text: ex2Te },
        ],
      },
      {
        conceptTitle: "4. సారాంశం & ముగింపు",
        learningObjective: "నేర్చుకున్న ముఖ్య అంశాలను ఒక్కసారి గుర్తుకు తెచ్చుకోవడం.",
        whyItMatters: "చివరి పునశ్చరణ వల్ల పాఠం పూర్తిగా మనసులో నిలిచిపోతుంది.",
        misconceptionCleared: "ప్రతి అంశాన్ని చిత్రంతో కలిపి గుర్తుంచుకోవడం బట్టి పట్టడం కంటే పది రెట్లు సులభం.",
        explanationText: `అద్భుతంగా నేర్చుకున్నారు! ఈరోజు "${titleTe}" నుండి మనం గ్రహించిన ముఖ్య సారాంశం: ${kp1Te} మరియు ${kp3Te} ఇప్పుడు మీరు ఈ అంశంపై ప్రశ్నలకు ఆత్మవిశ్వాసంతో సమాధానం ఇవ్వగలరు!`,
        simplerExplanationText: `ముఖ్య సారాంశం: ${kp1Te}`,
        spokenNarration: `చాలా బాగా నేర్చుకున్నారు! చివరగా గుర్తుంచుకోండి: ${kp1Te} అలాగే ${kp3Te} ఇక తదుపరి అభ్యాస ప్రశ్నలను ప్రయత్నించండి!`,
        simplerSpokenNarration: `సూపర్! ${kp1Te} అని గుర్తుంచుకోండి.`,
        keywords: terms,
        whiteboardLines: [
          { kind: "heading", label: "ముఖ్య సారాంశం", text: summaryTe },
          { kind: "rule", label: "గుర్తుంచుకోండి", text: kp1Te },
        ],
      },
    ];
  }

  if (lang === "hi") {
    const hTitle = extractHindiPhrase(topic.title.hi ?? topic.title.en, "आज का पाठ");
    const hSummary = extractHindiPhrase(topic.summary.hi ?? topic.summary.en, "आइए इस विषय के मुख्य विचार को आसान उदाहरणों से समझें।");
    const hKp1 = extractHindiPhrase(topic.keyPoints[0]?.hi ?? topic.keyPoints[0]?.en, "हर विषय को कारण और उदाहरण के साथ समझना सबसे आसान होता है।");
    const hKp2 = extractHindiPhrase(topic.keyPoints[1]?.hi ?? topic.keyPoints[1]?.en, "पहले शब्दों के अर्थ को जोड़कर पूरा विचार बनाएं।");
    const hEx1 = extractHindiPhrase(topic.examples[0]?.hi ?? topic.examples[0]?.en, "अपने घर, स्कूल और आसपास के जीवन में इस बात को ध्यान से देखें।");
    const hTerms = getHindiTopicTerms(topic);
    const introHook = makeDepthPrefix(band, "hi");

    const pageTextHi = topic.textbookPageText?.hi ? extractHindiPhrase(topic.textbookPageText.hi, hSummary) : undefined;
    const stdExplHi = topic.standardExplanation?.hi ? extractHindiPhrase(topic.standardExplanation.hi, hSummary) : undefined;

    if (pageTextHi) {
      return [
        {
          conceptTitle: `1. पाठ्यपुस्तक पठन: ${hTitle}`,
          learningObjective: `"${hTitle}" के पाठ्यपुस्तक पृष्ठ को ध्यानपूर्वक पढ़ना और शुद्ध उच्चारण सीखना।`,
          whyItMatters: "पहले पुस्तक को स्पष्ट पढ़ने से शब्दों का उच्चारण और भाव आसानी से समझ आ जाता है।",
          difficultWordTip: {
            word: hTerms[0],
            simpleMeaning: hSummary,
          },
          misconceptionCleared: "रटने के बजाय पृष्ठ के शब्दों को देखकर साथ-साथ बोलने का अभ्यास करें।",
          explanationText: `नमस्ते बच्चों! आइए, हमारी पाठ्यपुस्तक के इस पृष्ठ को साथ मिलकर पढ़ते हैं। शब्दों को ध्यान से देखिए और मेरे साथ बोलिए: "${pageTextHi}"`,
          simplerExplanationText: `किताब पढ़ें: "${pageTextHi}"`,
          spokenNarration: `नमस्ते बच्चों! आइए, यह पृष्ठ साथ मिलकर पढ़ते हैं: "${pageTextHi}"`,
          simplerSpokenNarration: `साथ मिलकर पढ़ें: "${pageTextHi}"`,
          keywords: hTerms.slice(0, 3),
          whiteboardLines: [
            { kind: "heading", label: "पाठ्यपुस्तक पृष्ठ", text: hTitle },
            { kind: "note", label: "पृष्ठ के शब्द", text: pageTextHi },
          ],
        },
        {
          conceptTitle: `2. शिक्षक की सरल व्याख्या: ${hTitle}`,
          learningObjective: "पृष्ठ के भाव को छोटे बच्चों की समझ के अनुसार सरल उदाहरणों से जानना।",
          whyItMatters: "जब भाव समझ आ जाता है तो चित्र देखकर अपनी बात कहना बहुत आसान हो जाता है।",
          misconceptionCleared: "चित्र और वास्तविक जीवन के उदाहरण से हर बात तुरंत समझ आ जाती है।",
          explanationText: `अब इस पृष्ठ के मुख्य अर्थ को आसान शब्दों में समझते हैं: ${stdExplHi || hKp1} बोर्ड पर दिए गए चित्र को देखकर भाव समझिए।`,
          simplerExplanationText: `सरल अर्थ: ${stdExplHi || hKp1}`,
          spokenNarration: `आइए, इस पृष्ठ का सरल अर्थ समझते हैं: ${stdExplHi || hKp1}`,
          simplerSpokenNarration: `सरल समझ: ${stdExplHi || hKp1}`,
          keywords: hTerms.slice(0, 3),
          whiteboardLines: [
            { kind: "step", label: "सरल व्याख्या", text: stdExplHi || hKp1 },
            { kind: "step", label: "मुख्य बिंदु", text: hKp2 },
          ],
          quickCheck: {
            question: `"${hTitle}" के बारे में इनमें से कौन-सा कथन सही है?`,
            options: [
              hKp1,
              "यह बात हमारी पुस्तक में कभी नहीं दिखती",
              "बिना समझे रट लेना ही पढ़ाई का एकमात्र तरीका है",
            ],
            correctIndex: 0,
            explanation: `शाबाश! बिल्कुल सही उत्तर: ${hKp1}`,
            adaptiveSupport: {
              misconceptionNote: "थोड़ा ध्यान दें — हर पाठ्यपुस्तक चित्र और सार्थक विचार से जुड़ी होती है।",
              alternateSimpleExplanation: `आइए सरल शब्दों में समझें: "${hTitle}" हमें मुख्य रूप से यह सिखाता है — ${hSummary}`,
              alternateExample: hEx1,
              gentlerCheckQuestion: "इनमें से कौन-सा उदाहरण इस पाठ से जुड़ा है?",
              gentlerOptions: [hEx1, "कोई भी चीज़ कभी काम नहीं करती"],
              gentlerCorrectIndex: 0,
              correctPraise: "बहुत बढ़िया! आपने सही बात तुरंत पकड़ ली!",
            },
          },
        },
        {
          conceptTitle: `3. शब्द व अभ्यास: ${hTitle}`,
          learningObjective: "पाठ के शब्दों का अभ्यास और चित्रों से मिलान करना।",
          whyItMatters: "परिचित शब्दों से बोलना और लिखना दोनों बहुत आसान हो जाते हैं।",
          misconceptionCleared: "स्कूल की सीख चित्रों और दैनिक अनुभवों से हमेशा याद रहती है।",
          explanationText: `आइए इस पृष्ठ के शब्दों को देखें! उदाहरण के लिए: ${hEx1} चित्र में दिए गए भाग को ध्यान से देखिए।`,
          simplerExplanationText: `आसान उदाहरण: ${hEx1}`,
          spokenNarration: `आइए पृष्ठ के शब्दों को देखें! उदाहरण: ${hEx1}`,
          simplerSpokenNarration: `उदाहरण देखिए: ${hEx1}`,
          keywords: hTerms.slice(0, 3),
          whiteboardLines: [
            { kind: "rule", label: "मुख्य शब्द", text: hEx1 },
          ],
        },
        {
          conceptTitle: "4. पाठ का सारांश और आगे का अभ्यास",
          learningObjective: "आज के सभी मुख्य बिंदुओं को संक्षेप में दोहराना।",
          whyItMatters: "त्वरित पुनरावृत्ति से आत्मविश्वास बढ़ता है और लेखन स्पष्ट होता है।",
          misconceptionCleared: "चित्र और उदाहरण के साथ दोहराने से भूलने की संभावना बहुत कम हो जाती है।",
          explanationText: `बहुत बढ़िया! आज "${hTitle}" में हमने समझा: ${hSummary} और ${hKp1} अब आप अभ्यास प्रश्नों को आत्मविश्वास से हल कर सकते हैं!`,
          simplerExplanationText: `मुख्य सारांश: ${hKp1}`,
          spokenNarration: `शाबाश! आपने "${hTitle}" अच्छी तरह समझ लिया। मुख्य बात याद रखें: ${hKp1} अब अभ्यास शुरू करें!`,
          simplerSpokenNarration: `बहुत अच्छे! मुख्य बात: ${hKp1}`,
          keywords: hTerms,
          whiteboardLines: [
            { kind: "heading", label: "निष्कर्ष", text: hSummary },
            { kind: "rule", label: "मुख्य बिंदु", text: hKp1 },
          ],
        },
      ];
    }

    return [
      {
        conceptTitle: `1. परिचय और जिज्ञासा: ${hTitle}`,
        learningObjective: `"${hTitle}" का वास्तविक अर्थ समझना और इसे अपने दैनिक जीवन से जोड़ना।`,
        whyItMatters: "रटने के बजाय कारण और भाव समझने से पढ़ाई हमेशा याद रहती है और बोलना-लिखना भी निखरता है।",
        difficultWordTip: {
          word: hTerms[0],
          simpleMeaning: hSummary,
        },
        misconceptionCleared: "पाठ की पंक्तियाँ ज्यों की त्यों रटने की ज़रूरत नहीं — पहले मुख्य बात का चित्र मन में बनाएं।",
        explanationText: `नमस्ते बच्चों! ${introHook} आज हम "${hTitle}" को बिल्कुल आसान कहानी की तरह समझेंगे। इसका मुख्य विचार यह है: ${hSummary} आइए चित्र के साथ पहला हिस्सा देखें!`,
        simplerExplanationText: `आसान शब्दों में: "${hTitle}" का अर्थ है — ${hSummary}`,
        spokenNarration: `नमस्ते बच्चों! ${introHook} आज हम "${hTitle}" के बारे में मज़ेदार ढंग से सीखेंगे। इसका सरल अर्थ है: ${hSummary}`,
        simplerSpokenNarration: `आइए आसान शब्दों में "${hTitle}" समझते हैं: ${hSummary}`,
        keywords: hTerms.slice(0, 3),
        whiteboardLines: [
          { kind: "heading", label: "आज का विषय", text: hTitle },
          { kind: "note", label: "सरल अर्थ", text: hSummary },
        ],
      },
      {
        conceptTitle: "2. चरण-दर-चरण समझें: कैसे और क्यों?",
        learningObjective: "विषय के मुख्य नियमों और भावों को क्रम से पहचानना।",
        whyItMatters: "जब आधार स्पष्ट हो जाता है तो नए प्रश्नों के उत्तर खुद लिखना आसान हो जाता है।",
        misconceptionCleared: "हर बड़े पाठ को दो छोटे कदमों में बाँटकर पढ़ने से कठिनाई तुरंत दूर हो जाती है।",
        explanationText: `अब इस विषय की दो मुख्य बातें ध्यान से समझिए। पहली बात: ${hKp1} और दूसरी महत्वपूर्ण बात: ${hKp2} बोर्ड पर लिखे दोनों चरणों को चित्र से मिलाकर देखिए।`,
        simplerExplanationText: `दो सरल कदम: 1) ${hKp1} 2) ${hKp2}`,
        spokenNarration: `अब चरण-दर-चरण समझते हैं! पहला बिंदु: ${hKp1} और दूसरा मुख्य बिंदु: ${hKp2}`,
        simplerSpokenNarration: `पहला कदम: ${hKp1} दूसरा कदम: ${hKp2}`,
        keywords: hTerms.slice(0, 3),
        whiteboardLines: [
          { kind: "step", label: "कदम 1", text: hKp1 },
          { kind: "step", label: "कदम 2", text: hKp2 },
        ],
        quickCheck: {
          question: `"${hTitle}" के बारे में इनमें से कौन-सा कथन सही है?`,
          options: [
            hKp1,
            "यह बात केवल किताब के पन्नों तक सीमित है और जीवन में कभी नहीं दिखती",
            "बिना समझे रट लेना ही पढ़ाई का एकमात्र तरीका है",
          ],
          correctIndex: 0,
          explanation: `शाबाश! बिल्कुल सही उत्तर: ${hKp1}`,
          adaptiveSupport: {
            misconceptionNote: "थोड़ा ध्यान दें — हर पाठ किसी न किसी सार्थक विचार और जीवन के अनुभव से जुड़ा होता है।",
            alternateSimpleExplanation: `आइए अलग उदाहरण से समझते हैं: "${hTitle}" हमें मुख्य रूप से यह सिखाता है — ${hSummary}`,
            alternateExample: hEx1,
            gentlerCheckQuestion: "इनमें से कौन-सा उदाहरण हमारे आसपास के जीवन से जुड़ा है?",
            gentlerOptions: [hEx1, "कोई भी चीज़ कभी काम नहीं करती"],
            gentlerCorrectIndex: 0,
            correctPraise: "बहुत बढ़िया! आपने उदाहरण से सही बात तुरंत पकड़ ली!",
          },
        },
      },
      {
        conceptTitle: "3. दैनिक जीवन का परिचित उदाहरण",
        learningObjective: "सीखे गए विचार को घर, स्कूल और बाज़ार की परिस्थितियों में पहचानना।",
        whyItMatters: "परिचित उदाहरण किसी भी विषय को हमेशा के लिए यादगार बना देते हैं।",
        misconceptionCleared: "स्कूल की सीख केवल परीक्षा के लिए नहीं, रोज़मर्रा के अनुभवों में काम आती है।",
        explanationText: `आइए इसे अपने आसपास की दुनिया में देखें! उदाहरण के लिए: ${hEx1} जब आप इस तरह सोचते हैं तो कठिन पाठ भी आसान बन जाता है।`,
        simplerExplanationText: `आसान उदाहरण: ${hEx1}`,
        spokenNarration: `आइए इसे अपने रोज़ के जीवन में देखें! उदाहरण के लिए: ${hEx1} यह आपको तुरंत याद रहेगा!`,
        simplerSpokenNarration: `उदाहरण देखिए: ${hEx1}`,
        keywords: hTerms.slice(0, 3),
        whiteboardLines: [
          { kind: "rule", label: "उदाहरण", text: hEx1 },
        ],
      },
      {
        conceptTitle: "4. पाठ का सारांश और आगे का अभ्यास",
        learningObjective: "आज के सभी मुख्य बिंदुओं को संक्षेप में दोहराना।",
        whyItMatters: "त्वरित पुनरावृत्ति से आत्मविश्वास बढ़ता है और लेखन स्पष्ट होता है।",
        misconceptionCleared: "चित्र और उदाहरण के साथ दोहराने से भूलने की संभावना बहुत कम हो जाती है।",
        explanationText: `बहुत बढ़िया! आज "${hTitle}" में हमने समझा: ${hSummary} और ${hKp1} अब आप अभ्यास प्रश्नों को आत्मविश्वास से हल कर सकते हैं!`,
        simplerExplanationText: `मुख्य सारांश: ${hKp1}`,
        spokenNarration: `शाबाश! आपने "${hTitle}" अच्छी तरह समझ लिया। मुख्य बात याद रखें: ${hKp1} अब अभ्यास शुरू करें!`,
        simplerSpokenNarration: `बहुत अच्छे! मुख्य बात: ${hKp1}`,
        keywords: hTerms,
        whiteboardLines: [
          { kind: "heading", label: "निष्कर्ष", text: hSummary },
          { kind: "rule", label: "मुख्य बिंदु", text: hKp1 },
        ],
      },
    ];
  }

  // English pure conceptual human-teacher flow (rewritten pedagogically from topic properties)
  const titleEn = cleanEnglishTitle(topic.title.en);
  const hook = makeDepthPrefix(band, "en");
  const isSimple = band === "early-primary" || band === "upper-primary";
  const isEnglishSubject = subject.id.includes("english");
  const kp1 = topic.keyPoints[0]?.en ?? topic.summary.en;
  const kp2 = topic.keyPoints[1]?.en ?? topic.keyPoints[0]?.en ?? topic.summary.en;
  const kp3 = topic.keyPoints[2]?.en ?? kp2;
  const ex1 = topic.examples[0]?.en ?? `Look around your classroom or home to spot ${topic.concepts[0] ?? titleEn} in action.`;
  const ex2 = topic.examples[1]?.en ?? ex1;
  const firstConcept = topic.concepts[0] ?? titleEn;
  const secondConcept = topic.concepts[1] ?? hotspots[1]?.shortTitle ?? titleEn;

  const pageTextEn = topic.textbookPageText?.en ?? topic.textbookPageText?.te;
  const stdExplEn = topic.standardExplanation?.en ?? topic.standardExplanation?.te;

  if (pageTextEn) {
    return [
      {
        conceptTitle: `1. Read the Page: ${titleEn}`,
        learningObjective: `Read the official textbook page clearly, practicing pronunciation and vocabulary.`,
        whyItMatters: `Reading the page aloud builds confidence, word recognition, and correct pronunciation.`,
        difficultWordTip: {
          word: firstConcept,
          simpleMeaning: topic.summary.en,
        },
        misconceptionCleared: `Instead of rushing, follow each word on the textbook page carefully with your teacher.`,
        bilingualHelperNote: isEnglishSubject && topic.summary.te ? `తెలుగులో పోలిక: ${topic.summary.te}` : undefined,
        explanationText: `Hello! Let's read this textbook page together. Follow each word on the page carefully with me: "${pageTextEn}"`,
        simplerExplanationText: `Read with me: "${pageTextEn}"`,
        spokenNarration: `Hello! Let's read this textbook page together: "${pageTextEn}"`,
        simplerSpokenNarration: `Let's read along: "${pageTextEn}"`,
        keywords: topic.concepts.slice(0, 3),
        whiteboardLines: [
          { kind: "heading", label: "Textbook Reading", text: titleEn },
          { kind: "note", label: "Printed Page Text", text: pageTextEn },
        ],
      },
      {
        conceptTitle: `2. Teacher's Simple Explanation: ${titleEn}`,
        learningObjective: `Understand the meaning of this page in simple, child-friendly words.`,
        whyItMatters: `Connecting what you read to everyday pictures turns words into real understanding.`,
        misconceptionCleared: `You don't just memorize lines—look at the illustrations to understand the whole picture!`,
        bilingualHelperNote: isEnglishSubject && topic.keyPoints[0]?.te ? `తెలుగులో పోలిక: ${topic.keyPoints[0].te}` : undefined,
        explanationText: `Now let's understand what this page teaches us in simple words: ${stdExplEn || kp1} Look at the illustrations to see how it all connects!`,
        simplerExplanationText: `Simple meaning: ${stdExplEn || kp1}`,
        spokenNarration: `Now let's understand what this page means: ${stdExplEn || kp1}`,
        simplerSpokenNarration: `In simple words: ${stdExplEn || kp1}`,
        keywords: topic.concepts.slice(0, 3),
        whiteboardLines: [
          { kind: "step", label: "Teacher's Explanation", text: stdExplEn || kp1 },
          { kind: "step", label: "Key Idea", text: kp2 },
        ],
        quickCheck: {
          question: `What is the most important lesson from "${titleEn}"?`,
          options: [
            kp1,
            "It never appears anywhere in our textbook or in daily life",
            "You should memorize without looking at the pictures",
          ],
          correctIndex: 0,
          explanation: `Well done! That is exactly right: ${kp1}`,
          adaptiveSupport: {
            misconceptionNote: "Take a moment to look at the illustration again—pictures give us wonderful clues!",
            alternateSimpleExplanation: `Simply put: "${titleEn}" shows us that ${topic.summary.en}`,
            alternateExample: ex1,
            gentlerCheckQuestion: `Can you spot an example of this page around you?`,
            gentlerOptions: [ex1, "Nowhere at all"],
            gentlerCorrectIndex: 0,
            correctPraise: "Excellent observation! You connected the textbook to real life!",
          },
        },
      },
      {
        conceptTitle: `3. Words & Practice: ${titleEn}`,
        learningObjective: `Practice key words, sounds, and actions from this textbook section.`,
        whyItMatters: `Practicing aloud makes new words stay in your memory naturally.`,
        misconceptionCleared: `Learning is active—say the words, point to the pictures, and try the activity!`,
        bilingualHelperNote: isEnglishSubject && topic.examples[0]?.te ? `ఉదాహరణ: ${topic.examples[0].te}` : undefined,
        explanationText: `Let us practice the key words and actions from this page! For example: ${ex1} Look at the textbook illustration and point to what you see.`,
        simplerExplanationText: `Practice: ${ex1}`,
        spokenNarration: `Let's practice the words together! Look at this example: ${ex1}`,
        simplerSpokenNarration: `Practice with me: ${ex1}`,
        keywords: topic.concepts.slice(0, 3),
        whiteboardLines: [
          { kind: "rule", label: "Key Word / Activity", text: ex1 },
        ],
      },
      {
        conceptTitle: `4. Quick Check & Summary: ${titleEn}`,
        learningObjective: `Celebrate what you learned and get ready to practice on your own.`,
        whyItMatters: `A quick wrap-up helps everything you just learned stay firmly in your mind.`,
        misconceptionCleared: `Remembering with pictures is ten times easier than plain memorization.`,
        explanationText: `Super job! Today in "${titleEn}" we read the textbook page and learned: ${topic.summary.en} Keep up the great work!`,
        simplerExplanationText: `Summary: ${kp1}`,
        spokenNarration: `Fantastic work! You did a great job reading and understanding "${titleEn}". Remember: ${kp1}`,
        simplerSpokenNarration: `Great job! Remember: ${kp1}`,
        keywords: topic.concepts,
        whiteboardLines: [
          { kind: "heading", label: "Summary", text: topic.summary.en },
          { kind: "rule", label: "Remember", text: kp1 },
        ],
      },
    ];
  }

  return [
    {
      conceptTitle: `1. Starting With Curiosity: ${titleEn}`,
      learningObjective: `Understand what "${titleEn}" really means and why it matters in everyday life.`,
      whyItMatters: `Understanding why "${firstConcept}" behaves this way turns memorization into real understanding.`,
      difficultWordTip: {
        word: firstConcept,
        simpleMeaning: topic.summary.en,
      },
      misconceptionCleared: `We do not start with a dry textbook definition—first let us see the everyday situation behind ${titleEn}.`,
      bilingualHelperNote: isEnglishSubject ? `తెలుగులో పోలిక: ${topic.summary.te}` : undefined,
      explanationText: isSimple
        ? `Hi there! ${hook} Have you ever wondered about "${titleEn}"? In simple words: ${topic.summary.en} Tap any colourful part on our visual board as we explore why "${firstConcept}" is so interesting!`
        : `${hook} Welcome to Class ${classGrade} ${subject.name.en}—Lesson ${lesson.order}: "${titleEn}". Before looking at any formal rule, ask yourself why this idea shows up around us: ${topic.summary.en} Let us trace each part on the visual diagram step by step.`,
      simplerExplanationText: `Think of "${titleEn}" simply like this: ${topic.summary.en}`,
      spokenNarration: `Hello! ${hook} Today let us explore "${titleEn}" together—not by repeating a textbook, but by seeing how it truly works! Put simply: ${topic.summary.en}`,
      simplerSpokenNarration: `Let us discover "${titleEn}" in a super easy way: ${topic.summary.en}`,
      keywords: topic.concepts.slice(0, 3),
      whiteboardLines: [
        { kind: "heading", label: "Big Question", text: `How does ${titleEn} work in real life?` },
        ...(formulas && formulas[0]
          ? [{ kind: "formula" as const, label: formulas[0].label, text: formulas[0].expression }]
          : [{ kind: "note" as const, label: "Plain Meaning", text: topic.summary.en }]),
      ],
    },
    {
      conceptTitle: `2. How & Why It Works Step by Step`,
      learningObjective: `Break "${secondConcept}" down into clear cause-and-effect steps.`,
      whyItMatters: `Knowing how the pieces connect lets you solve brand-new problems confidently.`,
      misconceptionCleared: `Notice how each detail builds naturally from the previous step—nothing happens randomly.`,
      bilingualHelperNote: isEnglishSubject && topic.keyPoints[0]?.te ? `తెలుగులో పోలిక: ${topic.keyPoints[0].te}` : undefined,
      explanationText: isSimple
        ? `Let us break this into two tiny easy steps! First, notice that ${kp1} Next, see what happens right after: ${kp2} Watch the visual picture highlight each step!`
        : `Now let us unpack the mechanism carefully in two clear steps. First: ${kp1} Why does that lead to the next stage? Look closely: ${kp2}${formulas && formulas[0] ? ` Notice how our key expression (${formulas[0].expression}) captures this relationship neatly.` : ""}`,
      simplerExplanationText: `Two bite-sized steps: Step 1 — ${kp1} Step 2 — ${kp2}`,
      spokenNarration: `Now let us look at how this works step by step! First, remember that ${kp1} Right after that, ${kp2}`,
      simplerSpokenNarration: `Step one: ${kp1} Step two: ${kp2}`,
      keywords: topic.concepts.slice(0, 3),
      whiteboardLines: [
        { kind: "step", label: "Step 1", text: kp1 },
        { kind: "step", label: "Step 2", text: kp2 },
      ],
      quickCheck: {
        question: `Quick Check: Which idea accurately explains how "${titleEn}" works?`,
        options: [
          kp1,
          `${firstConcept} only happens if sunlight and motion both stop completely everywhere.`,
          `It has nothing to do with everyday objects around us.`,
        ],
        correctIndex: 0,
        explanation: `Great thinking! That captures the heart of the concept: ${kp1}`,
        adaptiveSupport: {
          misconceptionNote: `Notice carefully: concepts in ${subject.name.en} always connect directly to observable clues around us rather than happening only in extremes.`,
          alternateSimpleExplanation: `Let us look at it from a totally different angle! Instead of tricky words, picture this: ${topic.summary.en}`,
          alternateExample: ex1,
          gentlerCheckQuestion: `Which everyday observation shows "${titleEn}" right near us?`,
          gentlerOptions: [ex1, "Turning off gravity forever"],
          gentlerCorrectIndex: 0,
          correctPraise: `Nice recovery! Connecting "${ex1}" directly proves you understand how it works!`,
          challengePrompt:
            classGrade >= 5
              ? `Try applying "${secondConcept}" to explain a new situation in your notebook: why does ${kp2}`
              : undefined,
        },
      },
    },
    {
      conceptTitle: `3. Familiar Everyday Examples & Real Life`,
      learningObjective: `Spot "${titleEn}" in homes, nature, and Indian daily life.`,
      whyItMatters: `Real-world examples glue ideas to your memory effortlessly.`,
      misconceptionCleared: `School learning is not trapped inside pages—you witness these exact principles daily.`,
      explanationText: `Look at where you can spot this outside your textbook! Example 1: ${ex1} And look at another relatable scene: ${ex2} Seeing concepts happen in everyday life makes them unforgettable.`,
      simplerExplanationText: `Look around you! For example: ${ex1}`,
      spokenNarration: `Let us bring this out of the textbook into real life! For example, ${ex1} Even better, ${ex2} Watch how the visual matches this scene!`,
      simplerSpokenNarration: `Real-life example time! ${ex1}`,
      keywords: topic.concepts.slice(1, 4),
      whiteboardLines: [
        { kind: "rule", label: "Everyday Scene 1", text: ex1 },
        ...(ex2 !== ex1 ? [{ kind: "rule" as const, label: "Everyday Scene 2", text: ex2 }] : []),
      ],
    },
    {
      conceptTitle: `4. Pulling Everything Together`,
      learningObjective: `Review the complete mental model of "${titleEn}".`,
      whyItMatters: `Summarizing in plain words locks the concept into long-term memory before practice.`,
      misconceptionCleared: `Focus on the big story and cause-and-effect chain rather than memorizing isolated sentences.`,
      explanationText: `Awesome work following through! Here is the whole picture in one glance: ${topic.summary.en} Key reminder: ${kp3} Whenever someone asks about "${titleEn}", start with a real example and build step by step!`,
      simplerExplanationText: `You nailed it! Remember the big idea: ${topic.summary.en}`,
      spokenNarration: `Fantastic focus today! To wrap up "${titleEn}": ${kp1} And always keep that real-life picture in mind: ${ex1}`,
      simplerSpokenNarration: `Way to go! Remember: ${topic.summary.en}`,
      keywords: topic.concepts.slice(0, 4),
      whiteboardLines: [
        { kind: "heading", label: "Core Takeaway", text: topic.summary.en },
        ...(formulas && formulas[0]
          ? [{ kind: "formula" as const, label: "Formula / Rule", text: formulas[0].expression }]
          : [{ kind: "rule" as const, label: "Remember", text: kp3 }]),
      ],
    },
  ];
}

/**
 * Generates adaptive doubt-answering response in the requested TeachingLanguage (`en` | `te` | `hi`),
 * weaving in imaginative out-of-the-box everyday childhood analogies instead of dry textbook definitions.
 */
export function synthesizeNativeDoubtAnswer(params: {
  question: string;
  retrieved: RetrievedChunk[];
  topicTitle: string;
  topic?: SyllabusTopic;
  lang: TeachingLanguage;
}): RagAskResponse {
  const { question, retrieved, topicTitle, topic, lang } = params;
  const effectiveTitle = topicTitle || topic?.title[lang === "te" ? "te" : "en"] || "Lesson Concept";
  const analogy = findOutOfTheBoxAnalogy(question, effectiveTitle, lang);

  if (lang === "te") {
    const tTitle = extractTeluguPhrase(topic?.title.te ?? effectiveTitle, "ఈ ముఖ్య పాఠ్యాంశం");
    const parts = [
      `మీరు చాలా మంచి సందేహం అడిగారు! పుస్తకంలోని నిర్వచనం కంటే మన ఇంటి పరిసరాల ఉదాహరణతో దీనిని సులభంగా అర్థం చేసుకుందాం:`,
      `🌟 ఆలోచించండి: ${analogy.story}`,
      `💡 ముఖ్యమైన విషయం: ${analogy.takeaway}`,
      `ఇప్పుడు "${tTitle}" భావన ఎంత సహజమో మీకే అర్థమైంది కదా! ఇంకా ఏదైనా పదం అర్థం కాకపోతే నిస్సందేహంగా అడగండి.`,
    ];

    return {
      question,
      answer: parts.join("\n\n"),
      teachingLanguage: "te",
      mode: "rag-synthesizer",
      retrievedChunks: retrieved,
    };
  }

  if (lang === "hi") {
    const hTitle = extractHindiPhrase(
      topic?.title.hi ?? topic?.title.en ?? effectiveTitle,
      "इस पाठ के मुख्य बिंदु",
    );
    const parts = [
      `बहुत ही बढ़िया सवाल पूछा आपने! आइए इसे किताबी परिभाषा के बिना अपने घर के सरल उदाहरण से समझते हैं:`,
      `🌟 ज़रा सोचिए: ${analogy.story}`,
      `💡 मुख्य बात: ${analogy.takeaway}`,
      `अब देखिए "${hTitle}" को समझना कितना आसान हो गया! अगर कोई और शब्द पूछना हो तो बेझिझक कहें।`,
    ];

    return {
      question,
      answer: parts.join("\n\n"),
      teachingLanguage: "hi",
      mode: "rag-synthesizer",
      retrievedChunks: retrieved,
    };
  }

  // English patient explanation grounded in out-of-the-box everyday analogy
  const answerParts = [
    `That is a wonderful question about "${effectiveTitle}"! Let's look at this with a simple everyday picture instead of memorizing a dry textbook line:`,
    `🌟 Picture this: ${analogy.story}`,
    `💡 Key takeaway: ${analogy.takeaway}`,
    `See how natural and simple that is? Feel free to ask another question anytime!`,
  ];

  return {
    question,
    answer: answerParts.join("\n\n"),
    teachingLanguage: "en",
    mode: "rag-synthesizer",
    retrievedChunks: retrieved,
  };
}

export function buildSegmentsFromSteps(
  steps: TeacherConceptStepContent[],
  topicId: string,
): TeachingSegment[] {
  const stageList: TeachingSegment["stage"][] = ["welcome", "concept", "example", "summary"];
  return steps.map((st, idx) => ({
    id: `seg-${topicId}-${idx}`,
    stage: stageList[idx] ?? "concept",
    title: st.conceptTitle,
    spokenText: st.explanationText,
    boardTitle: st.conceptTitle,
    boardBullets: st.whiteboardLines.map((w) => w.text),
    whiteboardLines: st.whiteboardLines,
    highlightTerm: st.keywords[0],
  }));
}
