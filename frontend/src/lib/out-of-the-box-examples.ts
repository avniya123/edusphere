import type { TeachingLanguage } from "@/types";

export interface OutOfTheBoxAnalogy {
  domain: string;
  keywords: string[];
  analogyStory: Record<TeachingLanguage, string>;
  childFriendlyTakeaway: Record<TeachingLanguage, string>;
}

export const OUT_OF_THE_BOX_ANALOGIES: OutOfTheBoxAnalogy[] = [
  {
    domain: "water-cycle",
    keywords: ["water", "rain", "evaporation", "condensation", "cloud", "cycle", "నీరు", "వర్షం", "బాష్పీభవనం", "మేఘం", "ఆవిరి", "पानी", "बारिश", "भाप", "बादल", "जल"],
    analogyStory: {
      te: "మీ అమ్మగారు వంటగదిలో వేడి పాలు లేదా టీ కాచేటప్పుడు పాత్రపై మూత పెడతారు కదా? ఆ మూత తీసి చూస్తే లోపల చిన్న చిన్న చల్లని నీటి బిందువులు కనిపిస్తాయి. అలాగే మన తడి బట్టలు ఫ్యాన్ కింద ఆరిపోయినప్పుడు నీరు గాలిలోకి ఆవిరైపోతుంది. సరిగ్గా ప్రకృతిలో కూడా సూర్యుడు చెరువు నీటిని వేడి చేసి ఆకాశంలోకి పంపుతాడు, అక్కడ చల్లబడి మేఘాలుగా మారి వర్షం కురుస్తుంది!",
      hi: "रसोई में जब चाय या दूध उबलता है, तो बर्तन के ढक्कन के नीचे पानी की नन्हीं-नन्हीं बूँदें जम जाती हैं। और जब गीले कपड़े धूप या पंखे के नीचे सूखते हैं, तो उनका पानी हवा में उड़ जाता है। बिल्कुल वैसे ही सूरज नदियों और तालाबों के पानी को भाप बनाकर आसमान में भेजता है, जहाँ वह ठंडा होकर बादल बनता है और बारिश करता है!",
      en: "Think of boiling water in the kitchen with a lid on the pot! When you lift the lid, tiny water drops cling to it. And when a wet towel dries under a ceiling fan, the water doesn't disappear—it turns into invisible vapor. The sun does the exact same thing to lakes: steam floats up, cools into fluffy clouds, and falls back as rain!",
    },
    childFriendlyTakeaway: {
      te: "గుర్తుంచుకోండి: నీరు ఎక్కడికీ పోదు, ఒక సైకిల్ లాగా నేల నుండి ఆకాశానికి, ఆకాశం నుండి నేలకు తిరుగుతూనే ఉంటుంది!",
      hi: "याद रखें: पानी कभी ख़त्म नहीं होता, एक खिलौना पहिए की तरह ज़मीन से आसमान और आसमान से ज़मीन पर घूमता रहता है!",
      en: "Remember: Earth's water is on a giant magical loop—from ground to sky and back again!",
    },
  },
  {
    domain: "fractions-math",
    keywords: ["fraction", "divide", "half", "quarter", "numerator", "denominator", "భిన్నం", "సగం", "పావు", "వంతు", "భాగాలు", "भिन्न", "आधा", "चौथाई", "अंश", "हर"],
    analogyStory: {
      te: "మీ దగ్గర ఒక పెద్ద గుండ్రని దోశ లేదా చాక్లెట్ ఉందనుకోండి. మీరు మరియు మీ ముగ్గురు స్నేహితులు (మొత్తం 4 మంది) దానిని సమానంగా పంచుకోవాలి. అప్పుడు దోశను 4 సమాన ముక్కలు చేసి, మీకు 1 ముక్క ఇస్తే, అది సరిగ్గా 1/4 భాగం (నాలుగింటిలో ఒక వంతు)! క్రింద ఉన్న సంఖ్య మొత్తం ముక్కలను, పైన ఉన్న సంఖ్య మీ చేతిలో ఉన్న ముక్కను చెబుతుంది.",
      hi: "मान लीजिए आपके जन्मदिन पर एक बड़ा गोल पिज़्ज़ा या चॉकलेट बार है। आप 4 दोस्तों में उसे बराबर बाँटना चाहते हैं, तो 4 बराबर टुकड़े करेंगे। अगर आपको 1 टुकड़ा मिला, तो आपने लिया 1/4 हिस्सा! नीचे की संख्या बताती है कुल टुकड़े, और ऊपर की संख्या बताती है आपके हाथ का टुकड़ा।",
      en: "Imagine a big birthday pizza or chocolate bar! If you share it equally among 4 friends, you cut it into 4 equal slices. When you take 1 slice, you have 1/4 (one-fourth) of the pizza! The bottom number (4) is the total team, and the top number (1) is your piece!",
    },
    childFriendlyTakeaway: {
      te: "భిన్నం అంటే భయపడాల్సిన లెక్క కాదు — స్నేహితులతో సమానంగా పంచుకునే తీపి పద్ధతి!",
      hi: "भिन्न कोई कठिन गणित नहीं — दोस्तों के साथ बराबर बाँटने का एक प्यारा तरीका है!",
      en: "A fraction is simply nature's way of fair sharing among friends!",
    },
  },
  {
    domain: "plants-photosynthesis",
    keywords: ["plant", "leaf", "photosynthesis", "sunlight", "food", "root", "మొక్క", "ఆకు", "కిరణజన్య", "సూర్యకాంతి", "వేర్లు", "చెట్టు", "पौधा", "पत्ती", "प्रकाश संश्लेषण", "जड़", "धूप"],
    analogyStory: {
      te: "చెట్టులోని ప్రతి ఆకు ఒక చిన్న మాయా వంటగది లాంటిది! నేలలో ఉన్న వేర్లు నల్లా లాగా నీటిని పైకి పంపిస్తాయి. ఆకాశంలోని సూర్యకాంతి పొయ్యిలోని మంట లాంటిది. ఆకు గాలిలో నుంచి కార్బన్ డయాక్సైడ్ తీసుకుని, ఈ మూడింటితో చెట్టుకు కావలసిన రుచికరమైన తీపి ఆహారాన్ని తయారుచేస్తుంది. పైగా మనందరికీ కావలసిన స్వచ్ఛమైన ఆక్సిజన్ గాలిని బహుమతిగా ఇస్తుంది!",
      hi: "पेड़ की हरी पत्ती एक नन्ही जादुई रसोई जैसी होती है! जड़ें ज़मीन से पानी का नल चलाती हैं, और सूरज की धूप गैस चूल्हे का काम करती है। पत्ती हवा और धूप मिलाकर पेड़ के लिए मीठा भोजन पकाती है, और साथ में हमारे साँस लेने के लिए ताज़ी ऑक्सीजन हवा उपहार में देती है!",
      en: "Every green leaf is a miniature solar kitchen! The roots act like water pipes pumping from the soil, while sunlight works like a warm stove. The leaf mixes air, light, and water to cook sweet energy food for the tree, and breathes out fresh clean oxygen for all of us!",
    },
    childFriendlyTakeaway: {
      te: "చెట్లు ఆహారాన్ని తయారుచేసే ప్రకృతి వంటవాళ్ళు, మనకు ప్రాణవాయువు ఇచ్చే నిజమైన నేస్తాలు!",
      hi: "पेड़ प्रकृति के शेफ हैं, जो खाना भी बनाते हैं और हमें ताज़ी हवा भी देते हैं!",
      en: "Plants are nature's solar chefs that cook food and gift us fresh air!",
    },
  },
  {
    domain: "electricity-circuits",
    keywords: ["circuit", "current", "electric", "switch", "battery", "bulb", "విద్యుత్", "కరెంట్", "స్విచ్", "బల్బు", "బ్యాటరీ", "बिजली", "करंट", "स्विच", "बल्ब", "बैटरी"],
    analogyStory: {
      te: "విద్యుత్ ప్రవాహాన్ని ఒక పిల్లల వాటర్ స్లైడ్ లేదా గుండ్రని బొమ్మల రైలు పట్టాలతో పోల్చవచ్చు. రైలు గుండ్రంగా తిరగాలంటే పట్టాలు ఎక్కడా తెగిపోకుండా కలిసి ఉండాలి. స్విచ్ ఆన్ చేసినప్పుడు బ్రిడ్జి మూసుకుని రైలు వేగంగా తిరుగుతుంది (బల్బు వెలుగుతుంది). స్విచ్ ఆఫ్ చేస్తే బ్రిడ్జి పైకి లేచి రైలు ఆగిపోతుంది!",
      hi: "बिजली के सर्किट को बच्चों की टॉय ट्रेन की पटरी जैसा समझें। ट्रेन को चक्कर लगाने के लिए पटरी पूरी गोल जुड़ी होनी चाहिए। जब आप स्विच ऑन करते हैं, तो पुल जुड़ जाता है और ट्रेन दौड़ने लगती है। स्विच ऑफ करते ही पुल हट जाता है और ट्रेन रुक जाती है!",
      en: "Picture an electric circuit like a toy race track or a water slide! For cars to zoom in circles, the track must be completely connected without any gaps. When you flick the switch ON, a bridge drops down and power loops smoothly (the bulb glows!). When you turn it OFF, the bridge lifts and flow halts!",
    },
    childFriendlyTakeaway: {
      te: "కరెంట్ ఎప్పుడూ మూసిన వలయంలోనే ప్రవహిస్తుంది — స్విచ్ అనేది ఒక మాయా గేటు లాంటిది!",
      hi: "करंट हमेशा बंद रास्ते में ही दौड़ता है — स्विच उस रास्ते का जादुई फाटक है!",
      en: "Electricity only flows when the path is a complete loop—switches are just friendly bridges!",
    },
  },
  {
    domain: "magnets-forces",
    keywords: ["magnet", "attract", "repel", "pole", "force", "అయస్కాంతం", "ఆకర్షణ", "వికర్షణ", "ధ్రువాలు", "चुंबक", "आकर्षण", "प्रतिकर्षण", "ध्रुव"],
    analogyStory: {
      te: "అయస్కాంతాలను ఇద్దరు స్నేహితుల లాగా ఊహించుకోండి! వ్యతిరేక ధ్రువాలు (ఉత్తర, దక్షిణ) ఎదురైతే ఇద్దరు ప్రాణ స్నేహితులు ఆనందంగా కౌగిలించుకున్నట్లు దగ్గరకు లాక్కుంటాయి (ఆకర్షణ). అదే ఒకేలాంటి ధ్రువాలు (ఉత్తర-ఉత్తర) ఎదురైతే రెండు కొంటె మేకలు కొమ్ములతో ఒకదానినొకటి నెట్టేసుకున్నట్లు వెనక్కి తోస్తాయి (వికర్షణ)!",
      hi: "चुंबक को दो नटखट दोस्तों जैसा समझें! जब अलग-अलग ध्रुव (उत्तर और दक्षिण) मिलते हैं, तो वे पक्के दोस्तों की तरह गले मिल जाते हैं (आकर्षण)। लेकिन जब एक जैसे ध्रुव (उत्तर और उत्तर) मिलते हैं, तो वे दो बकरियों की तरह सींग अड़ाकर एक-दूसरे को पीछे धकेलते हैं (प्रतिकर्षण)!",
      en: "Think of magnets like playground dancers! When opposite poles meet (North and South), they instantly hold hands and snap together (attraction). But when twins meet (North and North), they act like two playful goats bumping heads, pushing each other away with invisible force (repulsion)!",
    },
    childFriendlyTakeaway: {
      te: "వ్యతిరేకాలు ఆకర్షించుకుంటాయి, సమానాలు వికర్షించుకుంటాయి — ఇది ప్రకృతి నియమం!",
      hi: "विपरीत मिलते हैं और एक जैसे दूर भागते हैं — यही चुंबक का जादू है!",
      en: "Opposites attract, twins push back—that is the playful rule of magnets!",
    },
  },
  {
    domain: "light-mirrors",
    keywords: ["light", "mirror", "reflection", "ray", "lens", "shadow", "కాంతి", "అద్దం", "పరావర్తనం", "నీడ", "ప్రతిబింబం", "प्रकाश", "दर्पण", "परावर्तन", "छाया", "प्रतिबिंब"],
    analogyStory: {
      te: "కాంతిని ఒక చిన్న రబ్బరు బంతి లాగా ఊహించుకోండి! గోడకు లేదా నేలకు గట్టిగా రబ్బరు బంతిని విసిరితే అది వెంటనే వెనక్కి ఎగురుతుంది కదా? సరిగ్గా అలాగే కాంతి కిరణాలు అద్దంపై లేదా నీటిపై పడినప్పుడు అంతే కోణంలో వెనక్కి తిరిగి మన కళ్ళలోకి వస్తాయి. అందుకే మన ముఖం అద్దంలో స్పష్టంగా కనిపిస్తుంది! అదే వంటగదిలోని స్టీల్ చెంచాను ముందు వైపు, వెనుక వైపు చూస్తే బొమ్మ ఎలా మారుతుందో గమనించండి!",
      hi: "रोशनी की किरण को एक उछलती हुई रबर की गेंद जैसा समझें! जब आप गेंद को दीवार पर मारते हैं, तो वह वापस आपकी तरफ उछलती है। ठीक वैसे ही रोशनी दर्पण पर टकराकर वापस हमारी आँखों में आती है, जिससे हमें अपना चेहरा दिखता है! रसोई की चम्मच में देखने पर भी उल्टा और सीधा चेहरा इसी से दिखता है!",
      en: "Imagine light beams like bouncy rubber tennis balls! When you throw a rubber ball at a smooth tile wall, it ricochets straight back to your hands. Light does the exact same dance: it bounces off a flat mirror and enters your eyes so you see your smiling reflection! Try looking at a shiny kitchen spoon front and back—it's a fun curved mirror!",
    },
    childFriendlyTakeaway: {
      te: "కాంతి నునుపైన ఉపరితలాలపై పడినప్పుడు బంతిలా వెనక్కి దూకుతుంది — అదే పరావర్తనం!",
      hi: "रोशनी गेंद की तरह चिकनी सतह से टकराकर वापस उछलती है — यही परावर्तन है!",
      en: "Light bounces like a super-ball on shiny surfaces—that is reflection!",
    },
  },
];

/**
 * Finds the most vivid, imaginative childhood analogy for a student's question and topic.
 */
export function findOutOfTheBoxAnalogy(
  question: string,
  topicTitle?: string,
  lang: TeachingLanguage = "en",
): { story: string; takeaway: string; domain: string } {
  const combined = `${question} ${topicTitle ?? ""}`.toLowerCase();

  for (const item of OUT_OF_THE_BOX_ANALOGIES) {
    if (item.keywords.some((kw) => combined.includes(kw.toLowerCase()))) {
      return {
        story: item.analogyStory[lang] ?? item.analogyStory.en,
        takeaway: item.childFriendlyTakeaway[lang] ?? item.childFriendlyTakeaway.en,
        domain: item.domain,
      };
    }
  }

  // General fallback analogy
  const fallbackStory: Record<TeachingLanguage, string> = {
    te: "ఈ విషయాన్ని పుస్తకంలోలా కాకుండా మన నిత్యజీవితంలోని ఒక చిన్న ఉదాహరణతో చూద్దాం: ఒక బొమ్మ కారును లేదా సైకిల్ చక్రం తిరిగే విధానాన్ని గమనించండి. ప్రతి భాగం మరొక భాగంతో కలిసి పని చేయడం వల్లే అది ముందుకు సాగుతుంది. ప్రకృతిలోని మరియు మన చదువులోని ప్రతి అంశం కూడా ఇలాంటి ఒక అందమైన గొలుసుకట్టు సంబంధం తోనే ఉంటుంది!",
    hi: "आइए इसे किताब की भाषा के बजाय अपने खिलौनों और रोज़मर्रा की बातों से समझें: जैसे एक साइकिल या खिलौना कार के सभी पहिए मिलकर काम करते हैं तभी वह आगे बढ़ती है। ठीक वैसे ही हमारे पाठ का यह विचार भी प्रकृति की खूबसूरत व्यवस्था से सीधे जुड़ा हुआ है!",
    en: "Let's step outside the textbook and look at this like a bicycle or toy car! When every gear and wheel works together in rhythm, the bicycle glides forward effortlessly. This concept in nature works in the exact same friendly harmony!",
  };

  const fallbackTakeaway: Record<TeachingLanguage, string> = {
    te: "గుర్తుంచుకోండి: కష్టమైన విషయాలను కూడా మన ఇంట్లోని వస్తువులతో పోల్చి చూస్తే సులభంగా అర్థమవుతాయి!",
    hi: "याद रखें: कठिन से कठिन बात भी घर के सरल खिलौनों और उदाहरणों से समझी जा सकती है!",
    en: "Remember: Even the biggest ideas become crystal clear when pictured with everyday things!",
  };

  return {
    story: fallbackStory[lang] ?? fallbackStory.en,
    takeaway: fallbackTakeaway[lang] ?? fallbackTakeaway.en,
    domain: "general",
  };
}

