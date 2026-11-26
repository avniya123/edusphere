import type { Language, ReaderPage } from "@/types";

/*
 * Official Telangana State SCERT Textbook Reading Content (Class 3 & Class 6)
 * and curated demonstration readers for EduSphere Digital Library.
 */
export const sampleContent: Record<string, Partial<Record<Language, ReaderPage[]>>> = {
  /* =========================================================================
   * CLASS 3 TS SCERT TEXTBOOKS
   * ========================================================================= */
  "book-scert-3-math": {
    en: [
      {
        heading: "Chapter 1: 3-Digit Numbers & Place Value",
        paragraphs: [
          "Numbers with three digits have Hundreds (H), Tens (T), and Ones (O) places.",
          "For example, in the number 478: 4 is in the hundreds place (400), 7 is in the tens place (70), and 8 is in the ones place (8).",
          "Try expanding 625: 600 + 20 + 5. The smallest 3-digit number is 100, and the largest is 999.",
        ],
      },
      {
        heading: "Chapter 2: Vertical Addition with Carry",
        paragraphs: [
          "When adding numbers column by column, always start from the Ones place on the right.",
          "If the sum of the digits in the Ones column is 10 or greater, write the ones digit below and carry over the ten to the Tens column.",
          "For 48 + 37: 8 + 7 = 15. Write 5 in the ones column, carry 1 to the tens column. Then 1 + 4 + 3 = 8. The total is 85!",
        ],
      },
      {
        heading: "Chapter 6: Shapes, Length & Perimeter",
        paragraphs: [
          "A rectangle has 4 sides and 4 right angles. Opposite sides of a rectangle are equal in length.",
          "The long side is called Length (l), and the short side is called Height or Breadth (b).",
          "The distance all the way around the outside edge is the Perimeter: 2 × (Length + Breadth).",
        ],
      },
    ],
    te: [
      {
        heading: "1వ పాఠం: మూడంకెల సంఖ్యలు - స్థాన విలువలు",
        paragraphs: [
          "మూడంకెల సంఖ్యల్లో వందలు (H), పదులు (T), ఒకట్లు (O) స్థానాలు ఉంటాయి.",
          "ఉదాహరణకు 478 లో: 4 వందల స్థానంలో (400), 7 పదుల స్థానంలో (70), 8 ఒకట్ల స్థానంలో (8) ఉంది.",
          "అతి చిన్న మూడంకెల సంఖ్య 100, అతి పెద్ద మూడంకెల సంఖ్య 999.",
        ],
      },
      {
        heading: "2వ పాఠం: కూడికలు - దశాంశ పద్ధతి",
        paragraphs: [
          "నిలువు వరుస కూడికలలో ఎల్లప్పుడూ కుడివైపున ఉన్న ఒకట్ల స్థానం నుండి ప్రారంభించాలి.",
          "ఒకట్ల స్థానంలోని అంకెల మొత్తం 10 లేదా అంతకంటే ఎక్కువైతే, ఒకట్ల అంకెను కింద రాసి, పదిని పదుల స్థానానికి దశాంశంగా తీసుకెళ్లాలి.",
          "48 + 37 లో: 8 + 7 = 15. 5 కింద రాసి, 1 ని పదుల స్థానానికి చేర్చాలి. 1 + 4 + 3 = 8. మొత్తం 85!",
        ],
      },
      {
        heading: "6వ పాఠం: ఆకారాలు - దీర్ఘచతురస్రం",
        paragraphs: [
          "దీర్ఘచతురస్రానికి 4 భుజాలు, 4 లంబకోణాలు ఉంటాయి. ఎదురెదురు భుజాల పొడవులు సమానంగా ఉంటాయి.",
          "పొడవైన భుజాన్ని పొడవు (l) అని, వెడల్పైన భుజాన్ని వెడల్పు / ఎత్తు (b) అని అంటారు.",
          "నాలుగు భుజాల పొడవుల మొత్తాన్ని చుట్టుకొలత అంటారు: 2 × (పొడవు + వెడల్పు).",
        ],
      },
    ],
  },

  "book-scert-3-evs": {
    en: [
      {
        heading: "Lesson 1: Family and Relationships",
        paragraphs: [
          "A family is our first school. In a nuclear family, parents and children live together.",
          "In a joint family, grandparents, uncles, aunts, and cousins share a home and support each other with love and responsibility.",
        ],
      },
      {
        heading: "Lesson 4: Water in Telangana - Cheruvus and Wells",
        paragraphs: [
          "In Telangana villages, the cheruvu (lake/tank) is the lifeline of agriculture and daily life.",
          "Rainwater flows through canals into village tanks. Wells and borewells tap underground water.",
          "We must keep our cheruvus clean from plastic and harmful waste so birds and cattle can drink safely.",
        ],
      },
      {
        heading: "Lesson 8: Village Helpers and Community Life",
        paragraphs: [
          "Farmers grow crops, potters shape clay pots, weavers create handloom cloth, and carpenters build furniture.",
          "Every worker contributes to the harmony and prosperity of our community. We must respect every profession.",
        ],
      },
    ],
    te: [
      {
        heading: "1వ పాఠం: కుటుంబం - బంధుత్వాలు",
        paragraphs: [
          "కుటుంబమే మన మొదటి బడి. చిన్న కుటుంబంలో తల్లిదండ్రులు, పిల్లలు కలిసి జీవిస్తారు.",
          "ఉమ్మడి కుటుంబంలో తాతయ్య, నానమ్మ, బాబాయ్, పిన్ని, పిల్లలు అందరూ కలిసి ఒకే ఇంట్లో ప్రేమానురాగాలతో ఉంటారు.",
        ],
      },
      {
        heading: "4వ పాఠం: తెలంగాణ నీటి వనరులు - చెరువులు",
        paragraphs: [
          "తెలంగాణ గ్రామాలలో చెరువు వ్యవసాయానికి, పశువులకు, ప్రజల జీవనానికి జీవనాడి.",
          "వాన నీరు కాలువల ద్వారా ఊరి చెరువులోకి చేరుతుంది. బావులు, బోరుబావులు భూగర్భ జలాలను అందిస్తాయి.",
          "చెరువులను ప్లాస్టిక్, మురికి లేకుండా స్వచ్ఛంగా కాపాడుకోవడం మనందరి బాధ్యత.",
        ],
      },
      {
        heading: "8వ పాఠం: గ్రామీణ వృత్తులు - సహాయకులు",
        paragraphs: [
          "రైతు పంటలు పండిస్తాడు, కుమ్మరి మట్టి కుండలు చేస్తాడు, చేనేతకారుడు వస్త్రాలు నేస్తాడు, వడ్రంగి చెక్క వస్తువులు చేస్తాడు.",
          "ప్రతి వృత్తి సమాజానికి అత్యంత ముఖ్యం. సమాజంలో ప్రతి శ్రామికుడిని గౌరవించాలి.",
        ],
      },
    ],
  },

  "book-scert-3-english": {
    en: [
      {
        heading: "Unit 1: Tenali Rama and the Thieves",
        paragraphs: [
          "Tenali Rama was a clever courtier in the court of King Sri Krishna Devaraya.",
          "One evening, Rama noticed thieves hiding in the bushes near his garden.",
          "He loudly told his wife to pack their gold in a heavy box and drop it into the deep well to keep it safe.",
          "The thieves spent the entire night drawing water from the well to get the box! By morning, Rama thanked them for watering all his mango trees!",
        ],
      },
      {
        heading: "Unit 2: The Clever Little Rabbit",
        paragraphs: [
          "In a dense forest, a cruel lion terrorized all the animals by hunting them without reason.",
          "The animals held a council and decided to send one animal every day.",
          "When it was the little rabbit's turn, he arrived late and tricked the lion by claiming another king lived in the deep well.",
          "The angry lion leaped into the well to fight his own reflection and was gone forever!",
        ],
      },
    ],
  },

  "book-scert-3-telugu": {
    te: [
      {
        heading: "1వ పాఠం: వినాయక చవితి",
        paragraphs: [
          "వినాయక చవితి భాద్రపద శుద్ధ చవితి నాడు ఘనంగా జరుపుకునే పండుగ.",
          "మట్టితో చేసిన వినాయకుడి విగ్రహాన్ని పూజించడం ప్రకృతిని రక్షించడంలో ఎంతో శ్రేష్ఠమైనది.",
          "గణపతికి ఉండ్రాళ్ళు, కుడుములు, గరిక, పత్రి సమర్పించి పిల్లలందరూ భక్తితో పూజిస్తారు.",
        ],
      },
      {
        heading: "3వ పాఠం: బతుకమ్మ పండుగ",
        paragraphs: [
          "బతుకమ్మ తెలంగాణ రాష్ట్ర పండుగ. రంగురంగుల తంగేడు, గునుగు, బంతి, చామంతి పూలతో బతుకమ్మను పేరుస్తారు.",
          "ఆడపడుచులందరూ సంప్రదాయ దుస్తులు ధరించి పాటలు పాడుతూ బతుకమ్మ చుట్టూ చప్పట్లు కొడుతూ ఆడుకుంటారు.",
          "చివరగా బతుకమ్మను చెరువులో నిమజ్జనం చేసి మలీద ప్రసాదం పంచుకుంటారు.",
        ],
      },
    ],
  },

  /* =========================================================================
   * CLASS 6 TS SCERT TEXTBOOKS
   * ========================================================================= */
  "book-scert-6-math": {
    en: [
      {
        heading: "Chapter 4: Basic Geometrical Ideas - Polygons & Rectangles",
        paragraphs: [
          "A polygon is a closed two-dimensional figure made entirely of straight line segments.",
          "A quadrilateral is a four-sided polygon. A rectangle is a special quadrilateral whose opposite sides are parallel and equal, and every corner forms a 90° right angle.",
        ],
      },
      {
        heading: "Chapter 10: Mensuration - Perimeter and Area",
        paragraphs: [
          "Perimeter is the total boundary distance around a closed figure. For a rectangle of Length l and Breadth b: Perimeter = 2 × (l + b).",
          "Area is the amount of 2D surface enclosed inside the boundary. For a rectangle: Area = Length × Breadth (square units).",
          "For example, a classroom board with Length 8 cm and Height 5 cm has Area = 8 × 5 = 40 cm².",
        ],
      },
      {
        heading: "Chapter 9: Introduction to Algebra",
        paragraphs: [
          "Algebra uses letters called variables (like x, y, n) to represent numbers that can change.",
          "In the equation x + 7 = 15, we isolate x by subtracting 7 from both sides: x = 15 - 7 = 8.",
          "Always verify your answer by substituting back: 8 + 7 = 15 ✓.",
        ],
      },
    ],
    te: [
      {
        heading: "4వ అధ్యాయం: ప్రాథమిక జ్యామితీయ భావనలు",
        paragraphs: [
          "సరళ రేఖాఖండాలతో మాత్రమే ఏర్పడే సంవృత పటాన్ని బహుభుజి అంటారు.",
          "నాలుగు భుజాలు గల బహుభుజిని చతుర్భుజం అంటారు. ఎదురెదురు భుజాలు సమానంగా, సమాంతరంగా ఉండి, ప్రతి కోణం 90° ఉన్న చతుర్భుజాన్ని దీర్ఘచతురస్రం అంటారు.",
        ],
      },
      {
        heading: "10వ అధ్యాయం: క్షేత్రమితి - చుట్టుకొలత మరియు వైశాల్యం",
        paragraphs: [
          "చుట్టుకొలత అంటే ఒక ఆకారం యొక్క మొత్తం సరిహద్దు పొడవు. దీర్ఘచతురస్ర చుట్టుకొలత = 2 × (పొడవు + వెడల్పు).",
          "వైశాల్యం అంటే ఆకారం ఆక్రమించే లోపలి ప్రదేశం. దీర్ఘచతురస్ర వైశాల్యం = పొడవు × వెడల్పు (చదరపు ప్రమాణాలు).",
          "పొడవు 8 సెం.మీ, వెడల్పు 5 సెం.మీ గల దీర్ఘచతురస్ర వైశాల్యం = 8 × 5 = 40 చ.సెం.మీ.",
        ],
      },
      {
        heading: "9వ అధ్యాయం: బీజగణిత పరిచయం",
        paragraphs: [
          "బీజగణితంలో మారుతూ ఉండే పరిమాణాలను సూచించడానికి చరరాశులు (x, y, n) ఉపయోగిస్తాం.",
          "x + 7 = 15 సమీకరణంలో, ఇరువైపులా 7 తీసివేస్తే: x = 8 వస్తుంది.",
          "సరిచూడడం: 8 + 7 = 15 సరిపోయింది ✓.",
        ],
      },
    ],
  },

  "book-scert-6-science": {
    en: [
      {
        heading: "Chapter 3: Rain - Where Does It Come From?",
        paragraphs: [
          "Water from oceans, rivers, and Telangana cheruvus is heated by the Sun and evaporates into invisible water vapour.",
          "As warm vapour rises into the cooler atmosphere, it condenses into tiny liquid water droplets, forming clouds.",
          "When cloud droplets collide and grow heavy, they fall to Earth as rain (precipitation). This continuous cycle is the Water Cycle.",
        ],
      },
      {
        heading: "Chapter 7: Separation of Substances and Chemical Mixtures",
        paragraphs: [
          "A mixture contains two or more substances combined physically. In a solution, a solute dissolves completely in a solvent.",
          "For example, when solid salt (NaCl) is stirred into water (H₂O), the salt crystals dissolve uniformly to create a homogeneous liquid mixture.",
          "We can separate the dissolved salt by Evaporation: heating the solution causes water to boil away as steam, leaving dry salt behind.",
        ],
      },
      {
        heading: "Chapter 2: Playing with Magnets",
        paragraphs: [
          "Every magnet has two poles: North Pole (N) and South Pole (S). Like poles repel each other, while unlike poles attract.",
          "Earth itself acts like a giant bar magnet, which is why a freely suspended magnetic needle always points along the North-South direction.",
        ],
      },
    ],
    te: [
      {
        heading: "3వ అధ్యాయం: వర్షం ఎక్కడి నుండి వస్తుంది? (జలచక్రం)",
        paragraphs: [
          "సముద్రాలు, నదులు, చెరువులలోని నీరు సూర్యతాపానికి ఆవిరై కనిపించని నీటి ఆవిరిగా పైకి లేస్తుంది (భాష్పీభవనం).",
          "పైకి చేరిన ఆవిరి చల్లబడి చిన్న చిన్న నీటి బిందువులుగా మారుతుంది (సాంద్రీకరణం). ఇవే మేఘాలు.",
          "మేఘాలు బరువెక్కినప్పుడు వర్షం రూపంలో భూమికి తిరిగి వస్తాయి. ఈ నిరంతర చక్రాన్నే జలచక్రం అంటారు.",
        ],
      },
      {
        heading: "7వ అధ్యాయం: పదార్థాల వేరుచేయడం - రసాయన మిశ్రమాలు",
        paragraphs: [
          "రెండు లేదా అంతకంటే ఎక్కువ పదార్థాలు కలిసినప్పుడు మిశ్రమం ఏర్పడుతుంది.",
          "ఉప్పు (NaCl) నీటిలో (H₂O) కరిగినప్పుడు ఒకే విధమైన సజాతీయ ద్రావణం ఏర్పడుతుంది.",
          "భాష్పీభవనం ద్వారా నీటిని ఆవిరి చేసి, అడుగున ఉప్పును తిరిగి వేరు చేయవచ్చు.",
        ],
      },
    ],
  },

  "book-scert-6-social": {
    en: [
      {
        heading: "Chapter 1: Reading Maps of Different Kinds",
        paragraphs: [
          "Maps are flat representations of the Earth or portions of it drawn to scale.",
          "Physical maps highlight landforms such as mountains, plateaus, and river plains.",
          "Political maps display national boundaries, states, capitals, and district headquarters.",
          "Always remember the four cardinal directions: North (top), East (right), South (bottom), and West (left).",
        ],
      },
      {
        heading: "Chapter 3: Landforms of Telangana",
        paragraphs: [
          "Telangana is situated on the Deccan Plateau, characterized by rocky granite terrain, red sandy soil, and black cotton soils.",
          "The Godavari and Krishna are the two major sacred rivers flowing across the state, nourishing lush agricultural basins.",
        ],
      },
    ],
    te: [
      {
        heading: "1వ అధ్యాయం: వివిధ రకాల పటాల అధ్యయనం",
        paragraphs: [
          "భూమిని లేదా దానిలోని ఒక భాగాన్ని నిర్దిష్ట స్కేల్ ప్రకారం గీసిన చిత్రపటాన్ని మ్యాప్ అంటారు.",
          "భౌతిక పటాలు కొండలు, పీఠభూములు, నదులు, మైదానాలను సూచిస్తాయి.",
          "రాజకీయ పటాలు దేశాలు, రాష్ట్రాలు, జిల్లాలు, సరిహద్దులను చూపుతాయి.",
          "ప్రధాన దిక్కులు నాలుగు: ఉత్తరం (పైకి), దక్షిణం (కిందికి), తూర్పు (కుడివైపు), పడమర (ఎడమవైపు).",
        ],
      },
      {
        heading: "3వ అధ్యాయం: తెలంగాణ భూస్వరూపాలు",
        paragraphs: [
          "తెలంగాణ దక్కన్ పీఠభూమిపై విస్తరించి ఉంది. రాతి నేలలు, ఎర్ర నేలలు, నల్లరేగడి నేలలు ఇక్కడ కనిపిస్తాయి.",
          "గోదావరి, కృష్ణా నదులు తెలంగాణ గుండా ప్రవహిస్తూ వ్యవసాయానికి అమూల్యమైన జలాలను అందిస్తున్నాయి.",
        ],
      },
    ],
  },

  "book-scert-6-english": {
    en: [
      {
        heading: "Unit 1: Peace and Harmony",
        paragraphs: [
          "Once upon a time, in a lush green forest, animals, birds, and insects lived together like loving siblings.",
          "They laughed together, played in the stream, and held musical festivals under the stars.",
          "A jealous jackal entered the forest and sowed seeds of suspicion and hatred among them.",
          "When the animals stopped speaking to each other, a wise sadhu taught them that diversity is unity and brought true peace back to the forest.",
        ],
      },
      {
        heading: "Unit 4: Kalpana Chawla - An Indian American in Space",
        paragraphs: [
          "Kalpana Chawla was born in Karnal, Haryana. She dreamed of touching the skies as a little girl looking up at airplanes.",
          "Through dedication and hard work, she became an aeronautical engineer and joined NASA as an astronaut.",
          "She flew aboard Space Shuttle Columbia, inspiring millions of children around the world that no dream is impossible.",
        ],
      },
    ],
  },

  "book-scert-6-telugu": {
    te: [
      {
        heading: "1వ పాఠం: అభినందన (గేయం)",
        paragraphs: [
          "దేశ రక్షణకై సరిహద్దుల్లో నిలబడి కాపలా కాసే సైనికులకు, దేశానికి అన్నం పెట్టే రైతులకు అభినందనలు తెలిపే స్ఫూర్తిదాయక గేయం.",
          "స్వేదం చిందించి నేలను పండించే అన్నదాత, ప్రాణాలను పణంగా పెట్టి దేశాన్ని రక్షించే జవాను మన దేశానికి రెండు కళ్ల వంటి వారు.",
        ],
      },
      {
        heading: "2వ పాఠం: స్నేహబంధం (కథ)",
        paragraphs: [
          "ఒక అడవిలో కాకి, జింక, ఎలుక, తాబేలు నలుగురు ప్రాణస్నేహితులుగా కలిసి జీవించేవారు.",
          "ఒకసారి వేటగాడి వలలో జింక చిక్కుకున్నప్పుడు, ఎలుక వలను కొరికి కాపాడింది.",
          "నిజమైన స్నేహితులు ఆపదలో ఉన్నప్పుడు ఒకరికొకరు సహాయం చేసుకుంటారని ఈ కథ మనకు బోధిస్తుంది.",
        ],
      },
    ],
  },

  "book-scert-6-hindi": {
    en: [
      {
        heading: "Chapter 1: Prarthana (A Humble Prayer)",
        paragraphs: [
          "We bow before the Almighty, asking for wisdom, truthfulness, and kindness towards all living beings.",
          "Let us respect our parents and teachers, and bring honor to our motherland with selfless service.",
        ],
      },
      {
        heading: "Chapter 2: Pyara Bharat",
        paragraphs: [
          "India is our beloved nation, blessed with snowy Himalayas in the north and the shining Indian Ocean in the south.",
          "With many languages, vibrant cultures, and shared harmony, we stand proudly as one united family.",
        ],
      },
    ],
  },

  /* =========================================================================
   * REFERENCE READERS
   * ========================================================================= */
  "b-solar": {
    en: [
      { heading: "The Sun, Our Star", paragraphs: ["The Sun is a huge ball of hot gas. It is so big that more than one million Earths could fit inside it.", "Sunlight takes about eight minutes to travel all the way to us."] },
      { heading: "The Inner Planets", paragraphs: ["Mercury, Venus, Earth and Mars are called the inner planets. They are small and rocky.", "Mercury is the closest planet to the Sun, but Venus is the hottest planet of all."] },
    ],
    te: [
      { heading: "సూర్యుడు, మన నక్షత్రం", paragraphs: ["సూర్యుడు వేడి వాయువులతో నిండిన పెద్ద గోళం. అతని లోపల పది లక్షలకు పైగా భూగోళాలు పట్టేంత పెద్దవాడు.", "సూర్యకాంతి మనకు చేరడానికి సుమారు ఎనిమిది నిమిషాలు పడుతుంది."] },
    ],
  },
  "b-meena": {
    en: [
      { heading: "A Dry Summer", paragraphs: ["Meena lived in a small village where the summer had been very hot. The pond behind her house had shrunk to a muddy puddle.", "Every evening she looked at the empty sky and wondered, “Where have all the clouds gone?”"] },
    ],
    te: [
      { heading: "ఎండిన వేసవి", paragraphs: ["మీనా ఒక చిన్న గ్రామంలో ఉండేది. ఆ వేసవి చాలా వేడిగా ఉంది. ఇంటి వెనుక ఉన్న చెరువు ఎండిపోయి బురద గుంటలా మారింది.", "ప్రతి సాయంత్రం ఖాళీ ఆకాశం చూస్తూ “మేఘాలన్నీ ఎక్కడికి వెళ్లాయి?” అని ఆలోచించేది."] },
    ],
  },
  "b-maths-magic": {
    en: [
      { heading: "The Magic of Nine", paragraphs: ["Here is a trick for the nine times table. Hold up both hands and fold down the finger for the number you are multiplying by 9.", "For 9 × 4, fold down your fourth finger. Count the fingers on its left (3) and on its right (6). The answer is 36!"] },
    ],
  },
};
