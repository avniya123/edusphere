import type { Localized, TeachingLanguage } from "@/types";

/**
 * English / Telugu / Hindi strings for the student shell (sidebar, header, tutor drawer) and
 * the dashboard. `{name}`-style placeholders are filled by `tr()`.
 */
type Tri = Record<TeachingLanguage, string>;

const S = {
  tagline: { en: "Learn • Practice • Grow", te: "నేర్చుకో • సాధన చెయ్ • ఎదుగు", hi: "सीखो • अभ्यास करो • आगे बढ़ो" },
  classLabel: { en: "Class {n}", te: "{n}వ తరగతి", hi: "कक्षा {n}" },
  stars: { en: "Stars", te: "నక్షత్రాలు", hi: "सितारे" },
  starsCount: { en: "{n} Stars", te: "{n} నక్షత్రాలు", hi: "{n} सितारे" },
  profile: { en: "Open profile menu", te: "ప్రొఫైల్ మెనూ తెరవండి", hi: "प्रोफ़ाइल मेनू खोलें" },
  classBadge: { en: "Your class", te: "మీ తరగతి", hi: "आपकी कक्षा" },

  needHelp: { en: "Need Help?", te: "సహాయం కావాలా?", hi: "मदद चाहिए?" },
  askTutor: { en: "Ask Tutor!", te: "ట్యూటర్‌ని అడగండి!", hi: "ट्यूटर से पूछो!" },
  openTutor: { en: "Open the AI tutor", te: "AI ట్యూటర్‌ని తెరవండి", hi: "AI ट्यूटर खोलें" },
  primaryNav: { en: "Primary", te: "ప్రధాన మెనూ", hi: "मुख्य मेनू" },
  mobileNav: { en: "Student navigation", te: "విద్యార్థి మెనూ", hi: "छात्र मेनू" },

  welcome: {
    en: "Welcome back, {name}! What would you like to learn today?",
    te: "తిరిగి స్వాగతం, {name}! ఈ రోజు ఏమి నేర్చుకుందాం?",
    hi: "वापसी पर स्वागत है, {name}! आज आप क्या सीखना चाहेंगे?",
  },
  stageInteractive: { en: "Interactive Learning", te: "ఇంటరాక్టివ్ లెర్నింగ్", hi: "इंटरैक्टिव सीखना" },
  stageVisual: { en: "Visual Concept Learning", te: "చిత్రాలతో భావనలు", hi: "चित्रों से अवधारणाएँ" },
  stageExam: { en: "Exam & Concept Mastery", te: "పరీక్షలు & భావనల పట్టు", hi: "परीक्षा और अवधारणा पर पकड़" },

  continueLearning: { en: "Continue Learning", te: "నేర్చుకోవడం కొనసాగించండి", hi: "सीखना जारी रखें" },
  continue: { en: "Continue", te: "కొనసాగించు", hi: "जारी रखें" },
  complete: { en: "{n}% Complete", te: "{n}% పూర్తయింది", hi: "{n}% पूरा" },
  lessonProgress: { en: "Lesson progress", te: "పాఠం పురోగతి", hi: "पाठ की प्रगति" },

  mySubjects: { en: "My Subjects", te: "నా విషయాలు", hi: "मेरे विषय" },
  viewAll: { en: "View All", te: "అన్నీ చూడండి", hi: "सभी देखें" },
  startLearning: { en: "Start Learning", te: "నేర్చుకోవడం ప్రారంభించండి", hi: "सीखना शुरू करें" },
  chapters: { en: "{n} Chapters", te: "{n} అధ్యాయాలు", hi: "{n} अध्याय" },
  board: { en: "Telangana SCERT", te: "తెలంగాణ SCERT", hi: "तेलंगाना SCERT" },
  langEnglish: { en: "English", te: "English", hi: "English" },
  langTelugu: { en: "తెలుగు", te: "తెలుగు", hi: "తెలుగు" },
  langHindi: { en: "हिन्दी", te: "हिन्दी", hi: "हिन्दी" },
  offlineSaved: { en: "Saved offline", te: "ఆఫ్‌లైన్‌లో సేవ్ అయింది", hi: "ऑफ़लाइन सहेजा गया" },
  offlinePartial: { en: "Partly saved", te: "కొంత సేవ్ అయింది", hi: "आंशिक रूप से सहेजा" },
  offlineDownloading: { en: "Downloading {n}%", te: "డౌన్‌లోడ్ అవుతోంది {n}%", hi: "डाउनलोड हो रहा है {n}%" },
  offlineNot: { en: "Not downloaded", te: "డౌన్‌లోడ్ కాలేదు", hi: "डाउनलोड नहीं हुआ" },
  offlineNone: { en: "Online only", te: "ఆన్‌లైన్ మాత్రమే", hi: "केवल ऑनलाइन" },
  offlineHint: {
    en: "Offline status of this textbook inside the app",
    te: "ఈ పాఠ్యపుస్తకం యాప్‌లో ఆఫ్‌లైన్ స్థితి",
    hi: "ऐप के अंदर इस पाठ्यपुस्तक की ऑफ़लाइन स्थिति",
  },

  todaysPractice: { en: "Today's Practice", te: "ఈ రోజు అభ్యాసం", hi: "आज का अभ्यास" },
  startPractice: { en: "Start Practice", te: "అభ్యాసం ప్రారంభించండి", hi: "अभ्यास शुरू करें" },
  practiceQuiz: { en: "Quick quiz", te: "చిన్న క్విజ్", hi: "छोटी प्रश्नोत्तरी" },
  practiceActivity: { en: "Play an activity", te: "ఒక ఆట ఆడండి", hi: "एक गतिविधि खेलें" },
  practiceActivityHint: {
    en: "Chess, science labs and brain puzzles",
    te: "చెస్, సైన్స్ ల్యాబ్‌లు, మైండ్ పజిల్స్",
    hi: "शतरंज, विज्ञान प्रयोगशाला और पहेलियाँ",
  },
  practiceChallenge: { en: "Daily challenge", te: "రోజువారీ సవాలు", hi: "दैनिक चुनौती" },
  practiceChallengeHint: {
    en: "Earn stars with a short challenge",
    te: "చిన్న సవాలుతో నక్షత్రాలు గెలవండి",
    hi: "छोटी चुनौती से सितारे जीतें",
  },
  practiceEmpty: {
    en: "Complete a lesson to unlock today's practice.",
    te: "ఈ రోజు అభ్యాసం కోసం ఒక పాఠం పూర్తి చేయండి.",
    hi: "आज का अभ्यास खोलने के लिए एक पाठ पूरा करें।",
  },

  myProgress: { en: "My Progress", te: "నా పురోగతి", hi: "मेरी प्रगति" },
  details: { en: "Details", te: "వివరాలు", hi: "विवरण" },
  overall: { en: "Overall", te: "మొత్తం", hi: "कुल" },
  lessonsDone: { en: "Lessons done", te: "పూర్తయిన పాఠాలు", hi: "पूरे हुए पाठ" },
  practiceDone: { en: "Practice passed", te: "పూర్తయిన అభ్యాసాలు", hi: "पास किए अभ्यास" },
  bySubject: { en: "By subject", te: "విషయాల వారీగా", hi: "विषय के अनुसार" },

  pathTitle: { en: "Your Learning Path", te: "మీ అభ్యాస మార్గం", hi: "आपका सीखने का रास्ता" },
  pathStart: { en: "START", te: "మొదలు", hi: "शुरू" },
  pathDone: { en: "completed", te: "పూర్తయింది", hi: "पूरा हुआ" },
  pathLocked: { en: "locked: finish the previous chapter", te: "లాక్: ముందు అధ్యాయం పూర్తి చేయండి", hi: "बंद: पिछला अध्याय पूरा करें" },
  pathTopics: { en: "{n} topics", te: "{n} అంశాలు", hi: "{n} विषय-बिंदु" },
  pathSubjects: { en: "Choose a subject", te: "విషయం ఎంచుకోండి", hi: "विषय चुनें" },
  streak: { en: "{n} day streak", te: "{n} రోజుల స్ట్రీక్", hi: "{n} दिन की लगातार पढ़ाई" },
  streakHint: { en: "Learn a little every day to keep it going!", te: "రోజూ కొంచెం నేర్చుకుని కొనసాగించండి!", hi: "रोज़ थोड़ा सीखकर इसे बनाए रखो!" },
  level: { en: "Level {n}", te: "స్థాయి {n}", hi: "स्तर {n}" },
  levelShort: { en: "Lv {n}", te: "స్థా {n}", hi: "स्त {n}" },
  xpToNext: { en: "{n} XP to Level {m}", te: "స్థాయి {m} కోసం {n} XP", hi: "स्तर {m} के लिए {n} XP" },
  quests: { en: "Quests", te: "లక్ష్యాలు", hi: "लक्ष्य" },
  questLearn: { en: "Learn {n} topics", te: "{n} అంశాలు నేర్చుకోండి", hi: "{n} विषय-बिंदु सीखो" },
  questPass: { en: "Pass {n} practice quizzes", te: "{n} అభ్యాస క్విజ్‌లు పాస్ అవ్వండి", hi: "{n} अभ्यास प्रश्नोत्तरी पास करो" },
  questAsk: { en: "Ask Vidya a doubt", te: "విద్యను ఒక సందేహం అడగండి", hi: "विद्या से एक सवाल पूछो" },
  askNow: { en: "Ask now", te: "ఇప్పుడు అడగండి", hi: "अभी पूछो" },
  bookChoose: { en: "How would you like to read?", te: "ఎలా చదవాలనుకుంటున్నారు?", hi: "आप कैसे पढ़ना चाहेंगे?" },
  chapterWise: { en: "Chapter-wise", te: "అధ్యాయాల వారీగా", hi: "अध्याय के अनुसार" },
  chapterWiseHint: { en: "Pick a chapter and a topic", te: "అధ్యాయం, అంశం ఎంచుకోండి", hi: "अध्याय और विषय-बिंदु चुनें" },
  fullBook: { en: "Read full book", te: "పూర్తి పుస్తకం చదవండి", hi: "पूरी किताब पढ़ें" },
  fullBookHint: { en: "Turn the pages like a real book", te: "నిజమైన పుస్తకంలా పేజీలు తిప్పండి", hi: "असली किताब की तरह पन्ने पलटें" },
  readerPrev: { en: "Previous page", te: "ముందు పేజీ", hi: "पिछला पृष्ठ" },
  readerNext: { en: "Next page", te: "తర్వాత పేజీ", hi: "अगला पृष्ठ" },
  readerClose: { en: "Close book", te: "పుస్తకం మూసివేయండి", hi: "किताब बंद करें" },
  readerPages: { en: "Pages {a}–{b} of {n}", te: "{n} లో {a}–{b} పేజీలు", hi: "{n} में से पृष्ठ {a}–{b}" },
  readerPage: { en: "Page {a} of {n}", te: "{n} లో {a}వ పేజీ", hi: "{n} में से पृष्ठ {a}" },
  readerJump: { en: "Go to page (1–{n})", te: "పేజీకి వెళ్ళండి (1–{n})", hi: "पृष्ठ पर जाएँ (1–{n})" },
  readerJumpButton: { en: "Jump to a page", te: "ఒక పేజీకి వెళ్ళండి", hi: "किसी पृष्ठ पर जाएँ" },
  readerIndex: { en: "Index", te: "విషయ సూచిక", hi: "अनुक्रमणिका" },
  readerGo: { en: "Go", te: "వెళ్ళు", hi: "जाएँ" },
  readerFirst: { en: "First page", te: "మొదటి పేజీ", hi: "पहला पृष्ठ" },
  readerLast: { en: "Last page", te: "చివరి పేజీ", hi: "आख़िरी पृष्ठ" },
  readerCover: { en: "Front cover", te: "ముఖచిత్రం", hi: "मुखपृष्ठ" },
  readerLoading: { en: "Opening your book…", te: "మీ పుస్తకం తెరుస్తున్నాం…", hi: "आपकी किताब खुल रही है…" },
  readerError: { en: "This book could not be opened. Please try again.", te: "ఈ పుస్తకం తెరవలేకపోయాం. మళ్ళీ ప్రయత్నించండి.", hi: "यह किताब नहीं खुल सकी। कृपया दोबारा कोशिश करें।" },
  tutorTitle: { en: "Ask Vidya", te: "విద్యను అడగండి", hi: "विद्या से पूछो" },
  tutorIntro: {
    en: "Ask any doubt from your textbooks. I answer from your books.",
    te: "మీ పాఠ్యపుస్తకాల్లోని ఏ సందేహాన్నైనా అడగండి. నేను మీ పుస్తకాల నుండి జవాబిస్తాను.",
    hi: "अपनी पाठ्यपुस्तकों का कोई भी सवाल पूछो। मैं आपकी किताबों से जवाब देती हूँ।",
  },
  tutorPlaceholder: { en: "Type your doubt here…", te: "మీ సందేహాన్ని ఇక్కడ రాయండి…", hi: "अपना सवाल यहाँ लिखो…" },
  tutorAsk: { en: "Ask", te: "అడగండి", hi: "पूछो" },
  tutorAllSubjects: { en: "All subjects", te: "అన్ని విషయాలు", hi: "सभी विषय" },
  tutorThinking: { en: "Vidya is thinking…", te: "విద్య ఆలోచిస్తోంది…", hi: "विद्या सोच रही है…" },
  tutorError: {
    en: "I could not reach the tutor. Please check that the AI service is running, then try again.",
    te: "నేను ట్యూటర్‌ని చేరలేకపోయాను. AI సర్వీస్ నడుస్తోందో చూసి, మళ్ళీ ప్రయత్నించండి.",
    hi: "मैं ट्यूटर तक नहीं पहुँच सकी। कृपया जाँचें कि AI सेवा चल रही है, फिर दोबारा कोशिश करें।",
  },
  tutorFromBook: { en: "From your book", te: "మీ పుస్తకం నుండి", hi: "आपकी किताब से" },
  tutorPage: { en: "page", te: "పేజీ", hi: "पृष्ठ" },
  tutorClose: { en: "Close", te: "మూసివేయండి", hi: "बंद करें" },
  tutorFocus: {
    en: "Want pictures? Open a topic and press Focus Tutor.",
    te: "చిత్రాలు కావాలా? ఒక అంశం తెరిచి “ఫోకస్ ట్యూటర్” నొక్కండి.",
    hi: "चित्र चाहिए? कोई विषय खोलकर “फ़ोकस ट्यूटर” दबाएँ।",
  },
} satisfies Record<string, Tri>;

export type UiKey = keyof typeof S;

/** Translated string for `key`, with `{placeholders}` replaced. */
export function tr(key: UiKey, lang: TeachingLanguage, vars?: Record<string, string | number>): string {
  const text = S[key][lang];
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/** A `Localized` value in the chosen language, falling back to English when it has no Hindi. */
export function loc(value: Localized, lang: TeachingLanguage): string {
  return (lang === "hi" ? value.hi : value[lang]) || value.en;
}
