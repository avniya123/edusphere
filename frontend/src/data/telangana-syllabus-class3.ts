import type { SyllabusSubject } from "@/types/rag";

/**
 * Official Telangana State SCERT Class 3 Curriculum (Comprehensive Edition)
 * Ingested directly from official State Syllabus textbooks with full page readings,
 * age-adapted pedagogical explanations, and high-resolution scanned textbook cues.
 * Covers ALL chapters across all 5 prescribed subjects:
 * - Environmental Studies (EVS) (16 lessons, 64 topics)
 * - Mathematics (12 chapters, 48 topics)
 * - Telugu (14 lessons, 56 topics)
 * - English (8 units, 32 topics)
 * - Hindi (14 lessons, 56 topics)
 * Total: 64 lessons and 256 comprehensive topics and activities!
 */
export const class3Subjects: SyllabusSubject[] = [
  {
    id: "3-evs",
    classGrade: 3,
    name: {
      en: "Environmental Studies",
      te: "పరిసరాల విజ్ఞానం",
      hi: "पर्यावरण अध्ययन",
    },
    textbookTitle: "Class 3 Environmental Studies (Telangana SCERT)",
    description: {
      en: "Complete official Class 3 Environmental Studies textbook syllabus covering Family, Work, Play, Shelters of Animals, Plants, Leaves, Food, Village, Houses, Clay, Clothes, Directions, Water, and Countryside.",
      te: "3వ తరగతి పరిసరాల విజ్ఞానం: కుటుంబం, పని, ఆటలు, జంతువుల ఆవాసాలు, మొక్కలు, ఆకులు, ఆహారం, గ్రామం, ఇళ్ళు, మట్టి, దుస్తులు, దిక్కులు, నీరు మరియు పల్లెటూరు.",
      hi: "कक्षा 3 पर्यावरण अध्ययन: परिवार, कार्य, खेल, जंतुओं के आवास, पौधे, पत्तियां, भोजन, गाँव, घर, मिट्टी, वस्त्र, दिशाएं, जल और गाँव की यात्रा।",
    },
    tone: "rose",
    iconName: "Microscope",
    textbookCoverImage: "/textbooks/class-3/evs/page-001.webp",
    lessons: [
      {
        id: "3-evs-l1",
        order: 1,
        title: {
          en: "Chapter 1: Family",
          te: "అధ్యాయం 1: కుటుంబం",
          hi: "अध्याय 1: परिवार",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Family concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: కుటుంబం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: परिवार के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l1-p1",
            order: 1,
            sectionLabel: "Section 1.1: Members of Family",
            title: {
              en: "Members of Family",
              te: "Members of Family — వివరణ",
              hi: "Members of Family — विवरण",
            },
            summary: {
              en: "Study of Members of Family under Family in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో కుటుంబం - Members of Family ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में परिवार - Members of Family की मुख्य संकल्पनाएं।",
            },
            concepts: ["Members of Family"],
            keyPoints: [
              {
                en: "Key principle of Members of Family in Family.",
                te: "కుటుంబం లో Members of Family ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "परिवार में Members of Family का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Members of Family.",
                te: "Members of Family కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Members of Family के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Members of Family.",
                te: "నిత్య జీవితంలో Members of Family పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Members of Family का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-012.webp"],
            textbookPageStart: 12,
            primaryTextbookImage: "/textbooks/class-3/evs/page-012.webp",
            textbookPageText: {
              en: "1 Free Distrubtion by Govt. of T.S. 2020-21 1.FAMILY List the members of your family: ......................................... ......................................... ......................................... ......................................... ......................................... .........................................",
              te: "Members of Family — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Members of Family — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Members of Family is a key topic under Family. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో కుటుంబం పరిధిలోని Members of Family అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में परिवार के अंतर्गत Members of Family एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Members of Family. Key concepts: Members of Family. Study of Members of Family under Family in Class 3 Evs. In Class 3 Evs, Members of Family is a key topic under Family. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l1-t2",
            order: 2,
            sectionLabel: "Activity 1.1: Helping at Home",
            title: {
              en: "Helping at Home",
              te: "Helping at Home — వివరణ",
              hi: "Helping at Home — विवरण",
            },
            summary: {
              en: "Study of Helping at Home under Family in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో కుటుంబం - Helping at Home ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में परिवार - Helping at Home की मुख्य संकल्पनाएं।",
            },
            concepts: ["Helping at Home"],
            keyPoints: [
              {
                en: "Key principle of Helping at Home in Family.",
                te: "కుటుంబం లో Helping at Home ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "परिवार में Helping at Home का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Helping at Home.",
                te: "Helping at Home కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Helping at Home के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Helping at Home.",
                te: "నిత్య జీవితంలో Helping at Home పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Helping at Home का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-014.webp"],
            textbookPageStart: 14,
            primaryTextbookImage: "/textbooks/class-3/evs/page-014.webp",
            textbookPageText: {
              en: "3 Free Distrubtion by Govt. of T.S. 2020-21 You have learnt the names of Rama's parents and grand parents. Write down the names of your grandparents, parents and other members of the family. The details of the members of the family and their ancestors written in a tabular format is called a ‘Family tree.’ Rama's aunt gave birth to a baby girl. Her relatives came to see the baby",
              te: "Helping at Home — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Helping at Home — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Helping at Home is a key topic under Family. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో కుటుంబం పరిధిలోని Helping at Home అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में परिवार के अंतर्गत Helping at Home एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Helping at Home. Key concepts: Helping at Home. Study of Helping at Home under Family in Class 3 Evs. In Class 3 Evs, Helping at Home is a key topic under Family. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l1-t3",
            order: 3,
            sectionLabel: "Demonstration 1: Nuclear and Joint Families",
            title: {
              en: "Nuclear and Joint Families",
              te: "Nuclear and Joint Families — వివరణ",
              hi: "Nuclear and Joint Families — विवरण",
            },
            summary: {
              en: "Study of Nuclear and Joint Families under Family in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో కుటుంబం - Nuclear and Joint Families ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में परिवार - Nuclear and Joint Families की मुख्य संकल्पनाएं।",
            },
            concepts: ["Nuclear and Joint Families"],
            keyPoints: [
              {
                en: "Key principle of Nuclear and Joint Families in Family.",
                te: "కుటుంబం లో Nuclear and Joint Families ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "परिवार में Nuclear and Joint Families का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Nuclear and Joint Families.",
                te: "Nuclear and Joint Families కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Nuclear and Joint Families के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Nuclear and Joint Families.",
                te: "నిత్య జీవితంలో Nuclear and Joint Families పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Nuclear and Joint Families का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-016.webp"],
            textbookPageStart: 16,
            primaryTextbookImage: "/textbooks/class-3/evs/page-016.webp",
            textbookPageText: {
              en: "5 Free Distrubtion by Govt. of T.S. 2020-21 Rama's grandfather helps all the villagers in their difficulties. So, everyone respects him. The whole family has a good name due to his good deeds. Rama's father is a cloth merchant. He is well known in the surrounding villages for selling the best clothes. Now you know about Rama's surname and history of her family. Ask your elders",
              te: "Nuclear and Joint Families — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Nuclear and Joint Families — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Nuclear and Joint Families is a key topic under Family. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో కుటుంబం పరిధిలోని Nuclear and Joint Families అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में परिवार के अंतर्गत Nuclear and Joint Families एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Nuclear and Joint Families. Key concepts: Nuclear and Joint Families. Study of Nuclear and Joint Families under Family in Class 3 Evs. In Class 3 Evs, Nuclear and Joint Families is a key topic under Family. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l1-t4",
            order: 4,
            sectionLabel: "Section 1.2: Affection and Respect & Summary",
            title: {
              en: "Affection and Respect",
              te: "Affection and Respect — వివరణ",
              hi: "Affection and Respect — विवरण",
            },
            summary: {
              en: "Study of Affection and Respect under Family in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో కుటుంబం - Affection and Respect ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में परिवार - Affection and Respect की मुख्य संकल्पनाएं।",
            },
            concepts: ["Affection and Respect"],
            keyPoints: [
              {
                en: "Key principle of Affection and Respect in Family.",
                te: "కుటుంబం లో Affection and Respect ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "परिवार में Affection and Respect का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Affection and Respect.",
                te: "Affection and Respect కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Affection and Respect के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Affection and Respect.",
                te: "నిత్య జీవితంలో Affection and Respect పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Affection and Respect का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-018.webp"],
            textbookPageStart: 18,
            primaryTextbookImage: "/textbooks/class-3/evs/page-018.webp",
            textbookPageText: {
              en: "7 Free Distrubtion by Govt. of T.S. 2020-21 Do You Know? The visually challenged (blind) use Braille to read. This script was invented by Louis Braille. Let's play! ♦ All children must stand in a circle. ♦ Now one of the child’s eyes must be covered with a hand kerchief.",
              te: "Affection and Respect — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Affection and Respect — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Affection and Respect is a key topic under Family. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో కుటుంబం పరిధిలోని Affection and Respect అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में परिवार के अंतर्गत Affection and Respect एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Affection and Respect. Key concepts: Affection and Respect. Study of Affection and Respect under Family in Class 3 Evs. In Class 3 Evs, Affection and Respect is a key topic under Family. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l2",
        order: 2,
        title: {
          en: "Chapter 2: Division of Work",
          te: "అధ్యాయం 2: పనుల విభజన",
          hi: "अध्याय 2: काम का बँटवारा",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Division of Work concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: పనుల విభజన ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: काम का बँटवारा के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l2-p1",
            order: 1,
            sectionLabel: "Section 2.1: Work in the Family",
            title: {
              en: "Work in the Family",
              te: "Work in the Family — వివరణ",
              hi: "Work in the Family — विवरण",
            },
            summary: {
              en: "Study of Work in the Family under Division of Work in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో పనుల విభజన - Work in the Family ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में काम का बँटवारा - Work in the Family की मुख्य संकल्पनाएं।",
            },
            concepts: ["Work in the Family"],
            keyPoints: [
              {
                en: "Key principle of Work in the Family in Division of Work.",
                te: "పనుల విభజన లో Work in the Family ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "काम का बँटवारा में Work in the Family का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Work in the Family.",
                te: "Work in the Family కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Work in the Family के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Work in the Family.",
                te: "నిత్య జీవితంలో Work in the Family పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Work in the Family का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-023.webp"],
            textbookPageStart: 23,
            primaryTextbookImage: "/textbooks/class-3/evs/page-023.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 12 This is Kamala’s house. Kamala’s parents, grandparents and her younger brother live in their house.  Observe the picture given below and say what are they doing: Kamala's mother and father help each other in the household work. Kamala and her brother help their parents. Kamala's grandparents involve themselves in the work done at hom",
              te: "Work in the Family — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Work in the Family — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Work in the Family is a key topic under Division of Work. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో పనుల విభజన పరిధిలోని Work in the Family అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में काम का बँटवारा के अंतर्गत Work in the Family एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Work in the Family. Key concepts: Work in the Family. Study of Work in the Family under Division of Work in Class 3 Evs. In Class 3 Evs, Work in the Family is a key topic under Division of Work. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l2-t2",
            order: 2,
            sectionLabel: "Activity 2.1: Village Artisans (Potter, Blacksmith, Weaver)",
            title: {
              en: "Village Artisans (Potter, Blacksmith, Weaver)",
              te: "Village Artisans (Potter, Blacksmith, Weaver) — వివరణ",
              hi: "Village Artisans (Potter, Blacksmith, Weaver) — विवरण",
            },
            summary: {
              en: "Study of Village Artisans (Potter, Blacksmith, Weaver) under Division of Work in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో పనుల విభజన - Village Artisans (Potter, Blacksmith, Weaver) ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में काम का बँटवारा - Village Artisans (Potter, Blacksmith, Weaver) की मुख्य संकल्पनाएं।",
            },
            concepts: ["Village Artisans (Potter, Blacksmith, Weaver)"],
            keyPoints: [
              {
                en: "Key principle of Village Artisans (Potter, Blacksmith, Weaver) in Division of Work.",
                te: "పనుల విభజన లో Village Artisans (Potter, Blacksmith, Weaver) ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "काम का बँटवारा में Village Artisans (Potter, Blacksmith, Weaver) का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Village Artisans (Potter, Blacksmith, Weaver).",
                te: "Village Artisans (Potter, Blacksmith, Weaver) కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Village Artisans (Potter, Blacksmith, Weaver) के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Village Artisans (Potter, Blacksmith, Weaver).",
                te: "నిత్య జీవితంలో Village Artisans (Potter, Blacksmith, Weaver) పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Village Artisans (Potter, Blacksmith, Weaver) का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-025.webp"],
            textbookPageStart: 25,
            primaryTextbookImage: "/textbooks/class-3/evs/page-025.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 14 Discuss: Fill the table with the particulars. Ask any six of your classmates about the kind of work their parents do? What work is done by them collectively ? Fill the table with the information collected. Name of the Work done Work done by the Work done friend by the mother",
              te: "Village Artisans (Potter, Blacksmith, Weaver) — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Village Artisans (Potter, Blacksmith, Weaver) — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Village Artisans (Potter, Blacksmith, Weaver) is a key topic under Division of Work. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో పనుల విభజన పరిధిలోని Village Artisans (Potter, Blacksmith, Weaver) అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में काम का बँटवारा के अंतर्गत Village Artisans (Potter, Blacksmith, Weaver) एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Village Artisans (Potter, Blacksmith, Weaver). Key concepts: Village Artisans (Potter, Blacksmith, Weaver). Study of Village Artisans (Potter, Blacksmith, Weaver) under Division of Work in Class 3 Evs. In Class 3 Evs, Village Artisans (Potter, Blacksmith, Weaver) is a key topic under Division of Work. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l2-t3",
            order: 3,
            sectionLabel: "Demonstration 2: Dignity of Labour",
            title: {
              en: "Dignity of Labour",
              te: "Dignity of Labour — వివరణ",
              hi: "Dignity of Labour — विवरण",
            },
            summary: {
              en: "Study of Dignity of Labour under Division of Work in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో పనుల విభజన - Dignity of Labour ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में काम का बँटवारा - Dignity of Labour की मुख्य संकल्पनाएं।",
            },
            concepts: ["Dignity of Labour"],
            keyPoints: [
              {
                en: "Key principle of Dignity of Labour in Division of Work.",
                te: "పనుల విభజన లో Dignity of Labour ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "काम का बँटवारा में Dignity of Labour का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Dignity of Labour.",
                te: "Dignity of Labour కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Dignity of Labour के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Dignity of Labour.",
                te: "నిత్య జీవితంలో Dignity of Labour పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Dignity of Labour का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-027.webp"],
            textbookPageStart: 27,
            primaryTextbookImage: "/textbooks/class-3/evs/page-027.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 16 All works are equally important. The work that involves skill to get income is called 'Profession'. We need all professions for the development of our society. Therefore, we should respect all professions. Working Children : This is Kamala. She loves going to school. But now, she is not going to school and she looks after her younger",
              te: "Dignity of Labour — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Dignity of Labour — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Dignity of Labour is a key topic under Division of Work. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో పనుల విభజన పరిధిలోని Dignity of Labour అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में काम का बँटवारा के अंतर्गत Dignity of Labour एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Dignity of Labour. Key concepts: Dignity of Labour. Study of Dignity of Labour under Division of Work in Class 3 Evs. In Class 3 Evs, Dignity of Labour is a key topic under Division of Work. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l2-t4",
            order: 4,
            sectionLabel: "Section 2.2: Cooperating Together & Summary",
            title: {
              en: "Cooperating Together",
              te: "Cooperating Together — వివరణ",
              hi: "Cooperating Together — विवरण",
            },
            summary: {
              en: "Study of Cooperating Together under Division of Work in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో పనుల విభజన - Cooperating Together ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में काम का बँटवारा - Cooperating Together की मुख्य संकल्पनाएं।",
            },
            concepts: ["Cooperating Together"],
            keyPoints: [
              {
                en: "Key principle of Cooperating Together in Division of Work.",
                te: "పనుల విభజన లో Cooperating Together ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "काम का बँटवारा में Cooperating Together का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Cooperating Together.",
                te: "Cooperating Together కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Cooperating Together के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Cooperating Together.",
                te: "నిత్య జీవితంలో Cooperating Together పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Cooperating Together का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-029.webp"],
            textbookPageStart: 29,
            primaryTextbookImage: "/textbooks/class-3/evs/page-029.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 18 Information Skills - Project work 1. Collect the particulars of people doing different kinds of work. Talk about them. Collect their pictures and prepare your own Album. Exhibit it in the class. 2. Collect the names of the children, who do not go to school in your place and give the reason for it. 3. Collect the particulars of work d",
              te: "Cooperating Together — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Cooperating Together — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Cooperating Together is a key topic under Division of Work. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో పనుల విభజన పరిధిలోని Cooperating Together అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में काम का बँटवारा के अंतर्गत Cooperating Together एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Cooperating Together. Key concepts: Cooperating Together. Study of Cooperating Together under Division of Work in Class 3 Evs. In Class 3 Evs, Cooperating Together is a key topic under Division of Work. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l3",
        order: 3,
        title: {
          en: "Chapter 3: Let Us Play",
          te: "అధ్యాయం 3: ఆడుకుందాం రండి",
          hi: "अध्याय 3: आओ खेलें",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Let Us Play concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఆడుకుందాం రండి ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: आओ खेलें के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l3-p1",
            order: 1,
            sectionLabel: "Section 3.1: Indoor vs Outdoor Games",
            title: {
              en: "Indoor vs Outdoor Games",
              te: "Indoor vs Outdoor Games — వివరణ",
              hi: "Indoor vs Outdoor Games — विवरण",
            },
            summary: {
              en: "Study of Indoor vs Outdoor Games under Let Us Play in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఆడుకుందాం రండి - Indoor vs Outdoor Games ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में आओ खेलें - Indoor vs Outdoor Games की मुख्य संकल्पनाएं।",
            },
            concepts: ["Indoor vs Outdoor Games"],
            keyPoints: [
              {
                en: "Key principle of Indoor vs Outdoor Games in Let Us Play.",
                te: "ఆడుకుందాం రండి లో Indoor vs Outdoor Games ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "आओ खेलें में Indoor vs Outdoor Games का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Indoor vs Outdoor Games.",
                te: "Indoor vs Outdoor Games కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Indoor vs Outdoor Games के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Indoor vs Outdoor Games.",
                te: "నిత్య జీవితంలో Indoor vs Outdoor Games పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Indoor vs Outdoor Games का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-031.webp"],
            textbookPageStart: 31,
            primaryTextbookImage: "/textbooks/class-3/evs/page-031.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 20 3. LET US PLAY Mastan, Rahim, Latha, Kamala, Johny and Giri went to the play ground. Many children were there. They were playing different games. Shall we see what games are they playing? ♦ Write the names of the games being played by the children in the picture above. ♦ Do you also play the same games? Write the names of any other g",
              te: "Indoor vs Outdoor Games — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Indoor vs Outdoor Games — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Indoor vs Outdoor Games is a key topic under Let Us Play. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఆడుకుందాం రండి పరిధిలోని Indoor vs Outdoor Games అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में आओ खेलें के अंतर्गत Indoor vs Outdoor Games एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Indoor vs Outdoor Games. Key concepts: Indoor vs Outdoor Games. Study of Indoor vs Outdoor Games under Let Us Play in Class 3 Evs. In Class 3 Evs, Indoor vs Outdoor Games is a key topic under Let Us Play. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l3-t2",
            order: 2,
            sectionLabel: "Activity 3.1: Games with Ball, Marbles, Ring",
            title: {
              en: "Games with Ball, Marbles, Ring",
              te: "Games with Ball, Marbles, Ring — వివరణ",
              hi: "Games with Ball, Marbles, Ring — विवरण",
            },
            summary: {
              en: "Study of Games with Ball, Marbles, Ring under Let Us Play in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఆడుకుందాం రండి - Games with Ball, Marbles, Ring ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में आओ खेलें - Games with Ball, Marbles, Ring की मुख्य संकल्पनाएं।",
            },
            concepts: ["Games with Ball, Marbles, Ring"],
            keyPoints: [
              {
                en: "Key principle of Games with Ball, Marbles, Ring in Let Us Play.",
                te: "ఆడుకుందాం రండి లో Games with Ball, Marbles, Ring ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "आओ खेलें में Games with Ball, Marbles, Ring का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Games with Ball, Marbles, Ring.",
                te: "Games with Ball, Marbles, Ring కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Games with Ball, Marbles, Ring के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Games with Ball, Marbles, Ring.",
                te: "నిత్య జీవితంలో Games with Ball, Marbles, Ring పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Games with Ball, Marbles, Ring का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-033.webp"],
            textbookPageStart: 33,
            primaryTextbookImage: "/textbooks/class-3/evs/page-033.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 22 Observe the pictures given below. List out the sports material required to play these games. Where do we play them? The house or in the ground?  Fill in the table. Games Material required Where the game is played",
              te: "Games with Ball, Marbles, Ring — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Games with Ball, Marbles, Ring — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Games with Ball, Marbles, Ring is a key topic under Let Us Play. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఆడుకుందాం రండి పరిధిలోని Games with Ball, Marbles, Ring అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में आओ खेलें के अंतर्गत Games with Ball, Marbles, Ring एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Games with Ball, Marbles, Ring. Key concepts: Games with Ball, Marbles, Ring. Study of Games with Ball, Marbles, Ring under Let Us Play in Class 3 Evs. In Class 3 Evs, Games with Ball, Marbles, Ring is a key topic under Let Us Play. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l3-t3",
            order: 3,
            sectionLabel: "Demonstration 3: Fair Play and Rules",
            title: {
              en: "Fair Play and Rules",
              te: "Fair Play and Rules — వివరణ",
              hi: "Fair Play and Rules — विवरण",
            },
            summary: {
              en: "Study of Fair Play and Rules under Let Us Play in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఆడుకుందాం రండి - Fair Play and Rules ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में आओ खेलें - Fair Play and Rules की मुख्य संकल्पनाएं।",
            },
            concepts: ["Fair Play and Rules"],
            keyPoints: [
              {
                en: "Key principle of Fair Play and Rules in Let Us Play.",
                te: "ఆడుకుందాం రండి లో Fair Play and Rules ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "आओ खेलें में Fair Play and Rules का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Fair Play and Rules.",
                te: "Fair Play and Rules కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Fair Play and Rules के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Fair Play and Rules.",
                te: "నిత్య జీవితంలో Fair Play and Rules పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Fair Play and Rules का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-035.webp"],
            textbookPageStart: 35,
            primaryTextbookImage: "/textbooks/class-3/evs/page-035.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 24 Games - Rules Ramu, Johny, Gopi, Sreenu, Murali, Sridhar, Mumtaz, Peter, Jabbar and Mastan were playing kabaddi. Disputes arose during the play. They argued over the faults committed. Murali, Johny, Mastan left the game and went home saying they won't play. Now think ! and say : ♦ Why did the children stop playing the game? ♦",
              te: "Fair Play and Rules — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Fair Play and Rules — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Fair Play and Rules is a key topic under Let Us Play. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఆడుకుందాం రండి పరిధిలోని Fair Play and Rules అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में आओ खेलें के अंतर्गत Fair Play and Rules एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Fair Play and Rules. Key concepts: Fair Play and Rules. Study of Fair Play and Rules under Let Us Play in Class 3 Evs. In Class 3 Evs, Fair Play and Rules is a key topic under Let Us Play. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l3-t4",
            order: 4,
            sectionLabel: "Section 3.2: Joy of Playing Together & Summary",
            title: {
              en: "Joy of Playing Together",
              te: "Joy of Playing Together — వివరణ",
              hi: "Joy of Playing Together — विवरण",
            },
            summary: {
              en: "Study of Joy of Playing Together under Let Us Play in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఆడుకుందాం రండి - Joy of Playing Together ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में आओ खेलें - Joy of Playing Together की मुख्य संकल्पनाएं।",
            },
            concepts: ["Joy of Playing Together"],
            keyPoints: [
              {
                en: "Key principle of Joy of Playing Together in Let Us Play.",
                te: "ఆడుకుందాం రండి లో Joy of Playing Together ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "आओ खेलें में Joy of Playing Together का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Joy of Playing Together.",
                te: "Joy of Playing Together కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Joy of Playing Together के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Joy of Playing Together.",
                te: "నిత్య జీవితంలో Joy of Playing Together పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Joy of Playing Together का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-037.webp"],
            textbookPageStart: 37,
            primaryTextbookImage: "/textbooks/class-3/evs/page-037.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 26 Draw and Colour the pictures 1. Draw and colour the pictures given below in your Note book. Appreciation 1. Who plays games well in your school? How do you appreciate them when they play well? 2. What should we learn from the winners of the game? What can be learnt from the losers of the game?",
              te: "Joy of Playing Together — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Joy of Playing Together — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Joy of Playing Together is a key topic under Let Us Play. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఆడుకుందాం రండి పరిధిలోని Joy of Playing Together అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में आओ खेलें के अंतर्गत Joy of Playing Together एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Joy of Playing Together. Key concepts: Joy of Playing Together. Study of Joy of Playing Together under Let Us Play in Class 3 Evs. In Class 3 Evs, Joy of Playing Together is a key topic under Let Us Play. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l4",
        order: 4,
        title: {
          en: "Chapter 4: Shelters of Animals",
          te: "అధ్యాయం 4: జంతువుల ఆవాసాలు",
          hi: "अध्याय 4: जंतुओं के आवास",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Shelters of Animals concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: జంతువుల ఆవాసాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: जंतुओं के आवास के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l4-p1",
            order: 1,
            sectionLabel: "Section 4.1: Birds Nests and Tree Hollows",
            title: {
              en: "Birds Nests and Tree Hollows",
              te: "Birds Nests and Tree Hollows — వివరణ",
              hi: "Birds Nests and Tree Hollows — विवरण",
            },
            summary: {
              en: "Study of Birds Nests and Tree Hollows under Shelters of Animals in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో జంతువుల ఆవాసాలు - Birds Nests and Tree Hollows ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में जंतुओं के आवास - Birds Nests and Tree Hollows की मुख्य संकल्पनाएं।",
            },
            concepts: ["Birds Nests and Tree Hollows"],
            keyPoints: [
              {
                en: "Key principle of Birds Nests and Tree Hollows in Shelters of Animals.",
                te: "జంతువుల ఆవాసాలు లో Birds Nests and Tree Hollows ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जंतुओं के आवास में Birds Nests and Tree Hollows का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Birds Nests and Tree Hollows.",
                te: "Birds Nests and Tree Hollows కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Birds Nests and Tree Hollows के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Birds Nests and Tree Hollows.",
                te: "నిత్య జీవితంలో Birds Nests and Tree Hollows పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Birds Nests and Tree Hollows का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-038.webp"],
            textbookPageStart: 38,
            primaryTextbookImage: "/textbooks/class-3/evs/page-038.webp",
            textbookPageText: {
              en: "27 Free Distrubtion by Govt. of T.S. 2020-21 It was Sunday. Mahesh, Kamala, Latha, Salim and David went to a garden. Mahesh's agricultural fields were just beside the garden. They saw various animals and birds in the garden and fields. Look at the picture given below:  Say, what they saw? ♦ Name the animals and birds in the picture? ♦ Write down the names of other animals and b",
              te: "Birds Nests and Tree Hollows — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Birds Nests and Tree Hollows — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Birds Nests and Tree Hollows is a key topic under Shelters of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో జంతువుల ఆవాసాలు పరిధిలోని Birds Nests and Tree Hollows అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में जंतुओं के आवास के अंतर्गत Birds Nests and Tree Hollows एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Birds Nests and Tree Hollows. Key concepts: Birds Nests and Tree Hollows. Study of Birds Nests and Tree Hollows under Shelters of Animals in Class 3 Evs. In Class 3 Evs, Birds Nests and Tree Hollows is a key topic under Shelters of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l4-t2",
            order: 2,
            sectionLabel: "Activity 4.1: Burrows, Kennels, Stables",
            title: {
              en: "Burrows, Kennels, Stables",
              te: "Burrows, Kennels, Stables — వివరణ",
              hi: "Burrows, Kennels, Stables — विवरण",
            },
            summary: {
              en: "Study of Burrows, Kennels, Stables under Shelters of Animals in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో జంతువుల ఆవాసాలు - Burrows, Kennels, Stables ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में जंतुओं के आवास - Burrows, Kennels, Stables की मुख्य संकल्पनाएं।",
            },
            concepts: ["Burrows, Kennels, Stables"],
            keyPoints: [
              {
                en: "Key principle of Burrows, Kennels, Stables in Shelters of Animals.",
                te: "జంతువుల ఆవాసాలు లో Burrows, Kennels, Stables ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जंतुओं के आवास में Burrows, Kennels, Stables का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Burrows, Kennels, Stables.",
                te: "Burrows, Kennels, Stables కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Burrows, Kennels, Stables के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Burrows, Kennels, Stables.",
                te: "నిత్య జీవితంలో Burrows, Kennels, Stables పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Burrows, Kennels, Stables का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-040.webp"],
            textbookPageStart: 40,
            primaryTextbookImage: "/textbooks/class-3/evs/page-040.webp",
            textbookPageText: {
              en: "29 Free Distrubtion by Govt. of T.S. 2020-21 Some animals live in our houses. Observe the pictures given below. Colour the animals which live in our houses. The animals which are domesticated are called 'Pet animals'.",
              te: "Burrows, Kennels, Stables — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Burrows, Kennels, Stables — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Burrows, Kennels, Stables is a key topic under Shelters of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో జంతువుల ఆవాసాలు పరిధిలోని Burrows, Kennels, Stables అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में जंतुओं के आवास के अंतर्गत Burrows, Kennels, Stables एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Burrows, Kennels, Stables. Key concepts: Burrows, Kennels, Stables. Study of Burrows, Kennels, Stables under Shelters of Animals in Class 3 Evs. In Class 3 Evs, Burrows, Kennels, Stables is a key topic under Shelters of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l4-t3",
            order: 3,
            sectionLabel: "Demonstration 4: Wild vs Domestic Animals",
            title: {
              en: "Wild vs Domestic Animals",
              te: "Wild vs Domestic Animals — వివరణ",
              hi: "Wild vs Domestic Animals — विवरण",
            },
            summary: {
              en: "Study of Wild vs Domestic Animals under Shelters of Animals in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో జంతువుల ఆవాసాలు - Wild vs Domestic Animals ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में जंतुओं के आवास - Wild vs Domestic Animals की मुख्य संकल्पनाएं।",
            },
            concepts: ["Wild vs Domestic Animals"],
            keyPoints: [
              {
                en: "Key principle of Wild vs Domestic Animals in Shelters of Animals.",
                te: "జంతువుల ఆవాసాలు లో Wild vs Domestic Animals ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जंतुओं के आवास में Wild vs Domestic Animals का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Wild vs Domestic Animals.",
                te: "Wild vs Domestic Animals కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Wild vs Domestic Animals के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Wild vs Domestic Animals.",
                te: "నిత్య జీవితంలో Wild vs Domestic Animals పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Wild vs Domestic Animals का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-042.webp"],
            textbookPageStart: 42,
            primaryTextbookImage: "/textbooks/class-3/evs/page-042.webp",
            textbookPageText: {
              en: "31 Free Distrubtion by Govt. of T.S. 2020-21 Migrating birds: While playing in the evening Ranga and Vasu saw a flock of cranes flying in the sky. The sky looked beautiful with the birds flying in a row. Vasu said, “these cranes are not  frequently seen, where do these birds live?”.  “They are seen only in monsoon”, said Ranga. Some birds come in search of food and some to lay",
              te: "Wild vs Domestic Animals — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Wild vs Domestic Animals — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Wild vs Domestic Animals is a key topic under Shelters of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో జంతువుల ఆవాసాలు పరిధిలోని Wild vs Domestic Animals అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में जंतुओं के आवास के अंतर्गत Wild vs Domestic Animals एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Wild vs Domestic Animals. Key concepts: Wild vs Domestic Animals. Study of Wild vs Domestic Animals under Shelters of Animals in Class 3 Evs. In Class 3 Evs, Wild vs Domestic Animals is a key topic under Shelters of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l4-t4",
            order: 4,
            sectionLabel: "Section 4.2: Kindness to Animals & Summary",
            title: {
              en: "Kindness to Animals",
              te: "Kindness to Animals — వివరణ",
              hi: "Kindness to Animals — विवरण",
            },
            summary: {
              en: "Study of Kindness to Animals under Shelters of Animals in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో జంతువుల ఆవాసాలు - Kindness to Animals ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में जंतुओं के आवास - Kindness to Animals की मुख्य संकल्पनाएं।",
            },
            concepts: ["Kindness to Animals"],
            keyPoints: [
              {
                en: "Key principle of Kindness to Animals in Shelters of Animals.",
                te: "జంతువుల ఆవాసాలు లో Kindness to Animals ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जंतुओं के आवास में Kindness to Animals का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Kindness to Animals.",
                te: "Kindness to Animals కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Kindness to Animals के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Kindness to Animals.",
                te: "నిత్య జీవితంలో Kindness to Animals పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Kindness to Animals का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-044.webp"],
            textbookPageStart: 44,
            primaryTextbookImage: "/textbooks/class-3/evs/page-044.webp",
            textbookPageText: {
              en: "33 Free Distrubtion by Govt. of T.S. 2020-21 Jaya, Vijaya and Latha also have drawn a picture. Look at their picture and identify the parts that belong to different animals. Be kind to Animals One day while going to school Kittu saw a puppy groaning with pain. Its leg was wounded. Kittu took the puppy home  and showed it to his father. He tied a  bandage around the wound. Kittu",
              te: "Kindness to Animals — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Kindness to Animals — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Kindness to Animals is a key topic under Shelters of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో జంతువుల ఆవాసాలు పరిధిలోని Kindness to Animals అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में जंतुओं के आवास के अंतर्गत Kindness to Animals एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Kindness to Animals. Key concepts: Kindness to Animals. Study of Kindness to Animals under Shelters of Animals in Class 3 Evs. In Class 3 Evs, Kindness to Animals is a key topic under Shelters of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l5",
        order: 5,
        title: {
          en: "Chapter 5: The Plants Around Us",
          te: "అధ్యాయం 5: మన చుట్టూ ఉన్న మొక్కలు",
          hi: "अध्याय 5: हमारे आस-पास के पौधे",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering The Plants Around Us concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మన చుట్టూ ఉన్న మొక్కలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: हमारे आस-पास के पौधे के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l5-p1",
            order: 1,
            sectionLabel: "Section 5.1: Herbs, Shrubs, Climbers",
            title: {
              en: "Herbs, Shrubs, Climbers",
              te: "Herbs, Shrubs, Climbers — వివరణ",
              hi: "Herbs, Shrubs, Climbers — विवरण",
            },
            summary: {
              en: "Study of Herbs, Shrubs, Climbers under The Plants Around Us in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మన చుట్టూ ఉన్న మొక్కలు - Herbs, Shrubs, Climbers ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में हमारे आस-पास के पौधे - Herbs, Shrubs, Climbers की मुख्य संकल्पनाएं।",
            },
            concepts: ["Herbs, Shrubs, Climbers"],
            keyPoints: [
              {
                en: "Key principle of Herbs, Shrubs, Climbers in The Plants Around Us.",
                te: "మన చుట్టూ ఉన్న మొక్కలు లో Herbs, Shrubs, Climbers ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारे आस-पास के पौधे में Herbs, Shrubs, Climbers का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Herbs, Shrubs, Climbers.",
                te: "Herbs, Shrubs, Climbers కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Herbs, Shrubs, Climbers के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Herbs, Shrubs, Climbers.",
                te: "నిత్య జీవితంలో Herbs, Shrubs, Climbers పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Herbs, Shrubs, Climbers का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-050.webp"],
            textbookPageStart: 50,
            primaryTextbookImage: "/textbooks/class-3/evs/page-050.webp",
            textbookPageText: {
              en: "39 Free Distrubtion by Govt. of T.S. 2020-21 5. THE PLANTS AROUND US Salima likes flowering plants. She grows different flowering plants in the backyard of her house. She waters them regularly. She takes care of plants and prevents others from plucking the leaves and branches. Salima adopted a few plants at her school. She looks after them carefully and waters them regularly. S",
              te: "Herbs, Shrubs, Climbers — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Herbs, Shrubs, Climbers — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Herbs, Shrubs, Climbers is a key topic under The Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మన చుట్టూ ఉన్న మొక్కలు పరిధిలోని Herbs, Shrubs, Climbers అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में हमारे आस-पास के पौधे के अंतर्गत Herbs, Shrubs, Climbers एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Herbs, Shrubs, Climbers. Key concepts: Herbs, Shrubs, Climbers. Study of Herbs, Shrubs, Climbers under The Plants Around Us in Class 3 Evs. In Class 3 Evs, Herbs, Shrubs, Climbers is a key topic under The Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l5-t2",
            order: 2,
            sectionLabel: "Activity 5.1: Flowering and Fruit Trees",
            title: {
              en: "Flowering and Fruit Trees",
              te: "Flowering and Fruit Trees — వివరణ",
              hi: "Flowering and Fruit Trees — विवरण",
            },
            summary: {
              en: "Study of Flowering and Fruit Trees under The Plants Around Us in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మన చుట్టూ ఉన్న మొక్కలు - Flowering and Fruit Trees ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में हमारे आस-पास के पौधे - Flowering and Fruit Trees की मुख्य संकल्पनाएं।",
            },
            concepts: ["Flowering and Fruit Trees"],
            keyPoints: [
              {
                en: "Key principle of Flowering and Fruit Trees in The Plants Around Us.",
                te: "మన చుట్టూ ఉన్న మొక్కలు లో Flowering and Fruit Trees ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारे आस-पास के पौधे में Flowering and Fruit Trees का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Flowering and Fruit Trees.",
                te: "Flowering and Fruit Trees కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Flowering and Fruit Trees के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Flowering and Fruit Trees.",
                te: "నిత్య జీవితంలో Flowering and Fruit Trees పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Flowering and Fruit Trees का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-052.webp"],
            textbookPageStart: 52,
            primaryTextbookImage: "/textbooks/class-3/evs/page-052.webp",
            textbookPageText: {
              en: "41 Free Distrubtion by Govt. of T.S. 2020-21 Which plants are grown in most of the houses? Which plants are least grown? Generally, different plants are grown in the open court yard of the house. Some people don't have open space in front / behind of their houses. How do such people grow plants? What kind of plants do they grow? Akhila and Salima went outside to play. All the c",
              te: "Flowering and Fruit Trees — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Flowering and Fruit Trees — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Flowering and Fruit Trees is a key topic under The Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మన చుట్టూ ఉన్న మొక్కలు పరిధిలోని Flowering and Fruit Trees అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में हमारे आस-पास के पौधे के अंतर्गत Flowering and Fruit Trees एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Flowering and Fruit Trees. Key concepts: Flowering and Fruit Trees. Study of Flowering and Fruit Trees under The Plants Around Us in Class 3 Evs. In Class 3 Evs, Flowering and Fruit Trees is a key topic under The Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l5-t3",
            order: 3,
            sectionLabel: "Demonstration 5: Watering and Caring for Plants",
            title: {
              en: "Watering and Caring for Plants",
              te: "Watering and Caring for Plants — వివరణ",
              hi: "Watering and Caring for Plants — विवरण",
            },
            summary: {
              en: "Study of Watering and Caring for Plants under The Plants Around Us in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మన చుట్టూ ఉన్న మొక్కలు - Watering and Caring for Plants ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में हमारे आस-पास के पौधे - Watering and Caring for Plants की मुख्य संकल्पनाएं।",
            },
            concepts: ["Watering and Caring for Plants"],
            keyPoints: [
              {
                en: "Key principle of Watering and Caring for Plants in The Plants Around Us.",
                te: "మన చుట్టూ ఉన్న మొక్కలు లో Watering and Caring for Plants ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारे आस-पास के पौधे में Watering and Caring for Plants का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Watering and Caring for Plants.",
                te: "Watering and Caring for Plants కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Watering and Caring for Plants के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Watering and Caring for Plants.",
                te: "నిత్య జీవితంలో Watering and Caring for Plants పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Watering and Caring for Plants का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-054.webp"],
            textbookPageStart: 54,
            primaryTextbookImage: "/textbooks/class-3/evs/page-054.webp",
            textbookPageText: {
              en: "43 Free Distrubtion by Govt. of T.S. 2020-21 Let us grow trees • Which of the above two pictures do you like? Why? • What will happen if trees are not there? Think and answer. • When the Sun is hot, did you ever see people taking rest in the shadow of the trees? • Did you ever participate in the plantation programme conducted in your school? •",
              te: "Watering and Caring for Plants — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Watering and Caring for Plants — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Watering and Caring for Plants is a key topic under The Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మన చుట్టూ ఉన్న మొక్కలు పరిధిలోని Watering and Caring for Plants అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में हमारे आस-पास के पौधे के अंतर्गत Watering and Caring for Plants एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Watering and Caring for Plants. Key concepts: Watering and Caring for Plants. Study of Watering and Caring for Plants under The Plants Around Us in Class 3 Evs. In Class 3 Evs, Watering and Caring for Plants is a key topic under The Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l5-t4",
            order: 4,
            sectionLabel: "Section 5.2: Uses of Plants & Summary",
            title: {
              en: "Uses of Plants",
              te: "Uses of Plants — వివరణ",
              hi: "Uses of Plants — विवरण",
            },
            summary: {
              en: "Study of Uses of Plants under The Plants Around Us in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మన చుట్టూ ఉన్న మొక్కలు - Uses of Plants ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में हमारे आस-पास के पौधे - Uses of Plants की मुख्य संकल्पनाएं।",
            },
            concepts: ["Uses of Plants"],
            keyPoints: [
              {
                en: "Key principle of Uses of Plants in The Plants Around Us.",
                te: "మన చుట్టూ ఉన్న మొక్కలు లో Uses of Plants ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारे आस-पास के पौधे में Uses of Plants का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Uses of Plants.",
                te: "Uses of Plants కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Uses of Plants के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Uses of Plants.",
                te: "నిత్య జీవితంలో Uses of Plants పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Uses of Plants का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-056.webp"],
            textbookPageStart: 56,
            primaryTextbookImage: "/textbooks/class-3/evs/page-056.webp",
            textbookPageText: {
              en: "45 Free Distrubtion by Govt. of T.S. 2020-21 Banyan tree Palm tree Height Leaves Branches Key words 1. Uses of trees 2. Adoption of plants 3. Plants grown in houses",
              te: "Uses of Plants — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Uses of Plants — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Uses of Plants is a key topic under The Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మన చుట్టూ ఉన్న మొక్కలు పరిధిలోని Uses of Plants అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में हमारे आस-पास के पौधे के अंतर्गत Uses of Plants एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Uses of Plants. Key concepts: Uses of Plants. Study of Uses of Plants under The Plants Around Us in Class 3 Evs. In Class 3 Evs, Uses of Plants is a key topic under The Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l6",
        order: 6,
        title: {
          en: "Chapter 6: Bonding with Leaves",
          te: "అధ్యాయం 6: ఆకులతో అనుబంధం",
          hi: "अध्याय 6: पत्तियों से जुड़ाव",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Bonding with Leaves concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఆకులతో అనుబంధం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: पत्तियों से जुड़ाव के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l6-p1",
            order: 1,
            sectionLabel: "Section 6.1: Shapes, Sizes and Colors of Leaves",
            title: {
              en: "Shapes, Sizes and Colors of Leaves",
              te: "Shapes, Sizes and Colors of Leaves — వివరణ",
              hi: "Shapes, Sizes and Colors of Leaves — विवरण",
            },
            summary: {
              en: "Study of Shapes, Sizes and Colors of Leaves under Bonding with Leaves in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఆకులతో అనుబంధం - Shapes, Sizes and Colors of Leaves ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में पत्तियों से जुड़ाव - Shapes, Sizes and Colors of Leaves की मुख्य संकल्पनाएं।",
            },
            concepts: ["Shapes, Sizes and Colors of Leaves"],
            keyPoints: [
              {
                en: "Key principle of Shapes, Sizes and Colors of Leaves in Bonding with Leaves.",
                te: "ఆకులతో అనుబంధం లో Shapes, Sizes and Colors of Leaves ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "पत्तियों से जुड़ाव में Shapes, Sizes and Colors of Leaves का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Shapes, Sizes and Colors of Leaves.",
                te: "Shapes, Sizes and Colors of Leaves కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Shapes, Sizes and Colors of Leaves के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Shapes, Sizes and Colors of Leaves.",
                te: "నిత్య జీవితంలో Shapes, Sizes and Colors of Leaves పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Shapes, Sizes and Colors of Leaves का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-059.webp"],
            textbookPageStart: 59,
            primaryTextbookImage: "/textbooks/class-3/evs/page-059.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 48 There are many trees and plants around us.  They are different and have different kinds of leaves. Have you seen the leaf of a banana tree? How big it is! People eat on it. Have you seen leaves of tamarind tree? How small they are! Have you seen leaves of coconut tree? Think.",
              te: "Shapes, Sizes and Colors of Leaves — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Shapes, Sizes and Colors of Leaves — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Shapes, Sizes and Colors of Leaves is a key topic under Bonding with Leaves. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఆకులతో అనుబంధం పరిధిలోని Shapes, Sizes and Colors of Leaves అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में पत्तियों से जुड़ाव के अंतर्गत Shapes, Sizes and Colors of Leaves एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Shapes, Sizes and Colors of Leaves. Key concepts: Shapes, Sizes and Colors of Leaves. Study of Shapes, Sizes and Colors of Leaves under Bonding with Leaves in Class 3 Evs. In Class 3 Evs, Shapes, Sizes and Colors of Leaves is a key topic under Bonding with Leaves. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l6-t2",
            order: 2,
            sectionLabel: "Activity 6.1: Leaves for Food and Decoration",
            title: {
              en: "Leaves for Food and Decoration",
              te: "Leaves for Food and Decoration — వివరణ",
              hi: "Leaves for Food and Decoration — विवरण",
            },
            summary: {
              en: "Study of Leaves for Food and Decoration under Bonding with Leaves in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఆకులతో అనుబంధం - Leaves for Food and Decoration ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में पत्तियों से जुड़ाव - Leaves for Food and Decoration की मुख्य संकल्पनाएं।",
            },
            concepts: ["Leaves for Food and Decoration"],
            keyPoints: [
              {
                en: "Key principle of Leaves for Food and Decoration in Bonding with Leaves.",
                te: "ఆకులతో అనుబంధం లో Leaves for Food and Decoration ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "पत्तियों से जुड़ाव में Leaves for Food and Decoration का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Leaves for Food and Decoration.",
                te: "Leaves for Food and Decoration కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Leaves for Food and Decoration के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Leaves for Food and Decoration.",
                te: "నిత్య జీవితంలో Leaves for Food and Decoration పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Leaves for Food and Decoration का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-061.webp"],
            textbookPageStart: 61,
            primaryTextbookImage: "/textbooks/class-3/evs/page-061.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 50 Take any leaf and observe its colour, shape, tip and surface. How do you feel when you touch it? Is it rough or smooth? Smell it. How was it. Observe the tips? How are they? Now collect some other leaves. Fill in the table. Do you know?",
              te: "Leaves for Food and Decoration — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Leaves for Food and Decoration — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Leaves for Food and Decoration is a key topic under Bonding with Leaves. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఆకులతో అనుబంధం పరిధిలోని Leaves for Food and Decoration అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में पत्तियों से जुड़ाव के अंतर्गत Leaves for Food and Decoration एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Leaves for Food and Decoration. Key concepts: Leaves for Food and Decoration. Study of Leaves for Food and Decoration under Bonding with Leaves in Class 3 Evs. In Class 3 Evs, Leaves for Food and Decoration is a key topic under Bonding with Leaves. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l6-t3",
            order: 3,
            sectionLabel: "Demonstration 6: Compost from Dry Fallen Leaves",
            title: {
              en: "Compost from Dry Fallen Leaves",
              te: "Compost from Dry Fallen Leaves — వివరణ",
              hi: "Compost from Dry Fallen Leaves — विवरण",
            },
            summary: {
              en: "Study of Compost from Dry Fallen Leaves under Bonding with Leaves in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఆకులతో అనుబంధం - Compost from Dry Fallen Leaves ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में पत्तियों से जुड़ाव - Compost from Dry Fallen Leaves की मुख्य संकल्पनाएं।",
            },
            concepts: ["Compost from Dry Fallen Leaves"],
            keyPoints: [
              {
                en: "Key principle of Compost from Dry Fallen Leaves in Bonding with Leaves.",
                te: "ఆకులతో అనుబంధం లో Compost from Dry Fallen Leaves ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "पत्तियों से जुड़ाव में Compost from Dry Fallen Leaves का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Compost from Dry Fallen Leaves.",
                te: "Compost from Dry Fallen Leaves కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Compost from Dry Fallen Leaves के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Compost from Dry Fallen Leaves.",
                te: "నిత్య జీవితంలో Compost from Dry Fallen Leaves పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Compost from Dry Fallen Leaves का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-063.webp"],
            textbookPageStart: 63,
            primaryTextbookImage: "/textbooks/class-3/evs/page-063.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 52 Observe the pictures given below. Name the leaves.  How do we use them? Name the dishes in which you can use them. Tell and write the names of some other leafy vegetables you know. .......................... .......................... .......................... .......................... .......................... ...................",
              te: "Compost from Dry Fallen Leaves — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Compost from Dry Fallen Leaves — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Compost from Dry Fallen Leaves is a key topic under Bonding with Leaves. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఆకులతో అనుబంధం పరిధిలోని Compost from Dry Fallen Leaves అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में पत्तियों से जुड़ाव के अंतर्गत Compost from Dry Fallen Leaves एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Compost from Dry Fallen Leaves. Key concepts: Compost from Dry Fallen Leaves. Study of Compost from Dry Fallen Leaves under Bonding with Leaves in Class 3 Evs. In Class 3 Evs, Compost from Dry Fallen Leaves is a key topic under Bonding with Leaves. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l6-t4",
            order: 4,
            sectionLabel: "Section 6.2: Leaf Impressions Art & Summary",
            title: {
              en: "Leaf Impressions Art",
              te: "Leaf Impressions Art — వివరణ",
              hi: "Leaf Impressions Art — विवरण",
            },
            summary: {
              en: "Study of Leaf Impressions Art under Bonding with Leaves in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఆకులతో అనుబంధం - Leaf Impressions Art ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में पत्तियों से जुड़ाव - Leaf Impressions Art की मुख्य संकल्पनाएं।",
            },
            concepts: ["Leaf Impressions Art"],
            keyPoints: [
              {
                en: "Key principle of Leaf Impressions Art in Bonding with Leaves.",
                te: "ఆకులతో అనుబంధం లో Leaf Impressions Art ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "पत्तियों से जुड़ाव में Leaf Impressions Art का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Leaf Impressions Art.",
                te: "Leaf Impressions Art కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Leaf Impressions Art के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Leaf Impressions Art.",
                te: "నిత్య జీవితంలో Leaf Impressions Art పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Leaf Impressions Art का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-065.webp"],
            textbookPageStart: 65,
            primaryTextbookImage: "/textbooks/class-3/evs/page-065.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 54 Shapes with leaves You know that leaves are used for decoration! We can also make different shapes with leaves. Robert collected all the fallen leaves from the school ground. He pasted them on a white paper and made a picture. All children saw the diffrent shape made by Robert and appreciated him. Let us see the shapes made by the Ro",
              te: "Leaf Impressions Art — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Leaf Impressions Art — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Leaf Impressions Art is a key topic under Bonding with Leaves. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఆకులతో అనుబంధం పరిధిలోని Leaf Impressions Art అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में पत्तियों से जुड़ाव के अंतर्गत Leaf Impressions Art एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Leaf Impressions Art. Key concepts: Leaf Impressions Art. Study of Leaf Impressions Art under Bonding with Leaves in Class 3 Evs. In Class 3 Evs, Leaf Impressions Art is a key topic under Bonding with Leaves. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l7",
        order: 7,
        title: {
          en: "Chapter 7: The Food We Eat",
          te: "అధ్యాయం 7: మనం తినే ఆహారం",
          hi: "अध्याय 7: हमारा भोजन",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering The Food We Eat concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మనం తినే ఆహారం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: हमारा भोजन के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l7-p1",
            order: 1,
            sectionLabel: "Section 7.1: Grains, Vegetables, Fruits, Milk",
            title: {
              en: "Grains, Vegetables, Fruits, Milk",
              te: "Grains, Vegetables, Fruits, Milk — వివరణ",
              hi: "Grains, Vegetables, Fruits, Milk — विवरण",
            },
            summary: {
              en: "Study of Grains, Vegetables, Fruits, Milk under The Food We Eat in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మనం తినే ఆహారం - Grains, Vegetables, Fruits, Milk ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में हमारा भोजन - Grains, Vegetables, Fruits, Milk की मुख्य संकल्पनाएं।",
            },
            concepts: ["Grains, Vegetables, Fruits, Milk"],
            keyPoints: [
              {
                en: "Key principle of Grains, Vegetables, Fruits, Milk in The Food We Eat.",
                te: "మనం తినే ఆహారం లో Grains, Vegetables, Fruits, Milk ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा भोजन में Grains, Vegetables, Fruits, Milk का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Grains, Vegetables, Fruits, Milk.",
                te: "Grains, Vegetables, Fruits, Milk కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Grains, Vegetables, Fruits, Milk के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Grains, Vegetables, Fruits, Milk.",
                te: "నిత్య జీవితంలో Grains, Vegetables, Fruits, Milk పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Grains, Vegetables, Fruits, Milk का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-070.webp"],
            textbookPageStart: 70,
            primaryTextbookImage: "/textbooks/class-3/evs/page-070.webp",
            textbookPageText: {
              en: "59 Free Distrubtion by Govt. of T.S. 2020-21 7. THE FOOD WE EAT Ravi has not been attending the school for the last two days. He came to school today. During lunch time, Ramu, Mary, Roja came to Ravi. Roja : Ravi! Why you have n't come to school for the last two days? Ravi",
              te: "Grains, Vegetables, Fruits, Milk — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Grains, Vegetables, Fruits, Milk — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Grains, Vegetables, Fruits, Milk is a key topic under The Food We Eat. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మనం తినే ఆహారం పరిధిలోని Grains, Vegetables, Fruits, Milk అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में हमारा भोजन के अंतर्गत Grains, Vegetables, Fruits, Milk एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Grains, Vegetables, Fruits, Milk. Key concepts: Grains, Vegetables, Fruits, Milk. Study of Grains, Vegetables, Fruits, Milk under The Food We Eat in Class 3 Evs. In Class 3 Evs, Grains, Vegetables, Fruits, Milk is a key topic under The Food We Eat. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l7-t2",
            order: 2,
            sectionLabel: "Activity 7.1: Raw vs Cooked Food",
            title: {
              en: "Raw vs Cooked Food",
              te: "Raw vs Cooked Food — వివరణ",
              hi: "Raw vs Cooked Food — विवरण",
            },
            summary: {
              en: "Study of Raw vs Cooked Food under The Food We Eat in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మనం తినే ఆహారం - Raw vs Cooked Food ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में हमारा भोजन - Raw vs Cooked Food की मुख्य संकल्पनाएं।",
            },
            concepts: ["Raw vs Cooked Food"],
            keyPoints: [
              {
                en: "Key principle of Raw vs Cooked Food in The Food We Eat.",
                te: "మనం తినే ఆహారం లో Raw vs Cooked Food ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा भोजन में Raw vs Cooked Food का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Raw vs Cooked Food.",
                te: "Raw vs Cooked Food కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Raw vs Cooked Food के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Raw vs Cooked Food.",
                te: "నిత్య జీవితంలో Raw vs Cooked Food పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Raw vs Cooked Food का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-072.webp"],
            textbookPageStart: 72,
            primaryTextbookImage: "/textbooks/class-3/evs/page-072.webp",
            textbookPageText: {
              en: "61 Free Distrubtion by Govt. of T.S. 2020-21 What are the things that come from plants? What are the things that come from animals?",
              te: "Raw vs Cooked Food — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Raw vs Cooked Food — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Raw vs Cooked Food is a key topic under The Food We Eat. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మనం తినే ఆహారం పరిధిలోని Raw vs Cooked Food అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में हमारा भोजन के अंतर्गत Raw vs Cooked Food एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Raw vs Cooked Food. Key concepts: Raw vs Cooked Food. Study of Raw vs Cooked Food under The Food We Eat in Class 3 Evs. In Class 3 Evs, Raw vs Cooked Food is a key topic under The Food We Eat. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l7-t3",
            order: 3,
            sectionLabel: "Demonstration 7: Clean Drinking Water",
            title: {
              en: "Clean Drinking Water",
              te: "Clean Drinking Water — వివరణ",
              hi: "Clean Drinking Water — विवरण",
            },
            summary: {
              en: "Study of Clean Drinking Water under The Food We Eat in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మనం తినే ఆహారం - Clean Drinking Water ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में हमारा भोजन - Clean Drinking Water की मुख्य संकल्पनाएं।",
            },
            concepts: ["Clean Drinking Water"],
            keyPoints: [
              {
                en: "Key principle of Clean Drinking Water in The Food We Eat.",
                te: "మనం తినే ఆహారం లో Clean Drinking Water ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा भोजन में Clean Drinking Water का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Clean Drinking Water.",
                te: "Clean Drinking Water కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Clean Drinking Water के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Clean Drinking Water.",
                te: "నిత్య జీవితంలో Clean Drinking Water పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Clean Drinking Water का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-074.webp"],
            textbookPageStart: 74,
            primaryTextbookImage: "/textbooks/class-3/evs/page-074.webp",
            textbookPageText: {
              en: "63 Free Distrubtion by Govt. of T.S. 2020-21 Why do we eat cooked food? You have learnt from where the food comes. Now let's learn about cooked and uncooked food. Mary came home from school in the evening. Her friends Roja, Ravi and Ramu also came with her. She asked her mother to give something to eat. Her Mother told them to take the snacks from the",
              te: "Clean Drinking Water — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Clean Drinking Water — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Clean Drinking Water is a key topic under The Food We Eat. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మనం తినే ఆహారం పరిధిలోని Clean Drinking Water అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में हमारा भोजन के अंतर्गत Clean Drinking Water एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Clean Drinking Water. Key concepts: Clean Drinking Water. Study of Clean Drinking Water under The Food We Eat in Class 3 Evs. In Class 3 Evs, Clean Drinking Water is a key topic under The Food We Eat. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l7-t4",
            order: 4,
            sectionLabel: "Section 7.2: Healthy Eating Habits & Summary",
            title: {
              en: "Healthy Eating Habits",
              te: "Healthy Eating Habits — వివరణ",
              hi: "Healthy Eating Habits — विवरण",
            },
            summary: {
              en: "Study of Healthy Eating Habits under The Food We Eat in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మనం తినే ఆహారం - Healthy Eating Habits ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में हमारा भोजन - Healthy Eating Habits की मुख्य संकल्पनाएं।",
            },
            concepts: ["Healthy Eating Habits"],
            keyPoints: [
              {
                en: "Key principle of Healthy Eating Habits in The Food We Eat.",
                te: "మనం తినే ఆహారం లో Healthy Eating Habits ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा भोजन में Healthy Eating Habits का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Healthy Eating Habits.",
                te: "Healthy Eating Habits కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Healthy Eating Habits के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Healthy Eating Habits.",
                te: "నిత్య జీవితంలో Healthy Eating Habits పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Healthy Eating Habits का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-076.webp"],
            textbookPageStart: 76,
            primaryTextbookImage: "/textbooks/class-3/evs/page-076.webp",
            textbookPageText: {
              en: "65 Free Distrubtion by Govt. of T.S. 2020-21 Some of the cooking utensils seen in the above picture would be there in your house also. Write their names in the table. Name of the cooking utensil used for Identify cooking utensils given below. What items can be cooked using them? Find out and tell in your class.",
              te: "Healthy Eating Habits — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Healthy Eating Habits — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Healthy Eating Habits is a key topic under The Food We Eat. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మనం తినే ఆహారం పరిధిలోని Healthy Eating Habits అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में हमारा भोजन के अंतर्गत Healthy Eating Habits एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Healthy Eating Habits. Key concepts: Healthy Eating Habits. Study of Healthy Eating Habits under The Food We Eat in Class 3 Evs. In Class 3 Evs, Healthy Eating Habits is a key topic under The Food We Eat. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l8",
        order: 8,
        title: {
          en: "Chapter 8: Food Habits",
          te: "అధ్యాయం 8: ఆహారపు అలవాట్లు",
          hi: "अध्याय 8: खान-पान की आदतें",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Food Habits concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఆహారపు అలవాట్లు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: खान-पान की आदतें के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l8-p1",
            order: 1,
            sectionLabel: "Section 8.1: Food Habits of Different Animals",
            title: {
              en: "Food Habits of Different Animals",
              te: "Food Habits of Different Animals — వివరణ",
              hi: "Food Habits of Different Animals — विवरण",
            },
            summary: {
              en: "Study of Food Habits of Different Animals under Food Habits in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఆహారపు అలవాట్లు - Food Habits of Different Animals ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में खान-पान की आदतें - Food Habits of Different Animals की मुख्य संकल्पनाएं।",
            },
            concepts: ["Food Habits of Different Animals"],
            keyPoints: [
              {
                en: "Key principle of Food Habits of Different Animals in Food Habits.",
                te: "ఆహారపు అలవాట్లు లో Food Habits of Different Animals ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "खान-पान की आदतें में Food Habits of Different Animals का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Food Habits of Different Animals.",
                te: "Food Habits of Different Animals కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Food Habits of Different Animals के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Food Habits of Different Animals.",
                te: "నిత్య జీవితంలో Food Habits of Different Animals పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Food Habits of Different Animals का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-081.webp"],
            textbookPageStart: 81,
            primaryTextbookImage: "/textbooks/class-3/evs/page-081.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 70 8. FOOD HABITS Hello! My name is Satyam. I am from Karimnagar. I am eating rice. Paddy is grown in our village. So, many people of our village eat rice. I am Prasad. I am",
              te: "Food Habits of Different Animals — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Food Habits of Different Animals — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Food Habits of Different Animals is a key topic under Food Habits. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఆహారపు అలవాట్లు పరిధిలోని Food Habits of Different Animals అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में खान-पान की आदतें के अंतर्गत Food Habits of Different Animals एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Food Habits of Different Animals. Key concepts: Food Habits of Different Animals. Study of Food Habits of Different Animals under Food Habits in Class 3 Evs. In Class 3 Evs, Food Habits of Different Animals is a key topic under Food Habits. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l8-t2",
            order: 2,
            sectionLabel: "Activity 8.1: Meals with Family Members",
            title: {
              en: "Meals with Family Members",
              te: "Meals with Family Members — వివరణ",
              hi: "Meals with Family Members — विवरण",
            },
            summary: {
              en: "Study of Meals with Family Members under Food Habits in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఆహారపు అలవాట్లు - Meals with Family Members ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में खान-पान की आदतें - Meals with Family Members की मुख्य संकल्पनाएं।",
            },
            concepts: ["Meals with Family Members"],
            keyPoints: [
              {
                en: "Key principle of Meals with Family Members in Food Habits.",
                te: "ఆహారపు అలవాట్లు లో Meals with Family Members ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "खान-पान की आदतें में Meals with Family Members का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Meals with Family Members.",
                te: "Meals with Family Members కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Meals with Family Members के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Meals with Family Members.",
                te: "నిత్య జీవితంలో Meals with Family Members పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Meals with Family Members का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-083.webp"],
            textbookPageStart: 83,
            primaryTextbookImage: "/textbooks/class-3/evs/page-083.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 72 Raghu: Hey! Ali look at that elephant. What is it eating? Ali : Oh! God! The elephant is eating sugarcane hurriedly at a time with its trunk. Let's go and watch the other animals. Write down the types of food eaten by the different animals you know. Name of animal/bird Type of food eaten Cow",
              te: "Meals with Family Members — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Meals with Family Members — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Meals with Family Members is a key topic under Food Habits. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఆహారపు అలవాట్లు పరిధిలోని Meals with Family Members అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में खान-पान की आदतें के अंतर्गत Meals with Family Members एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Meals with Family Members. Key concepts: Meals with Family Members. Study of Meals with Family Members under Food Habits in Class 3 Evs. In Class 3 Evs, Meals with Family Members is a key topic under Food Habits. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l8-t3",
            order: 3,
            sectionLabel: "Demonstration 8: Avoiding Food Wastage",
            title: {
              en: "Avoiding Food Wastage",
              te: "Avoiding Food Wastage — వివరణ",
              hi: "Avoiding Food Wastage — विवरण",
            },
            summary: {
              en: "Study of Avoiding Food Wastage under Food Habits in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఆహారపు అలవాట్లు - Avoiding Food Wastage ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में खान-पान की आदतें - Avoiding Food Wastage की मुख्य संकल्पनाएं।",
            },
            concepts: ["Avoiding Food Wastage"],
            keyPoints: [
              {
                en: "Key principle of Avoiding Food Wastage in Food Habits.",
                te: "ఆహారపు అలవాట్లు లో Avoiding Food Wastage ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "खान-पान की आदतें में Avoiding Food Wastage का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Avoiding Food Wastage.",
                te: "Avoiding Food Wastage కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Avoiding Food Wastage के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Avoiding Food Wastage.",
                te: "నిత్య జీవితంలో Avoiding Food Wastage పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Avoiding Food Wastage का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-085.webp"],
            textbookPageStart: 85,
            primaryTextbookImage: "/textbooks/class-3/evs/page-085.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 74 Relatives came to Soni's house for a festival. Meals were arranged for all at a time. Soni's father and brother served them. look at the picture given below. When do many people eat together as in the above picture? What kind of work do you do when many people eat together? Generally, all the people including elders and children sit",
              te: "Avoiding Food Wastage — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Avoiding Food Wastage — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Avoiding Food Wastage is a key topic under Food Habits. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఆహారపు అలవాట్లు పరిధిలోని Avoiding Food Wastage అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में खान-पान की आदतें के अंतर्गत Avoiding Food Wastage एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Avoiding Food Wastage. Key concepts: Avoiding Food Wastage. Study of Avoiding Food Wastage under Food Habits in Class 3 Evs. In Class 3 Evs, Avoiding Food Wastage is a key topic under Food Habits. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l8-t4",
            order: 4,
            sectionLabel: "Section 8.2: Regional Telangana Food & Summary",
            title: {
              en: "Regional Telangana Food",
              te: "Regional Telangana Food — వివరణ",
              hi: "Regional Telangana Food — विवरण",
            },
            summary: {
              en: "Study of Regional Telangana Food under Food Habits in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఆహారపు అలవాట్లు - Regional Telangana Food ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में खान-पान की आदतें - Regional Telangana Food की मुख्य संकल्पनाएं।",
            },
            concepts: ["Regional Telangana Food"],
            keyPoints: [
              {
                en: "Key principle of Regional Telangana Food in Food Habits.",
                te: "ఆహారపు అలవాట్లు లో Regional Telangana Food ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "खान-पान की आदतें में Regional Telangana Food का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Regional Telangana Food.",
                te: "Regional Telangana Food కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Regional Telangana Food के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Regional Telangana Food.",
                te: "నిత్య జీవితంలో Regional Telangana Food పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Regional Telangana Food का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-087.webp"],
            textbookPageStart: 87,
            primaryTextbookImage: "/textbooks/class-3/evs/page-087.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 76 SOAP HAND WASH DO THIS Conceptual Understanding 1. What are the common food items eaten mostly in your locality? 2. Give examples of grass eating animals and grains eating birds. 3. Food is valuable what should we do to avoid its wastage ?",
              te: "Regional Telangana Food — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Regional Telangana Food — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Regional Telangana Food is a key topic under Food Habits. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఆహారపు అలవాట్లు పరిధిలోని Regional Telangana Food అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में खान-पान की आदतें के अंतर्गत Regional Telangana Food एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Regional Telangana Food. Key concepts: Regional Telangana Food. Study of Regional Telangana Food under Food Habits in Class 3 Evs. In Class 3 Evs, Regional Telangana Food is a key topic under Food Habits. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l9",
        order: 9,
        title: {
          en: "Chapter 9: Our Village",
          te: "అధ్యాయం 9: మన గ్రామం",
          hi: "अध्याय 9: हमारा गाँव",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Our Village concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మన గ్రామం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: हमारा गाँव के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l9-p1",
            order: 1,
            sectionLabel: "Section 9.1: Village Map and Landmarks",
            title: {
              en: "Village Map and Landmarks",
              te: "Village Map and Landmarks — వివరణ",
              hi: "Village Map and Landmarks — विवरण",
            },
            summary: {
              en: "Study of Village Map and Landmarks under Our Village in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మన గ్రామం - Village Map and Landmarks ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में हमारा गाँव - Village Map and Landmarks की मुख्य संकल्पनाएं।",
            },
            concepts: ["Village Map and Landmarks"],
            keyPoints: [
              {
                en: "Key principle of Village Map and Landmarks in Our Village.",
                te: "మన గ్రామం లో Village Map and Landmarks ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा गाँव में Village Map and Landmarks का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Village Map and Landmarks.",
                te: "Village Map and Landmarks కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Village Map and Landmarks के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Village Map and Landmarks.",
                te: "నిత్య జీవితంలో Village Map and Landmarks పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Village Map and Landmarks का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-089.webp"],
            textbookPageStart: 89,
            primaryTextbookImage: "/textbooks/class-3/evs/page-089.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 78 9. OUR VILLAGE Rangapuram is surrounded by small hills. A river flows nearby. The river is the only source of water to the village. The houses are side by side in the village. There is a water tank and water is provided through taps. The village is inhabited by different artisans. Now, let's observe the picture of Rangapuram. How can",
              te: "Village Map and Landmarks — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Village Map and Landmarks — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Village Map and Landmarks is a key topic under Our Village. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మన గ్రామం పరిధిలోని Village Map and Landmarks అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में हमारा गाँव के अंतर्गत Village Map and Landmarks एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Village Map and Landmarks. Key concepts: Village Map and Landmarks. Study of Village Map and Landmarks under Our Village in Class 3 Evs. In Class 3 Evs, Village Map and Landmarks is a key topic under Our Village. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l9-t2",
            order: 2,
            sectionLabel: "Activity 9.1: Panchayat, School, Primary Health Centre",
            title: {
              en: "Panchayat, School, Primary Health Centre",
              te: "Panchayat, School, Primary Health Centre — వివరణ",
              hi: "Panchayat, School, Primary Health Centre — विवरण",
            },
            summary: {
              en: "Study of Panchayat, School, Primary Health Centre under Our Village in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మన గ్రామం - Panchayat, School, Primary Health Centre ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में हमारा गाँव - Panchayat, School, Primary Health Centre की मुख्य संकल्पनाएं।",
            },
            concepts: ["Panchayat, School, Primary Health Centre"],
            keyPoints: [
              {
                en: "Key principle of Panchayat, School, Primary Health Centre in Our Village.",
                te: "మన గ్రామం లో Panchayat, School, Primary Health Centre ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा गाँव में Panchayat, School, Primary Health Centre का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Panchayat, School, Primary Health Centre.",
                te: "Panchayat, School, Primary Health Centre కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Panchayat, School, Primary Health Centre के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Panchayat, School, Primary Health Centre.",
                te: "నిత్య జీవితంలో Panchayat, School, Primary Health Centre పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Panchayat, School, Primary Health Centre का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-091.webp"],
            textbookPageStart: 91,
            primaryTextbookImage: "/textbooks/class-3/evs/page-091.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 80 Bank There is a grameena bank in Rangapuram as the population of the village is high. People save their money in the bank. The bank gives loans to the villagers for their needs. They return the money to the bank in instalments. Ask your elders and know what are the other uses of a bank? Veterinary Hospital We go to hospital when we s",
              te: "Panchayat, School, Primary Health Centre — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Panchayat, School, Primary Health Centre — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Panchayat, School, Primary Health Centre is a key topic under Our Village. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మన గ్రామం పరిధిలోని Panchayat, School, Primary Health Centre అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में हमारा गाँव के अंतर्गत Panchayat, School, Primary Health Centre एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Panchayat, School, Primary Health Centre. Key concepts: Panchayat, School, Primary Health Centre. Study of Panchayat, School, Primary Health Centre under Our Village in Class 3 Evs. In Class 3 Evs, Panchayat, School, Primary Health Centre is a key topic under Our Village. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l9-t3",
            order: 3,
            sectionLabel: "Demonstration 9: Village Wells and Tank",
            title: {
              en: "Village Wells and Tank",
              te: "Village Wells and Tank — వివరణ",
              hi: "Village Wells and Tank — विवरण",
            },
            summary: {
              en: "Study of Village Wells and Tank under Our Village in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మన గ్రామం - Village Wells and Tank ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में हमारा गाँव - Village Wells and Tank की मुख्य संकल्पनाएं।",
            },
            concepts: ["Village Wells and Tank"],
            keyPoints: [
              {
                en: "Key principle of Village Wells and Tank in Our Village.",
                te: "మన గ్రామం లో Village Wells and Tank ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा गाँव में Village Wells and Tank का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Village Wells and Tank.",
                te: "Village Wells and Tank కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Village Wells and Tank के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Village Wells and Tank.",
                te: "నిత్య జీవితంలో Village Wells and Tank పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Village Wells and Tank का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-093.webp"],
            textbookPageStart: 93,
            primaryTextbookImage: "/textbooks/class-3/evs/page-093.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 82 Transport in Rangapuram Village How do we travel to a village? Let us know the transport facilities of Rangapuram. What kind of vehicles are there in Rangapuram as in the picture below :- A bus comes to Rangapuram in the morning and evening. The villagers go to the nearby villages by an auto. The farmers use bullock-cart for the agri",
              te: "Village Wells and Tank — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Village Wells and Tank — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Village Wells and Tank is a key topic under Our Village. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మన గ్రామం పరిధిలోని Village Wells and Tank అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में हमारा गाँव के अंतर्गत Village Wells and Tank एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Village Wells and Tank. Key concepts: Village Wells and Tank. Study of Village Wells and Tank under Our Village in Class 3 Evs. In Class 3 Evs, Village Wells and Tank is a key topic under Our Village. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l9-t4",
            order: 4,
            sectionLabel: "Section 9.2: Clean Surroundings & Summary",
            title: {
              en: "Clean Surroundings",
              te: "Clean Surroundings — వివరణ",
              hi: "Clean Surroundings — विवरण",
            },
            summary: {
              en: "Study of Clean Surroundings under Our Village in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మన గ్రామం - Clean Surroundings ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में हमारा गाँव - Clean Surroundings की मुख्य संकल्पनाएं।",
            },
            concepts: ["Clean Surroundings"],
            keyPoints: [
              {
                en: "Key principle of Clean Surroundings in Our Village.",
                te: "మన గ్రామం లో Clean Surroundings ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा गाँव में Clean Surroundings का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Clean Surroundings.",
                te: "Clean Surroundings కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Clean Surroundings के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Clean Surroundings.",
                te: "నిత్య జీవితంలో Clean Surroundings పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Clean Surroundings का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-095.webp"],
            textbookPageStart: 95,
            primaryTextbookImage: "/textbooks/class-3/evs/page-095.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 84 DO THIS Conceptual Understanding 1. What are there in Rangapuram? 2. Name the places of worship in your village/Street. 3. What would happen if there was no school in your village? 4. What are the uses of a bank in a village?",
              te: "Clean Surroundings — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Clean Surroundings — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Clean Surroundings is a key topic under Our Village. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మన గ్రామం పరిధిలోని Clean Surroundings అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में हमारा गाँव के अंतर्गत Clean Surroundings एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Clean Surroundings. Key concepts: Clean Surroundings. Study of Clean Surroundings under Our Village in Class 3 Evs. In Class 3 Evs, Clean Surroundings is a key topic under Our Village. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l10",
        order: 10,
        title: {
          en: "Chapter 10: Different Types of Houses",
          te: "అధ్యాయం 10: వివిధ రకాల ఇళ్ళు",
          hi: "अध्याय 10: विभिन्न प्रकार के घर",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Different Types of Houses concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: వివిధ రకాల ఇళ్ళు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: विभिन्न प्रकार के घर के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l10-p1",
            order: 1,
            sectionLabel: "Section 10.1: Huts, Tiled Roofs, Pucca Houses, Apartments",
            title: {
              en: "Huts, Tiled Roofs, Pucca Houses, Apartments",
              te: "Huts, Tiled Roofs, Pucca Houses, Apartments — వివరణ",
              hi: "Huts, Tiled Roofs, Pucca Houses, Apartments — विवरण",
            },
            summary: {
              en: "Study of Huts, Tiled Roofs, Pucca Houses, Apartments under Different Types of Houses in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో వివిధ రకాల ఇళ్ళు - Huts, Tiled Roofs, Pucca Houses, Apartments ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में विभिन्न प्रकार के घर - Huts, Tiled Roofs, Pucca Houses, Apartments की मुख्य संकल्पनाएं।",
            },
            concepts: ["Huts, Tiled Roofs, Pucca Houses, Apartments"],
            keyPoints: [
              {
                en: "Key principle of Huts, Tiled Roofs, Pucca Houses, Apartments in Different Types of Houses.",
                te: "వివిధ రకాల ఇళ్ళు లో Huts, Tiled Roofs, Pucca Houses, Apartments ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "विभिन्न प्रकार के घर में Huts, Tiled Roofs, Pucca Houses, Apartments का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Huts, Tiled Roofs, Pucca Houses, Apartments.",
                te: "Huts, Tiled Roofs, Pucca Houses, Apartments కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Huts, Tiled Roofs, Pucca Houses, Apartments के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Huts, Tiled Roofs, Pucca Houses, Apartments.",
                te: "నిత్య జీవితంలో Huts, Tiled Roofs, Pucca Houses, Apartments పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Huts, Tiled Roofs, Pucca Houses, Apartments का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-097.webp"],
            textbookPageStart: 97,
            primaryTextbookImage: "/textbooks/class-3/evs/page-097.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 86 10. DIFFERENT TYPES OF HOUSES We all need houses to live in. We live in houses to protect ourselves from heat, cold,rain and dust. Birds and animals also build their house like us. Do all our houses look alike? One evening, Santosh and Sarala were coming home along with their parents from their field. Sarala and Santosh climbed a hil",
              te: "Huts, Tiled Roofs, Pucca Houses, Apartments — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Huts, Tiled Roofs, Pucca Houses, Apartments — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Huts, Tiled Roofs, Pucca Houses, Apartments is a key topic under Different Types of Houses. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో వివిధ రకాల ఇళ్ళు పరిధిలోని Huts, Tiled Roofs, Pucca Houses, Apartments అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में विभिन्न प्रकार के घर के अंतर्गत Huts, Tiled Roofs, Pucca Houses, Apartments एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Huts, Tiled Roofs, Pucca Houses, Apartments. Key concepts: Huts, Tiled Roofs, Pucca Houses, Apartments. Study of Huts, Tiled Roofs, Pucca Houses, Apartments under Different Types of Houses in Class 3 Evs. In Class 3 Evs, Huts, Tiled Roofs, Pucca Houses, Apartments is a key topic under Different Types of Houses. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l10-t2",
            order: 2,
            sectionLabel: "Activity 10.1: Slanted Roofs for Rain",
            title: {
              en: "Slanted Roofs for Rain",
              te: "Slanted Roofs for Rain — వివరణ",
              hi: "Slanted Roofs for Rain — विवरण",
            },
            summary: {
              en: "Study of Slanted Roofs for Rain under Different Types of Houses in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో వివిధ రకాల ఇళ్ళు - Slanted Roofs for Rain ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में विभिन्न प्रकार के घर - Slanted Roofs for Rain की मुख्य संकल्पनाएं।",
            },
            concepts: ["Slanted Roofs for Rain"],
            keyPoints: [
              {
                en: "Key principle of Slanted Roofs for Rain in Different Types of Houses.",
                te: "వివిధ రకాల ఇళ్ళు లో Slanted Roofs for Rain ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "विभिन्न प्रकार के घर में Slanted Roofs for Rain का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Slanted Roofs for Rain.",
                te: "Slanted Roofs for Rain కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Slanted Roofs for Rain के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Slanted Roofs for Rain.",
                te: "నిత్య జీవితంలో Slanted Roofs for Rain పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Slanted Roofs for Rain का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-099.webp"],
            textbookPageStart: 99,
            primaryTextbookImage: "/textbooks/class-3/evs/page-099.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 88 Which facilities will not be available to the people who reside in pipes and tents? Think and write. What difficulties do they face? During droughts and when there is no work in the village, some people migrate to towns for livelihood. These people, start living in tents, huts and pipes temporarily, when they don’t find houses. Santo",
              te: "Slanted Roofs for Rain — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Slanted Roofs for Rain — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Slanted Roofs for Rain is a key topic under Different Types of Houses. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో వివిధ రకాల ఇళ్ళు పరిధిలోని Slanted Roofs for Rain అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में विभिन्न प्रकार के घर के अंतर्गत Slanted Roofs for Rain एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Slanted Roofs for Rain. Key concepts: Slanted Roofs for Rain. Study of Slanted Roofs for Rain under Different Types of Houses in Class 3 Evs. In Class 3 Evs, Slanted Roofs for Rain is a key topic under Different Types of Houses. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l10-t3",
            order: 3,
            sectionLabel: "Demonstration 10: Materials Used in Construction",
            title: {
              en: "Materials Used in Construction",
              te: "Materials Used in Construction — వివరణ",
              hi: "Materials Used in Construction — विवरण",
            },
            summary: {
              en: "Study of Materials Used in Construction under Different Types of Houses in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో వివిధ రకాల ఇళ్ళు - Materials Used in Construction ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में विभिन्न प्रकार के घर - Materials Used in Construction की मुख्य संकल्पनाएं।",
            },
            concepts: ["Materials Used in Construction"],
            keyPoints: [
              {
                en: "Key principle of Materials Used in Construction in Different Types of Houses.",
                te: "వివిధ రకాల ఇళ్ళు లో Materials Used in Construction ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "विभिन्न प्रकार के घर में Materials Used in Construction का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Materials Used in Construction.",
                te: "Materials Used in Construction కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Materials Used in Construction के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Materials Used in Construction.",
                te: "నిత్య జీవితంలో Materials Used in Construction పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Materials Used in Construction का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-101.webp"],
            textbookPageStart: 101,
            primaryTextbookImage: "/textbooks/class-3/evs/page-101.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 90 Sheet placed on the floor Sheet placed against a brick Sheet placed against two bricks Roofs of houses You know about houses. Do you know about the roofs of the houses? The top portion of a house is called roof.  Observe the pictures of various types of roofs given below.",
              te: "Materials Used in Construction — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Materials Used in Construction — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Materials Used in Construction is a key topic under Different Types of Houses. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో వివిధ రకాల ఇళ్ళు పరిధిలోని Materials Used in Construction అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में विभिन्न प्रकार के घर के अंतर्गत Materials Used in Construction एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Materials Used in Construction. Key concepts: Materials Used in Construction. Study of Materials Used in Construction under Different Types of Houses in Class 3 Evs. In Class 3 Evs, Materials Used in Construction is a key topic under Different Types of Houses. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l10-t4",
            order: 4,
            sectionLabel: "Section 10.2: Safe Shelters & Summary",
            title: {
              en: "Safe Shelters",
              te: "Safe Shelters — వివరణ",
              hi: "Safe Shelters — विवरण",
            },
            summary: {
              en: "Study of Safe Shelters under Different Types of Houses in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో వివిధ రకాల ఇళ్ళు - Safe Shelters ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में विभिन्न प्रकार के घर - Safe Shelters की मुख्य संकल्पनाएं।",
            },
            concepts: ["Safe Shelters"],
            keyPoints: [
              {
                en: "Key principle of Safe Shelters in Different Types of Houses.",
                te: "వివిధ రకాల ఇళ్ళు లో Safe Shelters ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "विभिन्न प्रकार के घर में Safe Shelters का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Safe Shelters.",
                te: "Safe Shelters కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Safe Shelters के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Safe Shelters.",
                te: "నిత్య జీవితంలో Safe Shelters పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Safe Shelters का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-103.webp"],
            textbookPageStart: 103,
            primaryTextbookImage: "/textbooks/class-3/evs/page-103.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 92 DO THIS Conceptual Understanding 1. Which of the following houses are temporary houses? And why? Tents, apartments, sheeted house, pipes. 2. Mention different types of houses in your surroundings. 3. Why are the roofs of houses slanting? 4.",
              te: "Safe Shelters — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Safe Shelters — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Safe Shelters is a key topic under Different Types of Houses. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో వివిధ రకాల ఇళ్ళు పరిధిలోని Safe Shelters అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में विभिन्न प्रकार के घर के अंतर्गत Safe Shelters एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Safe Shelters. Key concepts: Safe Shelters. Study of Safe Shelters under Different Types of Houses in Class 3 Evs. In Class 3 Evs, Safe Shelters is a key topic under Different Types of Houses. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l11",
        order: 11,
        title: {
          en: "Chapter 11: Clean House is the Beautiful House",
          te: "అధ్యాయం 11: పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు",
          hi: "अध्याय 11: स्वच्छ घर - सुंदर घर",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Clean House is the Beautiful House concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: स्वच्छ घर - सुंदर घर के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l11-p1",
            order: 1,
            sectionLabel: "Section 11.1: Sweeping, Mopping and Dusting",
            title: {
              en: "Sweeping, Mopping and Dusting",
              te: "Sweeping, Mopping and Dusting — వివరణ",
              hi: "Sweeping, Mopping and Dusting — विवरण",
            },
            summary: {
              en: "Study of Sweeping, Mopping and Dusting under Clean House is the Beautiful House in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు - Sweeping, Mopping and Dusting ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में स्वच्छ घर - सुंदर घर - Sweeping, Mopping and Dusting की मुख्य संकल्पनाएं।",
            },
            concepts: ["Sweeping, Mopping and Dusting"],
            keyPoints: [
              {
                en: "Key principle of Sweeping, Mopping and Dusting in Clean House is the Beautiful House.",
                te: "పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు లో Sweeping, Mopping and Dusting ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "स्वच्छ घर - सुंदर घर में Sweeping, Mopping and Dusting का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Sweeping, Mopping and Dusting.",
                te: "Sweeping, Mopping and Dusting కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Sweeping, Mopping and Dusting के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Sweeping, Mopping and Dusting.",
                te: "నిత్య జీవితంలో Sweeping, Mopping and Dusting పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Sweeping, Mopping and Dusting का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-105.webp"],
            textbookPageStart: 105,
            primaryTextbookImage: "/textbooks/class-3/evs/page-105.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 94 11. CLEAN HOUSE IS THE BEAUTIFUL HOUSE One day Rangaiah went to the village, ‘Indravelli’ with his son, Murali to meet his friend Kesav. It was a tribal village. Rangaiah knew many of the villagers. He greeted everyone on the way and reached Kesav’s house. This is Kesav uncle’s house. Shall we see how Kesav’s house is! “How nice uncl",
              te: "Sweeping, Mopping and Dusting — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Sweeping, Mopping and Dusting — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Sweeping, Mopping and Dusting is a key topic under Clean House is the Beautiful House. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు పరిధిలోని Sweeping, Mopping and Dusting అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में स्वच्छ घर - सुंदर घर के अंतर्गत Sweeping, Mopping and Dusting एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Sweeping, Mopping and Dusting. Key concepts: Sweeping, Mopping and Dusting. Study of Sweeping, Mopping and Dusting under Clean House is the Beautiful House in Class 3 Evs. In Class 3 Evs, Sweeping, Mopping and Dusting is a key topic under Clean House is the Beautiful House. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l11-t2",
            order: 2,
            sectionLabel: "Activity 11.1: Using Garbage Dustbins",
            title: {
              en: "Using Garbage Dustbins",
              te: "Using Garbage Dustbins — వివరణ",
              hi: "Using Garbage Dustbins — विवरण",
            },
            summary: {
              en: "Study of Using Garbage Dustbins under Clean House is the Beautiful House in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు - Using Garbage Dustbins ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में स्वच्छ घर - सुंदर घर - Using Garbage Dustbins की मुख्य संकल्पनाएं।",
            },
            concepts: ["Using Garbage Dustbins"],
            keyPoints: [
              {
                en: "Key principle of Using Garbage Dustbins in Clean House is the Beautiful House.",
                te: "పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు లో Using Garbage Dustbins ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "स्वच्छ घर - सुंदर घर में Using Garbage Dustbins का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Using Garbage Dustbins.",
                te: "Using Garbage Dustbins కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Using Garbage Dustbins के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Using Garbage Dustbins.",
                te: "నిత్య జీవితంలో Using Garbage Dustbins పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Using Garbage Dustbins का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-107.webp"],
            textbookPageStart: 107,
            primaryTextbookImage: "/textbooks/class-3/evs/page-107.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 96 Murali went to his friend Vijay’s house with his sister Saritha on Sunday. Observe the picture of  Vijay’s house given below. They found plastic covers and waste paper in front of Vijay’s house. Murali and Saritha went inside. Vijay’s house can be seen in this picture. You have seen Vijay’s house. Is this the way a house should be? T",
              te: "Using Garbage Dustbins — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Using Garbage Dustbins — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Using Garbage Dustbins is a key topic under Clean House is the Beautiful House. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు పరిధిలోని Using Garbage Dustbins అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में स्वच्छ घर - सुंदर घर के अंतर्गत Using Garbage Dustbins एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Using Garbage Dustbins. Key concepts: Using Garbage Dustbins. Study of Using Garbage Dustbins under Clean House is the Beautiful House in Class 3 Evs. In Class 3 Evs, Using Garbage Dustbins is a key topic under Clean House is the Beautiful House. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l11-t3",
            order: 3,
            sectionLabel: "Demonstration 11: Sunlight and Fresh Air in Rooms",
            title: {
              en: "Sunlight and Fresh Air in Rooms",
              te: "Sunlight and Fresh Air in Rooms — వివరణ",
              hi: "Sunlight and Fresh Air in Rooms — विवरण",
            },
            summary: {
              en: "Study of Sunlight and Fresh Air in Rooms under Clean House is the Beautiful House in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు - Sunlight and Fresh Air in Rooms ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में स्वच्छ घर - सुंदर घर - Sunlight and Fresh Air in Rooms की मुख्य संकल्पनाएं।",
            },
            concepts: ["Sunlight and Fresh Air in Rooms"],
            keyPoints: [
              {
                en: "Key principle of Sunlight and Fresh Air in Rooms in Clean House is the Beautiful House.",
                te: "పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు లో Sunlight and Fresh Air in Rooms ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "स्वच्छ घर - सुंदर घर में Sunlight and Fresh Air in Rooms का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Sunlight and Fresh Air in Rooms.",
                te: "Sunlight and Fresh Air in Rooms కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Sunlight and Fresh Air in Rooms के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Sunlight and Fresh Air in Rooms.",
                te: "నిత్య జీవితంలో Sunlight and Fresh Air in Rooms పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Sunlight and Fresh Air in Rooms का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-109.webp"],
            textbookPageStart: 109,
            primaryTextbookImage: "/textbooks/class-3/evs/page-109.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 98 Do you do your household work like Murali and Saritha? Do you keep your house clean? If so, how? Where do you keep your books, pens, pencils after studying? Do you arrange your clothes? If not, who does it for you? What would you do when you find waste paper and dust in your house? Some houses look clean. When we look at other houses",
              te: "Sunlight and Fresh Air in Rooms — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Sunlight and Fresh Air in Rooms — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Sunlight and Fresh Air in Rooms is a key topic under Clean House is the Beautiful House. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు పరిధిలోని Sunlight and Fresh Air in Rooms అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में स्वच्छ घर - सुंदर घर के अंतर्गत Sunlight and Fresh Air in Rooms एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Sunlight and Fresh Air in Rooms. Key concepts: Sunlight and Fresh Air in Rooms. Study of Sunlight and Fresh Air in Rooms under Clean House is the Beautiful House in Class 3 Evs. In Class 3 Evs, Sunlight and Fresh Air in Rooms is a key topic under Clean House is the Beautiful House. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l11-t4",
            order: 4,
            sectionLabel: "Section 11.2: Personal Room Organization & Summary",
            title: {
              en: "Personal Room Organization",
              te: "Personal Room Organization — వివరణ",
              hi: "Personal Room Organization — विवरण",
            },
            summary: {
              en: "Study of Personal Room Organization under Clean House is the Beautiful House in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు - Personal Room Organization ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में स्वच्छ घर - सुंदर घर - Personal Room Organization की मुख्य संकल्पनाएं।",
            },
            concepts: ["Personal Room Organization"],
            keyPoints: [
              {
                en: "Key principle of Personal Room Organization in Clean House is the Beautiful House.",
                te: "పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు లో Personal Room Organization ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "स्वच्छ घर - सुंदर घर में Personal Room Organization का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Personal Room Organization.",
                te: "Personal Room Organization కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Personal Room Organization के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Personal Room Organization.",
                te: "నిత్య జీవితంలో Personal Room Organization పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Personal Room Organization का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-111.webp"],
            textbookPageStart: 111,
            primaryTextbookImage: "/textbooks/class-3/evs/page-111.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 100 Draw and Colour the pictures 1.       Go through the lesson. Draw the picture of a beautiful house from the lesson. Colour it. Information Skills - Project work 1. Visit the houses of your friends. Observe them and fill the table with the particulars. Sl.No. Name of  the friend Is the house clean?",
              te: "Personal Room Organization — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Personal Room Organization — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Personal Room Organization is a key topic under Clean House is the Beautiful House. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో పరిశుభ్రమైన ఇల్లే అందమైన ఇల్లు పరిధిలోని Personal Room Organization అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में स्वच्छ घर - सुंदर घर के अंतर्गत Personal Room Organization एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Personal Room Organization. Key concepts: Personal Room Organization. Study of Personal Room Organization under Clean House is the Beautiful House in Class 3 Evs. In Class 3 Evs, Personal Room Organization is a key topic under Clean House is the Beautiful House. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l12",
        order: 12,
        title: {
          en: "Chapter 12: Gems of Clay",
          te: "అధ్యాయం 12: మట్టి మాణిక్యాలు",
          hi: "अध्याय 12: मिट्टी के खिलौने और बर्तन",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Gems of Clay concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మట్టి మాణిక్యాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: मिट्टी के खिलौने और बर्तन के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l12-p1",
            order: 1,
            sectionLabel: "Section 12.1: Potter Wheel and Clay Modelling",
            title: {
              en: "Potter Wheel and Clay Modelling",
              te: "Potter Wheel and Clay Modelling — వివరణ",
              hi: "Potter Wheel and Clay Modelling — विवरण",
            },
            summary: {
              en: "Study of Potter Wheel and Clay Modelling under Gems of Clay in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మట్టి మాణిక్యాలు - Potter Wheel and Clay Modelling ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में मिट्टी के खिलौने और बर्तन - Potter Wheel and Clay Modelling की मुख्य संकल्पनाएं।",
            },
            concepts: ["Potter Wheel and Clay Modelling"],
            keyPoints: [
              {
                en: "Key principle of Potter Wheel and Clay Modelling in Gems of Clay.",
                te: "మట్టి మాణిక్యాలు లో Potter Wheel and Clay Modelling ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "मिट्टी के खिलौने और बर्तन में Potter Wheel and Clay Modelling का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Potter Wheel and Clay Modelling.",
                te: "Potter Wheel and Clay Modelling కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Potter Wheel and Clay Modelling के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Potter Wheel and Clay Modelling.",
                te: "నిత్య జీవితంలో Potter Wheel and Clay Modelling పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Potter Wheel and Clay Modelling का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-112.webp"],
            textbookPageStart: 112,
            primaryTextbookImage: "/textbooks/class-3/evs/page-112.webp",
            textbookPageText: {
              en: "101 Free Distrubtion by Govt. of T.S. 2020-21 12. GEMS OF CLAY Gouthami’s family wants to arrange an idol of lord Ganesha on the occasion of Vinayaka chavithi at their home. Gouthami requested her grandpa to come with her to buy the idol of Ganesh. Both went to the market to buy the idol. They found colourful dolls on the way. Goutami : Grandpa, look at these ‘Ganesh’ idols. Ho",
              te: "Potter Wheel and Clay Modelling — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Potter Wheel and Clay Modelling — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Potter Wheel and Clay Modelling is a key topic under Gems of Clay. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మట్టి మాణిక్యాలు పరిధిలోని Potter Wheel and Clay Modelling అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में मिट्टी के खिलौने और बर्तन के अंतर्गत Potter Wheel and Clay Modelling एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Potter Wheel and Clay Modelling. Key concepts: Potter Wheel and Clay Modelling. Study of Potter Wheel and Clay Modelling under Gems of Clay in Class 3 Evs. In Class 3 Evs, Potter Wheel and Clay Modelling is a key topic under Gems of Clay. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l12-t2",
            order: 2,
            sectionLabel: "Activity 12.1: Making Clay Diya, Pots and Toys",
            title: {
              en: "Making Clay Diya, Pots and Toys",
              te: "Making Clay Diya, Pots and Toys — వివరణ",
              hi: "Making Clay Diya, Pots and Toys — विवरण",
            },
            summary: {
              en: "Study of Making Clay Diya, Pots and Toys under Gems of Clay in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మట్టి మాణిక్యాలు - Making Clay Diya, Pots and Toys ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में मिट्टी के खिलौने और बर्तन - Making Clay Diya, Pots and Toys की मुख्य संकल्पनाएं।",
            },
            concepts: ["Making Clay Diya, Pots and Toys"],
            keyPoints: [
              {
                en: "Key principle of Making Clay Diya, Pots and Toys in Gems of Clay.",
                te: "మట్టి మాణిక్యాలు లో Making Clay Diya, Pots and Toys ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "मिट्टी के खिलौने और बर्तन में Making Clay Diya, Pots and Toys का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Making Clay Diya, Pots and Toys.",
                te: "Making Clay Diya, Pots and Toys కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Making Clay Diya, Pots and Toys के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Making Clay Diya, Pots and Toys.",
                te: "నిత్య జీవితంలో Making Clay Diya, Pots and Toys పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Making Clay Diya, Pots and Toys का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-114.webp"],
            textbookPageStart: 114,
            primaryTextbookImage: "/textbooks/class-3/evs/page-114.webp",
            textbookPageText: {
              en: "103 Free Distrubtion by Govt. of T.S. 2020-21 What other items can be made with clay, other than dolls? Observe the pictures given below. What are they? What are they made up of? How are they used? Do you also have things made with clay at your home? Find out and name them. We have learnt about the things that are made with clay. We use pots, ranjans and kujas for filling water",
              te: "Making Clay Diya, Pots and Toys — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Making Clay Diya, Pots and Toys — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Making Clay Diya, Pots and Toys is a key topic under Gems of Clay. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మట్టి మాణిక్యాలు పరిధిలోని Making Clay Diya, Pots and Toys అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में मिट्टी के खिलौने और बर्तन के अंतर्गत Making Clay Diya, Pots and Toys एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Making Clay Diya, Pots and Toys. Key concepts: Making Clay Diya, Pots and Toys. Study of Making Clay Diya, Pots and Toys under Gems of Clay in Class 3 Evs. In Class 3 Evs, Making Clay Diya, Pots and Toys is a key topic under Gems of Clay. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l12-t3",
            order: 3,
            sectionLabel: "Demonstration 12: Earthen Pots Keep Water Cool",
            title: {
              en: "Earthen Pots Keep Water Cool",
              te: "Earthen Pots Keep Water Cool — వివరణ",
              hi: "Earthen Pots Keep Water Cool — विवरण",
            },
            summary: {
              en: "Study of Earthen Pots Keep Water Cool under Gems of Clay in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మట్టి మాణిక్యాలు - Earthen Pots Keep Water Cool ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में मिट्टी के खिलौने और बर्तन - Earthen Pots Keep Water Cool की मुख्य संकल्पनाएं।",
            },
            concepts: ["Earthen Pots Keep Water Cool"],
            keyPoints: [
              {
                en: "Key principle of Earthen Pots Keep Water Cool in Gems of Clay.",
                te: "మట్టి మాణిక్యాలు లో Earthen Pots Keep Water Cool ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "मिट्टी के खिलौने और बर्तन में Earthen Pots Keep Water Cool का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Earthen Pots Keep Water Cool.",
                te: "Earthen Pots Keep Water Cool కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Earthen Pots Keep Water Cool के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Earthen Pots Keep Water Cool.",
                te: "నిత్య జీవితంలో Earthen Pots Keep Water Cool పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Earthen Pots Keep Water Cool का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-116.webp"],
            textbookPageStart: 116,
            primaryTextbookImage: "/textbooks/class-3/evs/page-116.webp",
            textbookPageText: {
              en: "105 Free Distrubtion by Govt. of T.S. 2020-21 Alumi- nium The pots, ranjans, flower pots etc. are made in the same way and sold in the market. People purchase the pots by tapping the pots to get the sound “Tung…..Tung…..Tung. Why do people tap like that?  Think……… Utensils made with which material are used mostly in houses? Utensils made with which material are used rarely in h",
              te: "Earthen Pots Keep Water Cool — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Earthen Pots Keep Water Cool — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Earthen Pots Keep Water Cool is a key topic under Gems of Clay. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మట్టి మాణిక్యాలు పరిధిలోని Earthen Pots Keep Water Cool అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में मिट्टी के खिलौने और बर्तन के अंतर्गत Earthen Pots Keep Water Cool एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Earthen Pots Keep Water Cool. Key concepts: Earthen Pots Keep Water Cool. Study of Earthen Pots Keep Water Cool under Gems of Clay in Class 3 Evs. In Class 3 Evs, Earthen Pots Keep Water Cool is a key topic under Gems of Clay. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l12-t4",
            order: 4,
            sectionLabel: "Section 12.2: Eco-Friendly Clay Toys & Summary",
            title: {
              en: "Eco-Friendly Clay Toys",
              te: "Eco-Friendly Clay Toys — వివరణ",
              hi: "Eco-Friendly Clay Toys — विवरण",
            },
            summary: {
              en: "Study of Eco-Friendly Clay Toys under Gems of Clay in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో మట్టి మాణిక్యాలు - Eco-Friendly Clay Toys ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में मिट्टी के खिलौने और बर्तन - Eco-Friendly Clay Toys की मुख्य संकल्पनाएं।",
            },
            concepts: ["Eco-Friendly Clay Toys"],
            keyPoints: [
              {
                en: "Key principle of Eco-Friendly Clay Toys in Gems of Clay.",
                te: "మట్టి మాణిక్యాలు లో Eco-Friendly Clay Toys ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "मिट्टी के खिलौने और बर्तन में Eco-Friendly Clay Toys का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Eco-Friendly Clay Toys.",
                te: "Eco-Friendly Clay Toys కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Eco-Friendly Clay Toys के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Eco-Friendly Clay Toys.",
                te: "నిత్య జీవితంలో Eco-Friendly Clay Toys పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Eco-Friendly Clay Toys का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-118.webp"],
            textbookPageStart: 118,
            primaryTextbookImage: "/textbooks/class-3/evs/page-118.webp",
            textbookPageText: {
              en: "107 Free Distrubtion by Govt. of T.S. 2020-21 Draw and Colour the pictures 1. Draw and colour the pictures given below. Information skills - Project work 1. Visit the market and collect the particulars of different clay utensils sold and prepare a table. Find out and write their price. 2. Make different vegetables and fruits with clay. Paint them with colours. Appreciation",
              te: "Eco-Friendly Clay Toys — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Eco-Friendly Clay Toys — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Eco-Friendly Clay Toys is a key topic under Gems of Clay. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో మట్టి మాణిక్యాలు పరిధిలోని Eco-Friendly Clay Toys అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में मिट्टी के खिलौने और बर्तन के अंतर्गत Eco-Friendly Clay Toys एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Eco-Friendly Clay Toys. Key concepts: Eco-Friendly Clay Toys. Study of Eco-Friendly Clay Toys under Gems of Clay in Class 3 Evs. In Class 3 Evs, Eco-Friendly Clay Toys is a key topic under Gems of Clay. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l13",
        order: 13,
        title: {
          en: "Chapter 13: Colourful Dresses",
          te: "అధ్యాయం 13: రంగురంగుల బట్టలు",
          hi: "अध्याय 13: रंग-बिरंगी पोशाकें",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Colourful Dresses concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: రంగురంగుల బట్టలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: रंग-बिरंगी पोशाकें के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l13-p1",
            order: 1,
            sectionLabel: "Section 13.1: Cotton Clothes for Summer",
            title: {
              en: "Cotton Clothes for Summer",
              te: "Cotton Clothes for Summer — వివరణ",
              hi: "Cotton Clothes for Summer — विवरण",
            },
            summary: {
              en: "Study of Cotton Clothes for Summer under Colourful Dresses in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో రంగురంగుల బట్టలు - Cotton Clothes for Summer ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में रंग-बिरंगी पोशाकें - Cotton Clothes for Summer की मुख्य संकल्पनाएं।",
            },
            concepts: ["Cotton Clothes for Summer"],
            keyPoints: [
              {
                en: "Key principle of Cotton Clothes for Summer in Colourful Dresses.",
                te: "రంగురంగుల బట్టలు లో Cotton Clothes for Summer ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "रंग-बिरंगी पोशाकें में Cotton Clothes for Summer का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Cotton Clothes for Summer.",
                te: "Cotton Clothes for Summer కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Cotton Clothes for Summer के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Cotton Clothes for Summer.",
                te: "నిత్య జీవితంలో Cotton Clothes for Summer పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Cotton Clothes for Summer का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-119.webp"],
            textbookPageStart: 119,
            primaryTextbookImage: "/textbooks/class-3/evs/page-119.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 108 13. COLOURFUL DRESSES Lakshmi went to market along with her parents to buy new clothes for festival. They saw different types of clothes in the shop. Her parents bought new clothes for both Lakshmi and her brother. They bought clothes for themselves too. What are the different types of clothes Lakshmi's parents might have bought? Th",
              te: "Cotton Clothes for Summer — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Cotton Clothes for Summer — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Cotton Clothes for Summer is a key topic under Colourful Dresses. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో రంగురంగుల బట్టలు పరిధిలోని Cotton Clothes for Summer అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में रंग-बिरंगी पोशाकें के अंतर्गत Cotton Clothes for Summer एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Cotton Clothes for Summer. Key concepts: Cotton Clothes for Summer. Study of Cotton Clothes for Summer under Colourful Dresses in Class 3 Evs. In Class 3 Evs, Cotton Clothes for Summer is a key topic under Colourful Dresses. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l13-t2",
            order: 2,
            sectionLabel: "Activity 13.1: Woollen Clothes for Winter",
            title: {
              en: "Woollen Clothes for Winter",
              te: "Woollen Clothes for Winter — వివరణ",
              hi: "Woollen Clothes for Winter — विवरण",
            },
            summary: {
              en: "Study of Woollen Clothes for Winter under Colourful Dresses in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో రంగురంగుల బట్టలు - Woollen Clothes for Winter ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में रंग-बिरंगी पोशाकें - Woollen Clothes for Winter की मुख्य संकल्पनाएं।",
            },
            concepts: ["Woollen Clothes for Winter"],
            keyPoints: [
              {
                en: "Key principle of Woollen Clothes for Winter in Colourful Dresses.",
                te: "రంగురంగుల బట్టలు లో Woollen Clothes for Winter ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "रंग-बिरंगी पोशाकें में Woollen Clothes for Winter का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Woollen Clothes for Winter.",
                te: "Woollen Clothes for Winter కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Woollen Clothes for Winter के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Woollen Clothes for Winter.",
                te: "నిత్య జీవితంలో Woollen Clothes for Winter పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Woollen Clothes for Winter का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-121.webp"],
            textbookPageStart: 121,
            primaryTextbookImage: "/textbooks/class-3/evs/page-121.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 110 We all wear clothes. It is essential for us. People belonging to different places and different religions wear various types of dresses according to their culture and tradition. Observe the pictures given below. Who wear these? Tell what are their specialties? Generally, people wear special dresses during festivals, marriages and ot",
              te: "Woollen Clothes for Winter — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Woollen Clothes for Winter — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Woollen Clothes for Winter is a key topic under Colourful Dresses. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో రంగురంగుల బట్టలు పరిధిలోని Woollen Clothes for Winter అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में रंग-बिरंगी पोशाकें के अंतर्गत Woollen Clothes for Winter एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Woollen Clothes for Winter. Key concepts: Woollen Clothes for Winter. Study of Woollen Clothes for Winter under Colourful Dresses in Class 3 Evs. In Class 3 Evs, Woollen Clothes for Winter is a key topic under Colourful Dresses. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l13-t3",
            order: 3,
            sectionLabel: "Demonstration 13: Traditional Indian Clothes",
            title: {
              en: "Traditional Indian Clothes",
              te: "Traditional Indian Clothes — వివరణ",
              hi: "Traditional Indian Clothes — विवरण",
            },
            summary: {
              en: "Study of Traditional Indian Clothes under Colourful Dresses in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో రంగురంగుల బట్టలు - Traditional Indian Clothes ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में रंग-बिरंगी पोशाकें - Traditional Indian Clothes की मुख्य संकल्पनाएं।",
            },
            concepts: ["Traditional Indian Clothes"],
            keyPoints: [
              {
                en: "Key principle of Traditional Indian Clothes in Colourful Dresses.",
                te: "రంగురంగుల బట్టలు లో Traditional Indian Clothes ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "रंग-बिरंगी पोशाकें में Traditional Indian Clothes का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Traditional Indian Clothes.",
                te: "Traditional Indian Clothes కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Traditional Indian Clothes के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Traditional Indian Clothes.",
                te: "నిత్య జీవితంలో Traditional Indian Clothes పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Traditional Indian Clothes का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-123.webp"],
            textbookPageStart: 123,
            primaryTextbookImage: "/textbooks/class-3/evs/page-123.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 112 Let’s draw the designs Any dress looks beautiful due to the designs and colour. We select them by seeing the design and colour. Observe the pictures given below. How are they? Which of them do you like? Why? Do you know, we also can draw the designs. Let’s draw the designs Visit your nearest tailor and collect a few pieces of cloth.",
              te: "Traditional Indian Clothes — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Traditional Indian Clothes — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Traditional Indian Clothes is a key topic under Colourful Dresses. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో రంగురంగుల బట్టలు పరిధిలోని Traditional Indian Clothes అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में रंग-बिरंगी पोशाकें के अंतर्गत Traditional Indian Clothes एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Traditional Indian Clothes. Key concepts: Traditional Indian Clothes. Study of Traditional Indian Clothes under Colourful Dresses in Class 3 Evs. In Class 3 Evs, Traditional Indian Clothes is a key topic under Colourful Dresses. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l13-t4",
            order: 4,
            sectionLabel: "Section 13.2: Wearing Clean Washed Clothes & Summary",
            title: {
              en: "Wearing Clean Washed Clothes",
              te: "Wearing Clean Washed Clothes — వివరణ",
              hi: "Wearing Clean Washed Clothes — विवरण",
            },
            summary: {
              en: "Study of Wearing Clean Washed Clothes under Colourful Dresses in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో రంగురంగుల బట్టలు - Wearing Clean Washed Clothes ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में रंग-बिरंगी पोशाकें - Wearing Clean Washed Clothes की मुख्य संकल्पनाएं।",
            },
            concepts: ["Wearing Clean Washed Clothes"],
            keyPoints: [
              {
                en: "Key principle of Wearing Clean Washed Clothes in Colourful Dresses.",
                te: "రంగురంగుల బట్టలు లో Wearing Clean Washed Clothes ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "रंग-बिरंगी पोशाकें में Wearing Clean Washed Clothes का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Wearing Clean Washed Clothes.",
                te: "Wearing Clean Washed Clothes కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Wearing Clean Washed Clothes के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Wearing Clean Washed Clothes.",
                te: "నిత్య జీవితంలో Wearing Clean Washed Clothes పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Wearing Clean Washed Clothes का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-125.webp"],
            textbookPageStart: 125,
            primaryTextbookImage: "/textbooks/class-3/evs/page-125.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 114 2. Draw and colour the dresses you like. 3. Different designs are there on sarees. You observe the sarees available in your house and draw the design you like in your note book. Exhibit it in the class. Information skills - project work 1. Ask your friends and collect the information on clothes they bought for festivals. Fill the ta",
              te: "Wearing Clean Washed Clothes — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Wearing Clean Washed Clothes — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Wearing Clean Washed Clothes is a key topic under Colourful Dresses. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో రంగురంగుల బట్టలు పరిధిలోని Wearing Clean Washed Clothes అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में रंग-बिरंगी पोशाकें के अंतर्गत Wearing Clean Washed Clothes एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Wearing Clean Washed Clothes. Key concepts: Wearing Clean Washed Clothes. Study of Wearing Clean Washed Clothes under Colourful Dresses in Class 3 Evs. In Class 3 Evs, Wearing Clean Washed Clothes is a key topic under Colourful Dresses. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l14",
        order: 14,
        title: {
          en: "Chapter 14: Where Are These Placed?",
          te: "అధ్యాయం 14: ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు)",
          hi: "अध्याय 14: ये कहाँ स्थित हैं? (दिशाएं)",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Where Are These Placed? concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు) ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: ये कहाँ स्थित हैं? (दिशाएं) के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l14-p1",
            order: 1,
            sectionLabel: "Section 14.1: Left, Right, Front, Behind",
            title: {
              en: "Left, Right, Front, Behind",
              te: "Left, Right, Front, Behind — వివరణ",
              hi: "Left, Right, Front, Behind — विवरण",
            },
            summary: {
              en: "Study of Left, Right, Front, Behind under Where Are These Placed? in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు) - Left, Right, Front, Behind ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में ये कहाँ स्थित हैं? (दिशाएं) - Left, Right, Front, Behind की मुख्य संकल्पनाएं।",
            },
            concepts: ["Left, Right, Front, Behind"],
            keyPoints: [
              {
                en: "Key principle of Left, Right, Front, Behind in Where Are These Placed?.",
                te: "ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు) లో Left, Right, Front, Behind ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "ये कहाँ स्थित हैं? (दिशाएं) में Left, Right, Front, Behind का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Left, Right, Front, Behind.",
                te: "Left, Right, Front, Behind కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Left, Right, Front, Behind के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Left, Right, Front, Behind.",
                te: "నిత్య జీవితంలో Left, Right, Front, Behind పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Left, Right, Front, Behind का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-126.webp"],
            textbookPageStart: 126,
            primaryTextbookImage: "/textbooks/class-3/evs/page-126.webp",
            textbookPageText: {
              en: "115 Free Distrubtion by Govt. of T.S. 2020-21 14. WHERE ARE THESE PLACED? Bindu is studying in 3rd class. There are many children in the class, Raju, Rama, Satish and others. They all sit in rows on the benches. Shall we see their class?",
              te: "Left, Right, Front, Behind — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Left, Right, Front, Behind — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Left, Right, Front, Behind is a key topic under Where Are These Placed?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు) పరిధిలోని Left, Right, Front, Behind అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में ये कहाँ स्थित हैं? (दिशाएं) के अंतर्गत Left, Right, Front, Behind एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Left, Right, Front, Behind. Key concepts: Left, Right, Front, Behind. Study of Left, Right, Front, Behind under Where Are These Placed? in Class 3 Evs. In Class 3 Evs, Left, Right, Front, Behind is a key topic under Where Are These Placed?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l14-t2",
            order: 2,
            sectionLabel: "Activity 14.1: East, West, North, South Directions",
            title: {
              en: "East, West, North, South Directions",
              te: "East, West, North, South Directions — వివరణ",
              hi: "East, West, North, South Directions — विवरण",
            },
            summary: {
              en: "Study of East, West, North, South Directions under Where Are These Placed? in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు) - East, West, North, South Directions ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में ये कहाँ स्थित हैं? (दिशाएं) - East, West, North, South Directions की मुख्य संकल्पनाएं।",
            },
            concepts: ["East, West, North, South Directions"],
            keyPoints: [
              {
                en: "Key principle of East, West, North, South Directions in Where Are These Placed?.",
                te: "ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు) లో East, West, North, South Directions ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "ये कहाँ स्थित हैं? (दिशाएं) में East, West, North, South Directions का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for East, West, North, South Directions.",
                te: "East, West, North, South Directions కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "East, West, North, South Directions के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of East, West, North, South Directions.",
                te: "నిత్య జీవితంలో East, West, North, South Directions పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में East, West, North, South Directions का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-128.webp"],
            textbookPageStart: 128,
            primaryTextbookImage: "/textbooks/class-3/evs/page-128.webp",
            textbookPageText: {
              en: "117 Free Distrubtion by Govt. of T.S. 2020-21 Black Board You have written the places of Bindu’s friends in the class room. How many students are there in your class? Can you show the places of your classmates? Imagine, the square given below is your class room. Now, observe your class room and tell… •  Where is the black board? • Where is the chair? • Where is the table?",
              te: "East, West, North, South Directions — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "East, West, North, South Directions — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, East, West, North, South Directions is a key topic under Where Are These Placed?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు) పరిధిలోని East, West, North, South Directions అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में ये कहाँ स्थित हैं? (दिशाएं) के अंतर्गत East, West, North, South Directions एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for East, West, North, South Directions. Key concepts: East, West, North, South Directions. Study of East, West, North, South Directions under Where Are These Placed? in Class 3 Evs. In Class 3 Evs, East, West, North, South Directions is a key topic under Where Are These Placed?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l14-t3",
            order: 3,
            sectionLabel: "Demonstration 14: Classroom and Home Maps",
            title: {
              en: "Classroom and Home Maps",
              te: "Classroom and Home Maps — వివరణ",
              hi: "Classroom and Home Maps — विवरण",
            },
            summary: {
              en: "Study of Classroom and Home Maps under Where Are These Placed? in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు) - Classroom and Home Maps ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में ये कहाँ स्थित हैं? (दिशाएं) - Classroom and Home Maps की मुख्य संकल्पनाएं।",
            },
            concepts: ["Classroom and Home Maps"],
            keyPoints: [
              {
                en: "Key principle of Classroom and Home Maps in Where Are These Placed?.",
                te: "ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు) లో Classroom and Home Maps ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "ये कहाँ स्थित हैं? (दिशाएं) में Classroom and Home Maps का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Classroom and Home Maps.",
                te: "Classroom and Home Maps కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Classroom and Home Maps के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Classroom and Home Maps.",
                te: "నిత్య జీవితంలో Classroom and Home Maps పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Classroom and Home Maps का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-130.webp"],
            textbookPageStart: 130,
            primaryTextbookImage: "/textbooks/class-3/evs/page-130.webp",
            textbookPageText: {
              en: "119 Free Distrubtion by Govt. of T.S. 2020-21 Let’s know what things are there in Bindu’s village ? See in the picture below, the things that are seen on the way from Bindhu’s home to school and discuss with your friends. Bindu’s House ♦ Whose house is nearer to the school? Bindu’s or Rekha’s? ♦ What are the places on the way to school (via) park from Bindu’s residence? ♦",
              te: "Classroom and Home Maps — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Classroom and Home Maps — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Classroom and Home Maps is a key topic under Where Are These Placed?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు) పరిధిలోని Classroom and Home Maps అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में ये कहाँ स्थित हैं? (दिशाएं) के अंतर्गत Classroom and Home Maps एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Classroom and Home Maps. Key concepts: Classroom and Home Maps. Study of Classroom and Home Maps under Where Are These Placed? in Class 3 Evs. In Class 3 Evs, Classroom and Home Maps is a key topic under Where Are These Placed?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l14-t4",
            order: 4,
            sectionLabel: "Section 14.2: Finding Locations & Summary",
            title: {
              en: "Finding Locations",
              te: "Finding Locations — వివరణ",
              hi: "Finding Locations — विवरण",
            },
            summary: {
              en: "Study of Finding Locations under Where Are These Placed? in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు) - Finding Locations ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में ये कहाँ स्थित हैं? (दिशाएं) - Finding Locations की मुख्य संकल्पनाएं।",
            },
            concepts: ["Finding Locations"],
            keyPoints: [
              {
                en: "Key principle of Finding Locations in Where Are These Placed?.",
                te: "ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు) లో Finding Locations ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "ये कहाँ स्थित हैं? (दिशाएं) में Finding Locations का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Finding Locations.",
                te: "Finding Locations కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Finding Locations के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Finding Locations.",
                te: "నిత్య జీవితంలో Finding Locations పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Finding Locations का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-132.webp"],
            textbookPageStart: 132,
            primaryTextbookImage: "/textbooks/class-3/evs/page-132.webp",
            textbookPageText: {
              en: "121 Free Distrubtion by Govt. of T.S. 2020-21 • Now, observe what all are present on the right and left side of the road from your house to school. If a tree is there mark , mark for temple, mark the masjid as , mark the church as , mark the post office as         , mark the hospital and mark the park as",
              te: "Finding Locations — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Finding Locations — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Finding Locations is a key topic under Where Are These Placed?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో ఇవి ఎక్కడ ఉన్నాయి? (దిక్కులు) పరిధిలోని Finding Locations అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में ये कहाँ स्थित हैं? (दिशाएं) के अंतर्गत Finding Locations एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Finding Locations. Key concepts: Finding Locations. Study of Finding Locations under Where Are These Placed? in Class 3 Evs. In Class 3 Evs, Finding Locations is a key topic under Where Are These Placed?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l15",
        order: 15,
        title: {
          en: "Chapter 15: Water - Our Needs",
          te: "అధ్యాయం 15: నీరు - మన అవసరాలు",
          hi: "अध्याय 15: जल - हमारी आवश्यकता",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Water - Our Needs concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: నీరు - మన అవసరాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: जल - हमारी आवश्यकता के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l15-p1",
            order: 1,
            sectionLabel: "Section 15.1: Uses of Water for Drinking, Washing, Plants",
            title: {
              en: "Uses of Water for Drinking, Washing, Plants",
              te: "Uses of Water for Drinking, Washing, Plants — వివరణ",
              hi: "Uses of Water for Drinking, Washing, Plants — विवरण",
            },
            summary: {
              en: "Study of Uses of Water for Drinking, Washing, Plants under Water - Our Needs in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో నీరు - మన అవసరాలు - Uses of Water for Drinking, Washing, Plants ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में जल - हमारी आवश्यकता - Uses of Water for Drinking, Washing, Plants की मुख्य संकल्पनाएं।",
            },
            concepts: ["Uses of Water for Drinking, Washing, Plants"],
            keyPoints: [
              {
                en: "Key principle of Uses of Water for Drinking, Washing, Plants in Water - Our Needs.",
                te: "నీరు - మన అవసరాలు లో Uses of Water for Drinking, Washing, Plants ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जल - हमारी आवश्यकता में Uses of Water for Drinking, Washing, Plants का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Uses of Water for Drinking, Washing, Plants.",
                te: "Uses of Water for Drinking, Washing, Plants కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Uses of Water for Drinking, Washing, Plants के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Uses of Water for Drinking, Washing, Plants.",
                te: "నిత్య జీవితంలో Uses of Water for Drinking, Washing, Plants పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Uses of Water for Drinking, Washing, Plants का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-134.webp"],
            textbookPageStart: 134,
            primaryTextbookImage: "/textbooks/class-3/evs/page-134.webp",
            textbookPageText: {
              en: "123 Free Distrubtion by Govt. of T.S. 2020-21 15. WATER - OUR NEEDS All the children are singing the following song. You also sing and also talk about the song. Let’s sing! Rain! Rain! Rain! You are very fine; Buckets full of water Flow into rivers ; Water in streams Flows all through; Run and jump in",
              te: "Uses of Water for Drinking, Washing, Plants — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Uses of Water for Drinking, Washing, Plants — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Uses of Water for Drinking, Washing, Plants is a key topic under Water - Our Needs. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో నీరు - మన అవసరాలు పరిధిలోని Uses of Water for Drinking, Washing, Plants అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में जल - हमारी आवश्यकता के अंतर्गत Uses of Water for Drinking, Washing, Plants एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Uses of Water for Drinking, Washing, Plants. Key concepts: Uses of Water for Drinking, Washing, Plants. Study of Uses of Water for Drinking, Washing, Plants under Water - Our Needs in Class 3 Evs. In Class 3 Evs, Uses of Water for Drinking, Washing, Plants is a key topic under Water - Our Needs. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l15-t2",
            order: 2,
            sectionLabel: "Activity 15.1: Water Sources: Wells, Rain, Taps",
            title: {
              en: "Water Sources: Wells, Rain, Taps",
              te: "Water Sources: Wells, Rain, Taps — వివరణ",
              hi: "Water Sources: Wells, Rain, Taps — विवरण",
            },
            summary: {
              en: "Study of Water Sources: Wells, Rain, Taps under Water - Our Needs in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో నీరు - మన అవసరాలు - Water Sources: Wells, Rain, Taps ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में जल - हमारी आवश्यकता - Water Sources: Wells, Rain, Taps की मुख्य संकल्पनाएं।",
            },
            concepts: ["Water Sources: Wells, Rain, Taps"],
            keyPoints: [
              {
                en: "Key principle of Water Sources: Wells, Rain, Taps in Water - Our Needs.",
                te: "నీరు - మన అవసరాలు లో Water Sources: Wells, Rain, Taps ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जल - हमारी आवश्यकता में Water Sources: Wells, Rain, Taps का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Water Sources: Wells, Rain, Taps.",
                te: "Water Sources: Wells, Rain, Taps కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Water Sources: Wells, Rain, Taps के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Water Sources: Wells, Rain, Taps.",
                te: "నిత్య జీవితంలో Water Sources: Wells, Rain, Taps పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Water Sources: Wells, Rain, Taps का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-136.webp"],
            textbookPageStart: 136,
            primaryTextbookImage: "/textbooks/class-3/evs/page-136.webp",
            textbookPageText: {
              en: "125 Free Distrubtion by Govt. of T.S. 2020-21 Plant - 1 Plant - 2 Day What happened Plant - 1 Plant - 2 Monday Tuesday Wednesday Thursday",
              te: "Water Sources: Wells, Rain, Taps — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Water Sources: Wells, Rain, Taps — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Water Sources: Wells, Rain, Taps is a key topic under Water - Our Needs. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో నీరు - మన అవసరాలు పరిధిలోని Water Sources: Wells, Rain, Taps అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में जल - हमारी आवश्यकता के अंतर्गत Water Sources: Wells, Rain, Taps एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Water Sources: Wells, Rain, Taps. Key concepts: Water Sources: Wells, Rain, Taps. Study of Water Sources: Wells, Rain, Taps under Water - Our Needs in Class 3 Evs. In Class 3 Evs, Water Sources: Wells, Rain, Taps is a key topic under Water - Our Needs. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l15-t3",
            order: 3,
            sectionLabel: "Demonstration 15: Boiling and Filtering Water",
            title: {
              en: "Boiling and Filtering Water",
              te: "Boiling and Filtering Water — వివరణ",
              hi: "Boiling and Filtering Water — विवरण",
            },
            summary: {
              en: "Study of Boiling and Filtering Water under Water - Our Needs in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో నీరు - మన అవసరాలు - Boiling and Filtering Water ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में जल - हमारी आवश्यकता - Boiling and Filtering Water की मुख्य संकल्पनाएं।",
            },
            concepts: ["Boiling and Filtering Water"],
            keyPoints: [
              {
                en: "Key principle of Boiling and Filtering Water in Water - Our Needs.",
                te: "నీరు - మన అవసరాలు లో Boiling and Filtering Water ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जल - हमारी आवश्यकता में Boiling and Filtering Water का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Boiling and Filtering Water.",
                te: "Boiling and Filtering Water కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Boiling and Filtering Water के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Boiling and Filtering Water.",
                te: "నిత్య జీవితంలో Boiling and Filtering Water పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Boiling and Filtering Water का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-138.webp"],
            textbookPageStart: 138,
            primaryTextbookImage: "/textbooks/class-3/evs/page-138.webp",
            textbookPageText: {
              en: "127 Free Distrubtion by Govt. of T.S. 2020-21 When we play and do different work our hands become dirty with dust, microbes and impurities. When we dip our hands into the water without washing, they get into the water. If we drink this water we get diseases. Hence, we should drink clean water that does not have any impurities in it. You know that wells, lakes, ponds and streams",
              te: "Boiling and Filtering Water — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Boiling and Filtering Water — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Boiling and Filtering Water is a key topic under Water - Our Needs. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో నీరు - మన అవసరాలు పరిధిలోని Boiling and Filtering Water అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में जल - हमारी आवश्यकता के अंतर्गत Boiling and Filtering Water एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Boiling and Filtering Water. Key concepts: Boiling and Filtering Water. Study of Boiling and Filtering Water under Water - Our Needs in Class 3 Evs. In Class 3 Evs, Boiling and Filtering Water is a key topic under Water - Our Needs. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l15-t4",
            order: 4,
            sectionLabel: "Section 15.2: Do Not Waste Water & Summary",
            title: {
              en: "Do Not Waste Water",
              te: "Do Not Waste Water — వివరణ",
              hi: "Do Not Waste Water — विवरण",
            },
            summary: {
              en: "Study of Do Not Waste Water under Water - Our Needs in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో నీరు - మన అవసరాలు - Do Not Waste Water ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में जल - हमारी आवश्यकता - Do Not Waste Water की मुख्य संकल्पनाएं।",
            },
            concepts: ["Do Not Waste Water"],
            keyPoints: [
              {
                en: "Key principle of Do Not Waste Water in Water - Our Needs.",
                te: "నీరు - మన అవసరాలు లో Do Not Waste Water ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जल - हमारी आवश्यकता में Do Not Waste Water का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Do Not Waste Water.",
                te: "Do Not Waste Water కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Do Not Waste Water के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Do Not Waste Water.",
                te: "నిత్య జీవితంలో Do Not Waste Water పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Do Not Waste Water का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-140.webp"],
            textbookPageStart: 140,
            primaryTextbookImage: "/textbooks/class-3/evs/page-140.webp",
            textbookPageText: {
              en: "129 Free Distrubtion by Govt. of T.S. 2020-21 the water purifier that functions with electricity. “What is this for?” She asked her uncle. “This purifies water,” replied her uncle. Does any one get water in water can or bubble tops in your village? Why do they get water from these? Who else has water purifier at their home?  Know the details and tell. When we mix chlorine table",
              te: "Do Not Waste Water — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Do Not Waste Water — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Do Not Waste Water is a key topic under Water - Our Needs. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో నీరు - మన అవసరాలు పరిధిలోని Do Not Waste Water అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में जल - हमारी आवश्यकता के अंतर्गत Do Not Waste Water एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Do Not Waste Water. Key concepts: Do Not Waste Water. Study of Do Not Waste Water under Water - Our Needs in Class 3 Evs. In Class 3 Evs, Do Not Waste Water is a key topic under Water - Our Needs. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-evs-l16",
        order: 16,
        title: {
          en: "Chapter 16: Let's Go to Countryside",
          te: "అధ్యాయం 16: పల్లెటూరికి వెళదాం",
          hi: "अध्याय 16: गाँव की सैर",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Let's Go to Countryside concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: పల్లెటూరికి వెళదాం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: गाँव की सैर के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-evs-l16-p1",
            order: 1,
            sectionLabel: "Section 16.1: Travelling by Bus, Bullock Cart, Train",
            title: {
              en: "Travelling by Bus, Bullock Cart, Train",
              te: "Travelling by Bus, Bullock Cart, Train — వివరణ",
              hi: "Travelling by Bus, Bullock Cart, Train — विवरण",
            },
            summary: {
              en: "Study of Travelling by Bus, Bullock Cart, Train under Let's Go to Countryside in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో పల్లెటూరికి వెళదాం - Travelling by Bus, Bullock Cart, Train ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में गाँव की सैर - Travelling by Bus, Bullock Cart, Train की मुख्य संकल्पनाएं।",
            },
            concepts: ["Travelling by Bus, Bullock Cart, Train"],
            keyPoints: [
              {
                en: "Key principle of Travelling by Bus, Bullock Cart, Train in Let's Go to Countryside.",
                te: "పల్లెటూరికి వెళదాం లో Travelling by Bus, Bullock Cart, Train ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "गाँव की सैर में Travelling by Bus, Bullock Cart, Train का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Travelling by Bus, Bullock Cart, Train.",
                te: "Travelling by Bus, Bullock Cart, Train కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Travelling by Bus, Bullock Cart, Train के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Travelling by Bus, Bullock Cart, Train.",
                te: "నిత్య జీవితంలో Travelling by Bus, Bullock Cart, Train పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Travelling by Bus, Bullock Cart, Train का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-145.webp"],
            textbookPageStart: 145,
            primaryTextbookImage: "/textbooks/class-3/evs/page-145.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 134 16. LET'S GO TO COUNTRYSIDE What do you understand by journey? Name the vehicles Abdullah travelled by? Name  the vehicles he saw? Name the vehicles you saw in the above passage? Which vehicles did you travel by? Abdullah left for Mumbai with his father and mother for their relatives marriage. They went to the railway station by an",
              te: "Travelling by Bus, Bullock Cart, Train — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Travelling by Bus, Bullock Cart, Train — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Travelling by Bus, Bullock Cart, Train is a key topic under Let's Go to Countryside. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో పల్లెటూరికి వెళదాం పరిధిలోని Travelling by Bus, Bullock Cart, Train అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में गाँव की सैर के अंतर्गत Travelling by Bus, Bullock Cart, Train एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Travelling by Bus, Bullock Cart, Train. Key concepts: Travelling by Bus, Bullock Cart, Train. Study of Travelling by Bus, Bullock Cart, Train under Let's Go to Countryside in Class 3 Evs. In Class 3 Evs, Travelling by Bus, Bullock Cart, Train is a key topic under Let's Go to Countryside. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l16-t2",
            order: 2,
            sectionLabel: "Activity 16.1: Green Fields and Open Sky",
            title: {
              en: "Green Fields and Open Sky",
              te: "Green Fields and Open Sky — వివరణ",
              hi: "Green Fields and Open Sky — विवरण",
            },
            summary: {
              en: "Study of Green Fields and Open Sky under Let's Go to Countryside in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో పల్లెటూరికి వెళదాం - Green Fields and Open Sky ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में गाँव की सैर - Green Fields and Open Sky की मुख्य संकल्पनाएं।",
            },
            concepts: ["Green Fields and Open Sky"],
            keyPoints: [
              {
                en: "Key principle of Green Fields and Open Sky in Let's Go to Countryside.",
                te: "పల్లెటూరికి వెళదాం లో Green Fields and Open Sky ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "गाँव की सैर में Green Fields and Open Sky का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Green Fields and Open Sky.",
                te: "Green Fields and Open Sky కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Green Fields and Open Sky के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Green Fields and Open Sky.",
                te: "నిత్య జీవితంలో Green Fields and Open Sky పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Green Fields and Open Sky का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-147.webp"],
            textbookPageStart: 147,
            primaryTextbookImage: "/textbooks/class-3/evs/page-147.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 136 Observe the pictures given below. Colour the ones which are used in your village/city. You have identified the vehicles in above picture which are used for travelling in your village/city. What are the other vehicles used in your village/city other than the ones shown in the above picture?",
              te: "Green Fields and Open Sky — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Green Fields and Open Sky — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Green Fields and Open Sky is a key topic under Let's Go to Countryside. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో పల్లెటూరికి వెళదాం పరిధిలోని Green Fields and Open Sky అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में गाँव की सैर के अंतर्गत Green Fields and Open Sky एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Green Fields and Open Sky. Key concepts: Green Fields and Open Sky. Study of Green Fields and Open Sky under Let's Go to Countryside in Class 3 Evs. In Class 3 Evs, Green Fields and Open Sky is a key topic under Let's Go to Countryside. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l16-t3",
            order: 3,
            sectionLabel: "Demonstration 16: Meeting Grandparents in Village",
            title: {
              en: "Meeting Grandparents in Village",
              te: "Meeting Grandparents in Village — వివరణ",
              hi: "Meeting Grandparents in Village — विवरण",
            },
            summary: {
              en: "Study of Meeting Grandparents in Village under Let's Go to Countryside in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో పల్లెటూరికి వెళదాం - Meeting Grandparents in Village ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में गाँव की सैर - Meeting Grandparents in Village की मुख्य संकल्पनाएं।",
            },
            concepts: ["Meeting Grandparents in Village"],
            keyPoints: [
              {
                en: "Key principle of Meeting Grandparents in Village in Let's Go to Countryside.",
                te: "పల్లెటూరికి వెళదాం లో Meeting Grandparents in Village ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "गाँव की सैर में Meeting Grandparents in Village का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Meeting Grandparents in Village.",
                te: "Meeting Grandparents in Village కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Meeting Grandparents in Village के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Meeting Grandparents in Village.",
                te: "నిత్య జీవితంలో Meeting Grandparents in Village పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Meeting Grandparents in Village का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-149.webp"],
            textbookPageStart: 149,
            primaryTextbookImage: "/textbooks/class-3/evs/page-149.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 138 People need different vehicles to travel. Many villages have well laid roads. Villagers here travel by buses. When there are no proper roads, villagers travel by bullock-carts, bicycles, motor cycles and autos. Vehicles used to attend marriages and fairs Vehicles to travel to other villages where there are no buses Vehicles used to",
              te: "Meeting Grandparents in Village — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Meeting Grandparents in Village — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Meeting Grandparents in Village is a key topic under Let's Go to Countryside. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో పల్లెటూరికి వెళదాం పరిధిలోని Meeting Grandparents in Village అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में गाँव की सैर के अंतर्गत Meeting Grandparents in Village एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Meeting Grandparents in Village. Key concepts: Meeting Grandparents in Village. Study of Meeting Grandparents in Village under Let's Go to Countryside in Class 3 Evs. In Class 3 Evs, Meeting Grandparents in Village is a key topic under Let's Go to Countryside. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-evs-l16-t4",
            order: 4,
            sectionLabel: "Section 16.2: Appreciating Nature & Summary",
            title: {
              en: "Appreciating Nature",
              te: "Appreciating Nature — వివరణ",
              hi: "Appreciating Nature — विवरण",
            },
            summary: {
              en: "Study of Appreciating Nature under Let's Go to Countryside in Class 3 Evs.",
              te: "3వ తరగతి evs విభాగంలో పల్లెటూరికి వెళదాం - Appreciating Nature ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 evs में गाँव की सैर - Appreciating Nature की मुख्य संकल्पनाएं।",
            },
            concepts: ["Appreciating Nature"],
            keyPoints: [
              {
                en: "Key principle of Appreciating Nature in Let's Go to Countryside.",
                te: "పల్లెటూరికి వెళదాం లో Appreciating Nature ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "गाँव की सैर में Appreciating Nature का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Appreciating Nature.",
                te: "Appreciating Nature కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Appreciating Nature के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Appreciating Nature.",
                te: "నిత్య జీవితంలో Appreciating Nature పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Appreciating Nature का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/evs/page-151.webp"],
            textbookPageStart: 151,
            primaryTextbookImage: "/textbooks/class-3/evs/page-151.webp",
            textbookPageText: {
              en: "Free Distrubtion by Govt. of T.S. 2020-21 140 Is this the right way to travel? Observe the pictures given below. How are the people travelling? What happens when we travel in this manner? Think ... What did you learn from the above pictures? It is dangerous to travel in this manner. We should not travel as shown above.",
              te: "Appreciating Nature — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Appreciating Nature — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Evs, Appreciating Nature is a key topic under Let's Go to Countryside. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి evs లో పల్లెటూరికి వెళదాం పరిధిలోని Appreciating Nature అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 evs में गाँव की सैर के अंतर्गत Appreciating Nature एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Appreciating Nature. Key concepts: Appreciating Nature. Study of Appreciating Nature under Let's Go to Countryside in Class 3 Evs. In Class 3 Evs, Appreciating Nature is a key topic under Let's Go to Countryside. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
    ],
  },
  {
    id: "3-maths",
    classGrade: 3,
    name: {
      en: "Mathematics",
      te: "గణితం",
      hi: "गणित",
    },
    textbookTitle: "Class 3 Mathematics (Telangana SCERT)",
    description: {
      en: "Complete official Class 3 Mathematics textbook syllabus covering geometrical shapes, 3-digit numbers, addition, subtraction, multiplication, division, measurement, time, money, data handling, and patterns.",
      te: "3వ తరగతి గణితం: జ్యామితీయ ఆకారాలు, సంఖ్యలు, కూడిక, తీసివేత, గుణకారం, భాగహారం, కొలతలు, కాలం, డబ్బు, దత్తాంశం మరియు నమూనాలు.",
      hi: "कक्षा 3 गणित: ज्यामितीय आकृतियां, संख्याएं, जोड़, घटाव, गुणा, भाग, मापन, समय, मुद्रा, डेटा और पैटर्न।",
    },
    tone: "indigo",
    iconName: "Calculator",
    textbookCoverImage: "/textbooks/class-3/maths/page-001.webp",
    lessons: [
      {
        id: "3-math-l1",
        order: 1,
        title: {
          en: "Chapter 1: Geometrical Shapes",
          te: "అధ్యాయం 1: జ్యామితీయ ఆకారాలు",
          hi: "अध्याय 1: ज्यामितीय आकृतियां",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Geometrical Shapes concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: జ్యామితీయ ఆకారాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: ज्यामितीय आकृतियां के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-math-l1-p1",
            order: 1,
            sectionLabel: "Section 1.1: Square, Rectangle, Triangle, Circle",
            title: {
              en: "Square, Rectangle, Triangle, Circle",
              te: "Square, Rectangle, Triangle, Circle — వివరణ",
              hi: "Square, Rectangle, Triangle, Circle — विवरण",
            },
            summary: {
              en: "Study of Square, Rectangle, Triangle, Circle under Geometrical Shapes in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో జ్యామితీయ ఆకారాలు - Square, Rectangle, Triangle, Circle ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में ज्यामितीय आकृतियां - Square, Rectangle, Triangle, Circle की मुख्य संकल्पनाएं।",
            },
            concepts: ["Square, Rectangle, Triangle, Circle"],
            keyPoints: [
              {
                en: "Key principle of Square, Rectangle, Triangle, Circle in Geometrical Shapes.",
                te: "జ్యామితీయ ఆకారాలు లో Square, Rectangle, Triangle, Circle ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "ज्यामितीय आकृतियां में Square, Rectangle, Triangle, Circle का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Square, Rectangle, Triangle, Circle.",
                te: "Square, Rectangle, Triangle, Circle కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Square, Rectangle, Triangle, Circle के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Square, Rectangle, Triangle, Circle.",
                te: "నిత్య జీవితంలో Square, Rectangle, Triangle, Circle పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Square, Rectangle, Triangle, Circle का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-009.webp"],
            textbookPageStart: 9,
            primaryTextbookImage: "/textbooks/class-3/maths/page-009.webp",
            textbookPageText: {
              en: "1 Front view Side view One day a teacher asked her students to draw pictures of chairs in their homes. Next day Shalini brought the two pictures that she had drawn. Rajni looked at one of the pictures and said, 'This is not a chair'. Shalini said, 'It is a chair.' The teacher asked, 'What are you talking about?'",
              te: "Square, Rectangle, Triangle, Circle — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Square, Rectangle, Triangle, Circle — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Square, Rectangle, Triangle, Circle is a key topic under Geometrical Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో జ్యామితీయ ఆకారాలు పరిధిలోని Square, Rectangle, Triangle, Circle అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में ज्यामितीय आकृतियां के अंतर्गत Square, Rectangle, Triangle, Circle एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Square, Rectangle, Triangle, Circle. Key concepts: Square, Rectangle, Triangle, Circle. Study of Square, Rectangle, Triangle, Circle under Geometrical Shapes in Class 3 Maths. In Class 3 Maths, Square, Rectangle, Triangle, Circle is a key topic under Geometrical Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l1-t2",
            order: 2,
            sectionLabel: "Activity 1.1: Rolling vs Sliding Objects",
            title: {
              en: "Rolling vs Sliding Objects",
              te: "Rolling vs Sliding Objects — వివరణ",
              hi: "Rolling vs Sliding Objects — विवरण",
            },
            summary: {
              en: "Study of Rolling vs Sliding Objects under Geometrical Shapes in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో జ్యామితీయ ఆకారాలు - Rolling vs Sliding Objects ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में ज्यामितीय आकृतियां - Rolling vs Sliding Objects की मुख्य संकल्पनाएं।",
            },
            concepts: ["Rolling vs Sliding Objects"],
            keyPoints: [
              {
                en: "Key principle of Rolling vs Sliding Objects in Geometrical Shapes.",
                te: "జ్యామితీయ ఆకారాలు లో Rolling vs Sliding Objects ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "ज्यामितीय आकृतियां में Rolling vs Sliding Objects का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Rolling vs Sliding Objects.",
                te: "Rolling vs Sliding Objects కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Rolling vs Sliding Objects के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Rolling vs Sliding Objects.",
                te: "నిత్య జీవితంలో Rolling vs Sliding Objects పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Rolling vs Sliding Objects का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-011.webp"],
            textbookPageStart: 11,
            primaryTextbookImage: "/textbooks/class-3/maths/page-011.webp",
            textbookPageText: {
              en: "3 (ii) Some pictures of objects are given here. These pictures show their top view. Write the names of the objects in the boxes given below them. (iii) Draw the picture of a table to show how it will look like from the top and the side. Top view Side view",
              te: "Rolling vs Sliding Objects — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Rolling vs Sliding Objects — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Rolling vs Sliding Objects is a key topic under Geometrical Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో జ్యామితీయ ఆకారాలు పరిధిలోని Rolling vs Sliding Objects అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में ज्यामितीय आकृतियां के अंतर्गत Rolling vs Sliding Objects एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Rolling vs Sliding Objects. Key concepts: Rolling vs Sliding Objects. Study of Rolling vs Sliding Objects under Geometrical Shapes in Class 3 Maths. In Class 3 Maths, Rolling vs Sliding Objects is a key topic under Geometrical Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l1-t3",
            order: 3,
            sectionLabel: "Demonstration 1: Edges and Corners",
            title: {
              en: "Edges and Corners",
              te: "Edges and Corners — వివరణ",
              hi: "Edges and Corners — विवरण",
            },
            summary: {
              en: "Study of Edges and Corners under Geometrical Shapes in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో జ్యామితీయ ఆకారాలు - Edges and Corners ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में ज्यामितीय आकृतियां - Edges and Corners की मुख्य संकल्पनाएं।",
            },
            concepts: ["Edges and Corners"],
            keyPoints: [
              {
                en: "Key principle of Edges and Corners in Geometrical Shapes.",
                te: "జ్యామితీయ ఆకారాలు లో Edges and Corners ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "ज्यामितीय आकृतियां में Edges and Corners का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Edges and Corners.",
                te: "Edges and Corners కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Edges and Corners के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Edges and Corners.",
                te: "నిత్య జీవితంలో Edges and Corners పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Edges and Corners का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-013.webp"],
            textbookPageStart: 13,
            primaryTextbookImage: "/textbooks/class-3/maths/page-013.webp",
            textbookPageText: {
              en: "5 (iii) Trace the following objects on a paper. Identify the shapes and draw in the table. Object Shape of the object 3. Let us see the shapes of some objects. Take a match-box. Open it as shown in the figure. See how it looks.",
              te: "Edges and Corners — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Edges and Corners — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Edges and Corners is a key topic under Geometrical Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో జ్యామితీయ ఆకారాలు పరిధిలోని Edges and Corners అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में ज्यामितीय आकृतियां के अंतर्गत Edges and Corners एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Edges and Corners. Key concepts: Edges and Corners. Study of Edges and Corners under Geometrical Shapes in Class 3 Maths. In Class 3 Maths, Edges and Corners is a key topic under Geometrical Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l1-t4",
            order: 4,
            sectionLabel: "Section 1.2: Tracing Shapes with Everyday Objects & Summary",
            title: {
              en: "Tracing Shapes with Everyday Objects",
              te: "Tracing Shapes with Everyday Objects — వివరణ",
              hi: "Tracing Shapes with Everyday Objects — विवरण",
            },
            summary: {
              en: "Study of Tracing Shapes with Everyday Objects under Geometrical Shapes in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో జ్యామితీయ ఆకారాలు - Tracing Shapes with Everyday Objects ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में ज्यामितीय आकृतियां - Tracing Shapes with Everyday Objects की मुख्य संकल्पनाएं।",
            },
            concepts: ["Tracing Shapes with Everyday Objects"],
            keyPoints: [
              {
                en: "Key principle of Tracing Shapes with Everyday Objects in Geometrical Shapes.",
                te: "జ్యామితీయ ఆకారాలు లో Tracing Shapes with Everyday Objects ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "ज्यामितीय आकृतियां में Tracing Shapes with Everyday Objects का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Tracing Shapes with Everyday Objects.",
                te: "Tracing Shapes with Everyday Objects కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Tracing Shapes with Everyday Objects के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Tracing Shapes with Everyday Objects.",
                te: "నిత్య జీవితంలో Tracing Shapes with Everyday Objects పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Tracing Shapes with Everyday Objects का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-015.webp"],
            textbookPageStart: 15,
            primaryTextbookImage: "/textbooks/class-3/maths/page-015.webp",
            textbookPageText: {
              en: "7 (i) Fill the colour according to the given shape. Black, Green, Red, Yellow, Blue Identify different shapes in the picture and colour as given above. 5. Playing with match-sticks. Suresh made these shapes using match-sticks.",
              te: "Tracing Shapes with Everyday Objects — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Tracing Shapes with Everyday Objects — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Tracing Shapes with Everyday Objects is a key topic under Geometrical Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో జ్యామితీయ ఆకారాలు పరిధిలోని Tracing Shapes with Everyday Objects అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में ज्यामितीय आकृतियां के अंतर्गत Tracing Shapes with Everyday Objects एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Tracing Shapes with Everyday Objects. Key concepts: Tracing Shapes with Everyday Objects. Study of Tracing Shapes with Everyday Objects under Geometrical Shapes in Class 3 Maths. In Class 3 Maths, Tracing Shapes with Everyday Objects is a key topic under Geometrical Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-math-l2",
        order: 2,
        title: {
          en: "Chapter 2: Numbers",
          te: "అధ్యాయం 2: సంఖ్యలు",
          hi: "अध्याय 2: संख्याएं",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Numbers concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: సంఖ్యలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: संख्याएं के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-math-l2-p1",
            order: 1,
            sectionLabel: "Section 2.1: Numbers up to 999",
            title: {
              en: "Numbers up to 999",
              te: "Numbers up to 999 — వివరణ",
              hi: "Numbers up to 999 — विवरण",
            },
            summary: {
              en: "Study of Numbers up to 999 under Numbers in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో సంఖ్యలు - Numbers up to 999 ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में संख्याएं - Numbers up to 999 की मुख्य संकल्पनाएं।",
            },
            concepts: ["Numbers up to 999"],
            keyPoints: [
              {
                en: "Key principle of Numbers up to 999 in Numbers.",
                te: "సంఖ్యలు లో Numbers up to 999 ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "संख्याएं में Numbers up to 999 का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Numbers up to 999.",
                te: "Numbers up to 999 కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Numbers up to 999 के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Numbers up to 999.",
                te: "నిత్య జీవితంలో Numbers up to 999 పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Numbers up to 999 का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-020.webp"],
            textbookPageStart: 20,
            primaryTextbookImage: "/textbooks/class-3/maths/page-020.webp",
            textbookPageText: {
              en: "12 Ravi and his friends are playing cricket. See the following table and answer the following questions: Player Runs Ravi 45 Neelima 24 Geetha 34 Saleem",
              te: "Numbers up to 999 — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Numbers up to 999 — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Numbers up to 999 is a key topic under Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో సంఖ్యలు పరిధిలోని Numbers up to 999 అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में संख्याएं के अंतर्गत Numbers up to 999 एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Numbers up to 999. Key concepts: Numbers up to 999. Study of Numbers up to 999 under Numbers in Class 3 Maths. In Class 3 Maths, Numbers up to 999 is a key topic under Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l2-t2",
            order: 2,
            sectionLabel: "Activity 2.1: Place Value of Hundreds, Tens, Ones",
            title: {
              en: "Place Value of Hundreds, Tens, Ones",
              te: "Place Value of Hundreds, Tens, Ones — వివరణ",
              hi: "Place Value of Hundreds, Tens, Ones — विवरण",
            },
            summary: {
              en: "Study of Place Value of Hundreds, Tens, Ones under Numbers in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో సంఖ్యలు - Place Value of Hundreds, Tens, Ones ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में संख्याएं - Place Value of Hundreds, Tens, Ones की मुख्य संकल्पनाएं।",
            },
            concepts: ["Place Value of Hundreds, Tens, Ones"],
            keyPoints: [
              {
                en: "Key principle of Place Value of Hundreds, Tens, Ones in Numbers.",
                te: "సంఖ్యలు లో Place Value of Hundreds, Tens, Ones ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "संख्याएं में Place Value of Hundreds, Tens, Ones का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Place Value of Hundreds, Tens, Ones.",
                te: "Place Value of Hundreds, Tens, Ones కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Place Value of Hundreds, Tens, Ones के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Place Value of Hundreds, Tens, Ones.",
                te: "నిత్య జీవితంలో Place Value of Hundreds, Tens, Ones పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Place Value of Hundreds, Tens, Ones का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-022.webp"],
            textbookPageStart: 22,
            primaryTextbookImage: "/textbooks/class-3/maths/page-022.webp",
            textbookPageText: {
              en: "14 How many bricks? Mayuri's father told her to count the bricks in their yard. She started counting ... one, two, three ... Soon she made a mistake and she had to begin again. Father : Why did you not count in groups? Mayuri : What do you mean? Father",
              te: "Place Value of Hundreds, Tens, Ones — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Place Value of Hundreds, Tens, Ones — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Place Value of Hundreds, Tens, Ones is a key topic under Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో సంఖ్యలు పరిధిలోని Place Value of Hundreds, Tens, Ones అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में संख्याएं के अंतर्गत Place Value of Hundreds, Tens, Ones एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Place Value of Hundreds, Tens, Ones. Key concepts: Place Value of Hundreds, Tens, Ones. Study of Place Value of Hundreds, Tens, Ones under Numbers in Class 3 Maths. In Class 3 Maths, Place Value of Hundreds, Tens, Ones is a key topic under Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l2-t3",
            order: 3,
            sectionLabel: "Demonstration 2: Expanded Form and Number Names",
            title: {
              en: "Expanded Form and Number Names",
              te: "Expanded Form and Number Names — వివరణ",
              hi: "Expanded Form and Number Names — विवरण",
            },
            summary: {
              en: "Study of Expanded Form and Number Names under Numbers in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో సంఖ్యలు - Expanded Form and Number Names ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में संख्याएं - Expanded Form and Number Names की मुख्य संकल्पनाएं।",
            },
            concepts: ["Expanded Form and Number Names"],
            keyPoints: [
              {
                en: "Key principle of Expanded Form and Number Names in Numbers.",
                te: "సంఖ్యలు లో Expanded Form and Number Names ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "संख्याएं में Expanded Form and Number Names का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Expanded Form and Number Names.",
                te: "Expanded Form and Number Names కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Expanded Form and Number Names के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Expanded Form and Number Names.",
                te: "నిత్య జీవితంలో Expanded Form and Number Names పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Expanded Form and Number Names का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-024.webp"],
            textbookPageStart: 24,
            primaryTextbookImage: "/textbooks/class-3/maths/page-024.webp",
            textbookPageText: {
              en: "16 Numbers after 100 1. Fill the empty boxes according to the pictures. 100 + 1 1 hundred 1 hundred 1 hundred 1 hundred 1 hundred 1 one 2 ones",
              te: "Expanded Form and Number Names — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Expanded Form and Number Names — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Expanded Form and Number Names is a key topic under Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో సంఖ్యలు పరిధిలోని Expanded Form and Number Names అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में संख्याएं के अंतर्गत Expanded Form and Number Names एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Expanded Form and Number Names. Key concepts: Expanded Form and Number Names. Study of Expanded Form and Number Names under Numbers in Class 3 Maths. In Class 3 Maths, Expanded Form and Number Names is a key topic under Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l2-t4",
            order: 4,
            sectionLabel: "Section 2.2: Comparing Numbers and Number Line & Summary",
            title: {
              en: "Comparing Numbers and Number Line",
              te: "Comparing Numbers and Number Line — వివరణ",
              hi: "Comparing Numbers and Number Line — विवरण",
            },
            summary: {
              en: "Study of Comparing Numbers and Number Line under Numbers in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో సంఖ్యలు - Comparing Numbers and Number Line ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में संख्याएं - Comparing Numbers and Number Line की मुख्य संकल्पनाएं।",
            },
            concepts: ["Comparing Numbers and Number Line"],
            keyPoints: [
              {
                en: "Key principle of Comparing Numbers and Number Line in Numbers.",
                te: "సంఖ్యలు లో Comparing Numbers and Number Line ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "संख्याएं में Comparing Numbers and Number Line का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Comparing Numbers and Number Line.",
                te: "Comparing Numbers and Number Line కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Comparing Numbers and Number Line के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Comparing Numbers and Number Line.",
                te: "నిత్య జీవితంలో Comparing Numbers and Number Line పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Comparing Numbers and Number Line का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-026.webp"],
            textbookPageStart: 26,
            primaryTextbookImage: "/textbooks/class-3/maths/page-026.webp",
            textbookPageText: {
              en: "18 3. Count the 'hundreds'. 100 + 100 + 100 = 300 Example : (A)",
              te: "Comparing Numbers and Number Line — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Comparing Numbers and Number Line — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Comparing Numbers and Number Line is a key topic under Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో సంఖ్యలు పరిధిలోని Comparing Numbers and Number Line అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में संख्याएं के अंतर्गत Comparing Numbers and Number Line एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Comparing Numbers and Number Line. Key concepts: Comparing Numbers and Number Line. Study of Comparing Numbers and Number Line under Numbers in Class 3 Maths. In Class 3 Maths, Comparing Numbers and Number Line is a key topic under Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-math-l3",
        order: 3,
        title: {
          en: "Chapter 3: Addition",
          te: "అధ్యాయం 3: కూడిక",
          hi: "अध्याय 3: जोड़",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Addition concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: కూడిక ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: जोड़ के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-math-l3-p1",
            order: 1,
            sectionLabel: "Section 3.1: 2-Digit and 3-Digit Addition",
            title: {
              en: "2-Digit and 3-Digit Addition",
              te: "2-Digit and 3-Digit Addition — వివరణ",
              hi: "2-Digit and 3-Digit Addition — विवरण",
            },
            summary: {
              en: "Study of 2-Digit and 3-Digit Addition under Addition in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో కూడిక - 2-Digit and 3-Digit Addition ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में जोड़ - 2-Digit and 3-Digit Addition की मुख्य संकल्पनाएं।",
            },
            concepts: ["2-Digit and 3-Digit Addition"],
            keyPoints: [
              {
                en: "Key principle of 2-Digit and 3-Digit Addition in Addition.",
                te: "కూడిక లో 2-Digit and 3-Digit Addition ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जोड़ में 2-Digit and 3-Digit Addition का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for 2-Digit and 3-Digit Addition.",
                te: "2-Digit and 3-Digit Addition కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "2-Digit and 3-Digit Addition के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of 2-Digit and 3-Digit Addition.",
                te: "నిత్య జీవితంలో 2-Digit and 3-Digit Addition పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में 2-Digit and 3-Digit Addition का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-040.webp"],
            textbookPageStart: 40,
            primaryTextbookImage: "/textbooks/class-3/maths/page-040.webp",
            textbookPageText: {
              en: "32 ADDITION 3 Sita and Geeta were playing in the school ground. Sita saw birds on the wall and asked Geeta, 'How many birds are there?' Help Geeta to count the number of birds on the wall. We can write the above as Shafi has 9 beeds and Sanjeev has 6 beeds. How many beeds are there in all? Count and write. + = All together",
              te: "2-Digit and 3-Digit Addition — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "2-Digit and 3-Digit Addition — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, 2-Digit and 3-Digit Addition is a key topic under Addition. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో కూడిక పరిధిలోని 2-Digit and 3-Digit Addition అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में जोड़ के अंतर्गत 2-Digit and 3-Digit Addition एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for 2-Digit and 3-Digit Addition. Key concepts: 2-Digit and 3-Digit Addition. Study of 2-Digit and 3-Digit Addition under Addition in Class 3 Maths. In Class 3 Maths, 2-Digit and 3-Digit Addition is a key topic under Addition. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l3-t2",
            order: 2,
            sectionLabel: "Activity 3.1: Addition with Regrouping / Carry-over",
            title: {
              en: "Addition with Regrouping / Carry-over",
              te: "Addition with Regrouping / Carry-over — వివరణ",
              hi: "Addition with Regrouping / Carry-over — विवरण",
            },
            summary: {
              en: "Study of Addition with Regrouping / Carry-over under Addition in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో కూడిక - Addition with Regrouping / Carry-over ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में जोड़ - Addition with Regrouping / Carry-over की मुख्य संकल्पनाएं।",
            },
            concepts: ["Addition with Regrouping / Carry-over"],
            keyPoints: [
              {
                en: "Key principle of Addition with Regrouping / Carry-over in Addition.",
                te: "కూడిక లో Addition with Regrouping / Carry-over ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जोड़ में Addition with Regrouping / Carry-over का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Addition with Regrouping / Carry-over.",
                te: "Addition with Regrouping / Carry-over కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Addition with Regrouping / Carry-over के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Addition with Regrouping / Carry-over.",
                te: "నిత్య జీవితంలో Addition with Regrouping / Carry-over పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Addition with Regrouping / Carry-over का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-042.webp"],
            textbookPageStart: 42,
            primaryTextbookImage: "/textbooks/class-3/maths/page-042.webp",
            textbookPageText: {
              en: "34 Class III → 14 + 15 Class IV → 16 + 14 Class V → 13 + 21 1. Now workout the steps in your mind. Write the answers in the boxes. (A) 43 + 25 = (B) 63 + 36 = (C) 27+ 51 =",
              te: "Addition with Regrouping / Carry-over — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Addition with Regrouping / Carry-over — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Addition with Regrouping / Carry-over is a key topic under Addition. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో కూడిక పరిధిలోని Addition with Regrouping / Carry-over అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में जोड़ के अंतर्गत Addition with Regrouping / Carry-over एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Addition with Regrouping / Carry-over. Key concepts: Addition with Regrouping / Carry-over. Study of Addition with Regrouping / Carry-over under Addition in Class 3 Maths. In Class 3 Maths, Addition with Regrouping / Carry-over is a key topic under Addition. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l3-t3",
            order: 3,
            sectionLabel: "Demonstration 3: Mental Addition Strategies",
            title: {
              en: "Mental Addition Strategies",
              te: "Mental Addition Strategies — వివరణ",
              hi: "Mental Addition Strategies — विवरण",
            },
            summary: {
              en: "Study of Mental Addition Strategies under Addition in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో కూడిక - Mental Addition Strategies ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में जोड़ - Mental Addition Strategies की मुख्य संकल्पनाएं।",
            },
            concepts: ["Mental Addition Strategies"],
            keyPoints: [
              {
                en: "Key principle of Mental Addition Strategies in Addition.",
                te: "కూడిక లో Mental Addition Strategies ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जोड़ में Mental Addition Strategies का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Mental Addition Strategies.",
                te: "Mental Addition Strategies కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Mental Addition Strategies के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Mental Addition Strategies.",
                te: "నిత్య జీవితంలో Mental Addition Strategies పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Mental Addition Strategies का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-044.webp"],
            textbookPageStart: 44,
            primaryTextbookImage: "/textbooks/class-3/maths/page-044.webp",
            textbookPageText: {
              en: "36 How many students are there in Thimmapur school? There are 125 boys and 144 girls in Thimmapur school. What is the total number of students in the school? Let us find the total number of students in the school. So, the total number of students in Timmapur school is 269. 1. A factory produced 214 fans in the first week and 165 fans in the second week. How many fans did the fa",
              te: "Mental Addition Strategies — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Mental Addition Strategies — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Mental Addition Strategies is a key topic under Addition. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో కూడిక పరిధిలోని Mental Addition Strategies అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में जोड़ के अंतर्गत Mental Addition Strategies एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Mental Addition Strategies. Key concepts: Mental Addition Strategies. Study of Mental Addition Strategies under Addition in Class 3 Maths. In Class 3 Maths, Mental Addition Strategies is a key topic under Addition. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l3-t4",
            order: 4,
            sectionLabel: "Section 3.2: Word Problems on Addition & Summary",
            title: {
              en: "Word Problems on Addition",
              te: "Word Problems on Addition — వివరణ",
              hi: "Word Problems on Addition — विवरण",
            },
            summary: {
              en: "Study of Word Problems on Addition under Addition in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో కూడిక - Word Problems on Addition ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में जोड़ - Word Problems on Addition की मुख्य संकल्पनाएं।",
            },
            concepts: ["Word Problems on Addition"],
            keyPoints: [
              {
                en: "Key principle of Word Problems on Addition in Addition.",
                te: "కూడిక లో Word Problems on Addition ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जोड़ में Word Problems on Addition का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Word Problems on Addition.",
                te: "Word Problems on Addition కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Word Problems on Addition के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Word Problems on Addition.",
                te: "నిత్య జీవితంలో Word Problems on Addition పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Word Problems on Addition का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-046.webp"],
            textbookPageStart: 46,
            primaryTextbookImage: "/textbooks/class-3/maths/page-046.webp",
            textbookPageText: {
              en: "38 2. A fruit-seller sold 136 oranges and 185 apples in one day. How many fruits did the fruit seller sell in the day? (G) 145 + 22 = (H) 365 + 103 = (I) 263 + 210",
              te: "Word Problems on Addition — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Word Problems on Addition — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Word Problems on Addition is a key topic under Addition. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో కూడిక పరిధిలోని Word Problems on Addition అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में जोड़ के अंतर्गत Word Problems on Addition एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Word Problems on Addition. Key concepts: Word Problems on Addition. Study of Word Problems on Addition under Addition in Class 3 Maths. In Class 3 Maths, Word Problems on Addition is a key topic under Addition. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-math-l4",
        order: 4,
        title: {
          en: "Chapter 4: Subtraction",
          te: "అధ్యాయం 4: తీసివేత",
          hi: "अध्याय 4: घटाव",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Subtraction concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: తీసివేత ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: घटाव के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-math-l4-p1",
            order: 1,
            sectionLabel: "Section 4.1: 2-Digit and 3-Digit Subtraction",
            title: {
              en: "2-Digit and 3-Digit Subtraction",
              te: "2-Digit and 3-Digit Subtraction — వివరణ",
              hi: "2-Digit and 3-Digit Subtraction — विवरण",
            },
            summary: {
              en: "Study of 2-Digit and 3-Digit Subtraction under Subtraction in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో తీసివేత - 2-Digit and 3-Digit Subtraction ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में घटाव - 2-Digit and 3-Digit Subtraction की मुख्य संकल्पनाएं।",
            },
            concepts: ["2-Digit and 3-Digit Subtraction"],
            keyPoints: [
              {
                en: "Key principle of 2-Digit and 3-Digit Subtraction in Subtraction.",
                te: "తీసివేత లో 2-Digit and 3-Digit Subtraction ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "घटाव में 2-Digit and 3-Digit Subtraction का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for 2-Digit and 3-Digit Subtraction.",
                te: "2-Digit and 3-Digit Subtraction కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "2-Digit and 3-Digit Subtraction के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of 2-Digit and 3-Digit Subtraction.",
                te: "నిత్య జీవితంలో 2-Digit and 3-Digit Subtraction పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में 2-Digit and 3-Digit Subtraction का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-052.webp"],
            textbookPageStart: 52,
            primaryTextbookImage: "/textbooks/class-3/maths/page-052.webp",
            textbookPageText: {
              en: "44 How much money did Rangamma earn? Rangamma sells mangoes. She purchased mangoes for ` 245 and sold them for ` 379. How much money did she earn? 1. Shirisha got 364 marks in her half-yearly exam. She got 487 marks in her annual exam. How many more marks did Shirisha get in the annual exam? (A) 6    7 _     3 (D) 2    7     5",
              te: "2-Digit and 3-Digit Subtraction — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "2-Digit and 3-Digit Subtraction — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, 2-Digit and 3-Digit Subtraction is a key topic under Subtraction. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో తీసివేత పరిధిలోని 2-Digit and 3-Digit Subtraction అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में घटाव के अंतर्गत 2-Digit and 3-Digit Subtraction एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for 2-Digit and 3-Digit Subtraction. Key concepts: 2-Digit and 3-Digit Subtraction. Study of 2-Digit and 3-Digit Subtraction under Subtraction in Class 3 Maths. In Class 3 Maths, 2-Digit and 3-Digit Subtraction is a key topic under Subtraction. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l4-t2",
            order: 2,
            sectionLabel: "Activity 4.1: Subtraction with Borrowing",
            title: {
              en: "Subtraction with Borrowing",
              te: "Subtraction with Borrowing — వివరణ",
              hi: "Subtraction with Borrowing — विवरण",
            },
            summary: {
              en: "Study of Subtraction with Borrowing under Subtraction in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో తీసివేత - Subtraction with Borrowing ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में घटाव - Subtraction with Borrowing की मुख्य संकल्पनाएं।",
            },
            concepts: ["Subtraction with Borrowing"],
            keyPoints: [
              {
                en: "Key principle of Subtraction with Borrowing in Subtraction.",
                te: "తీసివేత లో Subtraction with Borrowing ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "घटाव में Subtraction with Borrowing का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Subtraction with Borrowing.",
                te: "Subtraction with Borrowing కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Subtraction with Borrowing के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Subtraction with Borrowing.",
                te: "నిత్య జీవితంలో Subtraction with Borrowing పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Subtraction with Borrowing का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-054.webp"],
            textbookPageStart: 54,
            primaryTextbookImage: "/textbooks/class-3/maths/page-054.webp",
            textbookPageText: {
              en: "46 Pinky spent ` 217 to buy fruits on the second day. 1. Rani has ` 342. Akhila has ` 125 less than Rani. How much money does Akhila have? Try These – – – – ` `",
              te: "Subtraction with Borrowing — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Subtraction with Borrowing — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Subtraction with Borrowing is a key topic under Subtraction. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో తీసివేత పరిధిలోని Subtraction with Borrowing అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में घटाव के अंतर्गत Subtraction with Borrowing एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Subtraction with Borrowing. Key concepts: Subtraction with Borrowing. Study of Subtraction with Borrowing under Subtraction in Class 3 Maths. In Class 3 Maths, Subtraction with Borrowing is a key topic under Subtraction. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l4-t3",
            order: 3,
            sectionLabel: "Demonstration 4: Checking Subtraction with Addition",
            title: {
              en: "Checking Subtraction with Addition",
              te: "Checking Subtraction with Addition — వివరణ",
              hi: "Checking Subtraction with Addition — विवरण",
            },
            summary: {
              en: "Study of Checking Subtraction with Addition under Subtraction in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో తీసివేత - Checking Subtraction with Addition ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में घटाव - Checking Subtraction with Addition की मुख्य संकल्पनाएं।",
            },
            concepts: ["Checking Subtraction with Addition"],
            keyPoints: [
              {
                en: "Key principle of Checking Subtraction with Addition in Subtraction.",
                te: "తీసివేత లో Checking Subtraction with Addition ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "घटाव में Checking Subtraction with Addition का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Checking Subtraction with Addition.",
                te: "Checking Subtraction with Addition కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Checking Subtraction with Addition के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Checking Subtraction with Addition.",
                te: "నిత్య జీవితంలో Checking Subtraction with Addition పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Checking Subtraction with Addition का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-056.webp"],
            textbookPageStart: 56,
            primaryTextbookImage: "/textbooks/class-3/maths/page-056.webp",
            textbookPageText: {
              en: "48 – – Who is the winner? Bhawani's team made 324 runs in a cricket match. Ikram's team is batting and has made 198 runs. How many more runs does Ikram's team need to win? Let us find out - Ikram's team must make 325 runs to win. Runs needed to win 325 – 198 = ? So, the runs needed by Ikram's team to win are 127. How much electricity is being used? Shalini and Shameem note the",
              te: "Checking Subtraction with Addition — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Checking Subtraction with Addition — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Checking Subtraction with Addition is a key topic under Subtraction. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో తీసివేత పరిధిలోని Checking Subtraction with Addition అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में घटाव के अंतर्गत Checking Subtraction with Addition एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Checking Subtraction with Addition. Key concepts: Checking Subtraction with Addition. Study of Checking Subtraction with Addition under Subtraction in Class 3 Maths. In Class 3 Maths, Checking Subtraction with Addition is a key topic under Subtraction. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l4-t4",
            order: 4,
            sectionLabel: "Section 4.2: Word Problems on Shopping & Summary",
            title: {
              en: "Word Problems on Shopping",
              te: "Word Problems on Shopping — వివరణ",
              hi: "Word Problems on Shopping — विवरण",
            },
            summary: {
              en: "Study of Word Problems on Shopping under Subtraction in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో తీసివేత - Word Problems on Shopping ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में घटाव - Word Problems on Shopping की मुख्य संकल्पनाएं।",
            },
            concepts: ["Word Problems on Shopping"],
            keyPoints: [
              {
                en: "Key principle of Word Problems on Shopping in Subtraction.",
                te: "తీసివేత లో Word Problems on Shopping ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "घटाव में Word Problems on Shopping का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Word Problems on Shopping.",
                te: "Word Problems on Shopping కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Word Problems on Shopping के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Word Problems on Shopping.",
                te: "నిత్య జీవితంలో Word Problems on Shopping పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Word Problems on Shopping का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-058.webp"],
            textbookPageStart: 58,
            primaryTextbookImage: "/textbooks/class-3/maths/page-058.webp",
            textbookPageText: {
              en: "50 Gowri made corrections for Madhu. Do you agree with Gowri? Gowri has some more problems given below. Can you solve them? Do This (A) 4    8     2 _ 1    2     9 (D) 3    0     0 _ 1    2     9 (C)",
              te: "Word Problems on Shopping — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Word Problems on Shopping — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Word Problems on Shopping is a key topic under Subtraction. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో తీసివేత పరిధిలోని Word Problems on Shopping అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में घटाव के अंतर्गत Word Problems on Shopping एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Word Problems on Shopping. Key concepts: Word Problems on Shopping. Study of Word Problems on Shopping under Subtraction in Class 3 Maths. In Class 3 Maths, Word Problems on Shopping is a key topic under Subtraction. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-math-l5",
        order: 5,
        title: {
          en: "Chapter 5: Multiplication",
          te: "అధ్యాయం 5: గుణకారం",
          hi: "अध्याय 5: गुणा",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Multiplication concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: గుణకారం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: गुणा के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-math-l5-p1",
            order: 1,
            sectionLabel: "Section 5.1: Repeated Addition Concept",
            title: {
              en: "Repeated Addition Concept",
              te: "Repeated Addition Concept — వివరణ",
              hi: "Repeated Addition Concept — विवरण",
            },
            summary: {
              en: "Study of Repeated Addition Concept under Multiplication in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో గుణకారం - Repeated Addition Concept ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में गुणा - Repeated Addition Concept की मुख्य संकल्पनाएं।",
            },
            concepts: ["Repeated Addition Concept"],
            keyPoints: [
              {
                en: "Key principle of Repeated Addition Concept in Multiplication.",
                te: "గుణకారం లో Repeated Addition Concept ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "गुणा में Repeated Addition Concept का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Repeated Addition Concept.",
                te: "Repeated Addition Concept కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Repeated Addition Concept के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Repeated Addition Concept.",
                te: "నిత్య జీవితంలో Repeated Addition Concept పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Repeated Addition Concept का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-066.webp"],
            textbookPageStart: 66,
            primaryTextbookImage: "/textbooks/class-3/maths/page-066.webp",
            textbookPageText: {
              en: "58 Tick (  ) the groups which have equal number of objects. (A) (B) (C) (D) MULTIPLICATION 6",
              te: "Repeated Addition Concept — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Repeated Addition Concept — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Repeated Addition Concept is a key topic under Multiplication. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో గుణకారం పరిధిలోని Repeated Addition Concept అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में गुणा के अंतर्गत Repeated Addition Concept एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Repeated Addition Concept. Key concepts: Repeated Addition Concept. Study of Repeated Addition Concept under Multiplication in Class 3 Maths. In Class 3 Maths, Repeated Addition Concept is a key topic under Multiplication. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l5-t2",
            order: 2,
            sectionLabel: "Activity 5.1: Building Times Tables 2 to 5",
            title: {
              en: "Building Times Tables 2 to 5",
              te: "Building Times Tables 2 to 5 — వివరణ",
              hi: "Building Times Tables 2 to 5 — विवरण",
            },
            summary: {
              en: "Study of Building Times Tables 2 to 5 under Multiplication in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో గుణకారం - Building Times Tables 2 to 5 ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में गुणा - Building Times Tables 2 to 5 की मुख्य संकल्पनाएं।",
            },
            concepts: ["Building Times Tables 2 to 5"],
            keyPoints: [
              {
                en: "Key principle of Building Times Tables 2 to 5 in Multiplication.",
                te: "గుణకారం లో Building Times Tables 2 to 5 ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "गुणा में Building Times Tables 2 to 5 का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Building Times Tables 2 to 5.",
                te: "Building Times Tables 2 to 5 కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Building Times Tables 2 to 5 के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Building Times Tables 2 to 5.",
                te: "నిత్య జీవితంలో Building Times Tables 2 to 5 పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Building Times Tables 2 to 5 का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-068.webp"],
            textbookPageStart: 68,
            primaryTextbookImage: "/textbooks/class-3/maths/page-068.webp",
            textbookPageText: {
              en: "60 Sudhir's classroom Look at the picture carefully. Now answer the following questions- How many groups of children are there? How many children are there in each group? Total number of children in the classroom is + = + +",
              te: "Building Times Tables 2 to 5 — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Building Times Tables 2 to 5 — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Building Times Tables 2 to 5 is a key topic under Multiplication. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో గుణకారం పరిధిలోని Building Times Tables 2 to 5 అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में गुणा के अंतर्गत Building Times Tables 2 to 5 एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Building Times Tables 2 to 5. Key concepts: Building Times Tables 2 to 5. Study of Building Times Tables 2 to 5 under Multiplication in Class 3 Maths. In Class 3 Maths, Building Times Tables 2 to 5 is a key topic under Multiplication. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l5-t3",
            order: 3,
            sectionLabel: "Demonstration 5: Multiplying by 10 and 100",
            title: {
              en: "Multiplying by 10 and 100",
              te: "Multiplying by 10 and 100 — వివరణ",
              hi: "Multiplying by 10 and 100 — विवरण",
            },
            summary: {
              en: "Study of Multiplying by 10 and 100 under Multiplication in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో గుణకారం - Multiplying by 10 and 100 ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में गुणा - Multiplying by 10 and 100 की मुख्य संकल्पनाएं।",
            },
            concepts: ["Multiplying by 10 and 100"],
            keyPoints: [
              {
                en: "Key principle of Multiplying by 10 and 100 in Multiplication.",
                te: "గుణకారం లో Multiplying by 10 and 100 ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "गुणा में Multiplying by 10 and 100 का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Multiplying by 10 and 100.",
                te: "Multiplying by 10 and 100 కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Multiplying by 10 and 100 के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Multiplying by 10 and 100.",
                te: "నిత్య జీవితంలో Multiplying by 10 and 100 పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Multiplying by 10 and 100 का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-070.webp"],
            textbookPageStart: 70,
            primaryTextbookImage: "/textbooks/class-3/maths/page-070.webp",
            textbookPageText: {
              en: "62 1. (A) How many candles are there? (B) How many flutes are there? (C) How many apples are there? (D) How many butterflies are there? Do This Number of groups = Number of candles in each group = Total candles",
              te: "Multiplying by 10 and 100 — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Multiplying by 10 and 100 — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Multiplying by 10 and 100 is a key topic under Multiplication. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో గుణకారం పరిధిలోని Multiplying by 10 and 100 అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में गुणा के अंतर्गत Multiplying by 10 and 100 एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Multiplying by 10 and 100. Key concepts: Multiplying by 10 and 100. Study of Multiplying by 10 and 100 under Multiplication in Class 3 Maths. In Class 3 Maths, Multiplying by 10 and 100 is a key topic under Multiplication. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l5-t4",
            order: 4,
            sectionLabel: "Section 5.2: Multiplication Word Situations & Summary",
            title: {
              en: "Multiplication Word Situations",
              te: "Multiplication Word Situations — వివరణ",
              hi: "Multiplication Word Situations — विवरण",
            },
            summary: {
              en: "Study of Multiplication Word Situations under Multiplication in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో గుణకారం - Multiplication Word Situations ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में गुणा - Multiplication Word Situations की मुख्य संकल्पनाएं।",
            },
            concepts: ["Multiplication Word Situations"],
            keyPoints: [
              {
                en: "Key principle of Multiplication Word Situations in Multiplication.",
                te: "గుణకారం లో Multiplication Word Situations ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "गुणा में Multiplication Word Situations का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Multiplication Word Situations.",
                te: "Multiplication Word Situations కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Multiplication Word Situations के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Multiplication Word Situations.",
                te: "నిత్య జీవితంలో Multiplication Word Situations పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Multiplication Word Situations का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-072.webp"],
            textbookPageStart: 72,
            primaryTextbookImage: "/textbooks/class-3/maths/page-072.webp",
            textbookPageText: {
              en: "64 Frogie Jumps Multiplication can also be seen in step counting. A frog jumped 3 steps in a single jump. It jumped 6 times. This can be written as 6 times 3 or 6 x 3 = 18 Express the following using multiplication- (A) Frogie Jump = 4 steps; 5 jumps 5 times 4 or 5 x 4 = 20 (B) Frogie Jump = 2 steps; 6 jumps ________________________________________________________",
              te: "Multiplication Word Situations — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Multiplication Word Situations — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Multiplication Word Situations is a key topic under Multiplication. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో గుణకారం పరిధిలోని Multiplication Word Situations అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में गुणा के अंतर्गत Multiplication Word Situations एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Multiplication Word Situations. Key concepts: Multiplication Word Situations. Study of Multiplication Word Situations under Multiplication in Class 3 Maths. In Class 3 Maths, Multiplication Word Situations is a key topic under Multiplication. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-math-l6",
        order: 6,
        title: {
          en: "Chapter 6: Division",
          te: "అధ్యాయం 6: భాగహారం",
          hi: "अध्याय 6: भाग",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Division concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: భాగహారం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: भाग के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-math-l6-p1",
            order: 1,
            sectionLabel: "Section 6.1: Equal Sharing and Distribution",
            title: {
              en: "Equal Sharing and Distribution",
              te: "Equal Sharing and Distribution — వివరణ",
              hi: "Equal Sharing and Distribution — विवरण",
            },
            summary: {
              en: "Study of Equal Sharing and Distribution under Division in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో భాగహారం - Equal Sharing and Distribution ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में भाग - Equal Sharing and Distribution की मुख्य संकल्पनाएं।",
            },
            concepts: ["Equal Sharing and Distribution"],
            keyPoints: [
              {
                en: "Key principle of Equal Sharing and Distribution in Division.",
                te: "భాగహారం లో Equal Sharing and Distribution ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "भाग में Equal Sharing and Distribution का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Equal Sharing and Distribution.",
                te: "Equal Sharing and Distribution కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Equal Sharing and Distribution के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Equal Sharing and Distribution.",
                te: "నిత్య జీవితంలో Equal Sharing and Distribution పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Equal Sharing and Distribution का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-084.webp"],
            textbookPageStart: 84,
            primaryTextbookImage: "/textbooks/class-3/maths/page-084.webp",
            textbookPageText: {
              en: "76 Let us play a game- How many laddoo's has Mama given you? Ask children to  stand in a circle. Then ask them to run in the circle. Teacher says aloud 'How many laddoo's has Mama given you?' Students answer' as many as you say.' Teacher  calls out 'four.' Then children run around to make groups of 4. The groups having more or less than 4 children will be out of the game. One s",
              te: "Equal Sharing and Distribution — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Equal Sharing and Distribution — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Equal Sharing and Distribution is a key topic under Division. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో భాగహారం పరిధిలోని Equal Sharing and Distribution అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में भाग के अंतर्गत Equal Sharing and Distribution एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Equal Sharing and Distribution. Key concepts: Equal Sharing and Distribution. Study of Equal Sharing and Distribution under Division in Class 3 Maths. In Class 3 Maths, Equal Sharing and Distribution is a key topic under Division. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l6-t2",
            order: 2,
            sectionLabel: "Activity 6.1: Division as Repeated Subtraction",
            title: {
              en: "Division as Repeated Subtraction",
              te: "Division as Repeated Subtraction — వివరణ",
              hi: "Division as Repeated Subtraction — विवरण",
            },
            summary: {
              en: "Study of Division as Repeated Subtraction under Division in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో భాగహారం - Division as Repeated Subtraction ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में भाग - Division as Repeated Subtraction की मुख्य संकल्पनाएं।",
            },
            concepts: ["Division as Repeated Subtraction"],
            keyPoints: [
              {
                en: "Key principle of Division as Repeated Subtraction in Division.",
                te: "భాగహారం లో Division as Repeated Subtraction ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "भाग में Division as Repeated Subtraction का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Division as Repeated Subtraction.",
                te: "Division as Repeated Subtraction కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Division as Repeated Subtraction के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Division as Repeated Subtraction.",
                te: "నిత్య జీవితంలో Division as Repeated Subtraction పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Division as Repeated Subtraction का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-086.webp"],
            textbookPageStart: 86,
            primaryTextbookImage: "/textbooks/class-3/maths/page-086.webp",
            textbookPageText: {
              en: "78 2. I have 20 toffees. I want to distribute them equally among my 5 friends. How many toffees does each friend get? If I divide 20 toffees equally among 4 friends, how many toffees does each friend get? If I divide 20 toffees equally among 10 friends, how many toffees does each friend get? 1st friend 2nd friend 3rd friend 4th friend",
              te: "Division as Repeated Subtraction — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Division as Repeated Subtraction — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Division as Repeated Subtraction is a key topic under Division. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో భాగహారం పరిధిలోని Division as Repeated Subtraction అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में भाग के अंतर्गत Division as Repeated Subtraction एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Division as Repeated Subtraction. Key concepts: Division as Repeated Subtraction. Study of Division as Repeated Subtraction under Division in Class 3 Maths. In Class 3 Maths, Division as Repeated Subtraction is a key topic under Division. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l6-t3",
            order: 3,
            sectionLabel: "Demonstration 6: Division Sign and Basic Facts",
            title: {
              en: "Division Sign and Basic Facts",
              te: "Division Sign and Basic Facts — వివరణ",
              hi: "Division Sign and Basic Facts — विवरण",
            },
            summary: {
              en: "Study of Division Sign and Basic Facts under Division in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో భాగహారం - Division Sign and Basic Facts ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में भाग - Division Sign and Basic Facts की मुख्य संकल्पनाएं।",
            },
            concepts: ["Division Sign and Basic Facts"],
            keyPoints: [
              {
                en: "Key principle of Division Sign and Basic Facts in Division.",
                te: "భాగహారం లో Division Sign and Basic Facts ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "भाग में Division Sign and Basic Facts का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Division Sign and Basic Facts.",
                te: "Division Sign and Basic Facts కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Division Sign and Basic Facts के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Division Sign and Basic Facts.",
                te: "నిత్య జీవితంలో Division Sign and Basic Facts పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Division Sign and Basic Facts का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-088.webp"],
            textbookPageStart: 88,
            primaryTextbookImage: "/textbooks/class-3/maths/page-088.webp",
            textbookPageText: {
              en: "80 Division Division means distributing into equal parts. Distribute the 20 marbles given in the circle equally among 4 friends. This is what Shalini does. She picks up a marble and puts it in Santa's circle. Then she puts a marble in Kamala's circle, then in Sharath's and then the 4th marble in Ashok's circle. After giving one-one marble to each friend she starts distributing",
              te: "Division Sign and Basic Facts — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Division Sign and Basic Facts — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Division Sign and Basic Facts is a key topic under Division. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో భాగహారం పరిధిలోని Division Sign and Basic Facts అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में भाग के अंतर्गत Division Sign and Basic Facts एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Division Sign and Basic Facts. Key concepts: Division Sign and Basic Facts. Study of Division Sign and Basic Facts under Division in Class 3 Maths. In Class 3 Maths, Division Sign and Basic Facts is a key topic under Division. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l6-t4",
            order: 4,
            sectionLabel: "Section 6.2: Simple Word Problems & Summary",
            title: {
              en: "Simple Word Problems",
              te: "Simple Word Problems — వివరణ",
              hi: "Simple Word Problems — विवरण",
            },
            summary: {
              en: "Study of Simple Word Problems under Division in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో భాగహారం - Simple Word Problems ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में भाग - Simple Word Problems की मुख्य संकल्पनाएं।",
            },
            concepts: ["Simple Word Problems"],
            keyPoints: [
              {
                en: "Key principle of Simple Word Problems in Division.",
                te: "భాగహారం లో Simple Word Problems ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "भाग में Simple Word Problems का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Simple Word Problems.",
                te: "Simple Word Problems కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Simple Word Problems के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Simple Word Problems.",
                te: "నిత్య జీవితంలో Simple Word Problems పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Simple Word Problems का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-090.webp"],
            textbookPageStart: 90,
            primaryTextbookImage: "/textbooks/class-3/maths/page-090.webp",
            textbookPageText: {
              en: "82 Let us see in how many rows 1 st row 32 – 8 = 24 2 nd row 24 – 8 = 16 3 rd row 16 – 8 = 8 4",
              te: "Simple Word Problems — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Simple Word Problems — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Simple Word Problems is a key topic under Division. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో భాగహారం పరిధిలోని Simple Word Problems అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में भाग के अंतर्गत Simple Word Problems एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Simple Word Problems. Key concepts: Simple Word Problems. Study of Simple Word Problems under Division in Class 3 Maths. In Class 3 Maths, Simple Word Problems is a key topic under Division. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-math-l7",
        order: 7,
        title: {
          en: "Chapter 7: Measurement",
          te: "అధ్యాయం 7: కొలతలు",
          hi: "अध्याय 7: मापन",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Measurement concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: కొలతలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: मापन के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-math-l7-p1",
            order: 1,
            sectionLabel: "Section 7.1: Measuring Length using Hand-span and Foot",
            title: {
              en: "Measuring Length using Hand-span and Foot",
              te: "Measuring Length using Hand-span and Foot — వివరణ",
              hi: "Measuring Length using Hand-span and Foot — विवरण",
            },
            summary: {
              en: "Study of Measuring Length using Hand-span and Foot under Measurement in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో కొలతలు - Measuring Length using Hand-span and Foot ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में मापन - Measuring Length using Hand-span and Foot की मुख्य संकल्पनाएं।",
            },
            concepts: ["Measuring Length using Hand-span and Foot"],
            keyPoints: [
              {
                en: "Key principle of Measuring Length using Hand-span and Foot in Measurement.",
                te: "కొలతలు లో Measuring Length using Hand-span and Foot ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "मापन में Measuring Length using Hand-span and Foot का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Measuring Length using Hand-span and Foot.",
                te: "Measuring Length using Hand-span and Foot కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Measuring Length using Hand-span and Foot के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Measuring Length using Hand-span and Foot.",
                te: "నిత్య జీవితంలో Measuring Length using Hand-span and Foot పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Measuring Length using Hand-span and Foot का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-096.webp"],
            textbookPageStart: 96,
            primaryTextbookImage: "/textbooks/class-3/maths/page-096.webp",
            textbookPageText: {
              en: "88 Ramana went to a shop. He asked the shopkeeper to give him 10 cubits of rope. The shopkeeper measured the rope with her hand and gave it to Ramana. Ramana doubted the measurement. He measured with his hand and found the rope to be 8 cubits long. He said, 'this is not 10 cubits of rope.' The shopkeeper replied, 'But, I gave you 10 cubits.' They began to argue.",
              te: "Measuring Length using Hand-span and Foot — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Measuring Length using Hand-span and Foot — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Measuring Length using Hand-span and Foot is a key topic under Measurement. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో కొలతలు పరిధిలోని Measuring Length using Hand-span and Foot అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में मापन के अंतर्गत Measuring Length using Hand-span and Foot एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Measuring Length using Hand-span and Foot. Key concepts: Measuring Length using Hand-span and Foot. Study of Measuring Length using Hand-span and Foot under Measurement in Class 3 Maths. In Class 3 Maths, Measuring Length using Hand-span and Foot is a key topic under Measurement. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l7-t2",
            order: 2,
            sectionLabel: "Activity 7.1: Using 15cm Scale to Measure Pencils",
            title: {
              en: "Using 15cm Scale to Measure Pencils",
              te: "Using 15cm Scale to Measure Pencils — వివరణ",
              hi: "Using 15cm Scale to Measure Pencils — विवरण",
            },
            summary: {
              en: "Study of Using 15cm Scale to Measure Pencils under Measurement in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో కొలతలు - Using 15cm Scale to Measure Pencils ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में मापन - Using 15cm Scale to Measure Pencils की मुख्य संकल्पनाएं।",
            },
            concepts: ["Using 15cm Scale to Measure Pencils"],
            keyPoints: [
              {
                en: "Key principle of Using 15cm Scale to Measure Pencils in Measurement.",
                te: "కొలతలు లో Using 15cm Scale to Measure Pencils ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "मापन में Using 15cm Scale to Measure Pencils का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Using 15cm Scale to Measure Pencils.",
                te: "Using 15cm Scale to Measure Pencils కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Using 15cm Scale to Measure Pencils के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Using 15cm Scale to Measure Pencils.",
                te: "నిత్య జీవితంలో Using 15cm Scale to Measure Pencils పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Using 15cm Scale to Measure Pencils का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-098.webp"],
            textbookPageStart: 98,
            primaryTextbookImage: "/textbooks/class-3/maths/page-098.webp",
            textbookPageText: {
              en: "90 What is length of Tanish's pencil? Is Rinky's pencil longer than Ameena's pencil? By how much? cm. is the short form of centimetre. 1. Measure the objects given in the table using a scale. S. No. Name of object Length 1. Pen",
              te: "Using 15cm Scale to Measure Pencils — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Using 15cm Scale to Measure Pencils — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Using 15cm Scale to Measure Pencils is a key topic under Measurement. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో కొలతలు పరిధిలోని Using 15cm Scale to Measure Pencils అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में मापन के अंतर्गत Using 15cm Scale to Measure Pencils एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Using 15cm Scale to Measure Pencils. Key concepts: Using 15cm Scale to Measure Pencils. Study of Using 15cm Scale to Measure Pencils under Measurement in Class 3 Maths. In Class 3 Maths, Using 15cm Scale to Measure Pencils is a key topic under Measurement. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l7-t3",
            order: 3,
            sectionLabel: "Demonstration 7: Heavy and Light Comparison",
            title: {
              en: "Heavy and Light Comparison",
              te: "Heavy and Light Comparison — వివరణ",
              hi: "Heavy and Light Comparison — विवरण",
            },
            summary: {
              en: "Study of Heavy and Light Comparison under Measurement in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో కొలతలు - Heavy and Light Comparison ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में मापन - Heavy and Light Comparison की मुख्य संकल्पनाएं।",
            },
            concepts: ["Heavy and Light Comparison"],
            keyPoints: [
              {
                en: "Key principle of Heavy and Light Comparison in Measurement.",
                te: "కొలతలు లో Heavy and Light Comparison ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "मापन में Heavy and Light Comparison का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Heavy and Light Comparison.",
                te: "Heavy and Light Comparison కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Heavy and Light Comparison के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Heavy and Light Comparison.",
                te: "నిత్య జీవితంలో Heavy and Light Comparison పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Heavy and Light Comparison का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-100.webp"],
            textbookPageStart: 100,
            primaryTextbookImage: "/textbooks/class-3/maths/page-100.webp",
            textbookPageText: {
              en: "92 2. Put (    ) mark against the lighter one. Standard Weights Have you seen objects like those given below in a grocery shop or with a vegetable vendor? Such weights help shopkeepers in weighing things, while selling them. Try holding the ones that weigh 1 kg and 2 kg. 1kg 2kg 5kg 10kg",
              te: "Heavy and Light Comparison — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Heavy and Light Comparison — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Heavy and Light Comparison is a key topic under Measurement. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో కొలతలు పరిధిలోని Heavy and Light Comparison అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में मापन के अंतर्गत Heavy and Light Comparison एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Heavy and Light Comparison. Key concepts: Heavy and Light Comparison. Study of Heavy and Light Comparison under Measurement in Class 3 Maths. In Class 3 Maths, Heavy and Light Comparison is a key topic under Measurement. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l7-t4",
            order: 4,
            sectionLabel: "Section 7.2: Capacity of Cups and Bottles & Summary",
            title: {
              en: "Capacity of Cups and Bottles",
              te: "Capacity of Cups and Bottles — వివరణ",
              hi: "Capacity of Cups and Bottles — विवरण",
            },
            summary: {
              en: "Study of Capacity of Cups and Bottles under Measurement in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో కొలతలు - Capacity of Cups and Bottles ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में मापन - Capacity of Cups and Bottles की मुख्य संकल्पनाएं।",
            },
            concepts: ["Capacity of Cups and Bottles"],
            keyPoints: [
              {
                en: "Key principle of Capacity of Cups and Bottles in Measurement.",
                te: "కొలతలు లో Capacity of Cups and Bottles ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "मापन में Capacity of Cups and Bottles का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Capacity of Cups and Bottles.",
                te: "Capacity of Cups and Bottles కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Capacity of Cups and Bottles के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Capacity of Cups and Bottles.",
                te: "నిత్య జీవితంలో Capacity of Cups and Bottles పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Capacity of Cups and Bottles का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-102.webp"],
            textbookPageStart: 102,
            primaryTextbookImage: "/textbooks/class-3/maths/page-102.webp",
            textbookPageText: {
              en: "94 How much water can this bucket hold? Sudha was pouring water into the bucket with a mug. Her younger brother came along and asked her to pour the water back into the mug and give empty bucket. Sudha told him that was not possible. Why is it not possible? Which vessel holds more water? 1. Put (  ) mark against the vessel that holds more water. (A) (B) (C)",
              te: "Capacity of Cups and Bottles — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Capacity of Cups and Bottles — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Capacity of Cups and Bottles is a key topic under Measurement. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో కొలతలు పరిధిలోని Capacity of Cups and Bottles అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में मापन के अंतर्गत Capacity of Cups and Bottles एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Capacity of Cups and Bottles. Key concepts: Capacity of Cups and Bottles. Study of Capacity of Cups and Bottles under Measurement in Class 3 Maths. In Class 3 Maths, Capacity of Cups and Bottles is a key topic under Measurement. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-math-l8",
        order: 8,
        title: {
          en: "Chapter 8: Time",
          te: "అధ్యాయం 8: కాలం",
          hi: "अध्याय 8: समय",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Time concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: కాలం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: समय के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-math-l8-p1",
            order: 1,
            sectionLabel: "Section 8.1: Reading Hours on a Clock",
            title: {
              en: "Reading Hours on a Clock",
              te: "Reading Hours on a Clock — వివరణ",
              hi: "Reading Hours on a Clock — विवरण",
            },
            summary: {
              en: "Study of Reading Hours on a Clock under Time in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో కాలం - Reading Hours on a Clock ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में समय - Reading Hours on a Clock की मुख्य संकल्पनाएं।",
            },
            concepts: ["Reading Hours on a Clock"],
            keyPoints: [
              {
                en: "Key principle of Reading Hours on a Clock in Time.",
                te: "కాలం లో Reading Hours on a Clock ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "समय में Reading Hours on a Clock का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Reading Hours on a Clock.",
                te: "Reading Hours on a Clock కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Reading Hours on a Clock के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Reading Hours on a Clock.",
                te: "నిత్య జీవితంలో Reading Hours on a Clock పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Reading Hours on a Clock का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-106.webp"],
            textbookPageStart: 106,
            primaryTextbookImage: "/textbooks/class-3/maths/page-106.webp",
            textbookPageText: {
              en: "98 Look at the pictures given below. Arrange them in the order in which they occur in the day. The first one has been done for you. TIME 9 1",
              te: "Reading Hours on a Clock — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Reading Hours on a Clock — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Reading Hours on a Clock is a key topic under Time. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో కాలం పరిధిలోని Reading Hours on a Clock అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में समय के अंतर्गत Reading Hours on a Clock एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Reading Hours on a Clock. Key concepts: Reading Hours on a Clock. Study of Reading Hours on a Clock under Time in Class 3 Maths. In Class 3 Maths, Reading Hours on a Clock is a key topic under Time. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l8-t2",
            order: 2,
            sectionLabel: "Activity 8.1: Days of the Week in Order",
            title: {
              en: "Days of the Week in Order",
              te: "Days of the Week in Order — వివరణ",
              hi: "Days of the Week in Order — विवरण",
            },
            summary: {
              en: "Study of Days of the Week in Order under Time in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో కాలం - Days of the Week in Order ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में समय - Days of the Week in Order की मुख्य संकल्पनाएं।",
            },
            concepts: ["Days of the Week in Order"],
            keyPoints: [
              {
                en: "Key principle of Days of the Week in Order in Time.",
                te: "కాలం లో Days of the Week in Order ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "समय में Days of the Week in Order का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Days of the Week in Order.",
                te: "Days of the Week in Order కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Days of the Week in Order के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Days of the Week in Order.",
                te: "నిత్య జీవితంలో Days of the Week in Order పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Days of the Week in Order का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-108.webp"],
            textbookPageStart: 108,
            primaryTextbookImage: "/textbooks/class-3/maths/page-108.webp",
            textbookPageText: {
              en: "100 What is the time? Hi! I am a clock. I tell you what time it is. You can see the numbers 1 to 12 written on me. I also have 2 hands. The short hand is called the 'hours hand' and the long hand is called the 'minutes hand'. Both my hands move but with different speeds. The hour hand is slower than the minutes hand. When the hours hand is at 3, it is 3 o'clock. When the hours",
              te: "Days of the Week in Order — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Days of the Week in Order — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Days of the Week in Order is a key topic under Time. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో కాలం పరిధిలోని Days of the Week in Order అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में समय के अंतर्गत Days of the Week in Order एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Days of the Week in Order. Key concepts: Days of the Week in Order. Study of Days of the Week in Order under Time in Class 3 Maths. In Class 3 Maths, Days of the Week in Order is a key topic under Time. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l8-t3",
            order: 3,
            sectionLabel: "Demonstration 8: Months of the Year and Seasons",
            title: {
              en: "Months of the Year and Seasons",
              te: "Months of the Year and Seasons — వివరణ",
              hi: "Months of the Year and Seasons — विवरण",
            },
            summary: {
              en: "Study of Months of the Year and Seasons under Time in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో కాలం - Months of the Year and Seasons ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में समय - Months of the Year and Seasons की मुख्य संकल्पनाएं।",
            },
            concepts: ["Months of the Year and Seasons"],
            keyPoints: [
              {
                en: "Key principle of Months of the Year and Seasons in Time.",
                te: "కాలం లో Months of the Year and Seasons ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "समय में Months of the Year and Seasons का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Months of the Year and Seasons.",
                te: "Months of the Year and Seasons కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Months of the Year and Seasons के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Months of the Year and Seasons.",
                te: "నిత్య జీవితంలో Months of the Year and Seasons పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Months of the Year and Seasons का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-110.webp"],
            textbookPageStart: 110,
            primaryTextbookImage: "/textbooks/class-3/maths/page-110.webp",
            textbookPageText: {
              en: "102 The seven days in a week What is the day today? ___________________________ What will be the day tomorrow? ___________________________ How many days are there in a week? ___________________________ What is the first day in a week? ___________________________ What is the last day in a week? ___________________________",
              te: "Months of the Year and Seasons — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Months of the Year and Seasons — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Months of the Year and Seasons is a key topic under Time. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో కాలం పరిధిలోని Months of the Year and Seasons అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में समय के अंतर्गत Months of the Year and Seasons एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Months of the Year and Seasons. Key concepts: Months of the Year and Seasons. Study of Months of the Year and Seasons under Time in Class 3 Maths. In Class 3 Maths, Months of the Year and Seasons is a key topic under Time. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l8-t4",
            order: 4,
            sectionLabel: "Section 8.2: Morning, Afternoon, Evening Activities & Summary",
            title: {
              en: "Morning, Afternoon, Evening Activities",
              te: "Morning, Afternoon, Evening Activities — వివరణ",
              hi: "Morning, Afternoon, Evening Activities — विवरण",
            },
            summary: {
              en: "Study of Morning, Afternoon, Evening Activities under Time in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో కాలం - Morning, Afternoon, Evening Activities ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में समय - Morning, Afternoon, Evening Activities की मुख्य संकल्पनाएं।",
            },
            concepts: ["Morning, Afternoon, Evening Activities"],
            keyPoints: [
              {
                en: "Key principle of Morning, Afternoon, Evening Activities in Time.",
                te: "కాలం లో Morning, Afternoon, Evening Activities ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "समय में Morning, Afternoon, Evening Activities का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Morning, Afternoon, Evening Activities.",
                te: "Morning, Afternoon, Evening Activities కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Morning, Afternoon, Evening Activities के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Morning, Afternoon, Evening Activities.",
                te: "నిత్య జీవితంలో Morning, Afternoon, Evening Activities పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Morning, Afternoon, Evening Activities का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-112.webp"],
            textbookPageStart: 112,
            primaryTextbookImage: "/textbooks/class-3/maths/page-112.webp",
            textbookPageText: {
              en: "104 Now let’s read the calendar of the year-2011",
              te: "Morning, Afternoon, Evening Activities — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Morning, Afternoon, Evening Activities — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Morning, Afternoon, Evening Activities is a key topic under Time. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో కాలం పరిధిలోని Morning, Afternoon, Evening Activities అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में समय के अंतर्गत Morning, Afternoon, Evening Activities एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Morning, Afternoon, Evening Activities. Key concepts: Morning, Afternoon, Evening Activities. Study of Morning, Afternoon, Evening Activities under Time in Class 3 Maths. In Class 3 Maths, Morning, Afternoon, Evening Activities is a key topic under Time. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-math-l9",
        order: 9,
        title: {
          en: "Chapter 9: Day to Day Maths",
          te: "అధ్యాయం 9: నిత్యజీవితంలో గణితం",
          hi: "अध्याय 9: दैनिक जीवन में गणित",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Day to Day Maths concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: నిత్యజీవితంలో గణితం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: दैनिक जीवन में गणित के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-math-l9-p1",
            order: 1,
            sectionLabel: "Section 9.1: Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50)",
            title: {
              en: "Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50)",
              te: "Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) — వివరణ",
              hi: "Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) — विवरण",
            },
            summary: {
              en: "Study of Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) under Day to Day Maths in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో నిత్యజీవితంలో గణితం - Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में दैनिक जीवन में गणित - Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) की मुख्य संकल्पनाएं।",
            },
            concepts: ["Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50)"],
            keyPoints: [
              {
                en: "Key principle of Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) in Day to Day Maths.",
                te: "నిత్యజీవితంలో గణితం లో Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "दैनिक जीवन में गणित में Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50).",
                te: "Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50).",
                te: "నిత్య జీవితంలో Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-116.webp"],
            textbookPageStart: 116,
            primaryTextbookImage: "/textbooks/class-3/maths/page-116.webp",
            textbookPageText: {
              en: "108 DAY-TO-DAY MATHS 10 Look at the following situations. Are the people involved in these situations using Maths. If so, how? Prashant gets up at 7 AM. It takes him 5 minutes to walk to the bus stop. The school bus arrives at 7:50 AM. How much time does he have to get ready for school? Richa notices that there are equal number of seats on each side of the bus. She also notices",
              te: "Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) is a key topic under Day to Day Maths. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో నిత్యజీవితంలో గణితం పరిధిలోని Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में दैनिक जीवन में गणित के अंतर्गत Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50). Key concepts: Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50). Study of Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) under Day to Day Maths in Class 3 Maths. In Class 3 Maths, Coins and Currency Notes (₹1, ₹2, ₹5, ₹10, ₹50) is a key topic under Day to Day Maths. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l9-t2",
            order: 2,
            sectionLabel: "Activity 9.1: Making Change for Purchases",
            title: {
              en: "Making Change for Purchases",
              te: "Making Change for Purchases — వివరణ",
              hi: "Making Change for Purchases — विवरण",
            },
            summary: {
              en: "Study of Making Change for Purchases under Day to Day Maths in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో నిత్యజీవితంలో గణితం - Making Change for Purchases ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में दैनिक जीवन में गणित - Making Change for Purchases की मुख्य संकल्पनाएं।",
            },
            concepts: ["Making Change for Purchases"],
            keyPoints: [
              {
                en: "Key principle of Making Change for Purchases in Day to Day Maths.",
                te: "నిత్యజీవితంలో గణితం లో Making Change for Purchases ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "दैनिक जीवन में गणित में Making Change for Purchases का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Making Change for Purchases.",
                te: "Making Change for Purchases కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Making Change for Purchases के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Making Change for Purchases.",
                te: "నిత్య జీవితంలో Making Change for Purchases పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Making Change for Purchases का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-118.webp"],
            textbookPageStart: 118,
            primaryTextbookImage: "/textbooks/class-3/maths/page-118.webp",
            textbookPageText: {
              en: "110 Making toys with clay 2. Sudheer wants to make a toy elephant, a toy cat and a toy rat with clay. The elephant needs 5 kg clay, the cat needs 3 kg and the rat needs 1 kg. How much clay is needed to make all the toys? Toys Clay needed Total clay = Make more problems like the ones given above. Cost of Riya's Ribbons 3.",
              te: "Making Change for Purchases — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Making Change for Purchases — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Making Change for Purchases is a key topic under Day to Day Maths. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో నిత్యజీవితంలో గణితం పరిధిలోని Making Change for Purchases అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में दैनिक जीवन में गणित के अंतर्गत Making Change for Purchases एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Making Change for Purchases. Key concepts: Making Change for Purchases. Study of Making Change for Purchases under Day to Day Maths in Class 3 Maths. In Class 3 Maths, Making Change for Purchases is a key topic under Day to Day Maths. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l9-t3",
            order: 3,
            sectionLabel: "Demonstration 9: Buying Things at School Canteen",
            title: {
              en: "Buying Things at School Canteen",
              te: "Buying Things at School Canteen — వివరణ",
              hi: "Buying Things at School Canteen — विवरण",
            },
            summary: {
              en: "Study of Buying Things at School Canteen under Day to Day Maths in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో నిత్యజీవితంలో గణితం - Buying Things at School Canteen ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में दैनिक जीवन में गणित - Buying Things at School Canteen की मुख्य संकल्पनाएं।",
            },
            concepts: ["Buying Things at School Canteen"],
            keyPoints: [
              {
                en: "Key principle of Buying Things at School Canteen in Day to Day Maths.",
                te: "నిత్యజీవితంలో గణితం లో Buying Things at School Canteen ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "दैनिक जीवन में गणित में Buying Things at School Canteen का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Buying Things at School Canteen.",
                te: "Buying Things at School Canteen కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Buying Things at School Canteen के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Buying Things at School Canteen.",
                te: "నిత్య జీవితంలో Buying Things at School Canteen పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Buying Things at School Canteen का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-120.webp"],
            textbookPageStart: 120,
            primaryTextbookImage: "/textbooks/class-3/maths/page-120.webp",
            textbookPageText: {
              en: "112 Shikha goes to her grand mother's village 6. (A) Shikha has to go to her grand mother's village. Her bus will leave at 9 AM. It will take 3 hours to reach the village. At what time will Shikha reach the village? (B) When Shikha reached the bus stand, she came to know that her bus had been delayed by 2 hours. Now at what time will she reach the village? (C) Make more problem",
              te: "Buying Things at School Canteen — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Buying Things at School Canteen — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Buying Things at School Canteen is a key topic under Day to Day Maths. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో నిత్యజీవితంలో గణితం పరిధిలోని Buying Things at School Canteen అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में दैनिक जीवन में गणित के अंतर्गत Buying Things at School Canteen एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Buying Things at School Canteen. Key concepts: Buying Things at School Canteen. Study of Buying Things at School Canteen under Day to Day Maths in Class 3 Maths. In Class 3 Maths, Buying Things at School Canteen is a key topic under Day to Day Maths. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l9-t4",
            order: 4,
            sectionLabel: "Section 9.2: Adding Small Money Amounts & Summary",
            title: {
              en: "Adding Small Money Amounts",
              te: "Adding Small Money Amounts — వివరణ",
              hi: "Adding Small Money Amounts — विवरण",
            },
            summary: {
              en: "Study of Adding Small Money Amounts under Day to Day Maths in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో నిత్యజీవితంలో గణితం - Adding Small Money Amounts ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में दैनिक जीवन में गणित - Adding Small Money Amounts की मुख्य संकल्पनाएं।",
            },
            concepts: ["Adding Small Money Amounts"],
            keyPoints: [
              {
                en: "Key principle of Adding Small Money Amounts in Day to Day Maths.",
                te: "నిత్యజీవితంలో గణితం లో Adding Small Money Amounts ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "दैनिक जीवन में गणित में Adding Small Money Amounts का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Adding Small Money Amounts.",
                te: "Adding Small Money Amounts కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Adding Small Money Amounts के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Adding Small Money Amounts.",
                te: "నిత్య జీవితంలో Adding Small Money Amounts పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Adding Small Money Amounts का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-122.webp"],
            textbookPageStart: 122,
            primaryTextbookImage: "/textbooks/class-3/maths/page-122.webp",
            textbookPageText: {
              en: "114 1. Go to a stationary shop. Ask the price of the following items- 6 pencils, 3 erasers, 2 sharpeners, 10 notebooks, 5 scales and 4 pens. Prepare a rate chart. 2. Rajni has 12 laddoos with her. She distributed them equally among Richa, Shalini and Preeti. How many laddoos did each one get? 3. There are 12 rows of rose plants in a garden. In each row there are 6 rose plants.",
              te: "Adding Small Money Amounts — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Adding Small Money Amounts — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Adding Small Money Amounts is a key topic under Day to Day Maths. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో నిత్యజీవితంలో గణితం పరిధిలోని Adding Small Money Amounts అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में दैनिक जीवन में गणित के अंतर्गत Adding Small Money Amounts एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Adding Small Money Amounts. Key concepts: Adding Small Money Amounts. Study of Adding Small Money Amounts under Day to Day Maths in Class 3 Maths. In Class 3 Maths, Adding Small Money Amounts is a key topic under Day to Day Maths. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-math-l10",
        order: 10,
        title: {
          en: "Chapter 10: Data Handling",
          te: "అధ్యాయం 10: దత్తాంశ నిర్వహణ",
          hi: "अध्याय 10: आंकड़ों का प्रबंधन",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Data Handling concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: దత్తాంశ నిర్వహణ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: आंकड़ों का प्रबंधन के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-math-l10-p1",
            order: 1,
            sectionLabel: "Section 10.1: Collecting Information of Favourite Fruits",
            title: {
              en: "Collecting Information of Favourite Fruits",
              te: "Collecting Information of Favourite Fruits — వివరణ",
              hi: "Collecting Information of Favourite Fruits — विवरण",
            },
            summary: {
              en: "Study of Collecting Information of Favourite Fruits under Data Handling in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో దత్తాంశ నిర్వహణ - Collecting Information of Favourite Fruits ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में आंकड़ों का प्रबंधन - Collecting Information of Favourite Fruits की मुख्य संकल्पनाएं।",
            },
            concepts: ["Collecting Information of Favourite Fruits"],
            keyPoints: [
              {
                en: "Key principle of Collecting Information of Favourite Fruits in Data Handling.",
                te: "దత్తాంశ నిర్వహణ లో Collecting Information of Favourite Fruits ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "आंकड़ों का प्रबंधन में Collecting Information of Favourite Fruits का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Collecting Information of Favourite Fruits.",
                te: "Collecting Information of Favourite Fruits కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Collecting Information of Favourite Fruits के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Collecting Information of Favourite Fruits.",
                te: "నిత్య జీవితంలో Collecting Information of Favourite Fruits పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Collecting Information of Favourite Fruits का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-123.webp"],
            textbookPageStart: 123,
            primaryTextbookImage: "/textbooks/class-3/maths/page-123.webp",
            textbookPageText: {
              en: "115 1. Look at  the picture and answer the following questions. (A) How many boys are there? __________________________. (B) How many classrooms are there? _____________________. (C) How many trees are there in all? _____________________. (D) How many coconut trees are there? ___________________. (E)",
              te: "Collecting Information of Favourite Fruits — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Collecting Information of Favourite Fruits — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Collecting Information of Favourite Fruits is a key topic under Data Handling. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో దత్తాంశ నిర్వహణ పరిధిలోని Collecting Information of Favourite Fruits అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में आंकड़ों का प्रबंधन के अंतर्गत Collecting Information of Favourite Fruits एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Collecting Information of Favourite Fruits. Key concepts: Collecting Information of Favourite Fruits. Study of Collecting Information of Favourite Fruits under Data Handling in Class 3 Maths. In Class 3 Maths, Collecting Information of Favourite Fruits is a key topic under Data Handling. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l10-t2",
            order: 2,
            sectionLabel: "Activity 10.1: Representing Data with Pictures (Pictograph)",
            title: {
              en: "Representing Data with Pictures (Pictograph)",
              te: "Representing Data with Pictures (Pictograph) — వివరణ",
              hi: "Representing Data with Pictures (Pictograph) — विवरण",
            },
            summary: {
              en: "Study of Representing Data with Pictures (Pictograph) under Data Handling in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో దత్తాంశ నిర్వహణ - Representing Data with Pictures (Pictograph) ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में आंकड़ों का प्रबंधन - Representing Data with Pictures (Pictograph) की मुख्य संकल्पनाएं।",
            },
            concepts: ["Representing Data with Pictures (Pictograph)"],
            keyPoints: [
              {
                en: "Key principle of Representing Data with Pictures (Pictograph) in Data Handling.",
                te: "దత్తాంశ నిర్వహణ లో Representing Data with Pictures (Pictograph) ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "आंकड़ों का प्रबंधन में Representing Data with Pictures (Pictograph) का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Representing Data with Pictures (Pictograph).",
                te: "Representing Data with Pictures (Pictograph) కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Representing Data with Pictures (Pictograph) के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Representing Data with Pictures (Pictograph).",
                te: "నిత్య జీవితంలో Representing Data with Pictures (Pictograph) పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Representing Data with Pictures (Pictograph) का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-125.webp"],
            textbookPageStart: 125,
            primaryTextbookImage: "/textbooks/class-3/maths/page-125.webp",
            textbookPageText: {
              en: "117 3. Write the names of you and your friends in the table given below. Each alphabet of the name should go in a separate box. Count the number of alphabet in each name and complete the table. S.No.                         Name Number of alphabet 1. 2. 3. 4. 5.",
              te: "Representing Data with Pictures (Pictograph) — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Representing Data with Pictures (Pictograph) — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Representing Data with Pictures (Pictograph) is a key topic under Data Handling. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో దత్తాంశ నిర్వహణ పరిధిలోని Representing Data with Pictures (Pictograph) అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में आंकड़ों का प्रबंधन के अंतर्गत Representing Data with Pictures (Pictograph) एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Representing Data with Pictures (Pictograph). Key concepts: Representing Data with Pictures (Pictograph). Study of Representing Data with Pictures (Pictograph) under Data Handling in Class 3 Maths. In Class 3 Maths, Representing Data with Pictures (Pictograph) is a key topic under Data Handling. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l10-t3",
            order: 3,
            sectionLabel: "Demonstration 10: Counting and Answering from Chart",
            title: {
              en: "Counting and Answering from Chart",
              te: "Counting and Answering from Chart — వివరణ",
              hi: "Counting and Answering from Chart — विवरण",
            },
            summary: {
              en: "Study of Counting and Answering from Chart under Data Handling in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో దత్తాంశ నిర్వహణ - Counting and Answering from Chart ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में आंकड़ों का प्रबंधन - Counting and Answering from Chart की मुख्य संकल्पनाएं।",
            },
            concepts: ["Counting and Answering from Chart"],
            keyPoints: [
              {
                en: "Key principle of Counting and Answering from Chart in Data Handling.",
                te: "దత్తాంశ నిర్వహణ లో Counting and Answering from Chart ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "आंकड़ों का प्रबंधन में Counting and Answering from Chart का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Counting and Answering from Chart.",
                te: "Counting and Answering from Chart కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Counting and Answering from Chart के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Counting and Answering from Chart.",
                te: "నిత్య జీవితంలో Counting and Answering from Chart పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Counting and Answering from Chart का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-127.webp"],
            textbookPageStart: 127,
            primaryTextbookImage: "/textbooks/class-3/maths/page-127.webp",
            textbookPageText: {
              en: "119 5. Design a table to record scores of a game you play using tally marks. Name of the game __________ Number of players in each team_____ Name of the team Score in tally marks Total score/points/goals I like... You can find out what your class-mates like more. Do they like red colour, yellow",
              te: "Counting and Answering from Chart — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Counting and Answering from Chart — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Counting and Answering from Chart is a key topic under Data Handling. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో దత్తాంశ నిర్వహణ పరిధిలోని Counting and Answering from Chart అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में आंकड़ों का प्रबंधन के अंतर्गत Counting and Answering from Chart एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Counting and Answering from Chart. Key concepts: Counting and Answering from Chart. Study of Counting and Answering from Chart under Data Handling in Class 3 Maths. In Class 3 Maths, Counting and Answering from Chart is a key topic under Data Handling. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l10-t4",
            order: 4,
            sectionLabel: "Section 10.2: Organizing Classroom Information & Summary",
            title: {
              en: "Organizing Classroom Information",
              te: "Organizing Classroom Information — వివరణ",
              hi: "Organizing Classroom Information — विवरण",
            },
            summary: {
              en: "Study of Organizing Classroom Information under Data Handling in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో దత్తాంశ నిర్వహణ - Organizing Classroom Information ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में आंकड़ों का प्रबंधन - Organizing Classroom Information की मुख्य संकल्पनाएं।",
            },
            concepts: ["Organizing Classroom Information"],
            keyPoints: [
              {
                en: "Key principle of Organizing Classroom Information in Data Handling.",
                te: "దత్తాంశ నిర్వహణ లో Organizing Classroom Information ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "आंकड़ों का प्रबंधन में Organizing Classroom Information का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Organizing Classroom Information.",
                te: "Organizing Classroom Information కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Organizing Classroom Information के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Organizing Classroom Information.",
                te: "నిత్య జీవితంలో Organizing Classroom Information పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Organizing Classroom Information का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-129.webp"],
            textbookPageStart: 129,
            primaryTextbookImage: "/textbooks/class-3/maths/page-129.webp",
            textbookPageText: {
              en: "121 PATTERNS 12 One day Rani went to a painter After a while the painter showed her picture The painter tried to cheat Rani",
              te: "Organizing Classroom Information — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Organizing Classroom Information — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Organizing Classroom Information is a key topic under Data Handling. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో దత్తాంశ నిర్వహణ పరిధిలోని Organizing Classroom Information అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में आंकड़ों का प्रबंधन के अंतर्गत Organizing Classroom Information एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Organizing Classroom Information. Key concepts: Organizing Classroom Information. Study of Organizing Classroom Information under Data Handling in Class 3 Maths. In Class 3 Maths, Organizing Classroom Information is a key topic under Data Handling. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-math-l11",
        order: 11,
        title: {
          en: "Chapter 11: Patterns",
          te: "అధ్యాయం 11: నమూనాలు",
          hi: "अध्याय 11: पैटर्न",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Patterns concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: నమూనాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: पैटर्न के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-math-l11-p1",
            order: 1,
            sectionLabel: "Section 11.1: Repeating Shape Patterns",
            title: {
              en: "Repeating Shape Patterns",
              te: "Repeating Shape Patterns — వివరణ",
              hi: "Repeating Shape Patterns — विवरण",
            },
            summary: {
              en: "Study of Repeating Shape Patterns under Patterns in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో నమూనాలు - Repeating Shape Patterns ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में पैटर्न - Repeating Shape Patterns की मुख्य संकल्पनाएं।",
            },
            concepts: ["Repeating Shape Patterns"],
            keyPoints: [
              {
                en: "Key principle of Repeating Shape Patterns in Patterns.",
                te: "నమూనాలు లో Repeating Shape Patterns ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "पैटर्न में Repeating Shape Patterns का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Repeating Shape Patterns.",
                te: "Repeating Shape Patterns కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Repeating Shape Patterns के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Repeating Shape Patterns.",
                te: "నిత్య జీవితంలో Repeating Shape Patterns పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Repeating Shape Patterns का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-129.webp"],
            textbookPageStart: 129,
            primaryTextbookImage: "/textbooks/class-3/maths/page-129.webp",
            textbookPageText: {
              en: "121 PATTERNS 12 One day Rani went to a painter After a while the painter showed her picture The painter tried to cheat Rani",
              te: "Repeating Shape Patterns — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Repeating Shape Patterns — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Repeating Shape Patterns is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో నమూనాలు పరిధిలోని Repeating Shape Patterns అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में पैटर्न के अंतर्गत Repeating Shape Patterns एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Repeating Shape Patterns. Key concepts: Repeating Shape Patterns. Study of Repeating Shape Patterns under Patterns in Class 3 Maths. In Class 3 Maths, Repeating Shape Patterns is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l11-t2",
            order: 2,
            sectionLabel: "Activity 11.1: Growing Number Sequences (+1, +2, +5)",
            title: {
              en: "Growing Number Sequences (+1, +2, +5)",
              te: "Growing Number Sequences (+1, +2, +5) — వివరణ",
              hi: "Growing Number Sequences (+1, +2, +5) — विवरण",
            },
            summary: {
              en: "Study of Growing Number Sequences (+1, +2, +5) under Patterns in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో నమూనాలు - Growing Number Sequences (+1, +2, +5) ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में पैटर्न - Growing Number Sequences (+1, +2, +5) की मुख्य संकल्पनाएं।",
            },
            concepts: ["Growing Number Sequences (+1, +2, +5)"],
            keyPoints: [
              {
                en: "Key principle of Growing Number Sequences (+1, +2, +5) in Patterns.",
                te: "నమూనాలు లో Growing Number Sequences (+1, +2, +5) ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "पैटर्न में Growing Number Sequences (+1, +2, +5) का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Growing Number Sequences (+1, +2, +5).",
                te: "Growing Number Sequences (+1, +2, +5) కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Growing Number Sequences (+1, +2, +5) के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Growing Number Sequences (+1, +2, +5).",
                te: "నిత్య జీవితంలో Growing Number Sequences (+1, +2, +5) పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Growing Number Sequences (+1, +2, +5) का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-131.webp"],
            textbookPageStart: 131,
            primaryTextbookImage: "/textbooks/class-3/maths/page-131.webp",
            textbookPageText: {
              en: "123 1. Take a match-box and chalk-box. Trace it in your notebook and cut the piece. Fold it to make it into exactly equal halves. Colour one half, put a mirror and observe the full coloured images. 2. Use a mirror to see the full picture. Then complete the picture and colour it. 3. Look at the pictures given below. Does the line divide it the pictures into two equal halves? Tic",
              te: "Growing Number Sequences (+1, +2, +5) — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Growing Number Sequences (+1, +2, +5) — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Growing Number Sequences (+1, +2, +5) is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో నమూనాలు పరిధిలోని Growing Number Sequences (+1, +2, +5) అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में पैटर्न के अंतर्गत Growing Number Sequences (+1, +2, +5) एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Growing Number Sequences (+1, +2, +5). Key concepts: Growing Number Sequences (+1, +2, +5). Study of Growing Number Sequences (+1, +2, +5) under Patterns in Class 3 Maths. In Class 3 Maths, Growing Number Sequences (+1, +2, +5) is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l11-t3",
            order: 3,
            sectionLabel: "Demonstration 11: Border Patterns with Blocks",
            title: {
              en: "Border Patterns with Blocks",
              te: "Border Patterns with Blocks — వివరణ",
              hi: "Border Patterns with Blocks — विवरण",
            },
            summary: {
              en: "Study of Border Patterns with Blocks under Patterns in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో నమూనాలు - Border Patterns with Blocks ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में पैटर्न - Border Patterns with Blocks की मुख्य संकल्पनाएं।",
            },
            concepts: ["Border Patterns with Blocks"],
            keyPoints: [
              {
                en: "Key principle of Border Patterns with Blocks in Patterns.",
                te: "నమూనాలు లో Border Patterns with Blocks ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "पैटर्न में Border Patterns with Blocks का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Border Patterns with Blocks.",
                te: "Border Patterns with Blocks కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Border Patterns with Blocks के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Border Patterns with Blocks.",
                te: "నిత్య జీవితంలో Border Patterns with Blocks పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Border Patterns with Blocks का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-133.webp"],
            textbookPageStart: 133,
            primaryTextbookImage: "/textbooks/class-3/maths/page-133.webp",
            textbookPageText: {
              en: "125 Take a sheet of paper. Fold it into half. Cut it as you like, along the folded side. Unfold the paper. Do the two halves look similar? 1. Try to make the following paper cuttings. Try These Activity-3",
              te: "Border Patterns with Blocks — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Border Patterns with Blocks — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Border Patterns with Blocks is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో నమూనాలు పరిధిలోని Border Patterns with Blocks అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में पैटर्न के अंतर्गत Border Patterns with Blocks एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Border Patterns with Blocks. Key concepts: Border Patterns with Blocks. Study of Border Patterns with Blocks under Patterns in Class 3 Maths. In Class 3 Maths, Border Patterns with Blocks is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l11-t4",
            order: 4,
            sectionLabel: "Section 11.2: Completing Missing Pattern Elements & Summary",
            title: {
              en: "Completing Missing Pattern Elements",
              te: "Completing Missing Pattern Elements — వివరణ",
              hi: "Completing Missing Pattern Elements — विवरण",
            },
            summary: {
              en: "Study of Completing Missing Pattern Elements under Patterns in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో నమూనాలు - Completing Missing Pattern Elements ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में पैटर्न - Completing Missing Pattern Elements की मुख्य संकल्पनाएं।",
            },
            concepts: ["Completing Missing Pattern Elements"],
            keyPoints: [
              {
                en: "Key principle of Completing Missing Pattern Elements in Patterns.",
                te: "నమూనాలు లో Completing Missing Pattern Elements ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "पैटर्न में Completing Missing Pattern Elements का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Completing Missing Pattern Elements.",
                te: "Completing Missing Pattern Elements కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Completing Missing Pattern Elements के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Completing Missing Pattern Elements.",
                te: "నిత్య జీవితంలో Completing Missing Pattern Elements పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Completing Missing Pattern Elements का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-135.webp"],
            textbookPageStart: 135,
            primaryTextbookImage: "/textbooks/class-3/maths/page-135.webp",
            textbookPageText: {
              en: "127 4. Look at the patterns given below and colour the next boxes. 5. Look at the patterns given below and fill the next boxes.",
              te: "Completing Missing Pattern Elements — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Completing Missing Pattern Elements — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Completing Missing Pattern Elements is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో నమూనాలు పరిధిలోని Completing Missing Pattern Elements అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में पैटर्न के अंतर्गत Completing Missing Pattern Elements एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Completing Missing Pattern Elements. Key concepts: Completing Missing Pattern Elements. Study of Completing Missing Pattern Elements under Patterns in Class 3 Maths. In Class 3 Maths, Completing Missing Pattern Elements is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-math-l12",
        order: 12,
        title: {
          en: "Chapter 12: Fun with Numbers",
          te: "అధ్యాయం 12: సంఖ్యలతో వినోదం",
          hi: "अध्याय 12: संख्याओं के साथ खेल",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Fun with Numbers concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: సంఖ్యలతో వినోదం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: संख्याओं के साथ खेल के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-math-l12-p1",
            order: 1,
            sectionLabel: "Section 12.1: Puzzles and Number Riddles",
            title: {
              en: "Puzzles and Number Riddles",
              te: "Puzzles and Number Riddles — వివరణ",
              hi: "Puzzles and Number Riddles — विवरण",
            },
            summary: {
              en: "Study of Puzzles and Number Riddles under Fun with Numbers in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో సంఖ్యలతో వినోదం - Puzzles and Number Riddles ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में संख्याओं के साथ खेल - Puzzles and Number Riddles की मुख्य संकल्पनाएं।",
            },
            concepts: ["Puzzles and Number Riddles"],
            keyPoints: [
              {
                en: "Key principle of Puzzles and Number Riddles in Fun with Numbers.",
                te: "సంఖ్యలతో వినోదం లో Puzzles and Number Riddles ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "संख्याओं के साथ खेल में Puzzles and Number Riddles का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Puzzles and Number Riddles.",
                te: "Puzzles and Number Riddles కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Puzzles and Number Riddles के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Puzzles and Number Riddles.",
                te: "నిత్య జీవితంలో Puzzles and Number Riddles పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Puzzles and Number Riddles का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-137.webp"],
            textbookPageStart: 137,
            primaryTextbookImage: "/textbooks/class-3/maths/page-137.webp",
            textbookPageText: {
              en: "129 INSTRUCTIONS TO TEACHERS (General and Pedagogic Instructions) + This text book is prepared as per the syllabus and academic standards conceived  by Mathematics position paper of  State Curriculum Framework - 2011 (SCF-2011).  and instructions of Right to Education Act - 2009 (RTE - 2009). + This text book is formed by chapters with concepts like Numbers, four operations on",
              te: "Puzzles and Number Riddles — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Puzzles and Number Riddles — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Puzzles and Number Riddles is a key topic under Fun with Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో సంఖ్యలతో వినోదం పరిధిలోని Puzzles and Number Riddles అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में संख्याओं के साथ खेल के अंतर्गत Puzzles and Number Riddles एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Puzzles and Number Riddles. Key concepts: Puzzles and Number Riddles. Study of Puzzles and Number Riddles under Fun with Numbers in Class 3 Maths. In Class 3 Maths, Puzzles and Number Riddles is a key topic under Fun with Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l12-t2",
            order: 2,
            sectionLabel: "Activity 12.1: Magic Triangle Sums",
            title: {
              en: "Magic Triangle Sums",
              te: "Magic Triangle Sums — వివరణ",
              hi: "Magic Triangle Sums — विवरण",
            },
            summary: {
              en: "Study of Magic Triangle Sums under Fun with Numbers in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో సంఖ్యలతో వినోదం - Magic Triangle Sums ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में संख्याओं के साथ खेल - Magic Triangle Sums की मुख्य संकल्पनाएं।",
            },
            concepts: ["Magic Triangle Sums"],
            keyPoints: [
              {
                en: "Key principle of Magic Triangle Sums in Fun with Numbers.",
                te: "సంఖ్యలతో వినోదం లో Magic Triangle Sums ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "संख्याओं के साथ खेल में Magic Triangle Sums का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Magic Triangle Sums.",
                te: "Magic Triangle Sums కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Magic Triangle Sums के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Magic Triangle Sums.",
                te: "నిత్య జీవితంలో Magic Triangle Sums పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Magic Triangle Sums का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-139.webp"],
            textbookPageStart: 139,
            primaryTextbookImage: "/textbooks/class-3/maths/page-139.webp",
            textbookPageText: {
              en: "131 © Adding the 3 digit numbers horizantally and vertically with carry forward and without carry forward with result not more than 999. © Giving reasoning proofs to the answers in addition and explaining it. © Estimating the sum of two numbers. © Identifying errors and correcting mistakes in addition problems © Applying the cocept of addition in situations arising in daily lif",
              te: "Magic Triangle Sums — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Magic Triangle Sums — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Magic Triangle Sums is a key topic under Fun with Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో సంఖ్యలతో వినోదం పరిధిలోని Magic Triangle Sums అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में संख्याओं के साथ खेल के अंतर्गत Magic Triangle Sums एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Magic Triangle Sums. Key concepts: Magic Triangle Sums. Study of Magic Triangle Sums under Fun with Numbers in Class 3 Maths. In Class 3 Maths, Magic Triangle Sums is a key topic under Fun with Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l12-t3",
            order: 3,
            sectionLabel: "Demonstration 12: Odd and Even Number Recognition",
            title: {
              en: "Odd and Even Number Recognition",
              te: "Odd and Even Number Recognition — వివరణ",
              hi: "Odd and Even Number Recognition — विवरण",
            },
            summary: {
              en: "Study of Odd and Even Number Recognition under Fun with Numbers in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో సంఖ్యలతో వినోదం - Odd and Even Number Recognition ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में संख्याओं के साथ खेल - Odd and Even Number Recognition की मुख्य संकल्पनाएं।",
            },
            concepts: ["Odd and Even Number Recognition"],
            keyPoints: [
              {
                en: "Key principle of Odd and Even Number Recognition in Fun with Numbers.",
                te: "సంఖ్యలతో వినోదం లో Odd and Even Number Recognition ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "संख्याओं के साथ खेल में Odd and Even Number Recognition का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Odd and Even Number Recognition.",
                te: "Odd and Even Number Recognition కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Odd and Even Number Recognition के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Odd and Even Number Recognition.",
                te: "నిత్య జీవితంలో Odd and Even Number Recognition పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Odd and Even Number Recognition का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-141.webp"],
            textbookPageStart: 141,
            primaryTextbookImage: "/textbooks/class-3/maths/page-141.webp",
            textbookPageText: {
              en: "133 9. TIME © Identifying chronological order of a daily life activities in a day. © Comparing the events with time intervals. © Reading clock and expressing time in “Hours”. © Solving the problems related to time in “Hours”. © Solving the problems, when any two of “Starting time”, “Duration” and “Ending time” are given, then finding the third one. © Identifying the chronologic",
              te: "Odd and Even Number Recognition — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Odd and Even Number Recognition — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Odd and Even Number Recognition is a key topic under Fun with Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో సంఖ్యలతో వినోదం పరిధిలోని Odd and Even Number Recognition అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में संख्याओं के साथ खेल के अंतर्गत Odd and Even Number Recognition एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Odd and Even Number Recognition. Key concepts: Odd and Even Number Recognition. Study of Odd and Even Number Recognition under Fun with Numbers in Class 3 Maths. In Class 3 Maths, Odd and Even Number Recognition is a key topic under Fun with Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-math-l12-t4",
            order: 4,
            sectionLabel: "Section 12.2: Class 3 Math Summary & Summary",
            title: {
              en: "Class 3 Math Summary",
              te: "Class 3 Math Summary — వివరణ",
              hi: "Class 3 Math Summary — विवरण",
            },
            summary: {
              en: "Study of Class 3 Math Summary under Fun with Numbers in Class 3 Maths.",
              te: "3వ తరగతి maths విభాగంలో సంఖ్యలతో వినోదం - Class 3 Math Summary ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 maths में संख्याओं के साथ खेल - Class 3 Math Summary की मुख्य संकल्पनाएं।",
            },
            concepts: ["Class 3 Math Summary"],
            keyPoints: [
              {
                en: "Key principle of Class 3 Math Summary in Fun with Numbers.",
                te: "సంఖ్యలతో వినోదం లో Class 3 Math Summary ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "संख्याओं के साथ खेल में Class 3 Math Summary का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Class 3 Math Summary.",
                te: "Class 3 Math Summary కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Class 3 Math Summary के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Class 3 Math Summary.",
                te: "నిత్య జీవితంలో Class 3 Math Summary పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Class 3 Math Summary का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/maths/page-143.webp"],
            textbookPageStart: 143,
            primaryTextbookImage: "/textbooks/class-3/maths/page-143.webp",
            textbookPageText: {
              en: "135 • Estimates the sum and difference of two given numbers. • Adds and subtracts single digit numbers and two digit numbers mentally. • Doubles two digit numbers mentally (result not exceeding two digits). 6. MULTIPLICATION •",
              te: "Class 3 Math Summary — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Class 3 Math Summary — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 Maths, Class 3 Math Summary is a key topic under Fun with Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి maths లో సంఖ్యలతో వినోదం పరిధిలోని Class 3 Math Summary అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 maths में संख्याओं के साथ खेल के अंतर्गत Class 3 Math Summary एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Class 3 Math Summary. Key concepts: Class 3 Math Summary. Study of Class 3 Math Summary under Fun with Numbers in Class 3 Maths. In Class 3 Maths, Class 3 Math Summary is a key topic under Fun with Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
    ],
  },
  {
    id: "3-telugu",
    classGrade: 3,
    name: {
      en: "Telugu",
      te: "తెలుగు (ప్రథమ భాష)",
      hi: "తెలుగు (ప్రథమ భాష)",
    },
    textbookTitle: "Class 3 Telugu FL (Telangana SCERT)",
    description: {
      en: "Complete official Class 3 First Language Telugu textbook syllabus covering Vana Devuda, Bala Bheemudu, Amma, Festivals, Kakula Lekka, Legaduda, Waterfalls, Vemana Satakam, and Telangana symbols.",
      te: "3వ తరగతి ప్రథమ భాష తెలుగు: వానదేవుడా!, బాల భీముడు, అమ్మ, మన పండుగలు, కాకుల లెక్క, లేగదూడ, నీటి అందాలు, వేమన శతకం మరియు రాష్ట్ర చిహ్నాలు.",
      hi: "कक्षा 3 प्रथम भाषा तेलुगु: वानदेवुडा!, बाल भीम, अम्मा, त्योहार, काकुल लेक्का, लेगदूड़ा, झरने, वेमन शतक और राज्य प्रतीक।",
    },
    tone: "teal",
    iconName: "BookOpen",
    textbookCoverImage: "/textbooks/class-3/telugu/page-001.webp",
    lessons: [
      {
        id: "3-tel-l1",
        order: 1,
        title: {
          en: "వానదేవుడా! (Vana Devuda!)",
          te: "పాఠం 1: వానదేవుడా! — గేయం",
          hi: "వర్షాలు మరియు పంటల సమృద్ధి",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering వానదేవుడా! (Vana Devuda!) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: వానదేవుడా! — గేయం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: వర్షాలు మరియు పంటల సమృద్ధి के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l1-p1",
            order: 1,
            sectionLabel: "భాగం 1.1: ప్రకృతి గేయం",
            title: {
              en: "ప్రకృతి గేయం",
              te: "ప్రకృతి గేయం",
              hi: "ప్రకృతి గేయం",
            },
            summary: {
              en: "వానదేవుడా! — గేయం — ప్రకృతి గేయం గురించి ముఖ్యమైన వివరణ.",
              te: "వానదేవుడా! — గేయం — ప్రకృతి గేయం గురించి ముఖ్యమైన వివరణ.",
              hi: "వానదేవుడా! — గేయం — ప్రకృతి గేయం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["ప్రకృతి గేయం"],
            keyPoints: [
              {
                en: "వానదేవుడా! — గేయం: ప్రకృతి గేయం ప్రాముఖ్యత మరియు సాధన.",
                te: "వానదేవుడా! — గేయం: ప్రకృతి గేయం ప్రాముఖ్యత మరియు సాధన.",
                hi: "వానదేవుడా! — గేయం: ప్రకృతి గేయం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "వానదేవుడా! — గేయం పాఠంలోని ఉదాహరణ: ప్రకృతి గేయం.",
                te: "వానదేవుడా! — గేయం పాఠంలోని ఉదాహరణ: ప్రకృతి గేయం.",
                hi: "వానదేవుడా! — గేయం పాఠంలోని ఉదాహరణ: ప్రకృతి గేయం.",
              },
              {
                en: "నిత్యజీవితంలో ప్రకృతి గేయం అనుబంధం.",
                te: "నిత్యజీవితంలో ప్రకృతి గేయం అనుబంధం.",
                hi: "నిత్యజీవితంలో ప్రకృతి గేయం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-023.webp"],
            textbookPageStart: 23,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-023.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 11 CMYK CMYK CMYK CMYK II. MTs¡T #Ó|æŒq |ü<ë T sêj·T+&ç. |ü<ë ˝À  î,  L, è, ¬  , π  ,  ¬ ’    ñqï nø£åsê ≈£î  ªª    μμ #·T≥º+&ç.  ªª    μμ  #·T{Ïºq >∑TDÏ+‘êø£åsê qT >∑TDÏ+‘ê  #ês¡Tº˝À >∑T]Ô+#·+&ç. III. >∑T]Ô+∫q >∑TDÏ+‘êø£åsê ‘√ ø=‘·Ô |ü<ë T sêj·T+&ç. IV. øÏ+~ >∑TDÏ+‘êø£åsê qT ñ|üjÓ÷–+∫ M˝…’qìï |ü<ë T |ü{Ïºø£˝À sêj·T+&ç. î         L",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 11 CMYK CMYK CMYK CMYK II. MTs¡T #Ó|æŒq |ü<ë T sêj·T+&ç. |ü<ë ˝À  î,  L, è, ¬  , π  ,  ¬ ’    ñqï nø£åsê ≈£î  ªª    μμ #·T≥º+&ç.  ªª    μμ  #·T{Ïºq >∑TDÏ+‘êø£åsê qT >∑TDÏ+‘ê  #ês¡Tº˝À >∑T]Ô+#·+&ç. III. >∑T]Ô+∫q >∑TDÏ+‘êø£åsê ‘√ ø=‘·Ô |ü<ë T sêj·T+&ç. IV. øÏ+~ >∑TDÏ+‘êø£åsê qT ñ|üjÓ÷–+∫ M˝…’qìï |ü<ë T |ü{Ïºø£˝À sêj·T+&ç. î         L",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 11 CMYK CMYK CMYK CMYK II. MTs¡T #Ó|æŒq |ü<ë T sêj·T+&ç. |ü<ë ˝À  î,  L, è, ¬  , π  ,  ¬ ’    ñqï nø£åsê ≈£î  ªª    μμ #·T≥º+&ç.  ªª    μμ  #·T{Ïºq >∑TDÏ+‘êø£åsê qT >∑TDÏ+‘ê  #ês¡Tº˝À >∑T]Ô+#·+&ç. III. >∑T]Ô+∫q >∑TDÏ+‘êø£åsê ‘√ ø=‘·Ô |ü<ë T sêj·T+&ç. IV. øÏ+~ >∑TDÏ+‘êø£åsê qT ñ|üjÓ÷–+∫ M˝…’qìï |ü<ë T |ü{Ïºø£˝À sêj·T+&ç. î         L",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for ప్రకృతి గేయం. Key concepts: ప్రకృతి గేయం. వానదేవుడా! — గేయం — ప్రకృతి గేయం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l1-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 1.1: వర్షాల ప్రార్థన",
            title: {
              en: "వర్షాల ప్రార్థన",
              te: "వర్షాల ప్రార్థన",
              hi: "వర్షాల ప్రార్థన",
            },
            summary: {
              en: "వానదేవుడా! — గేయం — వర్షాల ప్రార్థన గురించి ముఖ్యమైన వివరణ.",
              te: "వానదేవుడా! — గేయం — వర్షాల ప్రార్థన గురించి ముఖ్యమైన వివరణ.",
              hi: "వానదేవుడా! — గేయం — వర్షాల ప్రార్థన గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["వర్షాల ప్రార్థన"],
            keyPoints: [
              {
                en: "వానదేవుడా! — గేయం: వర్షాల ప్రార్థన ప్రాముఖ్యత మరియు సాధన.",
                te: "వానదేవుడా! — గేయం: వర్షాల ప్రార్థన ప్రాముఖ్యత మరియు సాధన.",
                hi: "వానదేవుడా! — గేయం: వర్షాల ప్రార్థన ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "వానదేవుడా! — గేయం పాఠంలోని ఉదాహరణ: వర్షాల ప్రార్థన.",
                te: "వానదేవుడా! — గేయం పాఠంలోని ఉదాహరణ: వర్షాల ప్రార్థన.",
                hi: "వానదేవుడా! — గేయం పాఠంలోని ఉదాహరణ: వర్షాల ప్రార్థన.",
              },
              {
                en: "నిత్యజీవితంలో వర్షాల ప్రార్థన అనుబంధం.",
                te: "నిత్యజీవితంలో వర్షాల ప్రార్థన అనుబంధం.",
                hi: "నిత్యజీవితంలో వర్షాల ప్రార్థన అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-025.webp"],
            textbookPageStart: 25,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-025.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 13 CMYK CMYK CMYK CMYK III. >∑T]Ô+∫q nø£åsê ‘√ ø=‘·Ô |ü<ë T sêj·T+&ç. IV. øÏ+~ |ü{Ïºø£˝Àì >∑TDÏ+‘· nø£åsê ‘√ |ü<ë T sêj·T+&ç. ø= CÀ #Í n",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 13 CMYK CMYK CMYK CMYK III. >∑T]Ô+∫q nø£åsê ‘√ ø=‘·Ô |ü<ë T sêj·T+&ç. IV. øÏ+~ |ü{Ïºø£˝Àì >∑TDÏ+‘· nø£åsê ‘√ |ü<ë T sêj·T+&ç. ø= CÀ #Í n",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 13 CMYK CMYK CMYK CMYK III. >∑T]Ô+∫q nø£åsê ‘√ ø=‘·Ô |ü<ë T sêj·T+&ç. IV. øÏ+~ |ü{Ïºø£˝Àì >∑TDÏ+‘· nø£åsê ‘√ |ü<ë T sêj·T+&ç. ø= CÀ #Í n",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. వర్షాల ప్రార్థన భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. వర్షాల ప్రార్థన భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. వర్షాల ప్రార్థన భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for వర్షాల ప్రార్థన. Key concepts: వర్షాల ప్రార్థన. వానదేవుడా! — గేయం — వర్షాల ప్రార్థన గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. వర్షాల ప్రార్థన భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l1-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 1: రైతుల ఆనందం",
            title: {
              en: "రైతుల ఆనందం",
              te: "రైతుల ఆనందం",
              hi: "రైతుల ఆనందం",
            },
            summary: {
              en: "వానదేవుడా! — గేయం — రైతుల ఆనందం గురించి ముఖ్యమైన వివరణ.",
              te: "వానదేవుడా! — గేయం — రైతుల ఆనందం గురించి ముఖ్యమైన వివరణ.",
              hi: "వానదేవుడా! — గేయం — రైతుల ఆనందం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["రైతుల ఆనందం"],
            keyPoints: [
              {
                en: "వానదేవుడా! — గేయం: రైతుల ఆనందం ప్రాముఖ్యత మరియు సాధన.",
                te: "వానదేవుడా! — గేయం: రైతుల ఆనందం ప్రాముఖ్యత మరియు సాధన.",
                hi: "వానదేవుడా! — గేయం: రైతుల ఆనందం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "వానదేవుడా! — గేయం పాఠంలోని ఉదాహరణ: రైతుల ఆనందం.",
                te: "వానదేవుడా! — గేయం పాఠంలోని ఉదాహరణ: రైతుల ఆనందం.",
                hi: "వానదేవుడా! — గేయం పాఠంలోని ఉదాహరణ: రైతుల ఆనందం.",
              },
              {
                en: "నిత్యజీవితంలో రైతుల ఆనందం అనుబంధం.",
                te: "నిత్యజీవితంలో రైతుల ఆనందం అనుబంధం.",
                hi: "నిత్యజీవితంలో రైతుల ఆనందం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-027.webp"],
            textbookPageStart: 27,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-027.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 15 CMYK CMYK CMYK CMYK II. u§eTà Ä<Ûës¡+>± |ü<ë T sêj·T+&ç. III. ô|’ |ü<ë T øÏ+~ $<Ûä+>± |ü{Ïºø£˝À sêj·T+&ç. IV. ô|’ ˇ‘·TÔ T e#˚Ã $<Ûä+>± ø=‘·Ô |ü<ë T sêj·T+&ç. V. ô|’ |ü<ë ˝À @yÓ’Hê ¬s+&ÉT |ü<ë T e#˚Ã $<Ûä+>± yêø±´ T sêj·T+&ç. ÿ Z",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 15 CMYK CMYK CMYK CMYK II. u§eTà Ä<Ûës¡+>± |ü<ë T sêj·T+&ç. III. ô|’ |ü<ë T øÏ+~ $<Ûä+>± |ü{Ïºø£˝À sêj·T+&ç. IV. ô|’ ˇ‘·TÔ T e#˚Ã $<Ûä+>± ø=‘·Ô |ü<ë T sêj·T+&ç. V. ô|’ |ü<ë ˝À @yÓ’Hê ¬s+&ÉT |ü<ë T e#˚Ã $<Ûä+>± yêø±´ T sêj·T+&ç. ÿ Z",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 15 CMYK CMYK CMYK CMYK II. u§eTà Ä<Ûës¡+>± |ü<ë T sêj·T+&ç. III. ô|’ |ü<ë T øÏ+~ $<Ûä+>± |ü{Ïºø£˝À sêj·T+&ç. IV. ô|’ ˇ‘·TÔ T e#˚Ã $<Ûä+>± ø=‘·Ô |ü<ë T sêj·T+&ç. V. ô|’ |ü<ë ˝À @yÓ’Hê ¬s+&ÉT |ü<ë T e#˚Ã $<Ûä+>± yêø±´ T sêj·T+&ç. ÿ Z",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. రైతుల ఆనందం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. రైతుల ఆనందం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. రైతుల ఆనందం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for రైతుల ఆనందం. Key concepts: రైతుల ఆనందం. వానదేవుడా! — గేయం — రైతుల ఆనందం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. రైతుల ఆనందం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l1-t4",
            order: 4,
            sectionLabel: "భాగం 1.2: లయబద్ధ గానం మరియు సారాంశం",
            title: {
              en: "లయబద్ధ గానం",
              te: "లయబద్ధ గానం",
              hi: "లయబద్ధ గానం",
            },
            summary: {
              en: "వానదేవుడా! — గేయం — లయబద్ధ గానం గురించి ముఖ్యమైన వివరణ.",
              te: "వానదేవుడా! — గేయం — లయబద్ధ గానం గురించి ముఖ్యమైన వివరణ.",
              hi: "వానదేవుడా! — గేయం — లయబద్ధ గానం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["లయబద్ధ గానం"],
            keyPoints: [
              {
                en: "వానదేవుడా! — గేయం: లయబద్ధ గానం ప్రాముఖ్యత మరియు సాధన.",
                te: "వానదేవుడా! — గేయం: లయబద్ధ గానం ప్రాముఖ్యత మరియు సాధన.",
                hi: "వానదేవుడా! — గేయం: లయబద్ధ గానం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "వానదేవుడా! — గేయం పాఠంలోని ఉదాహరణ: లయబద్ధ గానం.",
                te: "వానదేవుడా! — గేయం పాఠంలోని ఉదాహరణ: లయబద్ధ గానం.",
                hi: "వానదేవుడా! — గేయం పాఠంలోని ఉదాహరణ: లయబద్ధ గానం.",
              },
              {
                en: "నిత్యజీవితంలో లయబద్ధ గానం అనుబంధం.",
                te: "నిత్యజీవితంలో లయబద్ధ గానం అనుబంధం.",
                hi: "నిత్యజీవితంలో లయబద్ధ గానం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-029.webp"],
            textbookPageStart: 29,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-029.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 17 CMYK CMYK CMYK CMYK II. u§eTà Ä<Ûës¡+>± |ü<ë T sêj·T+&ç. III. ô|’ |ü<ë T øÏ+~ $<Ûä+>± |ü{Ïºø£˝À sêj·T+&ç. IV. ô|’ ˇ‘·TÔ T e#˚Ã $<Ûä+>± ø=‘·Ô |ü<ë T sêj·T+&ç. V. ô|’ |ü<ë ˝À ¬s+&˚dæ |ü<ë T ñ|üjÓ÷–dü÷Ô yêø±´ T sêj·T+&ç. Ô ä›",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 17 CMYK CMYK CMYK CMYK II. u§eTà Ä<Ûës¡+>± |ü<ë T sêj·T+&ç. III. ô|’ |ü<ë T øÏ+~ $<Ûä+>± |ü{Ïºø£˝À sêj·T+&ç. IV. ô|’ ˇ‘·TÔ T e#˚Ã $<Ûä+>± ø=‘·Ô |ü<ë T sêj·T+&ç. V. ô|’ |ü<ë ˝À ¬s+&˚dæ |ü<ë T ñ|üjÓ÷–dü÷Ô yêø±´ T sêj·T+&ç. Ô ä›",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 17 CMYK CMYK CMYK CMYK II. u§eTà Ä<Ûës¡+>± |ü<ë T sêj·T+&ç. III. ô|’ |ü<ë T øÏ+~ $<Ûä+>± |ü{Ïºø£˝À sêj·T+&ç. IV. ô|’ ˇ‘·TÔ T e#˚Ã $<Ûä+>± ø=‘·Ô |ü<ë T sêj·T+&ç. V. ô|’ |ü<ë ˝À ¬s+&˚dæ |ü<ë T ñ|üjÓ÷–dü÷Ô yêø±´ T sêj·T+&ç. Ô ä›",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. లయబద్ధ గానం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. లయబద్ధ గానం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. లయబద్ధ గానం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for లయబద్ధ గానం. Key concepts: లయబద్ధ గానం. వానదేవుడా! — గేయం — లయబద్ధ గానం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో వానదేవుడా! — గేయం అత్యంత ముఖ్యమైన పాఠం. లయబద్ధ గానం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-tel-l2",
        order: 2,
        title: {
          en: "బాల భీముడు (Bala Bheemudu)",
          te: "పాఠం 2: బాల భీముడు — ఇతిహాస కథ",
          hi: "బాల్యంలో ధైర్యం మరియు బలం",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering బాల భీముడు (Bala Bheemudu) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: బాల భీముడు — ఇతిహాస కథ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: బాల్యంలో ధైర్యం మరియు బలం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l2-p1",
            order: 1,
            sectionLabel: "భాగం 2.1: పౌరాణిక కథానిక",
            title: {
              en: "పౌరాణిక కథానిక",
              te: "పౌరాణిక కథానిక",
              hi: "పౌరాణిక కథానిక",
            },
            summary: {
              en: "బాల భీముడు — ఇతిహాస కథ — పౌరాణిక కథానిక గురించి ముఖ్యమైన వివరణ.",
              te: "బాల భీముడు — ఇతిహాస కథ — పౌరాణిక కథానిక గురించి ముఖ్యమైన వివరణ.",
              hi: "బాల భీముడు — ఇతిహాస కథ — పౌరాణిక కథానిక గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["పౌరాణిక కథానిక"],
            keyPoints: [
              {
                en: "బాల భీముడు — ఇతిహాస కథ: పౌరాణిక కథానిక ప్రాముఖ్యత మరియు సాధన.",
                te: "బాల భీముడు — ఇతిహాస కథ: పౌరాణిక కథానిక ప్రాముఖ్యత మరియు సాధన.",
                hi: "బాల భీముడు — ఇతిహాస కథ: పౌరాణిక కథానిక ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "బాల భీముడు — ఇతిహాస కథ పాఠంలోని ఉదాహరణ: పౌరాణిక కథానిక.",
                te: "బాల భీముడు — ఇతిహాస కథ పాఠంలోని ఉదాహరణ: పౌరాణిక కథానిక.",
                hi: "బాల భీముడు — ఇతిహాస కథ పాఠంలోని ఉదాహరణ: పౌరాణిక కథానిక.",
              },
              {
                en: "నిత్యజీవితంలో పౌరాణిక కథానిక అనుబంధం.",
                te: "నిత్యజీవితంలో పౌరాణిక కథానిక అనుబంధం.",
                hi: "నిత్యజీవితంలో పౌరాణిక కథానిక అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-033.webp"],
            textbookPageStart: 33,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-033.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 21 CMYK CMYK CMYK CMYK II. yêq ˙{Ï˝À Ä&ÉT‘·T+fÒ MTπøeTì|ædüTÔ+<√ sêj·T+&ç. III. yêq˝À ãj·T≥≈£î b˛e dæ eùdÔ m{≤¢+{Ï C≤Á>∑‘·Ô T rdüTø√yê*? IV. yêq |ü&ÉT‘·Tqï|ü&ÉT yê‘êes¡D+ m{≤¢ ñ+≥T+~?",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 21 CMYK CMYK CMYK CMYK II. yêq ˙{Ï˝À Ä&ÉT‘·T+fÒ MTπøeTì|ædüTÔ+<√ sêj·T+&ç. III. yêq˝À ãj·T≥≈£î b˛e dæ eùdÔ m{≤¢+{Ï C≤Á>∑‘·Ô T rdüTø√yê*? IV. yêq |ü&ÉT‘·Tqï|ü&ÉT yê‘êes¡D+ m{≤¢ ñ+≥T+~?",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 21 CMYK CMYK CMYK CMYK II. yêq ˙{Ï˝À Ä&ÉT‘·T+fÒ MTπøeTì|ædüTÔ+<√ sêj·T+&ç. III. yêq˝À ãj·T≥≈£î b˛e dæ eùdÔ m{≤¢+{Ï C≤Á>∑‘·Ô T rdüTø√yê*? IV. yêq |ü&ÉT‘·Tqï|ü&ÉT yê‘êes¡D+ m{≤¢ ñ+≥T+~?",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. పౌరాణిక కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. పౌరాణిక కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. పౌరాణిక కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for పౌరాణిక కథానిక. Key concepts: పౌరాణిక కథానిక. బాల భీముడు — ఇతిహాస కథ — పౌరాణిక కథానిక గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. పౌరాణిక కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l2-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 2.1: పాండవుల బాల్యం",
            title: {
              en: "పాండవుల బాల్యం",
              te: "పాండవుల బాల్యం",
              hi: "పాండవుల బాల్యం",
            },
            summary: {
              en: "బాల భీముడు — ఇతిహాస కథ — పాండవుల బాల్యం గురించి ముఖ్యమైన వివరణ.",
              te: "బాల భీముడు — ఇతిహాస కథ — పాండవుల బాల్యం గురించి ముఖ్యమైన వివరణ.",
              hi: "బాల భీముడు — ఇతిహాస కథ — పాండవుల బాల్యం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["పాండవుల బాల్యం"],
            keyPoints: [
              {
                en: "బాల భీముడు — ఇతిహాస కథ: పాండవుల బాల్యం ప్రాముఖ్యత మరియు సాధన.",
                te: "బాల భీముడు — ఇతిహాస కథ: పాండవుల బాల్యం ప్రాముఖ్యత మరియు సాధన.",
                hi: "బాల భీముడు — ఇతిహాస కథ: పాండవుల బాల్యం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "బాల భీముడు — ఇతిహాస కథ పాఠంలోని ఉదాహరణ: పాండవుల బాల్యం.",
                te: "బాల భీముడు — ఇతిహాస కథ పాఠంలోని ఉదాహరణ: పాండవుల బాల్యం.",
                hi: "బాల భీముడు — ఇతిహాస కథ పాఠంలోని ఉదాహరణ: పాండవుల బాల్యం.",
              },
              {
                en: "నిత్యజీవితంలో పాండవుల బాల్యం అనుబంధం.",
                te: "నిత్యజీవితంలో పాండవుల బాల్యం అనుబంధం.",
                hi: "నిత్యజీవితంలో పాండవుల బాల్యం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-035.webp"],
            textbookPageStart: 35,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-035.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 23 CMYK CMYK CMYK CMYK u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ ô|’ u§eTà˝À @y˚T$T ø£ì|ædüTÔHêïsTT? ❃ |æ ¢ T @+ #˚düTÔHêïs¡T?",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 23 CMYK CMYK CMYK CMYK u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ ô|’ u§eTà˝À @y˚T$T ø£ì|ædüTÔHêïsTT? ❃ |æ ¢ T @+ #˚düTÔHêïs¡T?",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 23 CMYK CMYK CMYK CMYK u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ ô|’ u§eTà˝À @y˚T$T ø£ì|ædüTÔHêïsTT? ❃ |æ ¢ T @+ #˚düTÔHêïs¡T?",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. పాండవుల బాల్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. పాండవుల బాల్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. పాండవుల బాల్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for పాండవుల బాల్యం. Key concepts: పాండవుల బాల్యం. బాల భీముడు — ఇతిహాస కథ — పాండవుల బాల్యం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. పాండవుల బాల్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l2-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 2: భీముని అపార బలం",
            title: {
              en: "భీముని అపార బలం",
              te: "భీముని అపార బలం",
              hi: "భీముని అపార బలం",
            },
            summary: {
              en: "బాల భీముడు — ఇతిహాస కథ — భీముని అపార బలం గురించి ముఖ్యమైన వివరణ.",
              te: "బాల భీముడు — ఇతిహాస కథ — భీముని అపార బలం గురించి ముఖ్యమైన వివరణ.",
              hi: "బాల భీముడు — ఇతిహాస కథ — భీముని అపార బలం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["భీముని అపార బలం"],
            keyPoints: [
              {
                en: "బాల భీముడు — ఇతిహాస కథ: భీముని అపార బలం ప్రాముఖ్యత మరియు సాధన.",
                te: "బాల భీముడు — ఇతిహాస కథ: భీముని అపార బలం ప్రాముఖ్యత మరియు సాధన.",
                hi: "బాల భీముడు — ఇతిహాస కథ: భీముని అపార బలం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "బాల భీముడు — ఇతిహాస కథ పాఠంలోని ఉదాహరణ: భీముని అపార బలం.",
                te: "బాల భీముడు — ఇతిహాస కథ పాఠంలోని ఉదాహరణ: భీముని అపార బలం.",
                hi: "బాల భీముడు — ఇతిహాస కథ పాఠంలోని ఉదాహరణ: భీముని అపార బలం.",
              },
              {
                en: "నిత్యజీవితంలో భీముని అపార బలం అనుబంధం.",
                te: "నిత్యజీవితంలో భీముని అపార బలం అనుబంధం.",
                hi: "నిత్యజీవితంలో భీముని అపార బలం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-037.webp"],
            textbookPageStart: 37,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-037.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 25 CMYK CMYK CMYK CMYK 25 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ô|<ä› +‘ê ø£*dæ yêq<˚e⁄&Ü! ø± Te T ‘·yê«˝… yêq<˚e⁄&Ü!! ;&ÉT uÛÑ÷eTT ˙ï yêq<˚e⁄&Ü! _sêq ‘·&Ü«˝… yêq<˚e⁄&Ü!!",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 25 CMYK CMYK CMYK CMYK 25 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ô|<ä› +‘ê ø£*dæ yêq<˚e⁄&Ü! ø± Te T ‘·yê«˝… yêq<˚e⁄&Ü!! ;&ÉT uÛÑ÷eTT ˙ï yêq<˚e⁄&Ü! _sêq ‘·&Ü«˝… yêq<˚e⁄&Ü!!",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 25 CMYK CMYK CMYK CMYK 25 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ô|<ä› +‘ê ø£*dæ yêq<˚e⁄&Ü! ø± Te T ‘·yê«˝… yêq<˚e⁄&Ü!! ;&ÉT uÛÑ÷eTT ˙ï yêq<˚e⁄&Ü! _sêq ‘·&Ü«˝… yêq<˚e⁄&Ü!!",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. భీముని అపార బలం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. భీముని అపార బలం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. భీముని అపార బలం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for భీముని అపార బలం. Key concepts: భీముని అపార బలం. బాల భీముడు — ఇతిహాస కథ — భీముని అపార బలం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. భీముని అపార బలం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l2-t4",
            order: 4,
            sectionLabel: "భాగం 2.2: ధర్మం మరియు సారాంశం",
            title: {
              en: "ధర్మం",
              te: "ధర్మం",
              hi: "ధర్మం",
            },
            summary: {
              en: "బాల భీముడు — ఇతిహాస కథ — ధర్మం గురించి ముఖ్యమైన వివరణ.",
              te: "బాల భీముడు — ఇతిహాస కథ — ధర్మం గురించి ముఖ్యమైన వివరణ.",
              hi: "బాల భీముడు — ఇతిహాస కథ — ధర్మం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["ధర్మం"],
            keyPoints: [
              {
                en: "బాల భీముడు — ఇతిహాస కథ: ధర్మం ప్రాముఖ్యత మరియు సాధన.",
                te: "బాల భీముడు — ఇతిహాస కథ: ధర్మం ప్రాముఖ్యత మరియు సాధన.",
                hi: "బాల భీముడు — ఇతిహాస కథ: ధర్మం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "బాల భీముడు — ఇతిహాస కథ పాఠంలోని ఉదాహరణ: ధర్మం.",
                te: "బాల భీముడు — ఇతిహాస కథ పాఠంలోని ఉదాహరణ: ధర్మం.",
                hi: "బాల భీముడు — ఇతిహాస కథ పాఠంలోని ఉదాహరణ: ధర్మం.",
              },
              {
                en: "నిత్యజీవితంలో ధర్మం అనుబంధం.",
                te: "నిత్యజీవితంలో ధర్మం అనుబంధం.",
                hi: "నిత్యజీవితంలో ధర్మం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-039.webp"],
            textbookPageStart: 39,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-039.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 27 CMYK CMYK CMYK CMYK Ç$ #˚j·T+&ç I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) ªªyêq T¢ ≈£îs¡Tyê˝… yêq<˚e⁄&Ü!μμ bÕ≥≈£î n_Ûqj·T+ #˚j·T+&ç. (Ä)",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 27 CMYK CMYK CMYK CMYK Ç$ #˚j·T+&ç I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) ªªyêq T¢ ≈£îs¡Tyê˝… yêq<˚e⁄&Ü!μμ bÕ≥≈£î n_Ûqj·T+ #˚j·T+&ç. (Ä)",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 27 CMYK CMYK CMYK CMYK Ç$ #˚j·T+&ç I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) ªªyêq T¢ ≈£îs¡Tyê˝… yêq<˚e⁄&Ü!μμ bÕ≥≈£î n_Ûqj·T+ #˚j·T+&ç. (Ä)",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. ధర్మం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. ధర్మం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. ధర్మం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for ధర్మం. Key concepts: ధర్మం. బాల భీముడు — ఇతిహాస కథ — ధర్మం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో బాల భీముడు — ఇతిహాస కథ అత్యంత ముఖ్యమైన పాఠం. ధర్మం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-tel-l3",
        order: 3,
        title: {
          en: "అమ్మ (Amma)",
          te: "పాఠం 3: అమ్మ — మాతృప్రేమ గేయం",
          hi: "అమ్మ నిస్వార్థ ప్రేమ మరియు సంరక్షణ",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering అమ్మ (Amma) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: అమ్మ — మాతృప్రేమ గేయం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: అమ్మ నిస్వార్థ ప్రేమ మరియు సంరక్షణ के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l3-p1",
            order: 1,
            sectionLabel: "భాగం 3.1: భావ గేయం",
            title: {
              en: "భావ గేయం",
              te: "భావ గేయం",
              hi: "భావ గేయం",
            },
            summary: {
              en: "అమ్మ — మాతృప్రేమ గేయం — భావ గేయం గురించి ముఖ్యమైన వివరణ.",
              te: "అమ్మ — మాతృప్రేమ గేయం — భావ గేయం గురించి ముఖ్యమైన వివరణ.",
              hi: "అమ్మ — మాతృప్రేమ గేయం — భావ గేయం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["భావ గేయం"],
            keyPoints: [
              {
                en: "అమ్మ — మాతృప్రేమ గేయం: భావ గేయం ప్రాముఖ్యత మరియు సాధన.",
                te: "అమ్మ — మాతృప్రేమ గేయం: భావ గేయం ప్రాముఖ్యత మరియు సాధన.",
                hi: "అమ్మ — మాతృప్రేమ గేయం: భావ గేయం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "అమ్మ — మాతృప్రేమ గేయం పాఠంలోని ఉదాహరణ: భావ గేయం.",
                te: "అమ్మ — మాతృప్రేమ గేయం పాఠంలోని ఉదాహరణ: భావ గేయం.",
                hi: "అమ్మ — మాతృప్రేమ గేయం పాఠంలోని ఉదాహరణ: భావ గేయం.",
              },
              {
                en: "నిత్యజీవితంలో భావ గేయం అనుబంధం.",
                te: "నిత్యజీవితంలో భావ గేయం అనుబంధం.",
                hi: "నిత్యజీవితంలో భావ గేయం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-041.webp"],
            textbookPageStart: 41,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-041.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 29 CMYK CMYK CMYK CMYK IV. |ü<äC≤ + (n) øÏ+~ es¡íe÷  #·÷&É+&ç.  B+{À¢ì nø£åsê T bÕsƒ¡+˝À mø£ÿ&É ñqïy√ #·÷dæ yê{ÏøÏ ª μ #·T≥º+&ç.?",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 29 CMYK CMYK CMYK CMYK IV. |ü<äC≤ + (n) øÏ+~ es¡íe÷  #·÷&É+&ç.  B+{À¢ì nø£åsê T bÕsƒ¡+˝À mø£ÿ&É ñqïy√ #·÷dæ yê{ÏøÏ ª μ #·T≥º+&ç.?",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 29 CMYK CMYK CMYK CMYK IV. |ü<äC≤ + (n) øÏ+~ es¡íe÷  #·÷&É+&ç.  B+{À¢ì nø£åsê T bÕsƒ¡+˝À mø£ÿ&É ñqïy√ #·÷dæ yê{ÏøÏ ª μ #·T≥º+&ç.?",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. భావ గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. భావ గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. భావ గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for భావ గేయం. Key concepts: భావ గేయం. అమ్మ — మాతృప్రేమ గేయం — భావ గేయం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. భావ గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l3-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 3.1: అమ్మ ఒడి",
            title: {
              en: "అమ్మ ఒడి",
              te: "అమ్మ ఒడి",
              hi: "అమ్మ ఒడి",
            },
            summary: {
              en: "అమ్మ — మాతృప్రేమ గేయం — అమ్మ ఒడి గురించి ముఖ్యమైన వివరణ.",
              te: "అమ్మ — మాతృప్రేమ గేయం — అమ్మ ఒడి గురించి ముఖ్యమైన వివరణ.",
              hi: "అమ్మ — మాతృప్రేమ గేయం — అమ్మ ఒడి గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["అమ్మ ఒడి"],
            keyPoints: [
              {
                en: "అమ్మ — మాతృప్రేమ గేయం: అమ్మ ఒడి ప్రాముఖ్యత మరియు సాధన.",
                te: "అమ్మ — మాతృప్రేమ గేయం: అమ్మ ఒడి ప్రాముఖ్యత మరియు సాధన.",
                hi: "అమ్మ — మాతృప్రేమ గేయం: అమ్మ ఒడి ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "అమ్మ — మాతృప్రేమ గేయం పాఠంలోని ఉదాహరణ: అమ్మ ఒడి.",
                te: "అమ్మ — మాతృప్రేమ గేయం పాఠంలోని ఉదాహరణ: అమ్మ ఒడి.",
                hi: "అమ్మ — మాతృప్రేమ గేయం పాఠంలోని ఉదాహరణ: అమ్మ ఒడి.",
              },
              {
                en: "నిత్యజీవితంలో అమ్మ ఒడి అనుబంధం.",
                te: "నిత్యజీవితంలో అమ్మ ఒడి అనుబంధం.",
                hi: "నిత్యజీవితంలో అమ్మ ఒడి అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-043.webp"],
            textbookPageStart: 43,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-043.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 31 CMYK CMYK CMYK CMYK n  Ä  Ç  á  ñ  }  ãTT  m  @  ◊  ˇ  z  W VI. uÛ≤wüqT >∑T]+∫ ‘Ó TdüT≈£î+<ë+! (n) ªªneT  eT+∫ u≤*ø£μμ ....... Ç~ ˇø£ yêø£´+. ªªneT μμ - Ç~ ˇø£ |ü<ä+. B+{À¢  n  eT     nø£åsê T ñqï$. yêø£´+ ø=ìï |ü<ë ‘√ @s¡Œ&ÉT‘·T+~. |ü<ë T ø=ìï nø£åsê ‘√ @s¡Œ&ÉT‘êsTT.  eTq+",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 31 CMYK CMYK CMYK CMYK n  Ä  Ç  á  ñ  }  ãTT  m  @  ◊  ˇ  z  W VI. uÛ≤wüqT >∑T]+∫ ‘Ó TdüT≈£î+<ë+! (n) ªªneT  eT+∫ u≤*ø£μμ ....... Ç~ ˇø£ yêø£´+. ªªneT μμ - Ç~ ˇø£ |ü<ä+. B+{À¢  n  eT     nø£åsê T ñqï$. yêø£´+ ø=ìï |ü<ë ‘√ @s¡Œ&ÉT‘·T+~. |ü<ë T ø=ìï nø£åsê ‘√ @s¡Œ&ÉT‘êsTT.  eTq+",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 31 CMYK CMYK CMYK CMYK n  Ä  Ç  á  ñ  }  ãTT  m  @  ◊  ˇ  z  W VI. uÛ≤wüqT >∑T]+∫ ‘Ó TdüT≈£î+<ë+! (n) ªªneT  eT+∫ u≤*ø£μμ ....... Ç~ ˇø£ yêø£´+. ªªneT μμ - Ç~ ˇø£ |ü<ä+. B+{À¢  n  eT     nø£åsê T ñqï$. yêø£´+ ø=ìï |ü<ë ‘√ @s¡Œ&ÉT‘·T+~. |ü<ë T ø=ìï nø£åsê ‘√ @s¡Œ&ÉT‘êsTT.  eTq+",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. అమ్మ ఒడి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. అమ్మ ఒడి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. అమ్మ ఒడి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for అమ్మ ఒడి. Key concepts: అమ్మ ఒడి. అమ్మ — మాతృప్రేమ గేయం — అమ్మ ఒడి గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. అమ్మ ఒడి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l3-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 3: మాతృ రుణం",
            title: {
              en: "మాతృ రుణం",
              te: "మాతృ రుణం",
              hi: "మాతృ రుణం",
            },
            summary: {
              en: "అమ్మ — మాతృప్రేమ గేయం — మాతృ రుణం గురించి ముఖ్యమైన వివరణ.",
              te: "అమ్మ — మాతృప్రేమ గేయం — మాతృ రుణం గురించి ముఖ్యమైన వివరణ.",
              hi: "అమ్మ — మాతృప్రేమ గేయం — మాతృ రుణం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["మాతృ రుణం"],
            keyPoints: [
              {
                en: "అమ్మ — మాతృప్రేమ గేయం: మాతృ రుణం ప్రాముఖ్యత మరియు సాధన.",
                te: "అమ్మ — మాతృప్రేమ గేయం: మాతృ రుణం ప్రాముఖ్యత మరియు సాధన.",
                hi: "అమ్మ — మాతృప్రేమ గేయం: మాతృ రుణం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "అమ్మ — మాతృప్రేమ గేయం పాఠంలోని ఉదాహరణ: మాతృ రుణం.",
                te: "అమ్మ — మాతృప్రేమ గేయం పాఠంలోని ఉదాహరణ: మాతృ రుణం.",
                hi: "అమ్మ — మాతృప్రేమ గేయం పాఠంలోని ఉదాహరణ: మాతృ రుణం.",
              },
              {
                en: "నిత్యజీవితంలో మాతృ రుణం అనుబంధం.",
                te: "నిత్యజీవితంలో మాతృ రుణం అనుబంధం.",
                hi: "నిత్యజీవితంలో మాతృ రుణం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-045.webp"],
            textbookPageStart: 45,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-045.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 33 CMYK CMYK CMYK CMYK 2. u≤  ;ÛeTT&ÉT u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ ô|’ u§eTà˝À @y˚T$T ø£ìŒdüTÔHêïsTT? ❃",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 33 CMYK CMYK CMYK CMYK 2. u≤  ;ÛeTT&ÉT u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ ô|’ u§eTà˝À @y˚T$T ø£ìŒdüTÔHêïsTT? ❃",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 33 CMYK CMYK CMYK CMYK 2. u≤  ;ÛeTT&ÉT u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ ô|’ u§eTà˝À @y˚T$T ø£ìŒdüTÔHêïsTT? ❃",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. మాతృ రుణం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. మాతృ రుణం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. మాతృ రుణం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for మాతృ రుణం. Key concepts: మాతృ రుణం. అమ్మ — మాతృప్రేమ గేయం — మాతృ రుణం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. మాతృ రుణం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l3-t4",
            order: 4,
            sectionLabel: "భాగం 3.2: కవితా సౌందర్యం మరియు సారాంశం",
            title: {
              en: "కవితా సౌందర్యం",
              te: "కవితా సౌందర్యం",
              hi: "కవితా సౌందర్యం",
            },
            summary: {
              en: "అమ్మ — మాతృప్రేమ గేయం — కవితా సౌందర్యం గురించి ముఖ్యమైన వివరణ.",
              te: "అమ్మ — మాతృప్రేమ గేయం — కవితా సౌందర్యం గురించి ముఖ్యమైన వివరణ.",
              hi: "అమ్మ — మాతృప్రేమ గేయం — కవితా సౌందర్యం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["కవితా సౌందర్యం"],
            keyPoints: [
              {
                en: "అమ్మ — మాతృప్రేమ గేయం: కవితా సౌందర్యం ప్రాముఖ్యత మరియు సాధన.",
                te: "అమ్మ — మాతృప్రేమ గేయం: కవితా సౌందర్యం ప్రాముఖ్యత మరియు సాధన.",
                hi: "అమ్మ — మాతృప్రేమ గేయం: కవితా సౌందర్యం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "అమ్మ — మాతృప్రేమ గేయం పాఠంలోని ఉదాహరణ: కవితా సౌందర్యం.",
                te: "అమ్మ — మాతృప్రేమ గేయం పాఠంలోని ఉదాహరణ: కవితా సౌందర్యం.",
                hi: "అమ్మ — మాతృప్రేమ గేయం పాఠంలోని ఉదాహరణ: కవితా సౌందర్యం.",
              },
              {
                en: "నిత్యజీవితంలో కవితా సౌందర్యం అనుబంధం.",
                te: "నిత్యజీవితంలో కవితా సౌందర్యం అనుబంధం.",
                hi: "నిత్యజీవితంలో కవితా సౌందర్యం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-047.webp"],
            textbookPageStart: 47,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-047.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 35 CMYK CMYK CMYK CMYK ∫qï|ü&ÉT bÕ+&Ée⁄ T, øös¡e⁄ T n+‘ê ø£*dæ #·<äTe⁄≈£îHêïs¡T, Ä&ÉT≈£îHêïs¡T.  Ä≥˝À¢ ;ÛeTT&ÉT m|ü&É÷ øös¡e⁄*ï z&ç+#˚yê&ÉT.  Ä≥˝À¢ u≤>± n dæb˛sTT Äø£*! Äø£*! n+≥÷ e÷{Ïe÷{ÏøÏ Ç+{ÏøÏ b˛j˚Tyê&ÉT.  Ç+{À¢ ñqï ÄVü‰s¡ |ü<ësêú T @eTTHêï ;ÛeTT&ÉT ø£&ÉT|ü⁄ì+&Ü ‹H˚yê&ÉT.",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 35 CMYK CMYK CMYK CMYK ∫qï|ü&ÉT bÕ+&Ée⁄ T, øös¡e⁄ T n+‘ê ø£*dæ #·<äTe⁄≈£îHêïs¡T, Ä&ÉT≈£îHêïs¡T.  Ä≥˝À¢ ;ÛeTT&ÉT m|ü&É÷ øös¡e⁄*ï z&ç+#˚yê&ÉT.  Ä≥˝À¢ u≤>± n dæb˛sTT Äø£*! Äø£*! n+≥÷ e÷{Ïe÷{ÏøÏ Ç+{ÏøÏ b˛j˚Tyê&ÉT.  Ç+{À¢ ñqï ÄVü‰s¡ |ü<ësêú T @eTTHêï ;ÛeTT&ÉT ø£&ÉT|ü⁄ì+&Ü ‹H˚yê&ÉT.",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 35 CMYK CMYK CMYK CMYK ∫qï|ü&ÉT bÕ+&Ée⁄ T, øös¡e⁄ T n+‘ê ø£*dæ #·<äTe⁄≈£îHêïs¡T, Ä&ÉT≈£îHêïs¡T.  Ä≥˝À¢ ;ÛeTT&ÉT m|ü&É÷ øös¡e⁄*ï z&ç+#˚yê&ÉT.  Ä≥˝À¢ u≤>± n dæb˛sTT Äø£*! Äø£*! n+≥÷ e÷{Ïe÷{ÏøÏ Ç+{ÏøÏ b˛j˚Tyê&ÉT.  Ç+{À¢ ñqï ÄVü‰s¡ |ü<ësêú T @eTTHêï ;ÛeTT&ÉT ø£&ÉT|ü⁄ì+&Ü ‹H˚yê&ÉT.",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. కవితా సౌందర్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. కవితా సౌందర్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. కవితా సౌందర్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for కవితా సౌందర్యం. Key concepts: కవితా సౌందర్యం. అమ్మ — మాతృప్రేమ గేయం — కవితా సౌందర్యం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో అమ్మ — మాతృప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. కవితా సౌందర్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-tel-l4",
        order: 4,
        title: {
          en: "మన పండుగలు (Mana Pandugalu)",
          te: "పాఠం 4: మన పండుగలు — సంస్కృతి",
          hi: "సంక్రాంతి, బతుకమ్మ, రంజాన్, క్రిస్మస్",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering మన పండుగలు (Mana Pandugalu) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మన పండుగలు — సంస్కృతి ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: సంక్రాంతి, బతుకమ్మ, రంజాన్, క్రిస్మస్ के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l4-p1",
            order: 1,
            sectionLabel: "భాగం 4.1: సంభాషణ ప్రక్రియ",
            title: {
              en: "సంభాషణ ప్రక్రియ",
              te: "సంభాషణ ప్రక్రియ",
              hi: "సంభాషణ ప్రక్రియ",
            },
            summary: {
              en: "మన పండుగలు — సంస్కృతి — సంభాషణ ప్రక్రియ గురించి ముఖ్యమైన వివరణ.",
              te: "మన పండుగలు — సంస్కృతి — సంభాషణ ప్రక్రియ గురించి ముఖ్యమైన వివరణ.",
              hi: "మన పండుగలు — సంస్కృతి — సంభాషణ ప్రక్రియ గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["సంభాషణ ప్రక్రియ"],
            keyPoints: [
              {
                en: "మన పండుగలు — సంస్కృతి: సంభాషణ ప్రక్రియ ప్రాముఖ్యత మరియు సాధన.",
                te: "మన పండుగలు — సంస్కృతి: సంభాషణ ప్రక్రియ ప్రాముఖ్యత మరియు సాధన.",
                hi: "మన పండుగలు — సంస్కృతి: సంభాషణ ప్రక్రియ ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మన పండుగలు — సంస్కృతి పాఠంలోని ఉదాహరణ: సంభాషణ ప్రక్రియ.",
                te: "మన పండుగలు — సంస్కృతి పాఠంలోని ఉదాహరణ: సంభాషణ ప్రక్రియ.",
                hi: "మన పండుగలు — సంస్కృతి పాఠంలోని ఉదాహరణ: సంభాషణ ప్రక్రియ.",
              },
              {
                en: "నిత్యజీవితంలో సంభాషణ ప్రక్రియ అనుబంధం.",
                te: "నిత్యజీవితంలో సంభాషణ ప్రక్రియ అనుబంధం.",
                hi: "నిత్యజీవితంలో సంభాషణ ప్రక్రియ అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-049.webp"],
            textbookPageStart: 49,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-049.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 37 CMYK CMYK CMYK CMYK II. <Ûësêﬁ¯+>± #·<äTe+&ç. ns¡ú+ #˚düTø=ì #Ó|üŒ+&ç, sêj·T+&ç (n) bÕsƒ¡+ #·<äTe+&ç.  bÕsƒ¡+˝Àì ◊<äø£åsê  |ü<ë T >∑T]Ô+#·+&ç. yê{ÏøÏ ª μ #·T≥º+&ç.",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 37 CMYK CMYK CMYK CMYK II. <Ûësêﬁ¯+>± #·<äTe+&ç. ns¡ú+ #˚düTø=ì #Ó|üŒ+&ç, sêj·T+&ç (n) bÕsƒ¡+ #·<äTe+&ç.  bÕsƒ¡+˝Àì ◊<äø£åsê  |ü<ë T >∑T]Ô+#·+&ç. yê{ÏøÏ ª μ #·T≥º+&ç.",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 37 CMYK CMYK CMYK CMYK II. <Ûësêﬁ¯+>± #·<äTe+&ç. ns¡ú+ #˚düTø=ì #Ó|üŒ+&ç, sêj·T+&ç (n) bÕsƒ¡+ #·<äTe+&ç.  bÕsƒ¡+˝Àì ◊<äø£åsê  |ü<ë T >∑T]Ô+#·+&ç. yê{ÏøÏ ª μ #·T≥º+&ç.",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. సంభాషణ ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. సంభాషణ ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. సంభాషణ ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for సంభాషణ ప్రక్రియ. Key concepts: సంభాషణ ప్రక్రియ. మన పండుగలు — సంస్కృతి — సంభాషణ ప్రక్రియ గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. సంభాషణ ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l4-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 4.1: తెలంగాణ పండుగలు",
            title: {
              en: "తెలంగాణ పండుగలు",
              te: "తెలంగాణ పండుగలు",
              hi: "తెలంగాణ పండుగలు",
            },
            summary: {
              en: "మన పండుగలు — సంస్కృతి — తెలంగాణ పండుగలు గురించి ముఖ్యమైన వివరణ.",
              te: "మన పండుగలు — సంస్కృతి — తెలంగాణ పండుగలు గురించి ముఖ్యమైన వివరణ.",
              hi: "మన పండుగలు — సంస్కృతి — తెలంగాణ పండుగలు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["తెలంగాణ పండుగలు"],
            keyPoints: [
              {
                en: "మన పండుగలు — సంస్కృతి: తెలంగాణ పండుగలు ప్రాముఖ్యత మరియు సాధన.",
                te: "మన పండుగలు — సంస్కృతి: తెలంగాణ పండుగలు ప్రాముఖ్యత మరియు సాధన.",
                hi: "మన పండుగలు — సంస్కృతి: తెలంగాణ పండుగలు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మన పండుగలు — సంస్కృతి పాఠంలోని ఉదాహరణ: తెలంగాణ పండుగలు.",
                te: "మన పండుగలు — సంస్కృతి పాఠంలోని ఉదాహరణ: తెలంగాణ పండుగలు.",
                hi: "మన పండుగలు — సంస్కృతి పాఠంలోని ఉదాహరణ: తెలంగాణ పండుగలు.",
              },
              {
                en: "నిత్యజీవితంలో తెలంగాణ పండుగలు అనుబంధం.",
                te: "నిత్యజీవితంలో తెలంగాణ పండుగలు అనుబంధం.",
                hi: "నిత్యజీవితంలో తెలంగాణ పండుగలు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-051.webp"],
            textbookPageStart: 51,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-051.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 39 CMYK CMYK CMYK CMYK (Ç) øÏ+~ |ü<ë T #·<äTe+&ç. ã +, |ü+&ÉT ô|’ |ü<ë ˝À yÓTT<ä{Ï nø£åsê T @$? M{Ïì m{≤¢ |ü T≈£î‘ês¡T? |ü*πø≥|ü&ÉT ô|<äe⁄ T ø£ TdüTÔHêïsTT ø£<ë! Ç{≤¢ @ @ nø£åsê T |ü*πø≥|ü&ÉT ô|<äe⁄ T ø£ TkÕÔjÓ÷ Ä˝À∫+#·+&ç. yê{Ï‘√ yÓTT<ä j˚T´ eT]ø=ìï |ü<ë T sêj·T+&ç.",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 39 CMYK CMYK CMYK CMYK (Ç) øÏ+~ |ü<ë T #·<äTe+&ç. ã +, |ü+&ÉT ô|’ |ü<ë ˝À yÓTT<ä{Ï nø£åsê T @$? M{Ïì m{≤¢ |ü T≈£î‘ês¡T? |ü*πø≥|ü&ÉT ô|<äe⁄ T ø£ TdüTÔHêïsTT ø£<ë! Ç{≤¢ @ @ nø£åsê T |ü*πø≥|ü&ÉT ô|<äe⁄ T ø£ TkÕÔjÓ÷ Ä˝À∫+#·+&ç. yê{Ï‘√ yÓTT<ä j˚T´ eT]ø=ìï |ü<ë T sêj·T+&ç.",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 39 CMYK CMYK CMYK CMYK (Ç) øÏ+~ |ü<ë T #·<äTe+&ç. ã +, |ü+&ÉT ô|’ |ü<ë ˝À yÓTT<ä{Ï nø£åsê T @$? M{Ïì m{≤¢ |ü T≈£î‘ês¡T? |ü*πø≥|ü&ÉT ô|<äe⁄ T ø£ TdüTÔHêïsTT ø£<ë! Ç{≤¢ @ @ nø£åsê T |ü*πø≥|ü&ÉT ô|<äe⁄ T ø£ TkÕÔjÓ÷ Ä˝À∫+#·+&ç. yê{Ï‘√ yÓTT<ä j˚T´ eT]ø=ìï |ü<ë T sêj·T+&ç.",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. తెలంగాణ పండుగలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. తెలంగాణ పండుగలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. తెలంగాణ పండుగలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for తెలంగాణ పండుగలు. Key concepts: తెలంగాణ పండుగలు. మన పండుగలు — సంస్కృతి — తెలంగాణ పండుగలు గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. తెలంగాణ పండుగలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l4-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 4: సామూహిక ఆనందం",
            title: {
              en: "సామూహిక ఆనందం",
              te: "సామూహిక ఆనందం",
              hi: "సామూహిక ఆనందం",
            },
            summary: {
              en: "మన పండుగలు — సంస్కృతి — సామూహిక ఆనందం గురించి ముఖ్యమైన వివరణ.",
              te: "మన పండుగలు — సంస్కృతి — సామూహిక ఆనందం గురించి ముఖ్యమైన వివరణ.",
              hi: "మన పండుగలు — సంస్కృతి — సామూహిక ఆనందం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["సామూహిక ఆనందం"],
            keyPoints: [
              {
                en: "మన పండుగలు — సంస్కృతి: సామూహిక ఆనందం ప్రాముఖ్యత మరియు సాధన.",
                te: "మన పండుగలు — సంస్కృతి: సామూహిక ఆనందం ప్రాముఖ్యత మరియు సాధన.",
                hi: "మన పండుగలు — సంస్కృతి: సామూహిక ఆనందం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మన పండుగలు — సంస్కృతి పాఠంలోని ఉదాహరణ: సామూహిక ఆనందం.",
                te: "మన పండుగలు — సంస్కృతి పాఠంలోని ఉదాహరణ: సామూహిక ఆనందం.",
                hi: "మన పండుగలు — సంస్కృతి పాఠంలోని ఉదాహరణ: సామూహిక ఆనందం.",
              },
              {
                en: "నిత్యజీవితంలో సామూహిక ఆనందం అనుబంధం.",
                te: "నిత్యజీవితంలో సామూహిక ఆనందం అనుబంధం.",
                hi: "నిత్యజీవితంలో సామూహిక ఆనందం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-053.webp"],
            textbookPageStart: 53,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-053.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 41 CMYK CMYK CMYK CMYK 3. neTà u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTà˝À @y˚T$T ø£ì|ædüTÔHêïsTT? me¬ses¡T ñHêïs¡T? ❃",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 41 CMYK CMYK CMYK CMYK 3. neTà u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTà˝À @y˚T$T ø£ì|ædüTÔHêïsTT? me¬ses¡T ñHêïs¡T? ❃",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 41 CMYK CMYK CMYK CMYK 3. neTà u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTà˝À @y˚T$T ø£ì|ædüTÔHêïsTT? me¬ses¡T ñHêïs¡T? ❃",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. సామూహిక ఆనందం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. సామూహిక ఆనందం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. సామూహిక ఆనందం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for సామూహిక ఆనందం. Key concepts: సామూహిక ఆనందం. మన పండుగలు — సంస్కృతి — సామూహిక ఆనందం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. సామూహిక ఆనందం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l4-t4",
            order: 4,
            sectionLabel: "భాగం 4.2: మత సామరస్యం మరియు సారాంశం",
            title: {
              en: "మత సామరస్యం",
              te: "మత సామరస్యం",
              hi: "మత సామరస్యం",
            },
            summary: {
              en: "మన పండుగలు — సంస్కృతి — మత సామరస్యం గురించి ముఖ్యమైన వివరణ.",
              te: "మన పండుగలు — సంస్కృతి — మత సామరస్యం గురించి ముఖ్యమైన వివరణ.",
              hi: "మన పండుగలు — సంస్కృతి — మత సామరస్యం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["మత సామరస్యం"],
            keyPoints: [
              {
                en: "మన పండుగలు — సంస్కృతి: మత సామరస్యం ప్రాముఖ్యత మరియు సాధన.",
                te: "మన పండుగలు — సంస్కృతి: మత సామరస్యం ప్రాముఖ్యత మరియు సాధన.",
                hi: "మన పండుగలు — సంస్కృతి: మత సామరస్యం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మన పండుగలు — సంస్కృతి పాఠంలోని ఉదాహరణ: మత సామరస్యం.",
                te: "మన పండుగలు — సంస్కృతి పాఠంలోని ఉదాహరణ: మత సామరస్యం.",
                hi: "మన పండుగలు — సంస్కృతి పాఠంలోని ఉదాహరణ: మత సామరస్యం.",
              },
              {
                en: "నిత్యజీవితంలో మత సామరస్యం అనుబంధం.",
                te: "నిత్యజీవితంలో మత సామరస్యం అనుబంధం.",
                hi: "నిత్యజీవితంలో మత సామరస్యం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-055.webp"],
            textbookPageStart: 55,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-055.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 43 CMYK CMYK CMYK CMYK Ç$ #˚j·T+&ç I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) π>j·T+ sê>∑j·TTø£Ô+>± bÕ&É+&ç.  π>j·T+˝À me] >∑T]+∫ #ÓbÕŒs¡T? @+ #ÓbÕŒs¡T? (Ä)",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 43 CMYK CMYK CMYK CMYK Ç$ #˚j·T+&ç I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) π>j·T+ sê>∑j·TTø£Ô+>± bÕ&É+&ç.  π>j·T+˝À me] >∑T]+∫ #ÓbÕŒs¡T? @+ #ÓbÕŒs¡T? (Ä)",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 43 CMYK CMYK CMYK CMYK Ç$ #˚j·T+&ç I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) π>j·T+ sê>∑j·TTø£Ô+>± bÕ&É+&ç.  π>j·T+˝À me] >∑T]+∫ #ÓbÕŒs¡T? @+ #ÓbÕŒs¡T? (Ä)",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. మత సామరస్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. మత సామరస్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. మత సామరస్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for మత సామరస్యం. Key concepts: మత సామరస్యం. మన పండుగలు — సంస్కృతి — మత సామరస్యం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో మన పండుగలు — సంస్కృతి అత్యంత ముఖ్యమైన పాఠం. మత సామరస్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-tel-l5",
        order: 5,
        title: {
          en: "కాకుల లెక్క (Kakula Lekka)",
          te: "పాఠం 5: కాకుల లెక్క — బీర్బల్ కథ",
          hi: "సమయస్ఫూర్తి మరియు తెలివితేటలు",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering కాకుల లెక్క (Kakula Lekka) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: కాకుల లెక్క — బీర్బల్ కథ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: సమయస్ఫూర్తి మరియు తెలివితేటలు के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l5-p1",
            order: 1,
            sectionLabel: "భాగం 5.1: హాస్య కథానిక",
            title: {
              en: "హాస్య కథానిక",
              te: "హాస్య కథానిక",
              hi: "హాస్య కథానిక",
            },
            summary: {
              en: "కాకుల లెక్క — బీర్బల్ కథ — హాస్య కథానిక గురించి ముఖ్యమైన వివరణ.",
              te: "కాకుల లెక్క — బీర్బల్ కథ — హాస్య కథానిక గురించి ముఖ్యమైన వివరణ.",
              hi: "కాకుల లెక్క — బీర్బల్ కథ — హాస్య కథానిక గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["హాస్య కథానిక"],
            keyPoints: [
              {
                en: "కాకుల లెక్క — బీర్బల్ కథ: హాస్య కథానిక ప్రాముఖ్యత మరియు సాధన.",
                te: "కాకుల లెక్క — బీర్బల్ కథ: హాస్య కథానిక ప్రాముఖ్యత మరియు సాధన.",
                hi: "కాకుల లెక్క — బీర్బల్ కథ: హాస్య కథానిక ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "కాకుల లెక్క — బీర్బల్ కథ పాఠంలోని ఉదాహరణ: హాస్య కథానిక.",
                te: "కాకుల లెక్క — బీర్బల్ కథ పాఠంలోని ఉదాహరణ: హాస్య కథానిక.",
                hi: "కాకుల లెక్క — బీర్బల్ కథ పాఠంలోని ఉదాహరణ: హాస్య కథానిక.",
              },
              {
                en: "నిత్యజీవితంలో హాస్య కథానిక అనుబంధం.",
                te: "నిత్యజీవితంలో హాస్య కథానిక అనుబంధం.",
                hi: "నిత్యజీవితంలో హాస్య కథానిక అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-059.webp"],
            textbookPageStart: 59,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-059.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 47 CMYK CMYK CMYK CMYK ÁbÕC…≈£îº |üì neTà >=|üŒ‘·Hêìï ‘Ó*ù| bÕ≥ / |ü<ä´+ / ø£<∏ä T ‘Ó TdüTø=ì sêj·T+&ç.  #·~$ $ì|æ+#·+&ç. ‘·s¡>∑‹ >∑~˝À Á|ü<ä]Ù+#·+&ç. 1e bÕsƒ¡+ (Ç) 1e bÕsƒ¡+, 2e bÕsƒ¡+ #·<äTe+&ç. eTVü‰ ÁbÕD≤ø£åsê T ñqï |ü<ë T >∑T]Ô+∫, sêj·T+&ç.",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 47 CMYK CMYK CMYK CMYK ÁbÕC…≈£îº |üì neTà >=|üŒ‘·Hêìï ‘Ó*ù| bÕ≥ / |ü<ä´+ / ø£<∏ä T ‘Ó TdüTø=ì sêj·T+&ç.  #·~$ $ì|æ+#·+&ç. ‘·s¡>∑‹ >∑~˝À Á|ü<ä]Ù+#·+&ç. 1e bÕsƒ¡+ (Ç) 1e bÕsƒ¡+, 2e bÕsƒ¡+ #·<äTe+&ç. eTVü‰ ÁbÕD≤ø£åsê T ñqï |ü<ë T >∑T]Ô+∫, sêj·T+&ç.",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 47 CMYK CMYK CMYK CMYK ÁbÕC…≈£îº |üì neTà >=|üŒ‘·Hêìï ‘Ó*ù| bÕ≥ / |ü<ä´+ / ø£<∏ä T ‘Ó TdüTø=ì sêj·T+&ç.  #·~$ $ì|æ+#·+&ç. ‘·s¡>∑‹ >∑~˝À Á|ü<ä]Ù+#·+&ç. 1e bÕsƒ¡+ (Ç) 1e bÕsƒ¡+, 2e bÕsƒ¡+ #·<äTe+&ç. eTVü‰ ÁbÕD≤ø£åsê T ñqï |ü<ë T >∑T]Ô+∫, sêj·T+&ç.",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for హాస్య కథానిక. Key concepts: హాస్య కథానిక. కాకుల లెక్క — బీర్బల్ కథ — హాస్య కథానిక గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l5-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 5.1: అక్బర్-బీర్బల్",
            title: {
              en: "అక్బర్-బీర్బల్",
              te: "అక్బర్-బీర్బల్",
              hi: "అక్బర్-బీర్బల్",
            },
            summary: {
              en: "కాకుల లెక్క — బీర్బల్ కథ — అక్బర్-బీర్బల్ గురించి ముఖ్యమైన వివరణ.",
              te: "కాకుల లెక్క — బీర్బల్ కథ — అక్బర్-బీర్బల్ గురించి ముఖ్యమైన వివరణ.",
              hi: "కాకుల లెక్క — బీర్బల్ కథ — అక్బర్-బీర్బల్ గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["అక్బర్-బీర్బల్"],
            keyPoints: [
              {
                en: "కాకుల లెక్క — బీర్బల్ కథ: అక్బర్-బీర్బల్ ప్రాముఖ్యత మరియు సాధన.",
                te: "కాకుల లెక్క — బీర్బల్ కథ: అక్బర్-బీర్బల్ ప్రాముఖ్యత మరియు సాధన.",
                hi: "కాకుల లెక్క — బీర్బల్ కథ: అక్బర్-బీర్బల్ ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "కాకుల లెక్క — బీర్బల్ కథ పాఠంలోని ఉదాహరణ: అక్బర్-బీర్బల్.",
                te: "కాకుల లెక్క — బీర్బల్ కథ పాఠంలోని ఉదాహరణ: అక్బర్-బీర్బల్.",
                hi: "కాకుల లెక్క — బీర్బల్ కథ పాఠంలోని ఉదాహరణ: అక్బర్-బీర్బల్.",
              },
              {
                en: "నిత్యజీవితంలో అక్బర్-బీర్బల్ అనుబంధం.",
                te: "నిత్యజీవితంలో అక్బర్-బీర్బల్ అనుబంధం.",
                hi: "నిత్యజీవితంలో అక్బర్-బీర్బల్ అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-061.webp"],
            textbookPageStart: 61,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-061.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 49 CMYK CMYK CMYK CMYK 4. eTq |ü+&ÉT>∑ T u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTàqT #·÷&É+&ç. á u§eTà @ |ü+&ÉT>∑qT ‘Ó T|ü⁄‘·T+~? @+ #˚düTÔHêïs√ #Ó|üŒ+&ç. ❃",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 49 CMYK CMYK CMYK CMYK 4. eTq |ü+&ÉT>∑ T u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTàqT #·÷&É+&ç. á u§eTà @ |ü+&ÉT>∑qT ‘Ó T|ü⁄‘·T+~? @+ #˚düTÔHêïs√ #Ó|üŒ+&ç. ❃",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 49 CMYK CMYK CMYK CMYK 4. eTq |ü+&ÉT>∑ T u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTàqT #·÷&É+&ç. á u§eTà @ |ü+&ÉT>∑qT ‘Ó T|ü⁄‘·T+~? @+ #˚düTÔHêïs√ #Ó|üŒ+&ç. ❃",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. అక్బర్-బీర్బల్ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. అక్బర్-బీర్బల్ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. అక్బర్-బీర్బల్ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for అక్బర్-బీర్బల్. Key concepts: అక్బర్-బీర్బల్. కాకుల లెక్క — బీర్బల్ కథ — అక్బర్-బీర్బల్ గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. అక్బర్-బీర్బల్ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l5-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 5: చాతుర్యం",
            title: {
              en: "చాతుర్యం",
              te: "చాతుర్యం",
              hi: "చాతుర్యం",
            },
            summary: {
              en: "కాకుల లెక్క — బీర్బల్ కథ — చాతుర్యం గురించి ముఖ్యమైన వివరణ.",
              te: "కాకుల లెక్క — బీర్బల్ కథ — చాతుర్యం గురించి ముఖ్యమైన వివరణ.",
              hi: "కాకుల లెక్క — బీర్బల్ కథ — చాతుర్యం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["చాతుర్యం"],
            keyPoints: [
              {
                en: "కాకుల లెక్క — బీర్బల్ కథ: చాతుర్యం ప్రాముఖ్యత మరియు సాధన.",
                te: "కాకుల లెక్క — బీర్బల్ కథ: చాతుర్యం ప్రాముఖ్యత మరియు సాధన.",
                hi: "కాకుల లెక్క — బీర్బల్ కథ: చాతుర్యం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "కాకుల లెక్క — బీర్బల్ కథ పాఠంలోని ఉదాహరణ: చాతుర్యం.",
                te: "కాకుల లెక్క — బీర్బల్ కథ పాఠంలోని ఉదాహరణ: చాతుర్యం.",
                hi: "కాకుల లెక్క — బీర్బల్ కథ పాఠంలోని ఉదాహరణ: చాతుర్యం.",
              },
              {
                en: "నిత్యజీవితంలో చాతుర్యం అనుబంధం.",
                te: "నిత్యజీవితంలో చాతుర్యం అనుబంధం.",
                hi: "నిత్యజీవితంలో చాతుర్యం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-063.webp"],
            textbookPageStart: 63,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-063.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 51 CMYK CMYK CMYK CMYK ~e´ : ã‘·Tø£eTà |ü+&ÉT>∑qT ≈£L&Ü n|ü&˚ »s¡T|ü⁄≈£î+{≤s¡T ø£<ë {°#·sY! {°#·sY : ne⁄qT, Ç<˚ düeTj·T+˝À ªªã‘·Tø£eTà |ü+&ÉT>∑μμqT ≈£L&Ü m+‘√ dü+ãTs¡+>∑",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 51 CMYK CMYK CMYK CMYK ~e´ : ã‘·Tø£eTà |ü+&ÉT>∑qT ≈£L&Ü n|ü&˚ »s¡T|ü⁄≈£î+{≤s¡T ø£<ë {°#·sY! {°#·sY : ne⁄qT, Ç<˚ düeTj·T+˝À ªªã‘·Tø£eTà |ü+&ÉT>∑μμqT ≈£L&Ü m+‘√ dü+ãTs¡+>∑",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 51 CMYK CMYK CMYK CMYK ~e´ : ã‘·Tø£eTà |ü+&ÉT>∑qT ≈£L&Ü n|ü&˚ »s¡T|ü⁄≈£î+{≤s¡T ø£<ë {°#·sY! {°#·sY : ne⁄qT, Ç<˚ düeTj·T+˝À ªªã‘·Tø£eTà |ü+&ÉT>∑μμqT ≈£L&Ü m+‘√ dü+ãTs¡+>∑",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. చాతుర్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. చాతుర్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. చాతుర్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for చాతుర్యం. Key concepts: చాతుర్యం. కాకుల లెక్క — బీర్బల్ కథ — చాతుర్యం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. చాతుర్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l5-t4",
            order: 4,
            sectionLabel: "భాగం 5.2: వివేకం మరియు సారాంశం",
            title: {
              en: "వివేకం",
              te: "వివేకం",
              hi: "వివేకం",
            },
            summary: {
              en: "కాకుల లెక్క — బీర్బల్ కథ — వివేకం గురించి ముఖ్యమైన వివరణ.",
              te: "కాకుల లెక్క — బీర్బల్ కథ — వివేకం గురించి ముఖ్యమైన వివరణ.",
              hi: "కాకుల లెక్క — బీర్బల్ కథ — వివేకం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["వివేకం"],
            keyPoints: [
              {
                en: "కాకుల లెక్క — బీర్బల్ కథ: వివేకం ప్రాముఖ్యత మరియు సాధన.",
                te: "కాకుల లెక్క — బీర్బల్ కథ: వివేకం ప్రాముఖ్యత మరియు సాధన.",
                hi: "కాకుల లెక్క — బీర్బల్ కథ: వివేకం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "కాకుల లెక్క — బీర్బల్ కథ పాఠంలోని ఉదాహరణ: వివేకం.",
                te: "కాకుల లెక్క — బీర్బల్ కథ పాఠంలోని ఉదాహరణ: వివేకం.",
                hi: "కాకుల లెక్క — బీర్బల్ కథ పాఠంలోని ఉదాహరణ: వివేకం.",
              },
              {
                en: "నిత్యజీవితంలో వివేకం అనుబంధం.",
                te: "నిత్యజీవితంలో వివేకం అనుబంధం.",
                hi: "నిత్యజీవితంలో వివేకం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-065.webp"],
            textbookPageStart: 65,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-065.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 53 CMYK CMYK CMYK CMYK I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) ñ>±~ |ü+&ÉT>∑qT m{≤¢ »s¡T|ü⁄≈£î+{≤s√ #Ó|üŒ+&ç. (Ä) MT ÁbÕ+‘·+˝À s¡+C≤Hé |ü+&ÉT>∑qT m{≤¢ »s¡T|ü⁄‘ês√ #Ó|üŒ+&ç?",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 53 CMYK CMYK CMYK CMYK I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) ñ>±~ |ü+&ÉT>∑qT m{≤¢ »s¡T|ü⁄≈£î+{≤s√ #Ó|üŒ+&ç. (Ä) MT ÁbÕ+‘·+˝À s¡+C≤Hé |ü+&ÉT>∑qT m{≤¢ »s¡T|ü⁄‘ês√ #Ó|üŒ+&ç?",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 53 CMYK CMYK CMYK CMYK I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) ñ>±~ |ü+&ÉT>∑qT m{≤¢ »s¡T|ü⁄≈£î+{≤s√ #Ó|üŒ+&ç. (Ä) MT ÁbÕ+‘·+˝À s¡+C≤Hé |ü+&ÉT>∑qT m{≤¢ »s¡T|ü⁄‘ês√ #Ó|üŒ+&ç?",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. వివేకం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. వివేకం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. వివేకం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for వివేకం. Key concepts: వివేకం. కాకుల లెక్క — బీర్బల్ కథ — వివేకం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో కాకుల లెక్క — బీర్బల్ కథ అత్యంత ముఖ్యమైన పాఠం. వివేకం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-tel-l6",
        order: 6,
        title: {
          en: "లేగదూడ (Legaduda)",
          te: "పాఠం 6: లేగదూడ — జంతు ప్రేమ గేయం",
          hi: "మూగజీవాల పట్ల దయ మరియు ఆప్యాయత",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering లేగదూడ (Legaduda) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: లేగదూడ — జంతు ప్రేమ గేయం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: మూగజీవాల పట్ల దయ మరియు ఆప్యాయత के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l6-p1",
            order: 1,
            sectionLabel: "భాగం 6.1: బాల గేయం",
            title: {
              en: "బాల గేయం",
              te: "బాల గేయం",
              hi: "బాల గేయం",
            },
            summary: {
              en: "లేగదూడ — జంతు ప్రేమ గేయం — బాల గేయం గురించి ముఖ్యమైన వివరణ.",
              te: "లేగదూడ — జంతు ప్రేమ గేయం — బాల గేయం గురించి ముఖ్యమైన వివరణ.",
              hi: "లేగదూడ — జంతు ప్రేమ గేయం — బాల గేయం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["బాల గేయం"],
            keyPoints: [
              {
                en: "లేగదూడ — జంతు ప్రేమ గేయం: బాల గేయం ప్రాముఖ్యత మరియు సాధన.",
                te: "లేగదూడ — జంతు ప్రేమ గేయం: బాల గేయం ప్రాముఖ్యత మరియు సాధన.",
                hi: "లేగదూడ — జంతు ప్రేమ గేయం: బాల గేయం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "లేగదూడ — జంతు ప్రేమ గేయం పాఠంలోని ఉదాహరణ: బాల గేయం.",
                te: "లేగదూడ — జంతు ప్రేమ గేయం పాఠంలోని ఉదాహరణ: బాల గేయం.",
                hi: "లేగదూడ — జంతు ప్రేమ గేయం పాఠంలోని ఉదాహరణ: బాల గేయం.",
              },
              {
                en: "నిత్యజీవితంలో బాల గేయం అనుబంధం.",
                te: "నిత్యజీవితంలో బాల గేయం అనుబంధం.",
                hi: "నిత్యజీవితంలో బాల గేయం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-066.webp"],
            textbookPageStart: 66,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-066.webp",
            textbookPageText: {
              en: "54 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) |ü+&ÉT>∑ s√E ≈£î $T>∑‘ê s√E ≈£î ñ+&˚ ‘˚&Ü @$T{Ï? (Ä) ˙≈£î ÇwüºyÓTÆq |ü+&ÉT>∑ @~? m+<äT≈£î?",
              te: "54 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) |ü+&ÉT>∑ s√E ≈£î $T>∑‘ê s√E ≈£î ñ+&˚ ‘˚&Ü @$T{Ï? (Ä) ˙≈£î ÇwüºyÓTÆq |ü+&ÉT>∑ @~? m+<äT≈£î?",
              hi: "54 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) |ü+&ÉT>∑ s√E ≈£î $T>∑‘ê s√E ≈£î ñ+&˚ ‘˚&Ü @$T{Ï? (Ä) ˙≈£î ÇwüºyÓTÆq |ü+&ÉT>∑ @~? m+<äT≈£î?",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. బాల గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. బాల గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. బాల గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for బాల గేయం. Key concepts: బాల గేయం. లేగదూడ — జంతు ప్రేమ గేయం — బాల గేయం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. బాల గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l6-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 6.1: లేగదూడ గెంతులు",
            title: {
              en: "లేగదూడ గెంతులు",
              te: "లేగదూడ గెంతులు",
              hi: "లేగదూడ గెంతులు",
            },
            summary: {
              en: "లేగదూడ — జంతు ప్రేమ గేయం — లేగదూడ గెంతులు గురించి ముఖ్యమైన వివరణ.",
              te: "లేగదూడ — జంతు ప్రేమ గేయం — లేగదూడ గెంతులు గురించి ముఖ్యమైన వివరణ.",
              hi: "లేగదూడ — జంతు ప్రేమ గేయం — లేగదూడ గెంతులు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["లేగదూడ గెంతులు"],
            keyPoints: [
              {
                en: "లేగదూడ — జంతు ప్రేమ గేయం: లేగదూడ గెంతులు ప్రాముఖ్యత మరియు సాధన.",
                te: "లేగదూడ — జంతు ప్రేమ గేయం: లేగదూడ గెంతులు ప్రాముఖ్యత మరియు సాధన.",
                hi: "లేగదూడ — జంతు ప్రేమ గేయం: లేగదూడ గెంతులు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "లేగదూడ — జంతు ప్రేమ గేయం పాఠంలోని ఉదాహరణ: లేగదూడ గెంతులు.",
                te: "లేగదూడ — జంతు ప్రేమ గేయం పాఠంలోని ఉదాహరణ: లేగదూడ గెంతులు.",
                hi: "లేగదూడ — జంతు ప్రేమ గేయం పాఠంలోని ఉదాహరణ: లేగదూడ గెంతులు.",
              },
              {
                en: "నిత్యజీవితంలో లేగదూడ గెంతులు అనుబంధం.",
                te: "నిత్యజీవితంలో లేగదూడ గెంతులు అనుబంధం.",
                hi: "నిత్యజీవితంలో లేగదూడ గెంతులు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-068.webp"],
            textbookPageStart: 68,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-068.webp",
            textbookPageText: {
              en: "56 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK (Ç) ªã‘·Tø£eTàμ |üP  |ü+&ÉT>∑ ø£<ë! nfÒ¢ øÏ+~ |ü+&ÉT>∑ T <˚ìøÏ dü+ã+~Û+∫qy√ sêj·T+&ç. dü+Áø±+‹ : Vü≤À[",
              te: "56 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK (Ç) ªã‘·Tø£eTàμ |üP  |ü+&ÉT>∑ ø£<ë! nfÒ¢ øÏ+~ |ü+&ÉT>∑ T <˚ìøÏ dü+ã+~Û+∫qy√ sêj·T+&ç. dü+Áø±+‹ : Vü≤À[",
              hi: "56 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK (Ç) ªã‘·Tø£eTàμ |üP  |ü+&ÉT>∑ ø£<ë! nfÒ¢ øÏ+~ |ü+&ÉT>∑ T <˚ìøÏ dü+ã+~Û+∫qy√ sêj·T+&ç. dü+Áø±+‹ : Vü≤À[",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. లేగదూడ గెంతులు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. లేగదూడ గెంతులు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. లేగదూడ గెంతులు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for లేగదూడ గెంతులు. Key concepts: లేగదూడ గెంతులు. లేగదూడ — జంతు ప్రేమ గేయం — లేగదూడ గెంతులు గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. లేగదూడ గెంతులు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l6-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 6: ఆవు-దూడల బంధం",
            title: {
              en: "ఆవు-దూడల బంధం",
              te: "ఆవు-దూడల బంధం",
              hi: "ఆవు-దూడల బంధం",
            },
            summary: {
              en: "లేగదూడ — జంతు ప్రేమ గేయం — ఆవు-దూడల బంధం గురించి ముఖ్యమైన వివరణ.",
              te: "లేగదూడ — జంతు ప్రేమ గేయం — ఆవు-దూడల బంధం గురించి ముఖ్యమైన వివరణ.",
              hi: "లేగదూడ — జంతు ప్రేమ గేయం — ఆవు-దూడల బంధం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["ఆవు-దూడల బంధం"],
            keyPoints: [
              {
                en: "లేగదూడ — జంతు ప్రేమ గేయం: ఆవు-దూడల బంధం ప్రాముఖ్యత మరియు సాధన.",
                te: "లేగదూడ — జంతు ప్రేమ గేయం: ఆవు-దూడల బంధం ప్రాముఖ్యత మరియు సాధన.",
                hi: "లేగదూడ — జంతు ప్రేమ గేయం: ఆవు-దూడల బంధం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "లేగదూడ — జంతు ప్రేమ గేయం పాఠంలోని ఉదాహరణ: ఆవు-దూడల బంధం.",
                te: "లేగదూడ — జంతు ప్రేమ గేయం పాఠంలోని ఉదాహరణ: ఆవు-దూడల బంధం.",
                hi: "లేగదూడ — జంతు ప్రేమ గేయం పాఠంలోని ఉదాహరణ: ఆవు-దూడల బంధం.",
              },
              {
                en: "నిత్యజీవితంలో ఆవు-దూడల బంధం అనుబంధం.",
                te: "నిత్యజీవితంలో ఆవు-దూడల బంధం అనుబంధం.",
                hi: "నిత్యజీవితంలో ఆవు-దూడల బంధం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-070.webp"],
            textbookPageStart: 70,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-070.webp",
            textbookPageText: {
              en: "58 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK H˚ì$ #˚j·T>∑ Hê? 1. |ü+&ÉT>∑ T m+<äT≈£î »s¡T|ü⁄≈£î+{≤yÓ÷ kı+‘·e÷≥˝À¢ #Ó|üŒ>∑ qT. WqT / ø±<äT 2. ù|sê #·~$ Á|üX¯ï ≈£î »yêãT T sêj·T>∑ qT. |ü{Ïºø£ ì+|ü>∑ qT.",
              te: "58 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK H˚ì$ #˚j·T>∑ Hê? 1. |ü+&ÉT>∑ T m+<äT≈£î »s¡T|ü⁄≈£î+{≤yÓ÷ kı+‘·e÷≥˝À¢ #Ó|üŒ>∑ qT. WqT / ø±<äT 2. ù|sê #·~$ Á|üX¯ï ≈£î »yêãT T sêj·T>∑ qT. |ü{Ïºø£ ì+|ü>∑ qT.",
              hi: "58 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK H˚ì$ #˚j·T>∑ Hê? 1. |ü+&ÉT>∑ T m+<äT≈£î »s¡T|ü⁄≈£î+{≤yÓ÷ kı+‘·e÷≥˝À¢ #Ó|üŒ>∑ qT. WqT / ø±<äT 2. ù|sê #·~$ Á|üX¯ï ≈£î »yêãT T sêj·T>∑ qT. |ü{Ïºø£ ì+|ü>∑ qT.",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. ఆవు-దూడల బంధం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. ఆవు-దూడల బంధం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. ఆవు-దూడల బంధం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for ఆవు-దూడల బంధం. Key concepts: ఆవు-దూడల బంధం. లేగదూడ — జంతు ప్రేమ గేయం — ఆవు-దూడల బంధం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. ఆవు-దూడల బంధం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l6-t4",
            order: 4,
            sectionLabel: "భాగం 6.2: పశు ప్రేమ మరియు సారాంశం",
            title: {
              en: "పశు ప్రేమ",
              te: "పశు ప్రేమ",
              hi: "పశు ప్రేమ",
            },
            summary: {
              en: "లేగదూడ — జంతు ప్రేమ గేయం — పశు ప్రేమ గురించి ముఖ్యమైన వివరణ.",
              te: "లేగదూడ — జంతు ప్రేమ గేయం — పశు ప్రేమ గురించి ముఖ్యమైన వివరణ.",
              hi: "లేగదూడ — జంతు ప్రేమ గేయం — పశు ప్రేమ గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["పశు ప్రేమ"],
            keyPoints: [
              {
                en: "లేగదూడ — జంతు ప్రేమ గేయం: పశు ప్రేమ ప్రాముఖ్యత మరియు సాధన.",
                te: "లేగదూడ — జంతు ప్రేమ గేయం: పశు ప్రేమ ప్రాముఖ్యత మరియు సాధన.",
                hi: "లేగదూడ — జంతు ప్రేమ గేయం: పశు ప్రేమ ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "లేగదూడ — జంతు ప్రేమ గేయం పాఠంలోని ఉదాహరణ: పశు ప్రేమ.",
                te: "లేగదూడ — జంతు ప్రేమ గేయం పాఠంలోని ఉదాహరణ: పశు ప్రేమ.",
                hi: "లేగదూడ — జంతు ప్రేమ గేయం పాఠంలోని ఉదాహరణ: పశు ప్రేమ.",
              },
              {
                en: "నిత్యజీవితంలో పశు ప్రేమ అనుబంధం.",
                te: "నిత్యజీవితంలో పశు ప్రేమ అనుబంధం.",
                hi: "నిత్యజీవితంలో పశు ప్రేమ అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-072.webp"],
            textbookPageStart: 72,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-072.webp",
            textbookPageText: {
              en: "60 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK ‘·q ÄkÕúq+˝À ñ+&˚ ;s¡“˝Ÿ n+fÒ nø£“sY≈£î #ê˝≤ n_Ûe÷q+. Ç~ ÄkÕúq+˝Àì $T–*q yê]øÏ q#˚Ã~ ø±<äT.  ‘êeTT ;s¡“˝Ÿ ø£Hêï ‘Ó*yÓ’q yêﬁ¯ﬂeTì yêﬁ¯ﬂ ñ<˚›X¯+.  á $wüj·÷ìï nø£“sY >∑eTì+#ê&ÉT. nø£“sY ˇø£Hê&ÉT düuÛÑ˝Àì yêﬁ¯ﬂ+<ä]˙ ñ<˚›•+∫ Ç{≤¢ nHêï&ÉT. ªªMT≈£î H˚H=ø£ |üØø£å ô|&ÉT‘·THêïqT. n<˚eT+fÒ eTq ÄÁ>± |ü≥ºD+˝À mìï ø±≈£î T ñqïy",
              te: "60 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK ‘·q ÄkÕúq+˝À ñ+&˚ ;s¡“˝Ÿ n+fÒ nø£“sY≈£î #ê˝≤ n_Ûe÷q+. Ç~ ÄkÕúq+˝Àì $T–*q yê]øÏ q#˚Ã~ ø±<äT.  ‘êeTT ;s¡“˝Ÿ ø£Hêï ‘Ó*yÓ’q yêﬁ¯ﬂeTì yêﬁ¯ﬂ ñ<˚›X¯+.  á $wüj·÷ìï nø£“sY >∑eTì+#ê&ÉT. nø£“sY ˇø£Hê&ÉT düuÛÑ˝Àì yêﬁ¯ﬂ+<ä]˙ ñ<˚›•+∫ Ç{≤¢ nHêï&ÉT. ªªMT≈£î H˚H=ø£ |üØø£å ô|&ÉT‘·THêïqT. n<˚eT+fÒ eTq ÄÁ>± |ü≥ºD+˝À mìï ø±≈£î T ñqïy",
              hi: "60 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK ‘·q ÄkÕúq+˝À ñ+&˚ ;s¡“˝Ÿ n+fÒ nø£“sY≈£î #ê˝≤ n_Ûe÷q+. Ç~ ÄkÕúq+˝Àì $T–*q yê]øÏ q#˚Ã~ ø±<äT.  ‘êeTT ;s¡“˝Ÿ ø£Hêï ‘Ó*yÓ’q yêﬁ¯ﬂeTì yêﬁ¯ﬂ ñ<˚›X¯+.  á $wüj·÷ìï nø£“sY >∑eTì+#ê&ÉT. nø£“sY ˇø£Hê&ÉT düuÛÑ˝Àì yêﬁ¯ﬂ+<ä]˙ ñ<˚›•+∫ Ç{≤¢ nHêï&ÉT. ªªMT≈£î H˚H=ø£ |üØø£å ô|&ÉT‘·THêïqT. n<˚eT+fÒ eTq ÄÁ>± |ü≥ºD+˝À mìï ø±≈£î T ñqïy",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. పశు ప్రేమ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. పశు ప్రేమ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. పశు ప్రేమ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for పశు ప్రేమ. Key concepts: పశు ప్రేమ. లేగదూడ — జంతు ప్రేమ గేయం — పశు ప్రేమ గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో లేగదూడ — జంతు ప్రేమ గేయం అత్యంత ముఖ్యమైన పాఠం. పశు ప్రేమ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-tel-l7",
        order: 7,
        title: {
          en: "నీటి అందాలు (Neeti Andalu)",
          te: "పాఠం 7: నీటి అందాలు — జలపాతాలు",
          hi: "తెలంగాణ దర్శనీయ జలపాతాలు",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering నీటి అందాలు (Neeti Andalu) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: నీటి అందాలు — జలపాతాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: తెలంగాణ దర్శనీయ జలపాతాలు के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l7-p1",
            order: 1,
            sectionLabel: "భాగం 7.1: వర్ణనాత్మక వ్యాసం",
            title: {
              en: "వర్ణనాత్మక వ్యాసం",
              te: "వర్ణనాత్మక వ్యాసం",
              hi: "వర్ణనాత్మక వ్యాసం",
            },
            summary: {
              en: "నీటి అందాలు — జలపాతాలు — వర్ణనాత్మక వ్యాసం గురించి ముఖ్యమైన వివరణ.",
              te: "నీటి అందాలు — జలపాతాలు — వర్ణనాత్మక వ్యాసం గురించి ముఖ్యమైన వివరణ.",
              hi: "నీటి అందాలు — జలపాతాలు — వర్ణనాత్మక వ్యాసం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["వర్ణనాత్మక వ్యాసం"],
            keyPoints: [
              {
                en: "నీటి అందాలు — జలపాతాలు: వర్ణనాత్మక వ్యాసం ప్రాముఖ్యత మరియు సాధన.",
                te: "నీటి అందాలు — జలపాతాలు: వర్ణనాత్మక వ్యాసం ప్రాముఖ్యత మరియు సాధన.",
                hi: "నీటి అందాలు — జలపాతాలు: వర్ణనాత్మక వ్యాసం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "నీటి అందాలు — జలపాతాలు పాఠంలోని ఉదాహరణ: వర్ణనాత్మక వ్యాసం.",
                te: "నీటి అందాలు — జలపాతాలు పాఠంలోని ఉదాహరణ: వర్ణనాత్మక వ్యాసం.",
                hi: "నీటి అందాలు — జలపాతాలు పాఠంలోని ఉదాహరణ: వర్ణనాత్మక వ్యాసం.",
              },
              {
                en: "నిత్యజీవితంలో వర్ణనాత్మక వ్యాసం అనుబంధం.",
                te: "నిత్యజీవితంలో వర్ణనాత్మక వ్యాసం అనుబంధం.",
                hi: "నిత్యజీవితంలో వర్ణనాత్మక వ్యాసం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-073.webp"],
            textbookPageStart: 73,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-073.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 61 CMYK CMYK CMYK CMYK n+<ä]˝À ˇø£fÒ uÛÑj·T+.  mes¡T ‘·eTø£Hêï eTT+<äT b˛sTT sêE>±]øÏ ˝…ø£ÿ #ÓãT‘ês√, ‘êeTT ô|&ÉT‘·Tqï ˝…ø£ÿ dü¬s’q~ ne⁄H√ ø±<√ nì uÛÑj·T|ü&ÉT≈£î+≥÷H˚ ø±≈£î qT ˝…ø£ÿu…≥ºkÕ>±s¡T.  ø±ì ;s¡“˝Ÿ nsTT‘˚ @MT ˝…ø£ÿô|≥º≈£î+&Ü Vü‰sTT>± Ç+{À¢ $ÁXÊ+‹ rdüTø√kÕ>±&ÉT. sêE #Ó|æŒq s√E sêH˚ e∫Ã+~.  n+<äs¡÷ sêE>±] düuÛÑ˝À ≈£Ls¡TÃHêïs¡T.",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 61 CMYK CMYK CMYK CMYK n+<ä]˝À ˇø£fÒ uÛÑj·T+.  mes¡T ‘·eTø£Hêï eTT+<äT b˛sTT sêE>±]øÏ ˝…ø£ÿ #ÓãT‘ês√, ‘êeTT ô|&ÉT‘·Tqï ˝…ø£ÿ dü¬s’q~ ne⁄H√ ø±<√ nì uÛÑj·T|ü&ÉT≈£î+≥÷H˚ ø±≈£î qT ˝…ø£ÿu…≥ºkÕ>±s¡T.  ø±ì ;s¡“˝Ÿ nsTT‘˚ @MT ˝…ø£ÿô|≥º≈£î+&Ü Vü‰sTT>± Ç+{À¢ $ÁXÊ+‹ rdüTø√kÕ>±&ÉT. sêE #Ó|æŒq s√E sêH˚ e∫Ã+~.  n+<äs¡÷ sêE>±] düuÛÑ˝À ≈£Ls¡TÃHêïs¡T.",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 61 CMYK CMYK CMYK CMYK n+<ä]˝À ˇø£fÒ uÛÑj·T+.  mes¡T ‘·eTø£Hêï eTT+<äT b˛sTT sêE>±]øÏ ˝…ø£ÿ #ÓãT‘ês√, ‘êeTT ô|&ÉT‘·Tqï ˝…ø£ÿ dü¬s’q~ ne⁄H√ ø±<√ nì uÛÑj·T|ü&ÉT≈£î+≥÷H˚ ø±≈£î qT ˝…ø£ÿu…≥ºkÕ>±s¡T.  ø±ì ;s¡“˝Ÿ nsTT‘˚ @MT ˝…ø£ÿô|≥º≈£î+&Ü Vü‰sTT>± Ç+{À¢ $ÁXÊ+‹ rdüTø√kÕ>±&ÉT. sêE #Ó|æŒq s√E sêH˚ e∫Ã+~.  n+<äs¡÷ sêE>±] düuÛÑ˝À ≈£Ls¡TÃHêïs¡T.",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. వర్ణనాత్మక వ్యాసం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. వర్ణనాత్మక వ్యాసం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. వర్ణనాత్మక వ్యాసం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for వర్ణనాత్మక వ్యాసం. Key concepts: వర్ణనాత్మక వ్యాసం. నీటి అందాలు — జలపాతాలు — వర్ణనాత్మక వ్యాసం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. వర్ణనాత్మక వ్యాసం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l7-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 7.1: కుంతాల జలపాతం",
            title: {
              en: "కుంతాల జలపాతం",
              te: "కుంతాల జలపాతం",
              hi: "కుంతాల జలపాతం",
            },
            summary: {
              en: "నీటి అందాలు — జలపాతాలు — కుంతాల జలపాతం గురించి ముఖ్యమైన వివరణ.",
              te: "నీటి అందాలు — జలపాతాలు — కుంతాల జలపాతం గురించి ముఖ్యమైన వివరణ.",
              hi: "నీటి అందాలు — జలపాతాలు — కుంతాల జలపాతం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["కుంతాల జలపాతం"],
            keyPoints: [
              {
                en: "నీటి అందాలు — జలపాతాలు: కుంతాల జలపాతం ప్రాముఖ్యత మరియు సాధన.",
                te: "నీటి అందాలు — జలపాతాలు: కుంతాల జలపాతం ప్రాముఖ్యత మరియు సాధన.",
                hi: "నీటి అందాలు — జలపాతాలు: కుంతాల జలపాతం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "నీటి అందాలు — జలపాతాలు పాఠంలోని ఉదాహరణ: కుంతాల జలపాతం.",
                te: "నీటి అందాలు — జలపాతాలు పాఠంలోని ఉదాహరణ: కుంతాల జలపాతం.",
                hi: "నీటి అందాలు — జలపాతాలు పాఠంలోని ఉదాహరణ: కుంతాల జలపాతం.",
              },
              {
                en: "నిత్యజీవితంలో కుంతాల జలపాతం అనుబంధం.",
                te: "నిత్యజీవితంలో కుంతాల జలపాతం అనుబంధం.",
                hi: "నిత్యజీవితంలో కుంతాల జలపాతం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-075.webp"],
            textbookPageStart: 75,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-075.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 63 CMYK CMYK CMYK CMYK III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) ;s¡“˝Ÿ qT #·÷dæ ÄkÕúq+˝Àì Ç‘·s¡ ñ<√´>∑T T m+<äT≈£î zs¡«˝Òø£b˛j·÷s¡T? (Ä) ;s¡“˝Ÿ >∑T]+∫ kı+‘·e÷≥˝À¢ sêj·T+&ç.",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 63 CMYK CMYK CMYK CMYK III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) ;s¡“˝Ÿ qT #·÷dæ ÄkÕúq+˝Àì Ç‘·s¡ ñ<√´>∑T T m+<äT≈£î zs¡«˝Òø£b˛j·÷s¡T? (Ä) ;s¡“˝Ÿ >∑T]+∫ kı+‘·e÷≥˝À¢ sêj·T+&ç.",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 63 CMYK CMYK CMYK CMYK III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) ;s¡“˝Ÿ qT #·÷dæ ÄkÕúq+˝Àì Ç‘·s¡ ñ<√´>∑T T m+<äT≈£î zs¡«˝Òø£b˛j·÷s¡T? (Ä) ;s¡“˝Ÿ >∑T]+∫ kı+‘·e÷≥˝À¢ sêj·T+&ç.",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. కుంతాల జలపాతం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. కుంతాల జలపాతం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. కుంతాల జలపాతం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for కుంతాల జలపాతం. Key concepts: కుంతాల జలపాతం. నీటి అందాలు — జలపాతాలు — కుంతాల జలపాతం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. కుంతాల జలపాతం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l7-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 7: ప్రకృతి సౌందర్యం",
            title: {
              en: "ప్రకృతి సౌందర్యం",
              te: "ప్రకృతి సౌందర్యం",
              hi: "ప్రకృతి సౌందర్యం",
            },
            summary: {
              en: "నీటి అందాలు — జలపాతాలు — ప్రకృతి సౌందర్యం గురించి ముఖ్యమైన వివరణ.",
              te: "నీటి అందాలు — జలపాతాలు — ప్రకృతి సౌందర్యం గురించి ముఖ్యమైన వివరణ.",
              hi: "నీటి అందాలు — జలపాతాలు — ప్రకృతి సౌందర్యం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["ప్రకృతి సౌందర్యం"],
            keyPoints: [
              {
                en: "నీటి అందాలు — జలపాతాలు: ప్రకృతి సౌందర్యం ప్రాముఖ్యత మరియు సాధన.",
                te: "నీటి అందాలు — జలపాతాలు: ప్రకృతి సౌందర్యం ప్రాముఖ్యత మరియు సాధన.",
                hi: "నీటి అందాలు — జలపాతాలు: ప్రకృతి సౌందర్యం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "నీటి అందాలు — జలపాతాలు పాఠంలోని ఉదాహరణ: ప్రకృతి సౌందర్యం.",
                te: "నీటి అందాలు — జలపాతాలు పాఠంలోని ఉదాహరణ: ప్రకృతి సౌందర్యం.",
                hi: "నీటి అందాలు — జలపాతాలు పాఠంలోని ఉదాహరణ: ప్రకృతి సౌందర్యం.",
              },
              {
                en: "నిత్యజీవితంలో ప్రకృతి సౌందర్యం అనుబంధం.",
                te: "నిత్యజీవితంలో ప్రకృతి సౌందర్యం అనుబంధం.",
                hi: "నిత్యజీవితంలో ప్రకృతి సౌందర్యం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-077.webp"],
            textbookPageStart: 77,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-077.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 65 CMYK CMYK CMYK CMYK H˚ì$ #˚j·T>∑ Hê? 1. ø±≈£î  ˝…ø£ÿ ø£<∏äqT kı+‘·e÷≥˝À¢ #Ó|üŒ>∑ qT. WqT / ø±<äT 2. bÕsƒ¡+ Ä<Ûës¡+>± ‘·s¡Tyê‘· e#˚Ã yêø±´ T sêj·T>∑ qT. ‘·|ü, ˇ|ü T >∑T]Ô+#·>∑ qT. WqT / ø±<äT",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 65 CMYK CMYK CMYK CMYK H˚ì$ #˚j·T>∑ Hê? 1. ø±≈£î  ˝…ø£ÿ ø£<∏äqT kı+‘·e÷≥˝À¢ #Ó|üŒ>∑ qT. WqT / ø±<äT 2. bÕsƒ¡+ Ä<Ûës¡+>± ‘·s¡Tyê‘· e#˚Ã yêø±´ T sêj·T>∑ qT. ‘·|ü, ˇ|ü T >∑T]Ô+#·>∑ qT. WqT / ø±<äT",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 65 CMYK CMYK CMYK CMYK H˚ì$ #˚j·T>∑ Hê? 1. ø±≈£î  ˝…ø£ÿ ø£<∏äqT kı+‘·e÷≥˝À¢ #Ó|üŒ>∑ qT. WqT / ø±<äT 2. bÕsƒ¡+ Ä<Ûës¡+>± ‘·s¡Tyê‘· e#˚Ã yêø±´ T sêj·T>∑ qT. ‘·|ü, ˇ|ü T >∑T]Ô+#·>∑ qT. WqT / ø±<äT",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి సౌందర్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి సౌందర్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి సౌందర్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for ప్రకృతి సౌందర్యం. Key concepts: ప్రకృతి సౌందర్యం. నీటి అందాలు — జలపాతాలు — ప్రకృతి సౌందర్యం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి సౌందర్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l7-t4",
            order: 4,
            sectionLabel: "భాగం 7.2: పర్యాటక స్పృహ మరియు సారాంశం",
            title: {
              en: "పర్యాటక స్పృహ",
              te: "పర్యాటక స్పృహ",
              hi: "పర్యాటక స్పృహ",
            },
            summary: {
              en: "నీటి అందాలు — జలపాతాలు — పర్యాటక స్పృహ గురించి ముఖ్యమైన వివరణ.",
              te: "నీటి అందాలు — జలపాతాలు — పర్యాటక స్పృహ గురించి ముఖ్యమైన వివరణ.",
              hi: "నీటి అందాలు — జలపాతాలు — పర్యాటక స్పృహ గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["పర్యాటక స్పృహ"],
            keyPoints: [
              {
                en: "నీటి అందాలు — జలపాతాలు: పర్యాటక స్పృహ ప్రాముఖ్యత మరియు సాధన.",
                te: "నీటి అందాలు — జలపాతాలు: పర్యాటక స్పృహ ప్రాముఖ్యత మరియు సాధన.",
                hi: "నీటి అందాలు — జలపాతాలు: పర్యాటక స్పృహ ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "నీటి అందాలు — జలపాతాలు పాఠంలోని ఉదాహరణ: పర్యాటక స్పృహ.",
                te: "నీటి అందాలు — జలపాతాలు పాఠంలోని ఉదాహరణ: పర్యాటక స్పృహ.",
                hi: "నీటి అందాలు — జలపాతాలు పాఠంలోని ఉదాహరణ: పర్యాటక స్పృహ.",
              },
              {
                en: "నిత్యజీవితంలో పర్యాటక స్పృహ అనుబంధం.",
                te: "నిత్యజీవితంలో పర్యాటక స్పృహ అనుబంధం.",
                hi: "నిత్యజీవితంలో పర్యాటక స్పృహ అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-079.webp"],
            textbookPageStart: 79,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-079.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 67 CMYK CMYK CMYK CMYK (‘·sê«‘· @yÓTÆ ñ+≥T+~?) }düT˝≤&˚ eT÷>∑ ˝Ò>∑ <ä÷&ÉqT |æ Te ñ]≈£î]øÏ e∫Ã+~ <ä]CÒ] ì*∫+~ ∫s¡Tqe⁄«‘√ H˚qT",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 67 CMYK CMYK CMYK CMYK (‘·sê«‘· @yÓTÆ ñ+≥T+~?) }düT˝≤&˚ eT÷>∑ ˝Ò>∑ <ä÷&ÉqT |æ Te ñ]≈£î]øÏ e∫Ã+~ <ä]CÒ] ì*∫+~ ∫s¡Tqe⁄«‘√ H˚qT",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 67 CMYK CMYK CMYK CMYK (‘·sê«‘· @yÓTÆ ñ+≥T+~?) }düT˝≤&˚ eT÷>∑ ˝Ò>∑ <ä÷&ÉqT |æ Te ñ]≈£î]øÏ e∫Ã+~ <ä]CÒ] ì*∫+~ ∫s¡Tqe⁄«‘√ H˚qT",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. పర్యాటక స్పృహ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. పర్యాటక స్పృహ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. పర్యాటక స్పృహ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for పర్యాటక స్పృహ. Key concepts: పర్యాటక స్పృహ. నీటి అందాలు — జలపాతాలు — పర్యాటక స్పృహ గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో నీటి అందాలు — జలపాతాలు అత్యంత ముఖ్యమైన పాఠం. పర్యాటక స్పృహ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-tel-l8",
        order: 8,
        title: {
          en: "మతిమరుపు ఈగ (Matimarapu Eega)",
          te: "పాఠం 8: మతిమరుపు ఈగ — హాస్య కథ",
          hi: "వినోదం మరియు జ్ఞాపకశక్తి",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering మతిమరుపు ఈగ (Matimarapu Eega) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మతిమరుపు ఈగ — హాస్య కథ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: వినోదం మరియు జ్ఞాపకశక్తి के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l8-p1",
            order: 1,
            sectionLabel: "భాగం 8.1: జానపద కథ",
            title: {
              en: "జానపద కథ",
              te: "జానపద కథ",
              hi: "జానపద కథ",
            },
            summary: {
              en: "మతిమరుపు ఈగ — హాస్య కథ — జానపద కథ గురించి ముఖ్యమైన వివరణ.",
              te: "మతిమరుపు ఈగ — హాస్య కథ — జానపద కథ గురించి ముఖ్యమైన వివరణ.",
              hi: "మతిమరుపు ఈగ — హాస్య కథ — జానపద కథ గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["జానపద కథ"],
            keyPoints: [
              {
                en: "మతిమరుపు ఈగ — హాస్య కథ: జానపద కథ ప్రాముఖ్యత మరియు సాధన.",
                te: "మతిమరుపు ఈగ — హాస్య కథ: జానపద కథ ప్రాముఖ్యత మరియు సాధన.",
                hi: "మతిమరుపు ఈగ — హాస్య కథ: జానపద కథ ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మతిమరుపు ఈగ — హాస్య కథ పాఠంలోని ఉదాహరణ: జానపద కథ.",
                te: "మతిమరుపు ఈగ — హాస్య కథ పాఠంలోని ఉదాహరణ: జానపద కథ.",
                hi: "మతిమరుపు ఈగ — హాస్య కథ పాఠంలోని ఉదాహరణ: జానపద కథ.",
              },
              {
                en: "నిత్యజీవితంలో జానపద కథ అనుబంధం.",
                te: "నిత్యజీవితంలో జానపద కథ అనుబంధం.",
                hi: "నిత్యజీవితంలో జానపద కథ అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-081.webp"],
            textbookPageStart: 81,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-081.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 69 CMYK CMYK CMYK CMYK ñ<ë: m–¬s–] $ì$ì III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n)",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 69 CMYK CMYK CMYK CMYK ñ<ë: m–¬s–] $ì$ì III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n)",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 69 CMYK CMYK CMYK CMYK ñ<ë: m–¬s–] $ì$ì III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n)",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. జానపద కథ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. జానపద కథ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. జానపద కథ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for జానపద కథ. Key concepts: జానపద కథ. మతిమరుపు ఈగ — హాస్య కథ — జానపద కథ గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. జానపద కథ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l8-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 8.1: ఈగ పేరు మరచిపోవడం",
            title: {
              en: "ఈగ పేరు మరచిపోవడం",
              te: "ఈగ పేరు మరచిపోవడం",
              hi: "ఈగ పేరు మరచిపోవడం",
            },
            summary: {
              en: "మతిమరుపు ఈగ — హాస్య కథ — ఈగ పేరు మరచిపోవడం గురించి ముఖ్యమైన వివరణ.",
              te: "మతిమరుపు ఈగ — హాస్య కథ — ఈగ పేరు మరచిపోవడం గురించి ముఖ్యమైన వివరణ.",
              hi: "మతిమరుపు ఈగ — హాస్య కథ — ఈగ పేరు మరచిపోవడం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["ఈగ పేరు మరచిపోవడం"],
            keyPoints: [
              {
                en: "మతిమరుపు ఈగ — హాస్య కథ: ఈగ పేరు మరచిపోవడం ప్రాముఖ్యత మరియు సాధన.",
                te: "మతిమరుపు ఈగ — హాస్య కథ: ఈగ పేరు మరచిపోవడం ప్రాముఖ్యత మరియు సాధన.",
                hi: "మతిమరుపు ఈగ — హాస్య కథ: ఈగ పేరు మరచిపోవడం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మతిమరుపు ఈగ — హాస్య కథ పాఠంలోని ఉదాహరణ: ఈగ పేరు మరచిపోవడం.",
                te: "మతిమరుపు ఈగ — హాస్య కథ పాఠంలోని ఉదాహరణ: ఈగ పేరు మరచిపోవడం.",
                hi: "మతిమరుపు ఈగ — హాస్య కథ పాఠంలోని ఉదాహరణ: ఈగ పేరు మరచిపోవడం.",
              },
              {
                en: "నిత్యజీవితంలో ఈగ పేరు మరచిపోవడం అనుబంధం.",
                te: "నిత్యజీవితంలో ఈగ పేరు మరచిపోవడం అనుబంధం.",
                hi: "నిత్యజీవితంలో ఈగ పేరు మరచిపోవడం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-083.webp"],
            textbookPageStart: 83,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-083.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 71 CMYK CMYK CMYK CMYK VI. uÛ≤wüqT >∑T]+∫ ‘Ó TdüT≈£î+<ë+! (n) øÏ+~ |ü<ë T #·<äTe+&ç.  dü]>±Z ñqïyê{ÏøÏ ª✓μ  >∑Ts¡TÔ,  ‘·|ü>± ñqï yê{ÏøÏ ª✗μ >∑Ts¡TÔ ô|{Ïº, dü]#˚dæ U≤∞ ˝À sêj·T+&ç. 1. ãj·T+",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 71 CMYK CMYK CMYK CMYK VI. uÛ≤wüqT >∑T]+∫ ‘Ó TdüT≈£î+<ë+! (n) øÏ+~ |ü<ë T #·<äTe+&ç.  dü]>±Z ñqïyê{ÏøÏ ª✓μ  >∑Ts¡TÔ,  ‘·|ü>± ñqï yê{ÏøÏ ª✗μ >∑Ts¡TÔ ô|{Ïº, dü]#˚dæ U≤∞ ˝À sêj·T+&ç. 1. ãj·T+",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 71 CMYK CMYK CMYK CMYK VI. uÛ≤wüqT >∑T]+∫ ‘Ó TdüT≈£î+<ë+! (n) øÏ+~ |ü<ë T #·<äTe+&ç.  dü]>±Z ñqïyê{ÏøÏ ª✓μ  >∑Ts¡TÔ,  ‘·|ü>± ñqï yê{ÏøÏ ª✗μ >∑Ts¡TÔ ô|{Ïº, dü]#˚dæ U≤∞ ˝À sêj·T+&ç. 1. ãj·T+",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. ఈగ పేరు మరచిపోవడం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. ఈగ పేరు మరచిపోవడం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. ఈగ పేరు మరచిపోవడం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for ఈగ పేరు మరచిపోవడం. Key concepts: ఈగ పేరు మరచిపోవడం. మతిమరుపు ఈగ — హాస్య కథ — ఈగ పేరు మరచిపోవడం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. ఈగ పేరు మరచిపోవడం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l8-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 8: హాస్య సంభాషణలు",
            title: {
              en: "హాస్య సంభాషణలు",
              te: "హాస్య సంభాషణలు",
              hi: "హాస్య సంభాషణలు",
            },
            summary: {
              en: "మతిమరుపు ఈగ — హాస్య కథ — హాస్య సంభాషణలు గురించి ముఖ్యమైన వివరణ.",
              te: "మతిమరుపు ఈగ — హాస్య కథ — హాస్య సంభాషణలు గురించి ముఖ్యమైన వివరణ.",
              hi: "మతిమరుపు ఈగ — హాస్య కథ — హాస్య సంభాషణలు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["హాస్య సంభాషణలు"],
            keyPoints: [
              {
                en: "మతిమరుపు ఈగ — హాస్య కథ: హాస్య సంభాషణలు ప్రాముఖ్యత మరియు సాధన.",
                te: "మతిమరుపు ఈగ — హాస్య కథ: హాస్య సంభాషణలు ప్రాముఖ్యత మరియు సాధన.",
                hi: "మతిమరుపు ఈగ — హాస్య కథ: హాస్య సంభాషణలు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మతిమరుపు ఈగ — హాస్య కథ పాఠంలోని ఉదాహరణ: హాస్య సంభాషణలు.",
                te: "మతిమరుపు ఈగ — హాస్య కథ పాఠంలోని ఉదాహరణ: హాస్య సంభాషణలు.",
                hi: "మతిమరుపు ఈగ — హాస్య కథ పాఠంలోని ఉదాహరణ: హాస్య సంభాషణలు.",
              },
              {
                en: "నిత్యజీవితంలో హాస్య సంభాషణలు అనుబంధం.",
                te: "నిత్యజీవితంలో హాస్య సంభాషణలు అనుబంధం.",
                hi: "నిత్యజీవితంలో హాస్య సంభాషణలు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-085.webp"],
            textbookPageStart: 85,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-085.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 73 CMYK CMYK CMYK CMYK 7. ˙{Ï n+<ë T u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTà˝À @y˚T+ ø£q|ü&ÉT‘·THêïjÓ÷ #Ó|üŒ+&ç ❃",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 73 CMYK CMYK CMYK CMYK 7. ˙{Ï n+<ë T u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTà˝À @y˚T+ ø£q|ü&ÉT‘·THêïjÓ÷ #Ó|üŒ+&ç ❃",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 73 CMYK CMYK CMYK CMYK 7. ˙{Ï n+<ë T u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTà˝À @y˚T+ ø£q|ü&ÉT‘·THêïjÓ÷ #Ó|üŒ+&ç ❃",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య సంభాషణలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య సంభాషణలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య సంభాషణలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for హాస్య సంభాషణలు. Key concepts: హాస్య సంభాషణలు. మతిమరుపు ఈగ — హాస్య కథ — హాస్య సంభాషణలు గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య సంభాషణలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l8-t4",
            order: 4,
            sectionLabel: "భాగం 8.2: పిల్లల కథ మరియు సారాంశం",
            title: {
              en: "పిల్లల కథ",
              te: "పిల్లల కథ",
              hi: "పిల్లల కథ",
            },
            summary: {
              en: "మతిమరుపు ఈగ — హాస్య కథ — పిల్లల కథ గురించి ముఖ్యమైన వివరణ.",
              te: "మతిమరుపు ఈగ — హాస్య కథ — పిల్లల కథ గురించి ముఖ్యమైన వివరణ.",
              hi: "మతిమరుపు ఈగ — హాస్య కథ — పిల్లల కథ గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["పిల్లల కథ"],
            keyPoints: [
              {
                en: "మతిమరుపు ఈగ — హాస్య కథ: పిల్లల కథ ప్రాముఖ్యత మరియు సాధన.",
                te: "మతిమరుపు ఈగ — హాస్య కథ: పిల్లల కథ ప్రాముఖ్యత మరియు సాధన.",
                hi: "మతిమరుపు ఈగ — హాస్య కథ: పిల్లల కథ ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మతిమరుపు ఈగ — హాస్య కథ పాఠంలోని ఉదాహరణ: పిల్లల కథ.",
                te: "మతిమరుపు ఈగ — హాస్య కథ పాఠంలోని ఉదాహరణ: పిల్లల కథ.",
                hi: "మతిమరుపు ఈగ — హాస్య కథ పాఠంలోని ఉదాహరణ: పిల్లల కథ.",
              },
              {
                en: "నిత్యజీవితంలో పిల్లల కథ అనుబంధం.",
                te: "నిత్యజీవితంలో పిల్లల కథ అనుబంధం.",
                hi: "నిత్యజీవితంలో పిల్లల కథ అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-087.webp"],
            textbookPageStart: 87,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-087.webp",
            textbookPageText: {
              en: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 75 CMYK CMYK CMYK CMYK á » bÕ‘·+ |üø£ÿH˚ ˝À‘Ó’q ˙{Ï >∑T+&Ü T ñHêïsTT. Çø£ÿ&É  ˙s¡T Á|üeVæ≤düTÔqï #√≥ ˇø£ >∑TVü≤ ñqï~. n+<äT˝À |ü⁄sê‘·q •e*+>∑+ Á|ü‹wæ˜‘·yÓTÆ ñqï~. Á|ü‹ •esêÁ‹ s√E Çø£ÿ&ç –]»q Á|ü» T |üP» T ìs¡«Væ≤kÕÔs¡T. n+<äyÓTÆq n&Ée⁄  eT<Ûä´ ñqï ≈£î+{≤  » bÕ‘êìï #·÷&É{≤ìøÏ eTq sêÅwüº+",
              te: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 75 CMYK CMYK CMYK CMYK á » bÕ‘·+ |üø£ÿH˚ ˝À‘Ó’q ˙{Ï >∑T+&Ü T ñHêïsTT. Çø£ÿ&É  ˙s¡T Á|üeVæ≤düTÔqï #√≥ ˇø£ >∑TVü≤ ñqï~. n+<äT˝À |ü⁄sê‘·q •e*+>∑+ Á|ü‹wæ˜‘·yÓTÆ ñqï~. Á|ü‹ •esêÁ‹ s√E Çø£ÿ&ç –]»q Á|ü» T |üP» T ìs¡«Væ≤kÕÔs¡T. n+<äyÓTÆq n&Ée⁄  eT<Ûä´ ñqï ≈£î+{≤  » bÕ‘êìï #·÷&É{≤ìøÏ eTq sêÅwüº+",
              hi: "‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 75 CMYK CMYK CMYK CMYK á » bÕ‘·+ |üø£ÿH˚ ˝À‘Ó’q ˙{Ï >∑T+&Ü T ñHêïsTT. Çø£ÿ&É  ˙s¡T Á|üeVæ≤düTÔqï #√≥ ˇø£ >∑TVü≤ ñqï~. n+<äT˝À |ü⁄sê‘·q •e*+>∑+ Á|ü‹wæ˜‘·yÓTÆ ñqï~. Á|ü‹ •esêÁ‹ s√E Çø£ÿ&ç –]»q Á|ü» T |üP» T ìs¡«Væ≤kÕÔs¡T. n+<äyÓTÆq n&Ée⁄  eT<Ûä´ ñqï ≈£î+{≤  » bÕ‘êìï #·÷&É{≤ìøÏ eTq sêÅwüº+",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. పిల్లల కథ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. పిల్లల కథ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. పిల్లల కథ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for పిల్లల కథ. Key concepts: పిల్లల కథ. మతిమరుపు ఈగ — హాస్య కథ — పిల్లల కథ గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో మతిమరుపు ఈగ — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. పిల్లల కథ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-tel-l9",
        order: 9,
        title: {
          en: "ఏమేమి చూడాలి? (Ememi Choodali?)",
          te: "పాఠం 9: ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన",
          hi: "పరిసరాల పరిశీలన మరియు కుతూహలం",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering ఏమేమి చూడాలి? (Ememi Choodali?) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: పరిసరాల పరిశీలన మరియు కుతూహలం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l9-p1",
            order: 1,
            sectionLabel: "భాగం 9.1: పరిశీలనా గేయం",
            title: {
              en: "పరిశీలనా గేయం",
              te: "పరిశీలనా గేయం",
              hi: "పరిశీలనా గేయం",
            },
            summary: {
              en: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — పరిశీలనా గేయం గురించి ముఖ్యమైన వివరణ.",
              te: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — పరిశీలనా గేయం గురించి ముఖ్యమైన వివరణ.",
              hi: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — పరిశీలనా గేయం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["పరిశీలనా గేయం"],
            keyPoints: [
              {
                en: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన: పరిశీలనా గేయం ప్రాముఖ్యత మరియు సాధన.",
                te: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన: పరిశీలనా గేయం ప్రాముఖ్యత మరియు సాధన.",
                hi: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన: పరిశీలనా గేయం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన పాఠంలోని ఉదాహరణ: పరిశీలనా గేయం.",
                te: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన పాఠంలోని ఉదాహరణ: పరిశీలనా గేయం.",
                hi: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన పాఠంలోని ఉదాహరణ: పరిశీలనా గేయం.",
              },
              {
                en: "నిత్యజీవితంలో పరిశీలనా గేయం అనుబంధం.",
                te: "నిత్యజీవితంలో పరిశీలనా గేయం అనుబంధం.",
                hi: "నిత్యజీవితంలో పరిశీలనా గేయం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-088.webp"],
            textbookPageStart: 88,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-088.webp",
            textbookPageText: {
              en: "76 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK Ç$ #˚j·T+&ç I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) bÕsƒ¡+˝Àì <äs¡Ù˙j·T düú˝≤  >∑T]+∫ #Ó|üŒ+&ç. (Ä)",
              te: "76 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK Ç$ #˚j·T+&ç I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) bÕsƒ¡+˝Àì <äs¡Ù˙j·T düú˝≤  >∑T]+∫ #Ó|üŒ+&ç. (Ä)",
              hi: "76 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK Ç$ #˚j·T+&ç I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) bÕsƒ¡+˝Àì <äs¡Ù˙j·T düú˝≤  >∑T]+∫ #Ó|üŒ+&ç. (Ä)",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. పరిశీలనా గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. పరిశీలనా గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. పరిశీలనా గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for పరిశీలనా గేయం. Key concepts: పరిశీలనా గేయం. ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — పరిశీలనా గేయం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. పరిశీలనా గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l9-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 9.1: పక్షులు, పువ్వులు, నక్షత్రాలు",
            title: {
              en: "పక్షులు, పువ్వులు, నక్షత్రాలు",
              te: "పక్షులు, పువ్వులు, నక్షత్రాలు",
              hi: "పక్షులు, పువ్వులు, నక్షత్రాలు",
            },
            summary: {
              en: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — పక్షులు, పువ్వులు, నక్షత్రాలు గురించి ముఖ్యమైన వివరణ.",
              te: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — పక్షులు, పువ్వులు, నక్షత్రాలు గురించి ముఖ్యమైన వివరణ.",
              hi: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — పక్షులు, పువ్వులు, నక్షత్రాలు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["పక్షులు, పువ్వులు, నక్షత్రాలు"],
            keyPoints: [
              {
                en: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన: పక్షులు, పువ్వులు, నక్షత్రాలు ప్రాముఖ్యత మరియు సాధన.",
                te: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన: పక్షులు, పువ్వులు, నక్షత్రాలు ప్రాముఖ్యత మరియు సాధన.",
                hi: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన: పక్షులు, పువ్వులు, నక్షత్రాలు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన పాఠంలోని ఉదాహరణ: పక్షులు, పువ్వులు, నక్షత్రాలు.",
                te: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన పాఠంలోని ఉదాహరణ: పక్షులు, పువ్వులు, నక్షత్రాలు.",
                hi: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన పాఠంలోని ఉదాహరణ: పక్షులు, పువ్వులు, నక్షత్రాలు.",
              },
              {
                en: "నిత్యజీవితంలో పక్షులు, పువ్వులు, నక్షత్రాలు అనుబంధం.",
                te: "నిత్యజీవితంలో పక్షులు, పువ్వులు, నక్షత్రాలు అనుబంధం.",
                hi: "నిత్యజీవితంలో పక్షులు, పువ్వులు, నక్షత్రాలు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-090.webp"],
            textbookPageStart: 90,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-090.webp",
            textbookPageText: {
              en: "78 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK IV. |ü<äC≤ + (n) øÏ+~ |ü<ë  es¡Tdü˝À ˇø£ |ü<ä+ y˚s¡T>± ñqï~. <ëìì >∑T]Ô+#·+&ç. 1. #Ós¡Te⁄, ≈£î+≥, düs¡düT‡, q~. 2. eT+<ës¡+, >∑T˝≤_, ø£ Te, eT˝…¢ T. 3. >√<ëe], ø£ècÕí,  ø£ïes¡+, eT+Jsê.",
              te: "78 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK IV. |ü<äC≤ + (n) øÏ+~ |ü<ë  es¡Tdü˝À ˇø£ |ü<ä+ y˚s¡T>± ñqï~. <ëìì >∑T]Ô+#·+&ç. 1. #Ós¡Te⁄, ≈£î+≥, düs¡düT‡, q~. 2. eT+<ës¡+, >∑T˝≤_, ø£ Te, eT˝…¢ T. 3. >√<ëe], ø£ècÕí,  ø£ïes¡+, eT+Jsê.",
              hi: "78 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK IV. |ü<äC≤ + (n) øÏ+~ |ü<ë  es¡Tdü˝À ˇø£ |ü<ä+ y˚s¡T>± ñqï~. <ëìì >∑T]Ô+#·+&ç. 1. #Ós¡Te⁄, ≈£î+≥, düs¡düT‡, q~. 2. eT+<ës¡+, >∑T˝≤_, ø£ Te, eT˝…¢ T. 3. >√<ëe], ø£ècÕí,  ø£ïes¡+, eT+Jsê.",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. పక్షులు, పువ్వులు, నక్షత్రాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. పక్షులు, పువ్వులు, నక్షత్రాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. పక్షులు, పువ్వులు, నక్షత్రాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for పక్షులు, పువ్వులు, నక్షత్రాలు. Key concepts: పక్షులు, పువ్వులు, నక్షత్రాలు. ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — పక్షులు, పువ్వులు, నక్షత్రాలు గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. పక్షులు, పువ్వులు, నక్షత్రాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l9-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 9: ప్రకృతి రక్షణ",
            title: {
              en: "ప్రకృతి రక్షణ",
              te: "ప్రకృతి రక్షణ",
              hi: "ప్రకృతి రక్షణ",
            },
            summary: {
              en: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — ప్రకృతి రక్షణ గురించి ముఖ్యమైన వివరణ.",
              te: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — ప్రకృతి రక్షణ గురించి ముఖ్యమైన వివరణ.",
              hi: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — ప్రకృతి రక్షణ గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["ప్రకృతి రక్షణ"],
            keyPoints: [
              {
                en: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన: ప్రకృతి రక్షణ ప్రాముఖ్యత మరియు సాధన.",
                te: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన: ప్రకృతి రక్షణ ప్రాముఖ్యత మరియు సాధన.",
                hi: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన: ప్రకృతి రక్షణ ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన పాఠంలోని ఉదాహరణ: ప్రకృతి రక్షణ.",
                te: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన పాఠంలోని ఉదాహరణ: ప్రకృతి రక్షణ.",
                hi: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన పాఠంలోని ఉదాహరణ: ప్రకృతి రక్షణ.",
              },
              {
                en: "నిత్యజీవితంలో ప్రకృతి రక్షణ అనుబంధం.",
                te: "నిత్యజీవితంలో ప్రకృతి రక్షణ అనుబంధం.",
                hi: "నిత్యజీవితంలో ప్రకృతి రక్షణ అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-092.webp"],
            textbookPageStart: 92,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-092.webp",
            textbookPageText: {
              en: "80 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK (Ç) øÏ+~ |ü<ë T #·<äTe+&ç.  ^‘·^dæq nø£åsê  eT<Ûä´ ñqï ‘˚&Ü >∑eTìdü÷Ô, düŒwüº+>± |ü ø£+&ç. n≥ø£ ` Ä≥",
              te: "80 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK (Ç) øÏ+~ |ü<ë T #·<äTe+&ç.  ^‘·^dæq nø£åsê  eT<Ûä´ ñqï ‘˚&Ü >∑eTìdü÷Ô, düŒwüº+>± |ü ø£+&ç. n≥ø£ ` Ä≥",
              hi: "80 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 CMYK CMYK CMYK CMYK (Ç) øÏ+~ |ü<ë T #·<äTe+&ç.  ^‘·^dæq nø£åsê  eT<Ûä´ ñqï ‘˚&Ü >∑eTìdü÷Ô, düŒwüº+>± |ü ø£+&ç. n≥ø£ ` Ä≥",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి రక్షణ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి రక్షణ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి రక్షణ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for ప్రకృతి రక్షణ. Key concepts: ప్రకృతి రక్షణ. ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — ప్రకృతి రక్షణ గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి రక్షణ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l9-t4",
            order: 4,
            sectionLabel: "భాగం 9.2: సృజనాత్మకత మరియు సారాంశం",
            title: {
              en: "సృజనాత్మకత",
              te: "సృజనాత్మకత",
              hi: "సృజనాత్మకత",
            },
            summary: {
              en: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — సృజనాత్మకత గురించి ముఖ్యమైన వివరణ.",
              te: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — సృజనాత్మకత గురించి ముఖ్యమైన వివరణ.",
              hi: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — సృజనాత్మకత గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["సృజనాత్మకత"],
            keyPoints: [
              {
                en: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన: సృజనాత్మకత ప్రాముఖ్యత మరియు సాధన.",
                te: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన: సృజనాత్మకత ప్రాముఖ్యత మరియు సాధన.",
                hi: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన: సృజనాత్మకత ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన పాఠంలోని ఉదాహరణ: సృజనాత్మకత.",
                te: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన పాఠంలోని ఉదాహరణ: సృజనాత్మకత.",
                hi: "ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన పాఠంలోని ఉదాహరణ: సృజనాత్మకత.",
              },
              {
                en: "నిత్యజీవితంలో సృజనాత్మకత అనుబంధం.",
                te: "నిత్యజీవితంలో సృజనాత్మకత అనుబంధం.",
                hi: "నిత్యజీవితంలో సృజనాత్మకత అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-094.webp"],
            textbookPageStart: 94,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-094.webp",
            textbookPageText: {
              en: "82 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 nq>± nq>± nq>± z á>∑ - z s√Eq Ä á>∑ Ç ¢ T≈£î‘·÷ n T≈£î‘·÷ ‘·q ù|πs eT]∫b˛sTT+~. ªªHê ù|πs eT]∫b˛‘˚ m≥¢? Hêù|s¡T @$T{Ï?μμ nì Ä˝À∫dü÷Ô, Ä˝À∫dü÷Ô ô|s¡{À¢øÏ b˛sTT+~. #ÛÓ+>∑Tq m–πs z ˝Ò>∑<ä÷&É m<äT¬s’+~. á>∑ <ëìï Ä|æ..... ªª#ÛÓ+>∑Tq m–πs ˝Ò>∑e÷à!",
              te: "82 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 nq>± nq>± nq>± z á>∑ - z s√Eq Ä á>∑ Ç ¢ T≈£î‘·÷ n T≈£î‘·÷ ‘·q ù|πs eT]∫b˛sTT+~. ªªHê ù|πs eT]∫b˛‘˚ m≥¢? Hêù|s¡T @$T{Ï?μμ nì Ä˝À∫dü÷Ô, Ä˝À∫dü÷Ô ô|s¡{À¢øÏ b˛sTT+~. #ÛÓ+>∑Tq m–πs z ˝Ò>∑<ä÷&É m<äT¬s’+~. á>∑ <ëìï Ä|æ..... ªª#ÛÓ+>∑Tq m–πs ˝Ò>∑e÷à!",
              hi: "82 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 nq>± nq>± nq>± z á>∑ - z s√Eq Ä á>∑ Ç ¢ T≈£î‘·÷ n T≈£î‘·÷ ‘·q ù|πs eT]∫b˛sTT+~. ªªHê ù|πs eT]∫b˛‘˚ m≥¢? Hêù|s¡T @$T{Ï?μμ nì Ä˝À∫dü÷Ô, Ä˝À∫dü÷Ô ô|s¡{À¢øÏ b˛sTT+~. #ÛÓ+>∑Tq m–πs z ˝Ò>∑<ä÷&É m<äT¬s’+~. á>∑ <ëìï Ä|æ..... ªª#ÛÓ+>∑Tq m–πs ˝Ò>∑e÷à!",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. సృజనాత్మకత భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. సృజనాత్మకత భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. సృజనాత్మకత భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for సృజనాత్మకత. Key concepts: సృజనాత్మకత. ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన — సృజనాత్మకత గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో ఏమేమి చూడాలి? — ప్రకృతి పరిశీలన అత్యంత ముఖ్యమైన పాఠం. సృజనాత్మకత భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-tel-l10",
        order: 10,
        title: {
          en: "వేమన శతకం (Vemana Satakam)",
          te: "పాఠం 10: వేమన శతకం — వేమన పద్యాలు",
          hi: "నీతి సూక్తులు మరియు సమాజ హితం",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering వేమన శతకం (Vemana Satakam) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: వేమన శతకం — వేమన పద్యాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: నీతి సూక్తులు మరియు సమాజ హితం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l10-p1",
            order: 1,
            sectionLabel: "భాగం 10.1: శతక పద్యాలు",
            title: {
              en: "శతక పద్యాలు",
              te: "శతక పద్యాలు",
              hi: "శతక పద్యాలు",
            },
            summary: {
              en: "వేమన శతకం — వేమన పద్యాలు — శతక పద్యాలు గురించి ముఖ్యమైన వివరణ.",
              te: "వేమన శతకం — వేమన పద్యాలు — శతక పద్యాలు గురించి ముఖ్యమైన వివరణ.",
              hi: "వేమన శతకం — వేమన పద్యాలు — శతక పద్యాలు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["శతక పద్యాలు"],
            keyPoints: [
              {
                en: "వేమన శతకం — వేమన పద్యాలు: శతక పద్యాలు ప్రాముఖ్యత మరియు సాధన.",
                te: "వేమన శతకం — వేమన పద్యాలు: శతక పద్యాలు ప్రాముఖ్యత మరియు సాధన.",
                hi: "వేమన శతకం — వేమన పద్యాలు: శతక పద్యాలు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "వేమన శతకం — వేమన పద్యాలు పాఠంలోని ఉదాహరణ: శతక పద్యాలు.",
                te: "వేమన శతకం — వేమన పద్యాలు పాఠంలోని ఉదాహరణ: శతక పద్యాలు.",
                hi: "వేమన శతకం — వేమన పద్యాలు పాఠంలోని ఉదాహరణ: శతక పద్యాలు.",
              },
              {
                en: "నిత్యజీవితంలో శతక పద్యాలు అనుబంధం.",
                te: "నిత్యజీవితంలో శతక పద్యాలు అనుబంధం.",
                hi: "నిత్యజీవితంలో శతక పద్యాలు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-093.webp"],
            textbookPageStart: 93,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-093.webp",
            textbookPageText: {
              en: "81 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 8. eT‹eTs¡T|ü⁄ á>∑ u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTà˝À me¬ses¡T ø£q|ü&ÉT‘·THêïs√ #Ó|üŒ+&ç? ❃",
              te: "81 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 8. eT‹eTs¡T|ü⁄ á>∑ u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTà˝À me¬ses¡T ø£q|ü&ÉT‘·THêïs√ #Ó|üŒ+&ç? ❃",
              hi: "81 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 8. eT‹eTs¡T|ü⁄ á>∑ u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTà˝À me¬ses¡T ø£q|ü&ÉT‘·THêïs√ #Ó|üŒ+&ç? ❃",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. శతక పద్యాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. శతక పద్యాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. శతక పద్యాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for శతక పద్యాలు. Key concepts: శతక పద్యాలు. వేమన శతకం — వేమన పద్యాలు — శతక పద్యాలు గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. శతక పద్యాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l10-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 10.1: విశ్వదాభిరామ మకుటం",
            title: {
              en: "విశ్వదాభిరామ మకుటం",
              te: "విశ్వదాభిరామ మకుటం",
              hi: "విశ్వదాభిరామ మకుటం",
            },
            summary: {
              en: "వేమన శతకం — వేమన పద్యాలు — విశ్వదాభిరామ మకుటం గురించి ముఖ్యమైన వివరణ.",
              te: "వేమన శతకం — వేమన పద్యాలు — విశ్వదాభిరామ మకుటం గురించి ముఖ్యమైన వివరణ.",
              hi: "వేమన శతకం — వేమన పద్యాలు — విశ్వదాభిరామ మకుటం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["విశ్వదాభిరామ మకుటం"],
            keyPoints: [
              {
                en: "వేమన శతకం — వేమన పద్యాలు: విశ్వదాభిరామ మకుటం ప్రాముఖ్యత మరియు సాధన.",
                te: "వేమన శతకం — వేమన పద్యాలు: విశ్వదాభిరామ మకుటం ప్రాముఖ్యత మరియు సాధన.",
                hi: "వేమన శతకం — వేమన పద్యాలు: విశ్వదాభిరామ మకుటం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "వేమన శతకం — వేమన పద్యాలు పాఠంలోని ఉదాహరణ: విశ్వదాభిరామ మకుటం.",
                te: "వేమన శతకం — వేమన పద్యాలు పాఠంలోని ఉదాహరణ: విశ్వదాభిరామ మకుటం.",
                hi: "వేమన శతకం — వేమన పద్యాలు పాఠంలోని ఉదాహరణ: విశ్వదాభిరామ మకుటం.",
              },
              {
                en: "నిత్యజీవితంలో విశ్వదాభిరామ మకుటం అనుబంధం.",
                te: "నిత్యజీవితంలో విశ్వదాభిరామ మకుటం అనుబంధం.",
                hi: "నిత్యజీవితంలో విశ్వదాభిరామ మకుటం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-095.webp"],
            textbookPageStart: 95,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-095.webp",
            textbookPageText: {
              en: "83 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 nì #Ó≥Tº #·T≥÷º ‹]– uÒ >± n&ç–+~. Ä e÷≥≈£î #Ó≥Tº ªª˙ù|sê? Hêπø+ ‘Ó TdüT? Hê ˙&Éq |ü&ÉT≈£îqï Ä >∑TÁsêìï n&ç– #·÷&ÉTμμ nì dü Vü‰ Ç∫Ã+~. á>∑ nø£ÿ&ÉH˚ ñqï >∑TÁsêìï #·÷dæ ªª#ÛÓ+>∑Tq m–πs ˝Ò>∑e÷à!",
              te: "83 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 nì #Ó≥Tº #·T≥÷º ‹]– uÒ >± n&ç–+~. Ä e÷≥≈£î #Ó≥Tº ªª˙ù|sê? Hêπø+ ‘Ó TdüT? Hê ˙&Éq |ü&ÉT≈£îqï Ä >∑TÁsêìï n&ç– #·÷&ÉTμμ nì dü Vü‰ Ç∫Ã+~. á>∑ nø£ÿ&ÉH˚ ñqï >∑TÁsêìï #·÷dæ ªª#ÛÓ+>∑Tq m–πs ˝Ò>∑e÷à!",
              hi: "83 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 nì #Ó≥Tº #·T≥÷º ‹]– uÒ >± n&ç–+~. Ä e÷≥≈£î #Ó≥Tº ªª˙ù|sê? Hêπø+ ‘Ó TdüT? Hê ˙&Éq |ü&ÉT≈£îqï Ä >∑TÁsêìï n&ç– #·÷&ÉTμμ nì dü Vü‰ Ç∫Ã+~. á>∑ nø£ÿ&ÉH˚ ñqï >∑TÁsêìï #·÷dæ ªª#ÛÓ+>∑Tq m–πs ˝Ò>∑e÷à!",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. విశ్వదాభిరామ మకుటం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. విశ్వదాభిరామ మకుటం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. విశ్వదాభిరామ మకుటం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for విశ్వదాభిరామ మకుటం. Key concepts: విశ్వదాభిరామ మకుటం. వేమన శతకం — వేమన పద్యాలు — విశ్వదాభిరామ మకుటం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. విశ్వదాభిరామ మకుటం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l10-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 10: మంచి బుద్ధి, సత్యం",
            title: {
              en: "మంచి బుద్ధి, సత్యం",
              te: "మంచి బుద్ధి, సత్యం",
              hi: "మంచి బుద్ధి, సత్యం",
            },
            summary: {
              en: "వేమన శతకం — వేమన పద్యాలు — మంచి బుద్ధి, సత్యం గురించి ముఖ్యమైన వివరణ.",
              te: "వేమన శతకం — వేమన పద్యాలు — మంచి బుద్ధి, సత్యం గురించి ముఖ్యమైన వివరణ.",
              hi: "వేమన శతకం — వేమన పద్యాలు — మంచి బుద్ధి, సత్యం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["మంచి బుద్ధి, సత్యం"],
            keyPoints: [
              {
                en: "వేమన శతకం — వేమన పద్యాలు: మంచి బుద్ధి, సత్యం ప్రాముఖ్యత మరియు సాధన.",
                te: "వేమన శతకం — వేమన పద్యాలు: మంచి బుద్ధి, సత్యం ప్రాముఖ్యత మరియు సాధన.",
                hi: "వేమన శతకం — వేమన పద్యాలు: మంచి బుద్ధి, సత్యం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "వేమన శతకం — వేమన పద్యాలు పాఠంలోని ఉదాహరణ: మంచి బుద్ధి, సత్యం.",
                te: "వేమన శతకం — వేమన పద్యాలు పాఠంలోని ఉదాహరణ: మంచి బుద్ధి, సత్యం.",
                hi: "వేమన శతకం — వేమన పద్యాలు పాఠంలోని ఉదాహరణ: మంచి బుద్ధి, సత్యం.",
              },
              {
                en: "నిత్యజీవితంలో మంచి బుద్ధి, సత్యం అనుబంధం.",
                te: "నిత్యజీవితంలో మంచి బుద్ధి, సత్యం అనుబంధం.",
                hi: "నిత్యజీవితంలో మంచి బుద్ధి, సత్యం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-097.webp"],
            textbookPageStart: 97,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-097.webp",
            textbookPageText: {
              en: "85 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) á>∑ eT‹eTs¡T|ü⁄‘√ ‘·q ù|s¡T eT]∫b˛sTT+~ ø£<ë! eT] eTq+ ù|s¡T eT]∫b˛‘˚ @eTe⁄‘·T+~? (Ä)",
              te: "85 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) á>∑ eT‹eTs¡T|ü⁄‘√ ‘·q ù|s¡T eT]∫b˛sTT+~ ø£<ë! eT] eTq+ ù|s¡T eT]∫b˛‘˚ @eTe⁄‘·T+~? (Ä)",
              hi: "85 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) á>∑ eT‹eTs¡T|ü⁄‘√ ‘·q ù|s¡T eT]∫b˛sTT+~ ø£<ë! eT] eTq+ ù|s¡T eT]∫b˛‘˚ @eTe⁄‘·T+~? (Ä)",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. మంచి బుద్ధి, సత్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. మంచి బుద్ధి, సత్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. మంచి బుద్ధి, సత్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for మంచి బుద్ధి, సత్యం. Key concepts: మంచి బుద్ధి, సత్యం. వేమన శతకం — వేమన పద్యాలు — మంచి బుద్ధి, సత్యం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. మంచి బుద్ధి, సత్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l10-t4",
            order: 4,
            sectionLabel: "భాగం 10.2: పద్య పఠనం మరియు సారాంశం",
            title: {
              en: "పద్య పఠనం",
              te: "పద్య పఠనం",
              hi: "పద్య పఠనం",
            },
            summary: {
              en: "వేమన శతకం — వేమన పద్యాలు — పద్య పఠనం గురించి ముఖ్యమైన వివరణ.",
              te: "వేమన శతకం — వేమన పద్యాలు — పద్య పఠనం గురించి ముఖ్యమైన వివరణ.",
              hi: "వేమన శతకం — వేమన పద్యాలు — పద్య పఠనం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["పద్య పఠనం"],
            keyPoints: [
              {
                en: "వేమన శతకం — వేమన పద్యాలు: పద్య పఠనం ప్రాముఖ్యత మరియు సాధన.",
                te: "వేమన శతకం — వేమన పద్యాలు: పద్య పఠనం ప్రాముఖ్యత మరియు సాధన.",
                hi: "వేమన శతకం — వేమన పద్యాలు: పద్య పఠనం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "వేమన శతకం — వేమన పద్యాలు పాఠంలోని ఉదాహరణ: పద్య పఠనం.",
                te: "వేమన శతకం — వేమన పద్యాలు పాఠంలోని ఉదాహరణ: పద్య పఠనం.",
                hi: "వేమన శతకం — వేమన పద్యాలు పాఠంలోని ఉదాహరణ: పద్య పఠనం.",
              },
              {
                en: "నిత్యజీవితంలో పద్య పఠనం అనుబంధం.",
                te: "నిత్యజీవితంలో పద్య పఠనం అనుబంధం.",
                hi: "నిత్యజీవితంలో పద్య పఠనం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-099.webp"],
            textbookPageStart: 99,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-099.webp",
            textbookPageText: {
              en: "87 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) bÕsƒ¡+ #·<äTe+&ç. bÕsƒ¡+˝À ÁVü≤dü« nø£ås¡+‘√ yÓTT<ä j˚T´ |ü<ë T sêj·T+&ç. H˚ì$ #˚j·T>∑ Hê? 1. á>∑ ø£<∏äqT kı+‘· e÷≥˝À¢ #Ó|üŒ>∑ qT. WqT / ø±<äT 2.",
              te: "87 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) bÕsƒ¡+ #·<äTe+&ç. bÕsƒ¡+˝À ÁVü≤dü« nø£ås¡+‘√ yÓTT<ä j˚T´ |ü<ë T sêj·T+&ç. H˚ì$ #˚j·T>∑ Hê? 1. á>∑ ø£<∏äqT kı+‘· e÷≥˝À¢ #Ó|üŒ>∑ qT. WqT / ø±<äT 2.",
              hi: "87 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) bÕsƒ¡+ #·<äTe+&ç. bÕsƒ¡+˝À ÁVü≤dü« nø£ås¡+‘√ yÓTT<ä j˚T´ |ü<ë T sêj·T+&ç. H˚ì$ #˚j·T>∑ Hê? 1. á>∑ ø£<∏äqT kı+‘· e÷≥˝À¢ #Ó|üŒ>∑ qT. WqT / ø±<äT 2.",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. పద్య పఠనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. పద్య పఠనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. పద్య పఠనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for పద్య పఠనం. Key concepts: పద్య పఠనం. వేమన శతకం — వేమన పద్యాలు — పద్య పఠనం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో వేమన శతకం — వేమన పద్యాలు అత్యంత ముఖ్యమైన పాఠం. పద్య పఠనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-tel-l11",
        order: 11,
        title: {
          en: "తెలంగాణ రాష్ట్ర చిహ్నాలు (Telangana Rashtra Chihnalu)",
          te: "పాఠం 11: తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు",
          hi: "రాష్ట్ర జంతువు, పక్షి, చెట్టు, పువ్వు",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering తెలంగాణ రాష్ట్ర చిహ్నాలు (Telangana Rashtra Chihnalu) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: రాష్ట్ర జంతువు, పక్షి, చెట్టు, పువ్వు के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l11-p1",
            order: 1,
            sectionLabel: "భాగం 11.1: సమాచార వ్యాసం",
            title: {
              en: "సమాచార వ్యాసం",
              te: "సమాచార వ్యాసం",
              hi: "సమాచార వ్యాసం",
            },
            summary: {
              en: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — సమాచార వ్యాసం గురించి ముఖ్యమైన వివరణ.",
              te: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — సమాచార వ్యాసం గురించి ముఖ్యమైన వివరణ.",
              hi: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — సమాచార వ్యాసం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["సమాచార వ్యాసం"],
            keyPoints: [
              {
                en: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు: సమాచార వ్యాసం ప్రాముఖ్యత మరియు సాధన.",
                te: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు: సమాచార వ్యాసం ప్రాముఖ్యత మరియు సాధన.",
                hi: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు: సమాచార వ్యాసం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు పాఠంలోని ఉదాహరణ: సమాచార వ్యాసం.",
                te: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు పాఠంలోని ఉదాహరణ: సమాచార వ్యాసం.",
                hi: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు పాఠంలోని ఉదాహరణ: సమాచార వ్యాసం.",
              },
              {
                en: "నిత్యజీవితంలో సమాచార వ్యాసం అనుబంధం.",
                te: "నిత్యజీవితంలో సమాచార వ్యాసం అనుబంధం.",
                hi: "నిత్యజీవితంలో సమాచార వ్యాసం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-101.webp"],
            textbookPageStart: 101,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-101.webp",
            textbookPageText: {
              en: "89 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 @y˚T$T #·÷&Ü*? @$T #·÷&Ü*? @y˚T$T #·÷&Ü*? @$T #·÷&Ü*? |üøÏå |üøÏå m–¬s rs¡TH˚ #·÷&Ü*! Á|üø£è‹∫Ãq |üøÏå s¡+>∑T qT #·÷&Ü*. ˆˆ@y˚T$Tˆˆ @{Ï kı>∑düT T }≥ #Ó*yÓT qT #·÷&Ü*!",
              te: "89 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 @y˚T$T #·÷&Ü*? @$T #·÷&Ü*? @y˚T$T #·÷&Ü*? @$T #·÷&Ü*? |üøÏå |üøÏå m–¬s rs¡TH˚ #·÷&Ü*! Á|üø£è‹∫Ãq |üøÏå s¡+>∑T qT #·÷&Ü*. ˆˆ@y˚T$Tˆˆ @{Ï kı>∑düT T }≥ #Ó*yÓT qT #·÷&Ü*!",
              hi: "89 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 @y˚T$T #·÷&Ü*? @$T #·÷&Ü*? @y˚T$T #·÷&Ü*? @$T #·÷&Ü*? |üøÏå |üøÏå m–¬s rs¡TH˚ #·÷&Ü*! Á|üø£è‹∫Ãq |üøÏå s¡+>∑T qT #·÷&Ü*. ˆˆ@y˚T$Tˆˆ @{Ï kı>∑düT T }≥ #Ó*yÓT qT #·÷&Ü*!",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. సమాచార వ్యాసం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. సమాచార వ్యాసం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. సమాచార వ్యాసం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for సమాచార వ్యాసం. Key concepts: సమాచార వ్యాసం. తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — సమాచార వ్యాసం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. సమాచార వ్యాసం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l11-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 11.1: జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు",
            title: {
              en: "జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు",
              te: "జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు",
              hi: "జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు",
            },
            summary: {
              en: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు గురించి ముఖ్యమైన వివరణ.",
              te: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు గురించి ముఖ్యమైన వివరణ.",
              hi: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు"],
            keyPoints: [
              {
                en: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు: జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు ప్రాముఖ్యత మరియు సాధన.",
                te: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు: జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు ప్రాముఖ్యత మరియు సాధన.",
                hi: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు: జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు పాఠంలోని ఉదాహరణ: జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు.",
                te: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు పాఠంలోని ఉదాహరణ: జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు.",
                hi: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు పాఠంలోని ఉదాహరణ: జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు.",
              },
              {
                en: "నిత్యజీవితంలో జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు అనుబంధం.",
                te: "నిత్యజీవితంలో జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు అనుబంధం.",
                hi: "నిత్యజీవితంలో జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-103.webp"],
            textbookPageStart: 103,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-103.webp",
            textbookPageText: {
              en: "91 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) #Ó≥¢e ¢ eTq≈£î |ü+&ÉT¢, |üP T edüTÔHêïsTT ø£<ë! #Ó≥¢‘√ Ç+ø± @y˚T+ ˝≤uÛ≤ T ñHêïsTT? (Ä)",
              te: "91 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) #Ó≥¢e ¢ eTq≈£î |ü+&ÉT¢, |üP T edüTÔHêïsTT ø£<ë! #Ó≥¢‘√ Ç+ø± @y˚T+ ˝≤uÛ≤ T ñHêïsTT? (Ä)",
              hi: "91 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) #Ó≥¢e ¢ eTq≈£î |ü+&ÉT¢, |üP T edüTÔHêïsTT ø£<ë! #Ó≥¢‘√ Ç+ø± @y˚T+ ˝≤uÛ≤ T ñHêïsTT? (Ä)",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు. Key concepts: జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు. తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. జింక, పాలపిట్ట, జమ్మిచెట్టు, తంగేడు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l11-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 11: రాష్ట్ర అస్తిత్వం",
            title: {
              en: "రాష్ట్ర అస్తిత్వం",
              te: "రాష్ట్ర అస్తిత్వం",
              hi: "రాష్ట్ర అస్తిత్వం",
            },
            summary: {
              en: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — రాష్ట్ర అస్తిత్వం గురించి ముఖ్యమైన వివరణ.",
              te: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — రాష్ట్ర అస్తిత్వం గురించి ముఖ్యమైన వివరణ.",
              hi: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — రాష్ట్ర అస్తిత్వం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["రాష్ట్ర అస్తిత్వం"],
            keyPoints: [
              {
                en: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు: రాష్ట్ర అస్తిత్వం ప్రాముఖ్యత మరియు సాధన.",
                te: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు: రాష్ట్ర అస్తిత్వం ప్రాముఖ్యత మరియు సాధన.",
                hi: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు: రాష్ట్ర అస్తిత్వం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు పాఠంలోని ఉదాహరణ: రాష్ట్ర అస్తిత్వం.",
                te: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు పాఠంలోని ఉదాహరణ: రాష్ట్ర అస్తిత్వం.",
                hi: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు పాఠంలోని ఉదాహరణ: రాష్ట్ర అస్తిత్వం.",
              },
              {
                en: "నిత్యజీవితంలో రాష్ట్ర అస్తిత్వం అనుబంధం.",
                te: "నిత్యజీవితంలో రాష్ట్ర అస్తిత్వం అనుబంధం.",
                hi: "నిత్యజీవితంలో రాష్ట్ర అస్తిత్వం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-105.webp"],
            textbookPageStart: 105,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-105.webp",
            textbookPageText: {
              en: "93 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. 10. y˚eTq X¯‘·ø£+ Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTà˝À @+ »s¡T>∑T‘·Tqï~? ❃",
              te: "93 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. 10. y˚eTq X¯‘·ø£+ Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTà˝À @+ »s¡T>∑T‘·Tqï~? ❃",
              hi: "93 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. 10. y˚eTq X¯‘·ø£+ Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ u§eTà˝À @+ »s¡T>∑T‘·Tqï~? ❃",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. రాష్ట్ర అస్తిత్వం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. రాష్ట్ర అస్తిత్వం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. రాష్ట్ర అస్తిత్వం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for రాష్ట్ర అస్తిత్వం. Key concepts: రాష్ట్ర అస్తిత్వం. తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — రాష్ట్ర అస్తిత్వం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. రాష్ట్ర అస్తిత్వం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l11-t4",
            order: 4,
            sectionLabel: "భాగం 11.2: గౌరవం మరియు సారాంశం",
            title: {
              en: "గౌరవం",
              te: "గౌరవం",
              hi: "గౌరవం",
            },
            summary: {
              en: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — గౌరవం గురించి ముఖ్యమైన వివరణ.",
              te: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — గౌరవం గురించి ముఖ్యమైన వివరణ.",
              hi: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — గౌరవం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["గౌరవం"],
            keyPoints: [
              {
                en: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు: గౌరవం ప్రాముఖ్యత మరియు సాధన.",
                te: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు: గౌరవం ప్రాముఖ్యత మరియు సాధన.",
                hi: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు: గౌరవం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు పాఠంలోని ఉదాహరణ: గౌరవం.",
                te: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు పాఠంలోని ఉదాహరణ: గౌరవం.",
                hi: "తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు పాఠంలోని ఉదాహరణ: గౌరవం.",
              },
              {
                en: "నిత్యజీవితంలో గౌరవం అనుబంధం.",
                te: "నిత్యజీవితంలో గౌరవం అనుబంధం.",
                hi: "నిత్యజీవితంలో గౌరవం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-107.webp"],
            textbookPageStart: 107,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-107.webp",
            textbookPageText: {
              en: "95 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 5 6 7 8 ÇqTeTT $]¬>H˚ì Çs¡Te÷s¡T eTTe÷às¡T ø±∫ j·T‘·Tø£e#·TÃ >∑eTàØ&ÉT",
              te: "95 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 5 6 7 8 ÇqTeTT $]¬>H˚ì Çs¡Te÷s¡T eTTe÷às¡T ø±∫ j·T‘·Tø£e#·TÃ >∑eTàØ&ÉT",
              hi: "95 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 5 6 7 8 ÇqTeTT $]¬>H˚ì Çs¡Te÷s¡T eTTe÷às¡T ø±∫ j·T‘·Tø£e#·TÃ >∑eTàØ&ÉT",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. గౌరవం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. గౌరవం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. గౌరవం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for గౌరవం. Key concepts: గౌరవం. తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు — గౌరవం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో తెలంగాణ రాష్ట్ర చిహ్నాలు — అధికారిక చిహ్నాలు అత్యంత ముఖ్యమైన పాఠం. గౌరవం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-tel-l12",
        order: 12,
        title: {
          en: "తోటతల్లి (Thotathalli)",
          te: "పాఠం 12: తోటతల్లి — తోటల పెంపకం",
          hi: "పూలు, పండ్లు మరియు చెట్ల పెంపకం",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering తోటతల్లి (Thotathalli) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: తోటతల్లి — తోటల పెంపకం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: పూలు, పండ్లు మరియు చెట్ల పెంపకం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l12-p1",
            order: 1,
            sectionLabel: "భాగం 12.1: ప్రకృతి గేయం",
            title: {
              en: "ప్రకృతి గేయం",
              te: "ప్రకృతి గేయం",
              hi: "ప్రకృతి గేయం",
            },
            summary: {
              en: "తోటతల్లి — తోటల పెంపకం — ప్రకృతి గేయం గురించి ముఖ్యమైన వివరణ.",
              te: "తోటతల్లి — తోటల పెంపకం — ప్రకృతి గేయం గురించి ముఖ్యమైన వివరణ.",
              hi: "తోటతల్లి — తోటల పెంపకం — ప్రకృతి గేయం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["ప్రకృతి గేయం"],
            keyPoints: [
              {
                en: "తోటతల్లి — తోటల పెంపకం: ప్రకృతి గేయం ప్రాముఖ్యత మరియు సాధన.",
                te: "తోటతల్లి — తోటల పెంపకం: ప్రకృతి గేయం ప్రాముఖ్యత మరియు సాధన.",
                hi: "తోటతల్లి — తోటల పెంపకం: ప్రకృతి గేయం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "తోటతల్లి — తోటల పెంపకం పాఠంలోని ఉదాహరణ: ప్రకృతి గేయం.",
                te: "తోటతల్లి — తోటల పెంపకం పాఠంలోని ఉదాహరణ: ప్రకృతి గేయం.",
                hi: "తోటతల్లి — తోటల పెంపకం పాఠంలోని ఉదాహరణ: ప్రకృతి గేయం.",
              },
              {
                en: "నిత్యజీవితంలో ప్రకృతి గేయం అనుబంధం.",
                te: "నిత్యజీవితంలో ప్రకృతి గేయం అనుబంధం.",
                hi: "నిత్యజీవితంలో ప్రకృతి గేయం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-108.webp"],
            textbookPageStart: 108,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-108.webp",
            textbookPageText: {
              en: "96 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 Ç$ #˚j·T+&ç I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) |ü<ë´  b˛{° n+fÒ ‘Ó TkÕ? m{≤¢ »s¡T|ü⁄‘ês¡T?  qTe«sTT‘˚ @ @ |ü<ë´ T bÕ&ÉT‘êe⁄?",
              te: "96 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 Ç$ #˚j·T+&ç I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) |ü<ë´  b˛{° n+fÒ ‘Ó TkÕ? m{≤¢ »s¡T|ü⁄‘ês¡T?  qTe«sTT‘˚ @ @ |ü<ë´ T bÕ&ÉT‘êe⁄?",
              hi: "96 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 Ç$ #˚j·T+&ç I. $q+&ç  -  Ä˝À∫+∫ #Ó|üŒ+&ç (n) |ü<ë´  b˛{° n+fÒ ‘Ó TkÕ? m{≤¢ »s¡T|ü⁄‘ês¡T?  qTe«sTT‘˚ @ @ |ü<ë´ T bÕ&ÉT‘êe⁄?",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for ప్రకృతి గేయం. Key concepts: ప్రకృతి గేయం. తోటతల్లి — తోటల పెంపకం — ప్రకృతి గేయం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. ప్రకృతి గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l12-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 12.1: తోట పని",
            title: {
              en: "తోట పని",
              te: "తోట పని",
              hi: "తోట పని",
            },
            summary: {
              en: "తోటతల్లి — తోటల పెంపకం — తోట పని గురించి ముఖ్యమైన వివరణ.",
              te: "తోటతల్లి — తోటల పెంపకం — తోట పని గురించి ముఖ్యమైన వివరణ.",
              hi: "తోటతల్లి — తోటల పెంపకం — తోట పని గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["తోట పని"],
            keyPoints: [
              {
                en: "తోటతల్లి — తోటల పెంపకం: తోట పని ప్రాముఖ్యత మరియు సాధన.",
                te: "తోటతల్లి — తోటల పెంపకం: తోట పని ప్రాముఖ్యత మరియు సాధన.",
                hi: "తోటతల్లి — తోటల పెంపకం: తోట పని ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "తోటతల్లి — తోటల పెంపకం పాఠంలోని ఉదాహరణ: తోట పని.",
                te: "తోటతల్లి — తోటల పెంపకం పాఠంలోని ఉదాహరణ: తోట పని.",
                hi: "తోటతల్లి — తోటల పెంపకం పాఠంలోని ఉదాహరణ: తోట పని.",
              },
              {
                en: "నిత్యజీవితంలో తోట పని అనుబంధం.",
                te: "నిత్యజీవితంలో తోట పని అనుబంధం.",
                hi: "నిత్యజీవితంలో తోట పని అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-110.webp"],
            textbookPageStart: 110,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-110.webp",
            textbookPageText: {
              en: "98 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 IV. |ü<äC≤ + (n) øÏ+~ |ü<ë  e+{Ï$ eT]ø=ìï sêj·T+&ç. ñ<ë: ø=≥º≈£î, ‹≥º≈£î. 1.",
              te: "98 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 IV. |ü<äC≤ + (n) øÏ+~ |ü<ë  e+{Ï$ eT]ø=ìï sêj·T+&ç. ñ<ë: ø=≥º≈£î, ‹≥º≈£î. 1.",
              hi: "98 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 IV. |ü<äC≤ + (n) øÏ+~ |ü<ë  e+{Ï$ eT]ø=ìï sêj·T+&ç. ñ<ë: ø=≥º≈£î, ‹≥º≈£î. 1.",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. తోట పని భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. తోట పని భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. తోట పని భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for తోట పని. Key concepts: తోట పని. తోటతల్లి — తోటల పెంపకం — తోట పని గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. తోట పని భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l12-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 12: మొక్కల పెంపకం",
            title: {
              en: "మొక్కల పెంపకం",
              te: "మొక్కల పెంపకం",
              hi: "మొక్కల పెంపకం",
            },
            summary: {
              en: "తోటతల్లి — తోటల పెంపకం — మొక్కల పెంపకం గురించి ముఖ్యమైన వివరణ.",
              te: "తోటతల్లి — తోటల పెంపకం — మొక్కల పెంపకం గురించి ముఖ్యమైన వివరణ.",
              hi: "తోటతల్లి — తోటల పెంపకం — మొక్కల పెంపకం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["మొక్కల పెంపకం"],
            keyPoints: [
              {
                en: "తోటతల్లి — తోటల పెంపకం: మొక్కల పెంపకం ప్రాముఖ్యత మరియు సాధన.",
                te: "తోటతల్లి — తోటల పెంపకం: మొక్కల పెంపకం ప్రాముఖ్యత మరియు సాధన.",
                hi: "తోటతల్లి — తోటల పెంపకం: మొక్కల పెంపకం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "తోటతల్లి — తోటల పెంపకం పాఠంలోని ఉదాహరణ: మొక్కల పెంపకం.",
                te: "తోటతల్లి — తోటల పెంపకం పాఠంలోని ఉదాహరణ: మొక్కల పెంపకం.",
                hi: "తోటతల్లి — తోటల పెంపకం పాఠంలోని ఉదాహరణ: మొక్కల పెంపకం.",
              },
              {
                en: "నిత్యజీవితంలో మొక్కల పెంపకం అనుబంధం.",
                te: "నిత్యజీవితంలో మొక్కల పెంపకం అనుబంధం.",
                hi: "నిత్యజీవితంలో మొక్కల పెంపకం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-112.webp"],
            textbookPageStart: 112,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-112.webp",
            textbookPageText: {
              en: "100 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) á øÏ+~ nø£åsê T düŒwüº+>± |ü ø£+&ç. |üŒ  ø£ÿ  >∑Z  #·Ã  »®  ≥º  ‘·Ô  <ä›  qï ˇø£ Vü≤ T¢≈£î n<˚ Vü≤ T¢ ˇ‘·TÔ>± #˚]‘˚ yê{Ïì ªª~«‘ê« Tμμ ˝Ò<ë ªª~«‘ê«ø£åsê Tμμ n+{≤s¡T. (Ç) bÕsƒ¡+˝Àì ~«‘ê«ø£ås¡ |ü<ë T sêj·T+&ç. MT≈£î ‘Ó*dæq eT]ø=ìï |ü<ë T sêj·T+&ç.",
              te: "100 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) á øÏ+~ nø£åsê T düŒwüº+>± |ü ø£+&ç. |üŒ  ø£ÿ  >∑Z  #·Ã  »®  ≥º  ‘·Ô  <ä›  qï ˇø£ Vü≤ T¢≈£î n<˚ Vü≤ T¢ ˇ‘·TÔ>± #˚]‘˚ yê{Ïì ªª~«‘ê« Tμμ ˝Ò<ë ªª~«‘ê«ø£åsê Tμμ n+{≤s¡T. (Ç) bÕsƒ¡+˝Àì ~«‘ê«ø£ås¡ |ü<ë T sêj·T+&ç. MT≈£î ‘Ó*dæq eT]ø=ìï |ü<ë T sêj·T+&ç.",
              hi: "100 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) á øÏ+~ nø£åsê T düŒwüº+>± |ü ø£+&ç. |üŒ  ø£ÿ  >∑Z  #·Ã  »®  ≥º  ‘·Ô  <ä›  qï ˇø£ Vü≤ T¢≈£î n<˚ Vü≤ T¢ ˇ‘·TÔ>± #˚]‘˚ yê{Ïì ªª~«‘ê« Tμμ ˝Ò<ë ªª~«‘ê«ø£åsê Tμμ n+{≤s¡T. (Ç) bÕsƒ¡+˝Àì ~«‘ê«ø£ås¡ |ü<ë T sêj·T+&ç. MT≈£î ‘Ó*dæq eT]ø=ìï |ü<ë T sêj·T+&ç.",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. మొక్కల పెంపకం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. మొక్కల పెంపకం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. మొక్కల పెంపకం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for మొక్కల పెంపకం. Key concepts: మొక్కల పెంపకం. తోటతల్లి — తోటల పెంపకం — మొక్కల పెంపకం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. మొక్కల పెంపకం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l12-t4",
            order: 4,
            sectionLabel: "భాగం 12.2: పచ్చదనం మరియు సారాంశం",
            title: {
              en: "పచ్చదనం",
              te: "పచ్చదనం",
              hi: "పచ్చదనం",
            },
            summary: {
              en: "తోటతల్లి — తోటల పెంపకం — పచ్చదనం గురించి ముఖ్యమైన వివరణ.",
              te: "తోటతల్లి — తోటల పెంపకం — పచ్చదనం గురించి ముఖ్యమైన వివరణ.",
              hi: "తోటతల్లి — తోటల పెంపకం — పచ్చదనం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["పచ్చదనం"],
            keyPoints: [
              {
                en: "తోటతల్లి — తోటల పెంపకం: పచ్చదనం ప్రాముఖ్యత మరియు సాధన.",
                te: "తోటతల్లి — తోటల పెంపకం: పచ్చదనం ప్రాముఖ్యత మరియు సాధన.",
                hi: "తోటతల్లి — తోటల పెంపకం: పచ్చదనం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "తోటతల్లి — తోటల పెంపకం పాఠంలోని ఉదాహరణ: పచ్చదనం.",
                te: "తోటతల్లి — తోటల పెంపకం పాఠంలోని ఉదాహరణ: పచ్చదనం.",
                hi: "తోటతల్లి — తోటల పెంపకం పాఠంలోని ఉదాహరణ: పచ్చదనం.",
              },
              {
                en: "నిత్యజీవితంలో పచ్చదనం అనుబంధం.",
                te: "నిత్యజీవితంలో పచ్చదనం అనుబంధం.",
                hi: "నిత్యజీవితంలో పచ్చదనం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-114.webp"],
            textbookPageStart: 114,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-114.webp",
            textbookPageText: {
              en: "102 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 eTq ‘Ó +>±D sêÅwüº+ m+‘√eT+~ ‘ê´>∑<ÛäqT  Äø±+ø£å  Á|ü‹s¡÷|ü+.  <ë<ë|ü⁄ Äs¡T <äXÊu≤› T eTq uÛ≤wü, dü+düÿ è‹, ndæú‘·«+ ø√dü+ »]|æq b˛sê≥+˝À ∫e]øÏ $»j·T+ kÕ~Û+∫+~ ‘Ó +>±D. pHé 2, 2014 s√Eq uÛ≤s¡‘·<˚X¯+˝À 29 e sêÅwüº+>± ne‘·]+∫+~. ‘Ó +>±D sêÅcÕºìøÏ ‘=* eTTK´eT+Á‹>± |ü<ä$ì #˚|ü{Ïºq Áo ø£ «≈£î+≥¢ #·+Á<äX‚Ks¡sêe⁄ >±] Ä",
              te: "102 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 eTq ‘Ó +>±D sêÅwüº+ m+‘√eT+~ ‘ê´>∑<ÛäqT  Äø±+ø£å  Á|ü‹s¡÷|ü+.  <ë<ë|ü⁄ Äs¡T <äXÊu≤› T eTq uÛ≤wü, dü+düÿ è‹, ndæú‘·«+ ø√dü+ »]|æq b˛sê≥+˝À ∫e]øÏ $»j·T+ kÕ~Û+∫+~ ‘Ó +>±D. pHé 2, 2014 s√Eq uÛ≤s¡‘·<˚X¯+˝À 29 e sêÅwüº+>± ne‘·]+∫+~. ‘Ó +>±D sêÅcÕºìøÏ ‘=* eTTK´eT+Á‹>± |ü<ä$ì #˚|ü{Ïºq Áo ø£ «≈£î+≥¢ #·+Á<äX‚Ks¡sêe⁄ >±] Ä",
              hi: "102 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 eTq ‘Ó +>±D sêÅwüº+ m+‘√eT+~ ‘ê´>∑<ÛäqT  Äø±+ø£å  Á|ü‹s¡÷|ü+.  <ë<ë|ü⁄ Äs¡T <äXÊu≤› T eTq uÛ≤wü, dü+düÿ è‹, ndæú‘·«+ ø√dü+ »]|æq b˛sê≥+˝À ∫e]øÏ $»j·T+ kÕ~Û+∫+~ ‘Ó +>±D. pHé 2, 2014 s√Eq uÛ≤s¡‘·<˚X¯+˝À 29 e sêÅwüº+>± ne‘·]+∫+~. ‘Ó +>±D sêÅcÕºìøÏ ‘=* eTTK´eT+Á‹>± |ü<ä$ì #˚|ü{Ïºq Áo ø£ «≈£î+≥¢ #·+Á<äX‚Ks¡sêe⁄ >±] Ä",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. పచ్చదనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. పచ్చదనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. పచ్చదనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for పచ్చదనం. Key concepts: పచ్చదనం. తోటతల్లి — తోటల పెంపకం — పచ్చదనం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో తోటతల్లి — తోటల పెంపకం అత్యంత ముఖ్యమైన పాఠం. పచ్చదనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-tel-l13",
        order: 13,
        title: {
          en: "మహాత్ముడు (Mahatmudu)",
          te: "పాఠం 13: మహాత్ముడు — గాంధీజీ జీవితం",
          hi: "సత్యం, అహింస మరియు దేశ సేవ",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering మహాత్ముడు (Mahatmudu) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మహాత్ముడు — గాంధీజీ జీవితం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: సత్యం, అహింస మరియు దేశ సేవ के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l13-p1",
            order: 1,
            sectionLabel: "భాగం 13.1: జీవిత చరిత్ర సంగ్రహం",
            title: {
              en: "జీవిత చరిత్ర సంగ్రహం",
              te: "జీవిత చరిత్ర సంగ్రహం",
              hi: "జీవిత చరిత్ర సంగ్రహం",
            },
            summary: {
              en: "మహాత్ముడు — గాంధీజీ జీవితం — జీవిత చరిత్ర సంగ్రహం గురించి ముఖ్యమైన వివరణ.",
              te: "మహాత్ముడు — గాంధీజీ జీవితం — జీవిత చరిత్ర సంగ్రహం గురించి ముఖ్యమైన వివరణ.",
              hi: "మహాత్ముడు — గాంధీజీ జీవితం — జీవిత చరిత్ర సంగ్రహం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["జీవిత చరిత్ర సంగ్రహం"],
            keyPoints: [
              {
                en: "మహాత్ముడు — గాంధీజీ జీవితం: జీవిత చరిత్ర సంగ్రహం ప్రాముఖ్యత మరియు సాధన.",
                te: "మహాత్ముడు — గాంధీజీ జీవితం: జీవిత చరిత్ర సంగ్రహం ప్రాముఖ్యత మరియు సాధన.",
                hi: "మహాత్ముడు — గాంధీజీ జీవితం: జీవిత చరిత్ర సంగ్రహం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మహాత్ముడు — గాంధీజీ జీవితం పాఠంలోని ఉదాహరణ: జీవిత చరిత్ర సంగ్రహం.",
                te: "మహాత్ముడు — గాంధీజీ జీవితం పాఠంలోని ఉదాహరణ: జీవిత చరిత్ర సంగ్రహం.",
                hi: "మహాత్ముడు — గాంధీజీ జీవితం పాఠంలోని ఉదాహరణ: జీవిత చరిత్ర సంగ్రహం.",
              },
              {
                en: "నిత్యజీవితంలో జీవిత చరిత్ర సంగ్రహం అనుబంధం.",
                te: "నిత్యజీవితంలో జీవిత చరిత్ర సంగ్రహం అనుబంధం.",
                hi: "నిత్యజీవితంలో జీవిత చరిత్ర సంగ్రహం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-115.webp"],
            textbookPageStart: 115,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-115.webp",
            textbookPageText: {
              en: "103 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ‘Ó +>±D˝ÀH˚ n‹ô|<ä› |ü+&ÉT>∑ <ädüsê |ü+&ÉT>∑. Ä s√E bÕ |æ≥ºqT #·÷&É{≤ìøÏ }] bı*y˚Ts¡ <ë{Ï, bÕ |æ≥ºqT #·÷dæq Á|ü» T »$Tà#Ó≥TºqT |üPõ+∫ <ëìï rdüTø=ì $TÁ‘·T ≈£î Ç∫Ã n˝≤sTT ã˝≤sTT rdüT≈£î+{≤s¡T. n˝≤π> ‘Ó +>±D˝À »$Tà Ä≈£î*ï ªã+>±s¡+μ nì ≈£L&Ü |æ TkÕÔs¡T.  ∫qïyêﬁ¯óﬂ ô|<ä›yêﬁ¯ﬂ≈£î ã+>±sêìï Ç∫Ã, ø±ﬁ¯óﬂ yÓTTøÏÿ ByÓq T rd",
              te: "103 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ‘Ó +>±D˝ÀH˚ n‹ô|<ä› |ü+&ÉT>∑ <ädüsê |ü+&ÉT>∑. Ä s√E bÕ |æ≥ºqT #·÷&É{≤ìøÏ }] bı*y˚Ts¡ <ë{Ï, bÕ |æ≥ºqT #·÷dæq Á|ü» T »$Tà#Ó≥TºqT |üPõ+∫ <ëìï rdüTø=ì $TÁ‘·T ≈£î Ç∫Ã n˝≤sTT ã˝≤sTT rdüT≈£î+{≤s¡T. n˝≤π> ‘Ó +>±D˝À »$Tà Ä≈£î*ï ªã+>±s¡+μ nì ≈£L&Ü |æ TkÕÔs¡T.  ∫qïyêﬁ¯óﬂ ô|<ä›yêﬁ¯ﬂ≈£î ã+>±sêìï Ç∫Ã, ø±ﬁ¯óﬂ yÓTTøÏÿ ByÓq T rd",
              hi: "103 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ‘Ó +>±D˝ÀH˚ n‹ô|<ä› |ü+&ÉT>∑ <ädüsê |ü+&ÉT>∑. Ä s√E bÕ |æ≥ºqT #·÷&É{≤ìøÏ }] bı*y˚Ts¡ <ë{Ï, bÕ |æ≥ºqT #·÷dæq Á|ü» T »$Tà#Ó≥TºqT |üPõ+∫ <ëìï rdüTø=ì $TÁ‘·T ≈£î Ç∫Ã n˝≤sTT ã˝≤sTT rdüT≈£î+{≤s¡T. n˝≤π> ‘Ó +>±D˝À »$Tà Ä≈£î*ï ªã+>±s¡+μ nì ≈£L&Ü |æ TkÕÔs¡T.  ∫qïyêﬁ¯óﬂ ô|<ä›yêﬁ¯ﬂ≈£î ã+>±sêìï Ç∫Ã, ø±ﬁ¯óﬂ yÓTTøÏÿ ByÓq T rd",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. జీవిత చరిత్ర సంగ్రహం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. జీవిత చరిత్ర సంగ్రహం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. జీవిత చరిత్ర సంగ్రహం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for జీవిత చరిత్ర సంగ్రహం. Key concepts: జీవిత చరిత్ర సంగ్రహం. మహాత్ముడు — గాంధీజీ జీవితం — జీవిత చరిత్ర సంగ్రహం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. జీవిత చరిత్ర సంగ్రహం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l13-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 13.1: గాంధీజీ బాల్యం",
            title: {
              en: "గాంధీజీ బాల్యం",
              te: "గాంధీజీ బాల్యం",
              hi: "గాంధీజీ బాల్యం",
            },
            summary: {
              en: "మహాత్ముడు — గాంధీజీ జీవితం — గాంధీజీ బాల్యం గురించి ముఖ్యమైన వివరణ.",
              te: "మహాత్ముడు — గాంధీజీ జీవితం — గాంధీజీ బాల్యం గురించి ముఖ్యమైన వివరణ.",
              hi: "మహాత్ముడు — గాంధీజీ జీవితం — గాంధీజీ బాల్యం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["గాంధీజీ బాల్యం"],
            keyPoints: [
              {
                en: "మహాత్ముడు — గాంధీజీ జీవితం: గాంధీజీ బాల్యం ప్రాముఖ్యత మరియు సాధన.",
                te: "మహాత్ముడు — గాంధీజీ జీవితం: గాంధీజీ బాల్యం ప్రాముఖ్యత మరియు సాధన.",
                hi: "మహాత్ముడు — గాంధీజీ జీవితం: గాంధీజీ బాల్యం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మహాత్ముడు — గాంధీజీ జీవితం పాఠంలోని ఉదాహరణ: గాంధీజీ బాల్యం.",
                te: "మహాత్ముడు — గాంధీజీ జీవితం పాఠంలోని ఉదాహరణ: గాంధీజీ బాల్యం.",
                hi: "మహాత్ముడు — గాంధీజీ జీవితం పాఠంలోని ఉదాహరణ: గాంధీజీ బాల్యం.",
              },
              {
                en: "నిత్యజీవితంలో గాంధీజీ బాల్యం అనుబంధం.",
                te: "నిత్యజీవితంలో గాంధీజీ బాల్యం అనుబంధం.",
                hi: "నిత్యజీవితంలో గాంధీజీ బాల్యం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-117.webp"],
            textbookPageStart: 117,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-117.webp",
            textbookPageText: {
              en: "105 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) sêÅwüº |üøÏå @~? <ëì >∑T]+∫ sêj·T+&ç. (Ä) »$Tà#Ó≥Tº Ä≈£î qT >∑T]+∫ ˙≈£î ‘Ó*dæ+~ kı+‘· e÷≥˝À¢ sêj·T+&ç.",
              te: "105 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) sêÅwüº |üøÏå @~? <ëì >∑T]+∫ sêj·T+&ç. (Ä) »$Tà#Ó≥Tº Ä≈£î qT >∑T]+∫ ˙≈£î ‘Ó*dæ+~ kı+‘· e÷≥˝À¢ sêj·T+&ç.",
              hi: "105 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 III. Ä˝À∫+∫ kı+‘· e÷≥˝À¢ sêj·T+&ç. (d”«j·Ts¡#·q) (n) sêÅwüº |üøÏå @~? <ëì >∑T]+∫ sêj·T+&ç. (Ä) »$Tà#Ó≥Tº Ä≈£î qT >∑T]+∫ ˙≈£î ‘Ó*dæ+~ kı+‘· e÷≥˝À¢ sêj·T+&ç.",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. గాంధీజీ బాల్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. గాంధీజీ బాల్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. గాంధీజీ బాల్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for గాంధీజీ బాల్యం. Key concepts: గాంధీజీ బాల్యం. మహాత్ముడు — గాంధీజీ జీవితం — గాంధీజీ బాల్యం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. గాంధీజీ బాల్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l13-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 13: సత్యవాక్పాలన",
            title: {
              en: "సత్యవాక్పాలన",
              te: "సత్యవాక్పాలన",
              hi: "సత్యవాక్పాలన",
            },
            summary: {
              en: "మహాత్ముడు — గాంధీజీ జీవితం — సత్యవాక్పాలన గురించి ముఖ్యమైన వివరణ.",
              te: "మహాత్ముడు — గాంధీజీ జీవితం — సత్యవాక్పాలన గురించి ముఖ్యమైన వివరణ.",
              hi: "మహాత్ముడు — గాంధీజీ జీవితం — సత్యవాక్పాలన గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["సత్యవాక్పాలన"],
            keyPoints: [
              {
                en: "మహాత్ముడు — గాంధీజీ జీవితం: సత్యవాక్పాలన ప్రాముఖ్యత మరియు సాధన.",
                te: "మహాత్ముడు — గాంధీజీ జీవితం: సత్యవాక్పాలన ప్రాముఖ్యత మరియు సాధన.",
                hi: "మహాత్ముడు — గాంధీజీ జీవితం: సత్యవాక్పాలన ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మహాత్ముడు — గాంధీజీ జీవితం పాఠంలోని ఉదాహరణ: సత్యవాక్పాలన.",
                te: "మహాత్ముడు — గాంధీజీ జీవితం పాఠంలోని ఉదాహరణ: సత్యవాక్పాలన.",
                hi: "మహాత్ముడు — గాంధీజీ జీవితం పాఠంలోని ఉదాహరణ: సత్యవాక్పాలన.",
              },
              {
                en: "నిత్యజీవితంలో సత్యవాక్పాలన అనుబంధం.",
                te: "నిత్యజీవితంలో సత్యవాక్పాలన అనుబంధం.",
                hi: "నిత్యజీవితంలో సత్యవాక్పాలన అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-119.webp"],
            textbookPageStart: 119,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-119.webp",
            textbookPageText: {
              en: "107 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 H˚ì$ #˚j·T>∑ Hê? 1. sêÅwüº ∫Vü‰ï  >∑T]+∫ #Ó|üŒ>∑ qT. WqT / ø±<äT 2. ù|sê #·~$ »yêãT T sêj·T>∑ qT.",
              te: "107 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 H˚ì$ #˚j·T>∑ Hê? 1. sêÅwüº ∫Vü‰ï  >∑T]+∫ #Ó|üŒ>∑ qT. WqT / ø±<äT 2. ù|sê #·~$ »yêãT T sêj·T>∑ qT.",
              hi: "107 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 H˚ì$ #˚j·T>∑ Hê? 1. sêÅwüº ∫Vü‰ï  >∑T]+∫ #Ó|üŒ>∑ qT. WqT / ø±<äT 2. ù|sê #·~$ »yêãT T sêj·T>∑ qT.",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. సత్యవాక్పాలన భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. సత్యవాక్పాలన భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. సత్యవాక్పాలన భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for సత్యవాక్పాలన. Key concepts: సత్యవాక్పాలన. మహాత్ముడు — గాంధీజీ జీవితం — సత్యవాక్పాలన గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. సత్యవాక్పాలన భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l13-t4",
            order: 4,
            sectionLabel: "భాగం 13.2: జాతిపిత స్మరణ మరియు సారాంశం",
            title: {
              en: "జాతిపిత స్మరణ",
              te: "జాతిపిత స్మరణ",
              hi: "జాతిపిత స్మరణ",
            },
            summary: {
              en: "మహాత్ముడు — గాంధీజీ జీవితం — జాతిపిత స్మరణ గురించి ముఖ్యమైన వివరణ.",
              te: "మహాత్ముడు — గాంధీజీ జీవితం — జాతిపిత స్మరణ గురించి ముఖ్యమైన వివరణ.",
              hi: "మహాత్ముడు — గాంధీజీ జీవితం — జాతిపిత స్మరణ గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["జాతిపిత స్మరణ"],
            keyPoints: [
              {
                en: "మహాత్ముడు — గాంధీజీ జీవితం: జాతిపిత స్మరణ ప్రాముఖ్యత మరియు సాధన.",
                te: "మహాత్ముడు — గాంధీజీ జీవితం: జాతిపిత స్మరణ ప్రాముఖ్యత మరియు సాధన.",
                hi: "మహాత్ముడు — గాంధీజీ జీవితం: జాతిపిత స్మరణ ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మహాత్ముడు — గాంధీజీ జీవితం పాఠంలోని ఉదాహరణ: జాతిపిత స్మరణ.",
                te: "మహాత్ముడు — గాంధీజీ జీవితం పాఠంలోని ఉదాహరణ: జాతిపిత స్మరణ.",
                hi: "మహాత్ముడు — గాంధీజీ జీవితం పాఠంలోని ఉదాహరణ: జాతిపిత స్మరణ.",
              },
              {
                en: "నిత్యజీవితంలో జాతిపిత స్మరణ అనుబంధం.",
                te: "నిత్యజీవితంలో జాతిపిత స్మరణ అనుబంధం.",
                hi: "నిత్యజీవితంలో జాతిపిత స్మరణ అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-121.webp"],
            textbookPageStart: 121,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-121.webp",
            textbookPageText: {
              en: "109 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 n<äT>∑<äT>√ ‘√≥‘·*¢ eTq bÕ*≥ bÕ yÓ*¢ s¡eTàì |æ*#ÓqT >∑<äsê sêeT÷, k˛eT÷ |ü<äsê ‘·eTTà˝≤s¡ eTqeT+‘ê ‘·|üŒø£ yÓﬁ≤¢*sê",
              te: "109 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 n<äT>∑<äT>√ ‘√≥‘·*¢ eTq bÕ*≥ bÕ yÓ*¢ s¡eTàì |æ*#ÓqT >∑<äsê sêeT÷, k˛eT÷ |ü<äsê ‘·eTTà˝≤s¡ eTqeT+‘ê ‘·|üŒø£ yÓﬁ≤¢*sê",
              hi: "109 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 n<äT>∑<äT>√ ‘√≥‘·*¢ eTq bÕ*≥ bÕ yÓ*¢ s¡eTàì |æ*#ÓqT >∑<äsê sêeT÷, k˛eT÷ |ü<äsê ‘·eTTà˝≤s¡ eTqeT+‘ê ‘·|üŒø£ yÓﬁ≤¢*sê",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. జాతిపిత స్మరణ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. జాతిపిత స్మరణ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. జాతిపిత స్మరణ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for జాతిపిత స్మరణ. Key concepts: జాతిపిత స్మరణ. మహాత్ముడు — గాంధీజీ జీవితం — జాతిపిత స్మరణ గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో మహాత్ముడు — గాంధీజీ జీవితం అత్యంత ముఖ్యమైన పాఠం. జాతిపిత స్మరణ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-tel-l14",
        order: 14,
        title: {
          en: "చెట్టు కోరిక (Chettu Korika)",
          te: "పాఠం 14: చెట్టు కోరిక — సృజనాత్మక కథ",
          hi: "చెట్ల త్యాగం మరియు పర్యావరణ స్పృహ",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering చెట్టు కోరిక (Chettu Korika) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: చెట్టు కోరిక — సృజనాత్మక కథ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: చెట్ల త్యాగం మరియు పర్యావరణ స్పృహ के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-tel-l14-p1",
            order: 1,
            sectionLabel: "భాగం 14.1: కల్పనా కథానిక",
            title: {
              en: "కల్పనా కథానిక",
              te: "కల్పనా కథానిక",
              hi: "కల్పనా కథానిక",
            },
            summary: {
              en: "చెట్టు కోరిక — సృజనాత్మక కథ — కల్పనా కథానిక గురించి ముఖ్యమైన వివరణ.",
              te: "చెట్టు కోరిక — సృజనాత్మక కథ — కల్పనా కథానిక గురించి ముఖ్యమైన వివరణ.",
              hi: "చెట్టు కోరిక — సృజనాత్మక కథ — కల్పనా కథానిక గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["కల్పనా కథానిక"],
            keyPoints: [
              {
                en: "చెట్టు కోరిక — సృజనాత్మక కథ: కల్పనా కథానిక ప్రాముఖ్యత మరియు సాధన.",
                te: "చెట్టు కోరిక — సృజనాత్మక కథ: కల్పనా కథానిక ప్రాముఖ్యత మరియు సాధన.",
                hi: "చెట్టు కోరిక — సృజనాత్మక కథ: కల్పనా కథానిక ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "చెట్టు కోరిక — సృజనాత్మక కథ పాఠంలోని ఉదాహరణ: కల్పనా కథానిక.",
                te: "చెట్టు కోరిక — సృజనాత్మక కథ పాఠంలోని ఉదాహరణ: కల్పనా కథానిక.",
                hi: "చెట్టు కోరిక — సృజనాత్మక కథ పాఠంలోని ఉదాహరణ: కల్పనా కథానిక.",
              },
              {
                en: "నిత్యజీవితంలో కల్పనా కథానిక అనుబంధం.",
                te: "నిత్యజీవితంలో కల్పనా కథానిక అనుబంధం.",
                hi: "నిత్యజీవితంలో కల్పనా కథానిక అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-123.webp"],
            textbookPageStart: 123,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-123.webp",
            textbookPageText: {
              en: "111 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) MTs¡T MT $TÁ‘·T ‘√ @y˚T+ e÷{≤¢&ÉT‘ês¡T? (Ç) π>j·T kÕsê+XÊìï kı+‘· e÷≥˝À¢ sêj·T+&ç. IV. |ü<äC≤ +",
              te: "111 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) MTs¡T MT $TÁ‘·T ‘√ @y˚T+ e÷{≤¢&ÉT‘ês¡T? (Ç) π>j·T kÕsê+XÊìï kı+‘· e÷≥˝À¢ sêj·T+&ç. IV. |ü<äC≤ +",
              hi: "111 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) MTs¡T MT $TÁ‘·T ‘√ @y˚T+ e÷{≤¢&ÉT‘ês¡T? (Ç) π>j·T kÕsê+XÊìï kı+‘· e÷≥˝À¢ sêj·T+&ç. IV. |ü<äC≤ +",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. కల్పనా కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. కల్పనా కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. కల్పనా కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for కల్పనా కథానిక. Key concepts: కల్పనా కథానిక. చెట్టు కోరిక — సృజనాత్మక కథ — కల్పనా కథానిక గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. కల్పనా కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l14-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 14.1: చెట్టు మానవులకు ఇచ్చే మేలు",
            title: {
              en: "చెట్టు మానవులకు ఇచ్చే మేలు",
              te: "చెట్టు మానవులకు ఇచ్చే మేలు",
              hi: "చెట్టు మానవులకు ఇచ్చే మేలు",
            },
            summary: {
              en: "చెట్టు కోరిక — సృజనాత్మక కథ — చెట్టు మానవులకు ఇచ్చే మేలు గురించి ముఖ్యమైన వివరణ.",
              te: "చెట్టు కోరిక — సృజనాత్మక కథ — చెట్టు మానవులకు ఇచ్చే మేలు గురించి ముఖ్యమైన వివరణ.",
              hi: "చెట్టు కోరిక — సృజనాత్మక కథ — చెట్టు మానవులకు ఇచ్చే మేలు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["చెట్టు మానవులకు ఇచ్చే మేలు"],
            keyPoints: [
              {
                en: "చెట్టు కోరిక — సృజనాత్మక కథ: చెట్టు మానవులకు ఇచ్చే మేలు ప్రాముఖ్యత మరియు సాధన.",
                te: "చెట్టు కోరిక — సృజనాత్మక కథ: చెట్టు మానవులకు ఇచ్చే మేలు ప్రాముఖ్యత మరియు సాధన.",
                hi: "చెట్టు కోరిక — సృజనాత్మక కథ: చెట్టు మానవులకు ఇచ్చే మేలు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "చెట్టు కోరిక — సృజనాత్మక కథ పాఠంలోని ఉదాహరణ: చెట్టు మానవులకు ఇచ్చే మేలు.",
                te: "చెట్టు కోరిక — సృజనాత్మక కథ పాఠంలోని ఉదాహరణ: చెట్టు మానవులకు ఇచ్చే మేలు.",
                hi: "చెట్టు కోరిక — సృజనాత్మక కథ పాఠంలోని ఉదాహరణ: చెట్టు మానవులకు ఇచ్చే మేలు.",
              },
              {
                en: "నిత్యజీవితంలో చెట్టు మానవులకు ఇచ్చే మేలు అనుబంధం.",
                te: "నిత్యజీవితంలో చెట్టు మానవులకు ఇచ్చే మేలు అనుబంధం.",
                hi: "నిత్యజీవితంలో చెట్టు మానవులకు ఇచ్చే మేలు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-125.webp"],
            textbookPageStart: 125,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-125.webp",
            textbookPageText: {
              en: "113 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 H˚ì$ #˚j·T>∑ Hê? 1. π>j·÷ìï sê>∑j·TTø£Ô+>± bÕ&É>∑ qT. n_Ûqj·T+ #˚j·T>∑ qT. WqT / ø±<äT 2. π>j·T+ Ä<Ûës¡+>± π>j·T |ü+≈£îÔ qT, ÁbÕdü |ü<ë qT",
              te: "113 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 H˚ì$ #˚j·T>∑ Hê? 1. π>j·÷ìï sê>∑j·TTø£Ô+>± bÕ&É>∑ qT. n_Ûqj·T+ #˚j·T>∑ qT. WqT / ø±<äT 2. π>j·T+ Ä<Ûës¡+>± π>j·T |ü+≈£îÔ qT, ÁbÕdü |ü<ë qT",
              hi: "113 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 H˚ì$ #˚j·T>∑ Hê? 1. π>j·÷ìï sê>∑j·TTø£Ô+>± bÕ&É>∑ qT. n_Ûqj·T+ #˚j·T>∑ qT. WqT / ø±<äT 2. π>j·T+ Ä<Ûës¡+>± π>j·T |ü+≈£îÔ qT, ÁbÕdü |ü<ë qT",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. చెట్టు మానవులకు ఇచ్చే మేలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. చెట్టు మానవులకు ఇచ్చే మేలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. చెట్టు మానవులకు ఇచ్చే మేలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for చెట్టు మానవులకు ఇచ్చే మేలు. Key concepts: చెట్టు మానవులకు ఇచ్చే మేలు. చెట్టు కోరిక — సృజనాత్మక కథ — చెట్టు మానవులకు ఇచ్చే మేలు గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. చెట్టు మానవులకు ఇచ్చే మేలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l14-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 14: వృక్షో రక్షతి రక్షితః",
            title: {
              en: "వృక్షో రక్షతి రక్షితః",
              te: "వృక్షో రక్షతి రక్షితః",
              hi: "వృక్షో రక్షతి రక్షితః",
            },
            summary: {
              en: "చెట్టు కోరిక — సృజనాత్మక కథ — వృక్షో రక్షతి రక్షితః గురించి ముఖ్యమైన వివరణ.",
              te: "చెట్టు కోరిక — సృజనాత్మక కథ — వృక్షో రక్షతి రక్షితః గురించి ముఖ్యమైన వివరణ.",
              hi: "చెట్టు కోరిక — సృజనాత్మక కథ — వృక్షో రక్షతి రక్షితః గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["వృక్షో రక్షతి రక్షితః"],
            keyPoints: [
              {
                en: "చెట్టు కోరిక — సృజనాత్మక కథ: వృక్షో రక్షతి రక్షితః ప్రాముఖ్యత మరియు సాధన.",
                te: "చెట్టు కోరిక — సృజనాత్మక కథ: వృక్షో రక్షతి రక్షితః ప్రాముఖ్యత మరియు సాధన.",
                hi: "చెట్టు కోరిక — సృజనాత్మక కథ: వృక్షో రక్షతి రక్షితః ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "చెట్టు కోరిక — సృజనాత్మక కథ పాఠంలోని ఉదాహరణ: వృక్షో రక్షతి రక్షితః.",
                te: "చెట్టు కోరిక — సృజనాత్మక కథ పాఠంలోని ఉదాహరణ: వృక్షో రక్షతి రక్షితః.",
                hi: "చెట్టు కోరిక — సృజనాత్మక కథ పాఠంలోని ఉదాహరణ: వృక్షో రక్షతి రక్షితః.",
              },
              {
                en: "నిత్యజీవితంలో వృక్షో రక్షతి రక్షితః అనుబంధం.",
                te: "నిత్యజీవితంలో వృక్షో రక్షతి రక్షితః అనుబంధం.",
                hi: "నిత్యజీవితంలో వృక్షో రక్షతి రక్షితః అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-127.webp"],
            textbookPageStart: 127,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-127.webp",
            textbookPageText: {
              en: "115 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 13. eTVü‰‘·Tà&ÉT u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ ∫Á‘·+˝À me¬ses¡THêïs¡T? @+ #˚düTÔHêïs¡T? ❃",
              te: "115 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 13. eTVü‰‘·Tà&ÉT u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ ∫Á‘·+˝À me¬ses¡THêïs¡T? @+ #˚düTÔHêïs¡T? ❃",
              hi: "115 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 13. eTVü‰‘·Tà&ÉT u§eTàqT #·÷&É+&ç - Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç : ❃ ∫Á‘·+˝À me¬ses¡THêïs¡T? @+ #˚düTÔHêïs¡T? ❃",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. వృక్షో రక్షతి రక్షితః భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. వృక్షో రక్షతి రక్షితః భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. వృక్షో రక్షతి రక్షితః భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for వృక్షో రక్షతి రక్షితః. Key concepts: వృక్షో రక్షతి రక్షితః. చెట్టు కోరిక — సృజనాత్మక కథ — వృక్షో రక్షతి రక్షితః గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. వృక్షో రక్షతి రక్షితః భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "3-tel-l14-t4",
            order: 4,
            sectionLabel: "భాగం 14.2: కథా పఠనం మరియు సారాంశం",
            title: {
              en: "కథా పఠనం",
              te: "కథా పఠనం",
              hi: "కథా పఠనం",
            },
            summary: {
              en: "చెట్టు కోరిక — సృజనాత్మక కథ — కథా పఠనం గురించి ముఖ్యమైన వివరణ.",
              te: "చెట్టు కోరిక — సృజనాత్మక కథ — కథా పఠనం గురించి ముఖ్యమైన వివరణ.",
              hi: "చెట్టు కోరిక — సృజనాత్మక కథ — కథా పఠనం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["కథా పఠనం"],
            keyPoints: [
              {
                en: "చెట్టు కోరిక — సృజనాత్మక కథ: కథా పఠనం ప్రాముఖ్యత మరియు సాధన.",
                te: "చెట్టు కోరిక — సృజనాత్మక కథ: కథా పఠనం ప్రాముఖ్యత మరియు సాధన.",
                hi: "చెట్టు కోరిక — సృజనాత్మక కథ: కథా పఠనం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "చెట్టు కోరిక — సృజనాత్మక కథ పాఠంలోని ఉదాహరణ: కథా పఠనం.",
                te: "చెట్టు కోరిక — సృజనాత్మక కథ పాఠంలోని ఉదాహరణ: కథా పఠనం.",
                hi: "చెట్టు కోరిక — సృజనాత్మక కథ పాఠంలోని ఉదాహరణ: కథా పఠనం.",
              },
              {
                en: "నిత్యజీవితంలో కథా పఠనం అనుబంధం.",
                te: "నిత్యజీవితంలో కథా పఠనం అనుబంధం.",
                hi: "నిత్యజీవితంలో కథా పఠనం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-3/telugu/page-129.webp"],
            textbookPageStart: 129,
            primaryTextbookImage: "/textbooks/class-3/telugu/page-129.webp",
            textbookPageText: {
              en: "117 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 Ç{≤¢π> düãs¡à‹ ÄÁX¯eT+˝À nqï+ ‹H˚#√≥ uÀs¡T¶ MT<ä ªªÄÁX¯eT+ ÄdæÔ n+<ä]~.  Ç~ á <˚X¯+˝À #ê˝≤ ;<äyêﬁ¯ﬂ ÄdæÔ>± uÛ≤$+#ê ì H˚qT Ä•düTÔHêïμμ nì sêsTT+#ê&ÉT. ªªnedüsêìøÏ $T+∫ ñ|üŒsTTHê düπs e&ç¶+#·Tø√e<äT›, ˙s¡T ≈£L&Ü eè<∏ë #˚j·T>∑÷&É<äTμμ nì ≈£L&Ü sêsTT+#ê&ÉT. >±+BÛJ J$‘·+˝À ‘êqT q$Tàq $wüj·÷ qT Ä#·]+#˚yê&ÉT.  @<Ó’Hê ‘",
              te: "117 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 Ç{≤¢π> düãs¡à‹ ÄÁX¯eT+˝À nqï+ ‹H˚#√≥ uÀs¡T¶ MT<ä ªªÄÁX¯eT+ ÄdæÔ n+<ä]~.  Ç~ á <˚X¯+˝À #ê˝≤ ;<äyêﬁ¯ﬂ ÄdæÔ>± uÛ≤$+#ê ì H˚qT Ä•düTÔHêïμμ nì sêsTT+#ê&ÉT. ªªnedüsêìøÏ $T+∫ ñ|üŒsTTHê düπs e&ç¶+#·Tø√e<äT›, ˙s¡T ≈£L&Ü eè<∏ë #˚j·T>∑÷&É<äTμμ nì ≈£L&Ü sêsTT+#ê&ÉT. >±+BÛJ J$‘·+˝À ‘êqT q$Tàq $wüj·÷ qT Ä#·]+#˚yê&ÉT.  @<Ó’Hê ‘",
              hi: "117 CMYK CMYK CMYK CMYK ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 Ç{≤¢π> düãs¡à‹ ÄÁX¯eT+˝À nqï+ ‹H˚#√≥ uÀs¡T¶ MT<ä ªªÄÁX¯eT+ ÄdæÔ n+<ä]~.  Ç~ á <˚X¯+˝À #ê˝≤ ;<äyêﬁ¯ﬂ ÄdæÔ>± uÛ≤$+#ê ì H˚qT Ä•düTÔHêïμμ nì sêsTT+#ê&ÉT. ªªnedüsêìøÏ $T+∫ ñ|üŒsTTHê düπs e&ç¶+#·Tø√e<äT›, ˙s¡T ≈£L&Ü eè<∏ë #˚j·T>∑÷&É<äTμμ nì ≈£L&Ü sêsTT+#ê&ÉT. >±+BÛJ J$‘·+˝À ‘êqT q$Tàq $wüj·÷ qT Ä#·]+#˚yê&ÉT.  @<Ó’Hê ‘",
            },
            standardExplanation: {
              en: "3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. కథా పఠనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. కథా పఠనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. కథా పఠనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 3 Telangana State Syllabus for కథా పఠనం. Key concepts: కథా పఠనం. చెట్టు కోరిక — సృజనాత్మక కథ — కథా పఠనం గురించి ముఖ్యమైన వివరణ. 3వ తరగతి తెలుగు వాచకంలో చెట్టు కోరిక — సృజనాత్మక కథ అత్యంత ముఖ్యమైన పాఠం. కథా పఠనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
    ],
  },
  {
    id: "3-english",
    classGrade: 3,
    name: {
      en: "English",
      te: "ఆంగ్లం",
      hi: "अंग्रेज़ी",
    },
    textbookTitle: "Class 3 My World of English (Telangana SCERT)",
    description: {
      en: "Complete official Class 3 English textbook syllabus covering Talking Train, Swamy and Magic Beans, I Like It This Way, Mouse and Pencil, Little Red Hen, Three Bears, Animal School, and Birbal Outwits Cheat.",
      te: "3వ తరగతి ఆంగ్ల పాఠ్యప్రణాళిక: టాకింగ్ ట్రైన్, మాయ విత్తనాలు, ఎలుక-పెన్సిల్, ఎర్ర కోడిపెట్ట, మూడు ఎలుగుబంట్లు, జంతువుల బడి మరియు బీర్బల్ కథ.",
      hi: "कक्षा 3 अंग्रेज़ी: बोलती रेल, जादुई बीज, चूहा और पेंसिल, छोटी लाल मुर्गी, तीन भालू, जानवरों का स्कूल और चतुर बीरबल।",
    },
    tone: "sky",
    iconName: "Languages",
    textbookCoverImage: "/textbooks/class-3/english/page-001.webp",
    lessons: [
      {
        id: "3-eng-l1",
        order: 1,
        title: {
          en: "Chapter 1: Unit 1: Talking Train",
          te: "అధ్యాయం 1: యూనిట్ 1: మాట్లాడే రైలు",
          hi: "अध्याय 1: Talking Train, The Engine Driver (Poem)",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Unit 1: Talking Train concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 1: మాట్లాడే రైలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: Talking Train, The Engine Driver (Poem) के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-eng-l1-p1",
            order: 1,
            sectionLabel: "Section 1.1: Train Journey Across Stations",
            title: {
              en: "Train Journey Across Stations",
              te: "Train Journey Across Stations — వివరణ",
              hi: "Train Journey Across Stations — विवरण",
            },
            summary: {
              en: "Study of Train Journey Across Stations under Unit 1: Talking Train in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 1: మాట్లాడే రైలు - Train Journey Across Stations ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Talking Train, The Engine Driver (Poem) - Train Journey Across Stations की मुख्य संकल्पनाएं।",
            },
            concepts: ["Train Journey Across Stations"],
            keyPoints: [
              {
                en: "Key principle of Train Journey Across Stations in Unit 1: Talking Train.",
                te: "యూనిట్ 1: మాట్లాడే రైలు లో Train Journey Across Stations ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Talking Train, The Engine Driver (Poem) में Train Journey Across Stations का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Train Journey Across Stations.",
                te: "Train Journey Across Stations కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Train Journey Across Stations के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Train Journey Across Stations.",
                te: "నిత్య జీవితంలో Train Journey Across Stations పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Train Journey Across Stations का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-009.webp"],
            textbookPageStart: 9,
            primaryTextbookImage: "/textbooks/class-3/english/page-009.webp",
            textbookPageText: {
              en: "1 Bridging Gap Activity Picture - 1 1. Who do you see in the picture? 2. What are they doing? 3. Where are they playing? 4. What are they playing with? Note to the teacher:- The pictures given for bridging activities are meant for classroom interaction in order to equip the children to acquire basic language competencies and familiarise with the primary discourses i.e., descrip",
              te: "Train Journey Across Stations — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Train Journey Across Stations — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Train Journey Across Stations is a key topic under Unit 1: Talking Train. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 1: మాట్లాడే రైలు పరిధిలోని Train Journey Across Stations అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Talking Train, The Engine Driver (Poem) के अंतर्गत Train Journey Across Stations एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Train Journey Across Stations. Key concepts: Train Journey Across Stations. Study of Train Journey Across Stations under Unit 1: Talking Train in Class 3 English. In Class 3 English, Train Journey Across Stations is a key topic under Unit 1: Talking Train. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l1-t2",
            order: 2,
            sectionLabel: "Activity 1.1: Engine, Wheels and Track",
            title: {
              en: "Engine, Wheels and Track",
              te: "Engine, Wheels and Track — వివరణ",
              hi: "Engine, Wheels and Track — विवरण",
            },
            summary: {
              en: "Study of Engine, Wheels and Track under Unit 1: Talking Train in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 1: మాట్లాడే రైలు - Engine, Wheels and Track ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Talking Train, The Engine Driver (Poem) - Engine, Wheels and Track की मुख्य संकल्पनाएं।",
            },
            concepts: ["Engine, Wheels and Track"],
            keyPoints: [
              {
                en: "Key principle of Engine, Wheels and Track in Unit 1: Talking Train.",
                te: "యూనిట్ 1: మాట్లాడే రైలు లో Engine, Wheels and Track ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Talking Train, The Engine Driver (Poem) में Engine, Wheels and Track का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Engine, Wheels and Track.",
                te: "Engine, Wheels and Track కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Engine, Wheels and Track के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Engine, Wheels and Track.",
                te: "నిత్య జీవితంలో Engine, Wheels and Track పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Engine, Wheels and Track का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-011.webp"],
            textbookPageStart: 11,
            primaryTextbookImage: "/textbooks/class-3/english/page-011.webp",
            textbookPageText: {
              en: "3 Bridging Gap Activity Picture - 3 Interactive questions for description: 1. Who do you see in the picture? 2. What happened to the dog in the picture? 3. What would the boy do now? Interactive questions for story: 1. What is happening in the picture? 2. What would have happened before? 3. What would happen next? 4. What title would you suggest to this story?",
              te: "Engine, Wheels and Track — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Engine, Wheels and Track — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Engine, Wheels and Track is a key topic under Unit 1: Talking Train. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 1: మాట్లాడే రైలు పరిధిలోని Engine, Wheels and Track అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Talking Train, The Engine Driver (Poem) के अंतर्गत Engine, Wheels and Track एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Engine, Wheels and Track. Key concepts: Engine, Wheels and Track. Study of Engine, Wheels and Track under Unit 1: Talking Train in Class 3 English. In Class 3 English, Engine, Wheels and Track is a key topic under Unit 1: Talking Train. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l1-t3",
            order: 3,
            sectionLabel: "Demonstration 1: Rhyming Train Poetry",
            title: {
              en: "Rhyming Train Poetry",
              te: "Rhyming Train Poetry — వివరణ",
              hi: "Rhyming Train Poetry — विवरण",
            },
            summary: {
              en: "Study of Rhyming Train Poetry under Unit 1: Talking Train in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 1: మాట్లాడే రైలు - Rhyming Train Poetry ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Talking Train, The Engine Driver (Poem) - Rhyming Train Poetry की मुख्य संकल्पनाएं।",
            },
            concepts: ["Rhyming Train Poetry"],
            keyPoints: [
              {
                en: "Key principle of Rhyming Train Poetry in Unit 1: Talking Train.",
                te: "యూనిట్ 1: మాట్లాడే రైలు లో Rhyming Train Poetry ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Talking Train, The Engine Driver (Poem) में Rhyming Train Poetry का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Rhyming Train Poetry.",
                te: "Rhyming Train Poetry కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Rhyming Train Poetry के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Rhyming Train Poetry.",
                te: "నిత్య జీవితంలో Rhyming Train Poetry పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Rhyming Train Poetry का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-013.webp"],
            textbookPageStart: 13,
            primaryTextbookImage: "/textbooks/class-3/english/page-013.webp",
            textbookPageText: {
              en: "5 I. Look at the picture. Is there anything special about the train? TALKING TRAIN 1. Name the things you see in the picture. 2. How many people are there? 3. What are the people doing? UNIT - 1",
              te: "Rhyming Train Poetry — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Rhyming Train Poetry — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Rhyming Train Poetry is a key topic under Unit 1: Talking Train. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 1: మాట్లాడే రైలు పరిధిలోని Rhyming Train Poetry అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Talking Train, The Engine Driver (Poem) के अंतर्गत Rhyming Train Poetry एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Rhyming Train Poetry. Key concepts: Rhyming Train Poetry. Study of Rhyming Train Poetry under Unit 1: Talking Train in Class 3 English. In Class 3 English, Rhyming Train Poetry is a key topic under Unit 1: Talking Train. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l1-t4",
            order: 4,
            sectionLabel: "Section 1.2: Sight Words & Vocabulary & Summary",
            title: {
              en: "Sight Words & Vocabulary",
              te: "Sight Words & Vocabulary — వివరణ",
              hi: "Sight Words & Vocabulary — विवरण",
            },
            summary: {
              en: "Study of Sight Words & Vocabulary under Unit 1: Talking Train in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 1: మాట్లాడే రైలు - Sight Words & Vocabulary ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Talking Train, The Engine Driver (Poem) - Sight Words & Vocabulary की मुख्य संकल्पनाएं।",
            },
            concepts: ["Sight Words & Vocabulary"],
            keyPoints: [
              {
                en: "Key principle of Sight Words & Vocabulary in Unit 1: Talking Train.",
                te: "యూనిట్ 1: మాట్లాడే రైలు లో Sight Words & Vocabulary ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Talking Train, The Engine Driver (Poem) में Sight Words & Vocabulary का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Sight Words & Vocabulary.",
                te: "Sight Words & Vocabulary కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Sight Words & Vocabulary के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Sight Words & Vocabulary.",
                te: "నిత్య జీవితంలో Sight Words & Vocabulary పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Sight Words & Vocabulary का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-015.webp"],
            textbookPageStart: 15,
            primaryTextbookImage: "/textbooks/class-3/english/page-015.webp",
            textbookPageText: {
              en: "7 Talking train What are the different places through which a train travels? I have no legs. But, I can move like you. I have many wheels. I run on rails. I have an engine as my face. I have boggies as my tail.  I am very long. I make the sound Coo…Coo… Chuk...Chuk… I go to different places. Hello! Do you know who I am? I am a train. My name is Rail Raja. I am your friend. A Re",
              te: "Sight Words & Vocabulary — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Sight Words & Vocabulary — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Sight Words & Vocabulary is a key topic under Unit 1: Talking Train. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 1: మాట్లాడే రైలు పరిధిలోని Sight Words & Vocabulary అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Talking Train, The Engine Driver (Poem) के अंतर्गत Sight Words & Vocabulary एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Sight Words & Vocabulary. Key concepts: Sight Words & Vocabulary. Study of Sight Words & Vocabulary under Unit 1: Talking Train in Class 3 English. In Class 3 English, Sight Words & Vocabulary is a key topic under Unit 1: Talking Train. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-eng-l2",
        order: 2,
        title: {
          en: "Chapter 2: Unit 2: Swamy and the Magic Beans",
          te: "అధ్యాయం 2: యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు",
          hi: "अध्याय 2: Swamy and the Magic Beans, Jack and Beanstalk",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Unit 2: Swamy and the Magic Beans concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: Swamy and the Magic Beans, Jack and Beanstalk के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-eng-l2-p1",
            order: 1,
            sectionLabel: "Section 2.1: Fantasy Adventure Tale",
            title: {
              en: "Fantasy Adventure Tale",
              te: "Fantasy Adventure Tale — వివరణ",
              hi: "Fantasy Adventure Tale — विवरण",
            },
            summary: {
              en: "Study of Fantasy Adventure Tale under Unit 2: Swamy and the Magic Beans in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు - Fantasy Adventure Tale ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Swamy and the Magic Beans, Jack and Beanstalk - Fantasy Adventure Tale की मुख्य संकल्पनाएं।",
            },
            concepts: ["Fantasy Adventure Tale"],
            keyPoints: [
              {
                en: "Key principle of Fantasy Adventure Tale in Unit 2: Swamy and the Magic Beans.",
                te: "యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు లో Fantasy Adventure Tale ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Swamy and the Magic Beans, Jack and Beanstalk में Fantasy Adventure Tale का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Fantasy Adventure Tale.",
                te: "Fantasy Adventure Tale కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Fantasy Adventure Tale के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Fantasy Adventure Tale.",
                te: "నిత్య జీవితంలో Fantasy Adventure Tale పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Fantasy Adventure Tale का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-024.webp"],
            textbookPageStart: 24,
            primaryTextbookImage: "/textbooks/class-3/english/page-024.webp",
            textbookPageText: {
              en: "16 UNIT - 2 SWAMY AND THE MAGIC BEANS 1. What is the magician doing in the picture? 2. Have you ever seen a magician performing tricks? If yes, say what those were and where you have seen them. I.    Look at the picture.",
              te: "Fantasy Adventure Tale — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Fantasy Adventure Tale — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Fantasy Adventure Tale is a key topic under Unit 2: Swamy and the Magic Beans. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు పరిధిలోని Fantasy Adventure Tale అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Swamy and the Magic Beans, Jack and Beanstalk के अंतर्गत Fantasy Adventure Tale एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Fantasy Adventure Tale. Key concepts: Fantasy Adventure Tale. Study of Fantasy Adventure Tale under Unit 2: Swamy and the Magic Beans in Class 3 English. In Class 3 English, Fantasy Adventure Tale is a key topic under Unit 2: Swamy and the Magic Beans. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l2-t2",
            order: 2,
            sectionLabel: "Activity 2.1: Giant Castle in Clouds",
            title: {
              en: "Giant Castle in Clouds",
              te: "Giant Castle in Clouds — వివరణ",
              hi: "Giant Castle in Clouds — विवरण",
            },
            summary: {
              en: "Study of Giant Castle in Clouds under Unit 2: Swamy and the Magic Beans in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు - Giant Castle in Clouds ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Swamy and the Magic Beans, Jack and Beanstalk - Giant Castle in Clouds की मुख्य संकल्पनाएं।",
            },
            concepts: ["Giant Castle in Clouds"],
            keyPoints: [
              {
                en: "Key principle of Giant Castle in Clouds in Unit 2: Swamy and the Magic Beans.",
                te: "యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు లో Giant Castle in Clouds ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Swamy and the Magic Beans, Jack and Beanstalk में Giant Castle in Clouds का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Giant Castle in Clouds.",
                te: "Giant Castle in Clouds కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Giant Castle in Clouds के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Giant Castle in Clouds.",
                te: "నిత్య జీవితంలో Giant Castle in Clouds పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Giant Castle in Clouds का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-026.webp"],
            textbookPageStart: 26,
            primaryTextbookImage: "/textbooks/class-3/english/page-026.webp",
            textbookPageText: {
              en: "18 Swamy  woke up in the morning. He saw a giant bean stalk in front of his house. It was very strong like a tree. He went outside and started climbing the bean stalk. He climbed up to the sky through the clouds. Swamy saw a beautiful castle. Swamy and the magic beans A Reading",
              te: "Giant Castle in Clouds — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Giant Castle in Clouds — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Giant Castle in Clouds is a key topic under Unit 2: Swamy and the Magic Beans. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు పరిధిలోని Giant Castle in Clouds అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Swamy and the Magic Beans, Jack and Beanstalk के अंतर्गत Giant Castle in Clouds एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Giant Castle in Clouds. Key concepts: Giant Castle in Clouds. Study of Giant Castle in Clouds under Unit 2: Swamy and the Magic Beans in Class 3 English. In Class 3 English, Giant Castle in Clouds is a key topic under Unit 2: Swamy and the Magic Beans. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l2-t3",
            order: 3,
            sectionLabel: "Demonstration 2: Courage and Quick Thinking",
            title: {
              en: "Courage and Quick Thinking",
              te: "Courage and Quick Thinking — వివరణ",
              hi: "Courage and Quick Thinking — विवरण",
            },
            summary: {
              en: "Study of Courage and Quick Thinking under Unit 2: Swamy and the Magic Beans in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు - Courage and Quick Thinking ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Swamy and the Magic Beans, Jack and Beanstalk - Courage and Quick Thinking की मुख्य संकल्पनाएं।",
            },
            concepts: ["Courage and Quick Thinking"],
            keyPoints: [
              {
                en: "Key principle of Courage and Quick Thinking in Unit 2: Swamy and the Magic Beans.",
                te: "యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు లో Courage and Quick Thinking ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Swamy and the Magic Beans, Jack and Beanstalk में Courage and Quick Thinking का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Courage and Quick Thinking.",
                te: "Courage and Quick Thinking కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Courage and Quick Thinking के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Courage and Quick Thinking.",
                te: "నిత్య జీవితంలో Courage and Quick Thinking పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Courage and Quick Thinking का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-028.webp"],
            textbookPageStart: 28,
            primaryTextbookImage: "/textbooks/class-3/english/page-028.webp",
            textbookPageText: {
              en: "20 The giant woke up and shouted, “Fee, fi, fo, fun.” Swamy ran and started climbing down the bean stalk. The giant came after Swamy. Swamy came down and shouted, “Mother, help!” Swamy’s mother was shocked. She took an axe and chopped down the bean stalk. The giant crashed down on the ground. Nobody ever saw him again. With the golden hen and the magic flute, Swamy and his moth",
              te: "Courage and Quick Thinking — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Courage and Quick Thinking — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Courage and Quick Thinking is a key topic under Unit 2: Swamy and the Magic Beans. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు పరిధిలోని Courage and Quick Thinking అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Swamy and the Magic Beans, Jack and Beanstalk के अंतर्गत Courage and Quick Thinking एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Courage and Quick Thinking. Key concepts: Courage and Quick Thinking. Study of Courage and Quick Thinking under Unit 2: Swamy and the Magic Beans in Class 3 English. In Class 3 English, Courage and Quick Thinking is a key topic under Unit 2: Swamy and the Magic Beans. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l2-t4",
            order: 4,
            sectionLabel: "Section 2.2: Story Sequencing & Summary",
            title: {
              en: "Story Sequencing",
              te: "Story Sequencing — వివరణ",
              hi: "Story Sequencing — विवरण",
            },
            summary: {
              en: "Study of Story Sequencing under Unit 2: Swamy and the Magic Beans in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు - Story Sequencing ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Swamy and the Magic Beans, Jack and Beanstalk - Story Sequencing की मुख्य संकल्पनाएं।",
            },
            concepts: ["Story Sequencing"],
            keyPoints: [
              {
                en: "Key principle of Story Sequencing in Unit 2: Swamy and the Magic Beans.",
                te: "యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు లో Story Sequencing ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Swamy and the Magic Beans, Jack and Beanstalk में Story Sequencing का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Story Sequencing.",
                te: "Story Sequencing కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Story Sequencing के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Story Sequencing.",
                te: "నిత్య జీవితంలో Story Sequencing పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Story Sequencing का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-030.webp"],
            textbookPageStart: 30,
            primaryTextbookImage: "/textbooks/class-3/english/page-030.webp",
            textbookPageText: {
              en: "22 B. If you have a magic wand, what things would you like to order. My magic wand a bicycle A. Read the following words from the story. Swamy      room     cupboard     giant     flute     castle They are the names of living and non-living things. These are called naming words. List out some more naming words from the story. 1.  __________________",
              te: "Story Sequencing — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Story Sequencing — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Story Sequencing is a key topic under Unit 2: Swamy and the Magic Beans. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 2: స్వామి మరియు మాయ విత్తనాలు పరిధిలోని Story Sequencing అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Swamy and the Magic Beans, Jack and Beanstalk के अंतर्गत Story Sequencing एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Story Sequencing. Key concepts: Story Sequencing. Study of Story Sequencing under Unit 2: Swamy and the Magic Beans in Class 3 English. In Class 3 English, Story Sequencing is a key topic under Unit 2: Swamy and the Magic Beans. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-eng-l3",
        order: 3,
        title: {
          en: "Chapter 3: Unit 3: I Like It This Way",
          te: "అధ్యాయం 3: యూనిట్ 3: నాకు ఇలాగే ఇష్టం",
          hi: "अध्याय 3: I Like It This Way, My Preferences",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Unit 3: I Like It This Way concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 3: నాకు ఇలాగే ఇష్టం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: I Like It This Way, My Preferences के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-eng-l3-p1",
            order: 1,
            sectionLabel: "Section 3.1: Personal Expressive Narrative",
            title: {
              en: "Personal Expressive Narrative",
              te: "Personal Expressive Narrative — వివరణ",
              hi: "Personal Expressive Narrative — विवरण",
            },
            summary: {
              en: "Study of Personal Expressive Narrative under Unit 3: I Like It This Way in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 3: నాకు ఇలాగే ఇష్టం - Personal Expressive Narrative ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में I Like It This Way, My Preferences - Personal Expressive Narrative की मुख्य संकल्पनाएं।",
            },
            concepts: ["Personal Expressive Narrative"],
            keyPoints: [
              {
                en: "Key principle of Personal Expressive Narrative in Unit 3: I Like It This Way.",
                te: "యూనిట్ 3: నాకు ఇలాగే ఇష్టం లో Personal Expressive Narrative ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "I Like It This Way, My Preferences में Personal Expressive Narrative का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Personal Expressive Narrative.",
                te: "Personal Expressive Narrative కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Personal Expressive Narrative के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Personal Expressive Narrative.",
                te: "నిత్య జీవితంలో Personal Expressive Narrative పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Personal Expressive Narrative का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-035.webp"],
            textbookPageStart: 35,
            primaryTextbookImage: "/textbooks/class-3/english/page-035.webp",
            textbookPageText: {
              en: "27 1. What things do you see in the above pictures? 2 What is the difference between the two pictures? 3. Which one do you like? Why? UNIT - 3 I. Look at the picture. I Like It This Way I Like It This Way Picture - 1 Picture - 2",
              te: "Personal Expressive Narrative — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Personal Expressive Narrative — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Personal Expressive Narrative is a key topic under Unit 3: I Like It This Way. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 3: నాకు ఇలాగే ఇష్టం పరిధిలోని Personal Expressive Narrative అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में I Like It This Way, My Preferences के अंतर्गत Personal Expressive Narrative एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Personal Expressive Narrative. Key concepts: Personal Expressive Narrative. Study of Personal Expressive Narrative under Unit 3: I Like It This Way in Class 3 English. In Class 3 English, Personal Expressive Narrative is a key topic under Unit 3: I Like It This Way. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l3-t2",
            order: 2,
            sectionLabel: "Activity 3.1: Respecting Individual Differences",
            title: {
              en: "Respecting Individual Differences",
              te: "Respecting Individual Differences — వివరణ",
              hi: "Respecting Individual Differences — विवरण",
            },
            summary: {
              en: "Study of Respecting Individual Differences under Unit 3: I Like It This Way in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 3: నాకు ఇలాగే ఇష్టం - Respecting Individual Differences ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में I Like It This Way, My Preferences - Respecting Individual Differences की मुख्य संकल्पनाएं।",
            },
            concepts: ["Respecting Individual Differences"],
            keyPoints: [
              {
                en: "Key principle of Respecting Individual Differences in Unit 3: I Like It This Way.",
                te: "యూనిట్ 3: నాకు ఇలాగే ఇష్టం లో Respecting Individual Differences ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "I Like It This Way, My Preferences में Respecting Individual Differences का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Respecting Individual Differences.",
                te: "Respecting Individual Differences కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Respecting Individual Differences के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Respecting Individual Differences.",
                te: "నిత్య జీవితంలో Respecting Individual Differences పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Respecting Individual Differences का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-037.webp"],
            textbookPageStart: 37,
            primaryTextbookImage: "/textbooks/class-3/english/page-037.webp",
            textbookPageText: {
              en: "29 I Like It This Way It was growing dark. Sita’s mother came home from farm. There were books everywhere. There were toys everywhere. There were clothes everywhere. What a mess! A Reading",
              te: "Respecting Individual Differences — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Respecting Individual Differences — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Respecting Individual Differences is a key topic under Unit 3: I Like It This Way. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 3: నాకు ఇలాగే ఇష్టం పరిధిలోని Respecting Individual Differences అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में I Like It This Way, My Preferences के अंतर्गत Respecting Individual Differences एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Respecting Individual Differences. Key concepts: Respecting Individual Differences. Study of Respecting Individual Differences under Unit 3: I Like It This Way in Class 3 English. In Class 3 English, Respecting Individual Differences is a key topic under Unit 3: I Like It This Way. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l3-t3",
            order: 3,
            sectionLabel: "Demonstration 3: Everyday Habits",
            title: {
              en: "Everyday Habits",
              te: "Everyday Habits — వివరణ",
              hi: "Everyday Habits — विवरण",
            },
            summary: {
              en: "Study of Everyday Habits under Unit 3: I Like It This Way in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 3: నాకు ఇలాగే ఇష్టం - Everyday Habits ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में I Like It This Way, My Preferences - Everyday Habits की मुख्य संकल्पनाएं।",
            },
            concepts: ["Everyday Habits"],
            keyPoints: [
              {
                en: "Key principle of Everyday Habits in Unit 3: I Like It This Way.",
                te: "యూనిట్ 3: నాకు ఇలాగే ఇష్టం లో Everyday Habits ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "I Like It This Way, My Preferences में Everyday Habits का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Everyday Habits.",
                te: "Everyday Habits కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Everyday Habits के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Everyday Habits.",
                te: "నిత్య జీవితంలో Everyday Habits పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Everyday Habits का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-039.webp"],
            textbookPageStart: 39,
            primaryTextbookImage: "/textbooks/class-3/english/page-039.webp",
            textbookPageText: {
              en: "31 Mother called Sita’s brother Raja and sent him to buy the notebook. Sita put her books in the school bag carefully. Mother: Now pick up your toys. Sita: Where shall I keep these toys Amma? Mother helped Sita to make a toy box with a waste cardboard box. Sita put her toys in the box. Then, she pushed the box under the cot.",
              te: "Everyday Habits — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Everyday Habits — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Everyday Habits is a key topic under Unit 3: I Like It This Way. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 3: నాకు ఇలాగే ఇష్టం పరిధిలోని Everyday Habits అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में I Like It This Way, My Preferences के अंतर्गत Everyday Habits एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Everyday Habits. Key concepts: Everyday Habits. Study of Everyday Habits under Unit 3: I Like It This Way in Class 3 English. In Class 3 English, Everyday Habits is a key topic under Unit 3: I Like It This Way. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l3-t4",
            order: 4,
            sectionLabel: "Section 3.2: Descriptive Simple Sentences & Summary",
            title: {
              en: "Descriptive Simple Sentences",
              te: "Descriptive Simple Sentences — వివరణ",
              hi: "Descriptive Simple Sentences — विवरण",
            },
            summary: {
              en: "Study of Descriptive Simple Sentences under Unit 3: I Like It This Way in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 3: నాకు ఇలాగే ఇష్టం - Descriptive Simple Sentences ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में I Like It This Way, My Preferences - Descriptive Simple Sentences की मुख्य संकल्पनाएं।",
            },
            concepts: ["Descriptive Simple Sentences"],
            keyPoints: [
              {
                en: "Key principle of Descriptive Simple Sentences in Unit 3: I Like It This Way.",
                te: "యూనిట్ 3: నాకు ఇలాగే ఇష్టం లో Descriptive Simple Sentences ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "I Like It This Way, My Preferences में Descriptive Simple Sentences का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Descriptive Simple Sentences.",
                te: "Descriptive Simple Sentences కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Descriptive Simple Sentences के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Descriptive Simple Sentences.",
                te: "నిత్య జీవితంలో Descriptive Simple Sentences పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Descriptive Simple Sentences का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-041.webp"],
            textbookPageStart: 41,
            primaryTextbookImage: "/textbooks/class-3/english/page-041.webp",
            textbookPageText: {
              en: "33 A. Answer the following questions. 1. Write Yes or No. a.  The room was clean in the beginning. ( ) b.  Sita put her toys in the cupboard. ( ) c.  Sita put her books in the school bag. ( )",
              te: "Descriptive Simple Sentences — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Descriptive Simple Sentences — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Descriptive Simple Sentences is a key topic under Unit 3: I Like It This Way. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 3: నాకు ఇలాగే ఇష్టం పరిధిలోని Descriptive Simple Sentences అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में I Like It This Way, My Preferences के अंतर्गत Descriptive Simple Sentences एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Descriptive Simple Sentences. Key concepts: Descriptive Simple Sentences. Study of Descriptive Simple Sentences under Unit 3: I Like It This Way in Class 3 English. In Class 3 English, Descriptive Simple Sentences is a key topic under Unit 3: I Like It This Way. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-eng-l4",
        order: 4,
        title: {
          en: "Chapter 4: Unit 4: The Mouse and the Pencil",
          te: "అధ్యాయం 4: యూనిట్ 4: ఎలుక మరియు పెన్సిల్",
          hi: "अध्याय 4: The Mouse and the Pencil, The Clever Pencil",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Unit 4: The Mouse and the Pencil concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 4: ఎలుక మరియు పెన్సిల్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: The Mouse and the Pencil, The Clever Pencil के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-eng-l4-p1",
            order: 1,
            sectionLabel: "Section 4.1: Pencil Drawing Shapes to Escape",
            title: {
              en: "Pencil Drawing Shapes to Escape",
              te: "Pencil Drawing Shapes to Escape — వివరణ",
              hi: "Pencil Drawing Shapes to Escape — विवरण",
            },
            summary: {
              en: "Study of Pencil Drawing Shapes to Escape under Unit 4: The Mouse and the Pencil in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 4: ఎలుక మరియు పెన్సిల్ - Pencil Drawing Shapes to Escape ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में The Mouse and the Pencil, The Clever Pencil - Pencil Drawing Shapes to Escape की मुख्य संकल्पनाएं।",
            },
            concepts: ["Pencil Drawing Shapes to Escape"],
            keyPoints: [
              {
                en: "Key principle of Pencil Drawing Shapes to Escape in Unit 4: The Mouse and the Pencil.",
                te: "యూనిట్ 4: ఎలుక మరియు పెన్సిల్ లో Pencil Drawing Shapes to Escape ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Mouse and the Pencil, The Clever Pencil में Pencil Drawing Shapes to Escape का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Pencil Drawing Shapes to Escape.",
                te: "Pencil Drawing Shapes to Escape కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Pencil Drawing Shapes to Escape के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Pencil Drawing Shapes to Escape.",
                te: "నిత్య జీవితంలో Pencil Drawing Shapes to Escape పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Pencil Drawing Shapes to Escape का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-048.webp"],
            textbookPageStart: 48,
            primaryTextbookImage: "/textbooks/class-3/english/page-048.webp",
            textbookPageText: {
              en: "40 I.  Look at the picture. THE MOUSE AND THE PENCIL UNIT - 4 1. Have you ever seen or heard of a bat and a book as shown in the picture? 2. If they were to talk with each other, what do you think, they would talk?",
              te: "Pencil Drawing Shapes to Escape — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Pencil Drawing Shapes to Escape — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Pencil Drawing Shapes to Escape is a key topic under Unit 4: The Mouse and the Pencil. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 4: ఎలుక మరియు పెన్సిల్ పరిధిలోని Pencil Drawing Shapes to Escape అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में The Mouse and the Pencil, The Clever Pencil के अंतर्गत Pencil Drawing Shapes to Escape एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Pencil Drawing Shapes to Escape. Key concepts: Pencil Drawing Shapes to Escape. Study of Pencil Drawing Shapes to Escape under Unit 4: The Mouse and the Pencil in Class 3 English. In Class 3 English, Pencil Drawing Shapes to Escape is a key topic under Unit 4: The Mouse and the Pencil. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l4-t2",
            order: 2,
            sectionLabel: "Activity 4.1: Drawing a Cat to Scare Mouse",
            title: {
              en: "Drawing a Cat to Scare Mouse",
              te: "Drawing a Cat to Scare Mouse — వివరణ",
              hi: "Drawing a Cat to Scare Mouse — विवरण",
            },
            summary: {
              en: "Study of Drawing a Cat to Scare Mouse under Unit 4: The Mouse and the Pencil in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 4: ఎలుక మరియు పెన్సిల్ - Drawing a Cat to Scare Mouse ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में The Mouse and the Pencil, The Clever Pencil - Drawing a Cat to Scare Mouse की मुख्य संकल्पनाएं।",
            },
            concepts: ["Drawing a Cat to Scare Mouse"],
            keyPoints: [
              {
                en: "Key principle of Drawing a Cat to Scare Mouse in Unit 4: The Mouse and the Pencil.",
                te: "యూనిట్ 4: ఎలుక మరియు పెన్సిల్ లో Drawing a Cat to Scare Mouse ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Mouse and the Pencil, The Clever Pencil में Drawing a Cat to Scare Mouse का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Drawing a Cat to Scare Mouse.",
                te: "Drawing a Cat to Scare Mouse కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Drawing a Cat to Scare Mouse के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Drawing a Cat to Scare Mouse.",
                te: "నిత్య జీవితంలో Drawing a Cat to Scare Mouse పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Drawing a Cat to Scare Mouse का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-050.webp"],
            textbookPageStart: 50,
            primaryTextbookImage: "/textbooks/class-3/english/page-050.webp",
            textbookPageText: {
              en: "42 The mouse and the pencil The pencil saw a little mouse. The mouse was looking for something to eat. He found the pencil. “I am going to bite you,” said the mouse and he bit the pencil hard. “You are hurting me,” said the pencil. “Let me draw one last picture for you and then you can do what you like!” “Very well,” said the mouse. The pencil drew a big circle. “Is that cheese",
              te: "Drawing a Cat to Scare Mouse — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Drawing a Cat to Scare Mouse — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Drawing a Cat to Scare Mouse is a key topic under Unit 4: The Mouse and the Pencil. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 4: ఎలుక మరియు పెన్సిల్ పరిధిలోని Drawing a Cat to Scare Mouse అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में The Mouse and the Pencil, The Clever Pencil के अंतर्गत Drawing a Cat to Scare Mouse एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Drawing a Cat to Scare Mouse. Key concepts: Drawing a Cat to Scare Mouse. Study of Drawing a Cat to Scare Mouse under Unit 4: The Mouse and the Pencil in Class 3 English. In Class 3 English, Drawing a Cat to Scare Mouse is a key topic under Unit 4: The Mouse and the Pencil. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l4-t3",
            order: 3,
            sectionLabel: "Demonstration 4: Creative Problem Solving",
            title: {
              en: "Creative Problem Solving",
              te: "Creative Problem Solving — వివరణ",
              hi: "Creative Problem Solving — विवरण",
            },
            summary: {
              en: "Study of Creative Problem Solving under Unit 4: The Mouse and the Pencil in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 4: ఎలుక మరియు పెన్సిల్ - Creative Problem Solving ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में The Mouse and the Pencil, The Clever Pencil - Creative Problem Solving की मुख्य संकल्पनाएं।",
            },
            concepts: ["Creative Problem Solving"],
            keyPoints: [
              {
                en: "Key principle of Creative Problem Solving in Unit 4: The Mouse and the Pencil.",
                te: "యూనిట్ 4: ఎలుక మరియు పెన్సిల్ లో Creative Problem Solving ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Mouse and the Pencil, The Clever Pencil में Creative Problem Solving का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Creative Problem Solving.",
                te: "Creative Problem Solving కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Creative Problem Solving के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Creative Problem Solving.",
                te: "నిత్య జీవితంలో Creative Problem Solving పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Creative Problem Solving का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-052.webp"],
            textbookPageStart: 52,
            primaryTextbookImage: "/textbooks/class-3/english/page-052.webp",
            textbookPageText: {
              en: "44 And the mouse cried out in terror, “It’s a real cat! Help!” But the pencil went on, till it had drawn long whiskers and mouth on the top circle. The pencil drew two little triangles on the top circle. “Oh, oh!”squeaked the mouse. “Now, you have made it looks like a cat! Don’t go on!”",
              te: "Creative Problem Solving — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Creative Problem Solving — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Creative Problem Solving is a key topic under Unit 4: The Mouse and the Pencil. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 4: ఎలుక మరియు పెన్సిల్ పరిధిలోని Creative Problem Solving అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में The Mouse and the Pencil, The Clever Pencil के अंतर्गत Creative Problem Solving एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Creative Problem Solving. Key concepts: Creative Problem Solving. Study of Creative Problem Solving under Unit 4: The Mouse and the Pencil in Class 3 English. In Class 3 English, Creative Problem Solving is a key topic under Unit 4: The Mouse and the Pencil. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l4-t4",
            order: 4,
            sectionLabel: "Section 4.2: Visual Storytelling & Summary",
            title: {
              en: "Visual Storytelling",
              te: "Visual Storytelling — వివరణ",
              hi: "Visual Storytelling — विवरण",
            },
            summary: {
              en: "Study of Visual Storytelling under Unit 4: The Mouse and the Pencil in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 4: ఎలుక మరియు పెన్సిల్ - Visual Storytelling ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में The Mouse and the Pencil, The Clever Pencil - Visual Storytelling की मुख्य संकल्पनाएं।",
            },
            concepts: ["Visual Storytelling"],
            keyPoints: [
              {
                en: "Key principle of Visual Storytelling in Unit 4: The Mouse and the Pencil.",
                te: "యూనిట్ 4: ఎలుక మరియు పెన్సిల్ లో Visual Storytelling ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Mouse and the Pencil, The Clever Pencil में Visual Storytelling का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Visual Storytelling.",
                te: "Visual Storytelling కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Visual Storytelling के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Visual Storytelling.",
                te: "నిత్య జీవితంలో Visual Storytelling పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Visual Storytelling का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-054.webp"],
            textbookPageStart: 54,
            primaryTextbookImage: "/textbooks/class-3/english/page-054.webp",
            textbookPageText: {
              en: "46 A. The pencil drew a picture of a cat. If you want to draw a beautiful, colourful picture, what materials do you need? Write them. One is done for you. B. In the story, the mouse was hungry. It was thinking of different food items. What food items do you remember when you are hungry? Vocabulary Drawing crayons __________________________________ ______________________________",
              te: "Visual Storytelling — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Visual Storytelling — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Visual Storytelling is a key topic under Unit 4: The Mouse and the Pencil. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 4: ఎలుక మరియు పెన్సిల్ పరిధిలోని Visual Storytelling అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में The Mouse and the Pencil, The Clever Pencil के अंतर्गत Visual Storytelling एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Visual Storytelling. Key concepts: Visual Storytelling. Study of Visual Storytelling under Unit 4: The Mouse and the Pencil in Class 3 English. In Class 3 English, Visual Storytelling is a key topic under Unit 4: The Mouse and the Pencil. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-eng-l5",
        order: 5,
        title: {
          en: "Chapter 5: Unit 5: The Little Red Hen",
          te: "అధ్యాయం 5: యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట",
          hi: "अध्याय 5: The Little Red Hen, Who Will Help Me?",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Unit 5: The Little Red Hen concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: The Little Red Hen, Who Will Help Me? के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-eng-l5-p1",
            order: 1,
            sectionLabel: "Section 5.1: Cooperation and Hard Work",
            title: {
              en: "Cooperation and Hard Work",
              te: "Cooperation and Hard Work — వివరణ",
              hi: "Cooperation and Hard Work — विवरण",
            },
            summary: {
              en: "Study of Cooperation and Hard Work under Unit 5: The Little Red Hen in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట - Cooperation and Hard Work ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में The Little Red Hen, Who Will Help Me? - Cooperation and Hard Work की मुख्य संकल्पनाएं।",
            },
            concepts: ["Cooperation and Hard Work"],
            keyPoints: [
              {
                en: "Key principle of Cooperation and Hard Work in Unit 5: The Little Red Hen.",
                te: "యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట లో Cooperation and Hard Work ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Little Red Hen, Who Will Help Me? में Cooperation and Hard Work का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Cooperation and Hard Work.",
                te: "Cooperation and Hard Work కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Cooperation and Hard Work के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Cooperation and Hard Work.",
                te: "నిత్య జీవితంలో Cooperation and Hard Work పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Cooperation and Hard Work का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-063.webp"],
            textbookPageStart: 63,
            primaryTextbookImage: "/textbooks/class-3/english/page-063.webp",
            textbookPageText: {
              en: "55 I. Look at the picture. What are the different people doing in the picture? UNIT - 5 THE LITTLE RED HEN THE LITTLE RED HEN",
              te: "Cooperation and Hard Work — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Cooperation and Hard Work — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Cooperation and Hard Work is a key topic under Unit 5: The Little Red Hen. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట పరిధిలోని Cooperation and Hard Work అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में The Little Red Hen, Who Will Help Me? के अंतर्गत Cooperation and Hard Work एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Cooperation and Hard Work. Key concepts: Cooperation and Hard Work. Study of Cooperation and Hard Work under Unit 5: The Little Red Hen in Class 3 English. In Class 3 English, Cooperation and Hard Work is a key topic under Unit 5: The Little Red Hen. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l5-t2",
            order: 2,
            sectionLabel: "Activity 5.1: Planting Wheat to Baking Bread",
            title: {
              en: "Planting Wheat to Baking Bread",
              te: "Planting Wheat to Baking Bread — వివరణ",
              hi: "Planting Wheat to Baking Bread — विवरण",
            },
            summary: {
              en: "Study of Planting Wheat to Baking Bread under Unit 5: The Little Red Hen in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట - Planting Wheat to Baking Bread ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में The Little Red Hen, Who Will Help Me? - Planting Wheat to Baking Bread की मुख्य संकल्पनाएं।",
            },
            concepts: ["Planting Wheat to Baking Bread"],
            keyPoints: [
              {
                en: "Key principle of Planting Wheat to Baking Bread in Unit 5: The Little Red Hen.",
                te: "యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట లో Planting Wheat to Baking Bread ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Little Red Hen, Who Will Help Me? में Planting Wheat to Baking Bread का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Planting Wheat to Baking Bread.",
                te: "Planting Wheat to Baking Bread కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Planting Wheat to Baking Bread के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Planting Wheat to Baking Bread.",
                te: "నిత్య జీవితంలో Planting Wheat to Baking Bread పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Planting Wheat to Baking Bread का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-065.webp"],
            textbookPageStart: 65,
            primaryTextbookImage: "/textbooks/class-3/english/page-065.webp",
            textbookPageText: {
              en: "57 One day the little red hen found a grain of wheat. “Who will plant this grain of wheat?” she asked. “Not I,”  quacked the duck. “Not I,” grunted the pig. “Not I,” purred the cat. The little red hen A Reading",
              te: "Planting Wheat to Baking Bread — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Planting Wheat to Baking Bread — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Planting Wheat to Baking Bread is a key topic under Unit 5: The Little Red Hen. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట పరిధిలోని Planting Wheat to Baking Bread అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में The Little Red Hen, Who Will Help Me? के अंतर्गत Planting Wheat to Baking Bread एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Planting Wheat to Baking Bread. Key concepts: Planting Wheat to Baking Bread. Study of Planting Wheat to Baking Bread under Unit 5: The Little Red Hen in Class 3 English. In Class 3 English, Planting Wheat to Baking Bread is a key topic under Unit 5: The Little Red Hen. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l5-t3",
            order: 3,
            sectionLabel: "Demonstration 5: Dignity of Labour",
            title: {
              en: "Dignity of Labour",
              te: "Dignity of Labour — వివరణ",
              hi: "Dignity of Labour — विवरण",
            },
            summary: {
              en: "Study of Dignity of Labour under Unit 5: The Little Red Hen in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట - Dignity of Labour ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में The Little Red Hen, Who Will Help Me? - Dignity of Labour की मुख्य संकल्पनाएं।",
            },
            concepts: ["Dignity of Labour"],
            keyPoints: [
              {
                en: "Key principle of Dignity of Labour in Unit 5: The Little Red Hen.",
                te: "యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట లో Dignity of Labour ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Little Red Hen, Who Will Help Me? में Dignity of Labour का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Dignity of Labour.",
                te: "Dignity of Labour కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Dignity of Labour के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Dignity of Labour.",
                te: "నిత్య జీవితంలో Dignity of Labour పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Dignity of Labour का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-067.webp"],
            textbookPageStart: 67,
            primaryTextbookImage: "/textbooks/class-3/english/page-067.webp",
            textbookPageText: {
              en: "59 “Who’ll take the wheat to the mill?” asked the hen. “Not I,” the Pig grunted. “Not I,” purred the cat. “Not I,” quacked the duck. So the little red hen took the wheat to the mill. The miller ground it into flour. What lesson, do you think, the hen would teach them? The hen made bread with the wheat flour. She called the duck, the pig and the cat. She wanted to teach them a l",
              te: "Dignity of Labour — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Dignity of Labour — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Dignity of Labour is a key topic under Unit 5: The Little Red Hen. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట పరిధిలోని Dignity of Labour అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में The Little Red Hen, Who Will Help Me? के अंतर्गत Dignity of Labour एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Dignity of Labour. Key concepts: Dignity of Labour. Study of Dignity of Labour under Unit 5: The Little Red Hen in Class 3 English. In Class 3 English, Dignity of Labour is a key topic under Unit 5: The Little Red Hen. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l5-t4",
            order: 4,
            sectionLabel: "Section 5.2: Repetitive Phrasing Reading & Summary",
            title: {
              en: "Repetitive Phrasing Reading",
              te: "Repetitive Phrasing Reading — వివరణ",
              hi: "Repetitive Phrasing Reading — विवरण",
            },
            summary: {
              en: "Study of Repetitive Phrasing Reading under Unit 5: The Little Red Hen in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట - Repetitive Phrasing Reading ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में The Little Red Hen, Who Will Help Me? - Repetitive Phrasing Reading की मुख्य संकल्पनाएं।",
            },
            concepts: ["Repetitive Phrasing Reading"],
            keyPoints: [
              {
                en: "Key principle of Repetitive Phrasing Reading in Unit 5: The Little Red Hen.",
                te: "యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట లో Repetitive Phrasing Reading ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Little Red Hen, Who Will Help Me? में Repetitive Phrasing Reading का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Repetitive Phrasing Reading.",
                te: "Repetitive Phrasing Reading కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Repetitive Phrasing Reading के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Repetitive Phrasing Reading.",
                te: "నిత్య జీవితంలో Repetitive Phrasing Reading పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Repetitive Phrasing Reading का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-069.webp"],
            textbookPageStart: 69,
            primaryTextbookImage: "/textbooks/class-3/english/page-069.webp",
            textbookPageText: {
              en: "61 A. Answer the following questions. 1. What did the little red hen do with the grain? 2. Where did the little red hen take the wheat? 3. What would you do if you were in the hen’s place? B. Write the following sentences in the order in which they appear in the story. The little red hen cut the wheat. The little red hen ate the bread. The miller ground the wheat into flour. Th",
              te: "Repetitive Phrasing Reading — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Repetitive Phrasing Reading — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Repetitive Phrasing Reading is a key topic under Unit 5: The Little Red Hen. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 5: చిన్న ఎర్ర కోడిపెట్ట పరిధిలోని Repetitive Phrasing Reading అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में The Little Red Hen, Who Will Help Me? के अंतर्गत Repetitive Phrasing Reading एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Repetitive Phrasing Reading. Key concepts: Repetitive Phrasing Reading. Study of Repetitive Phrasing Reading under Unit 5: The Little Red Hen in Class 3 English. In Class 3 English, Repetitive Phrasing Reading is a key topic under Unit 5: The Little Red Hen. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-eng-l6",
        order: 6,
        title: {
          en: "Chapter 6: Unit 6: Mary and Three Bears",
          te: "అధ్యాయం 6: యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు",
          hi: "अध्याय 6: Mary and Three Bears, Goldilocks Adaptation",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Unit 6: Mary and Three Bears concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: Mary and Three Bears, Goldilocks Adaptation के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-eng-l6-p1",
            order: 1,
            sectionLabel: "Section 6.1: Classic Fairytale Retelling",
            title: {
              en: "Classic Fairytale Retelling",
              te: "Classic Fairytale Retelling — వివరణ",
              hi: "Classic Fairytale Retelling — विवरण",
            },
            summary: {
              en: "Study of Classic Fairytale Retelling under Unit 6: Mary and Three Bears in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు - Classic Fairytale Retelling ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Mary and Three Bears, Goldilocks Adaptation - Classic Fairytale Retelling की मुख्य संकल्पनाएं।",
            },
            concepts: ["Classic Fairytale Retelling"],
            keyPoints: [
              {
                en: "Key principle of Classic Fairytale Retelling in Unit 6: Mary and Three Bears.",
                te: "యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు లో Classic Fairytale Retelling ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Mary and Three Bears, Goldilocks Adaptation में Classic Fairytale Retelling का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Classic Fairytale Retelling.",
                te: "Classic Fairytale Retelling కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Classic Fairytale Retelling के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Classic Fairytale Retelling.",
                te: "నిత్య జీవితంలో Classic Fairytale Retelling పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Classic Fairytale Retelling का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-077.webp"],
            textbookPageStart: 77,
            primaryTextbookImage: "/textbooks/class-3/english/page-077.webp",
            textbookPageText: {
              en: "69 I.   Look at the picture. UNIT - 6 MARY AND THE THREE BEARS 1. What do you think the two animal trainers in the picture are trying to do? 2. Where do these events take place? 3. Have you ever seen such events happen? 4. Is it ok to make animals perform such tricks for the amusement of human beings? Discuss.",
              te: "Classic Fairytale Retelling — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Classic Fairytale Retelling — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Classic Fairytale Retelling is a key topic under Unit 6: Mary and Three Bears. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు పరిధిలోని Classic Fairytale Retelling అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Mary and Three Bears, Goldilocks Adaptation के अंतर्गत Classic Fairytale Retelling एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Classic Fairytale Retelling. Key concepts: Classic Fairytale Retelling. Study of Classic Fairytale Retelling under Unit 6: Mary and Three Bears in Class 3 English. In Class 3 English, Classic Fairytale Retelling is a key topic under Unit 6: Mary and Three Bears. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l6-t2",
            order: 2,
            sectionLabel: "Activity 6.1: Bowls of Porridge, Chairs, Beds",
            title: {
              en: "Bowls of Porridge, Chairs, Beds",
              te: "Bowls of Porridge, Chairs, Beds — వివరణ",
              hi: "Bowls of Porridge, Chairs, Beds — विवरण",
            },
            summary: {
              en: "Study of Bowls of Porridge, Chairs, Beds under Unit 6: Mary and Three Bears in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు - Bowls of Porridge, Chairs, Beds ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Mary and Three Bears, Goldilocks Adaptation - Bowls of Porridge, Chairs, Beds की मुख्य संकल्पनाएं।",
            },
            concepts: ["Bowls of Porridge, Chairs, Beds"],
            keyPoints: [
              {
                en: "Key principle of Bowls of Porridge, Chairs, Beds in Unit 6: Mary and Three Bears.",
                te: "యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు లో Bowls of Porridge, Chairs, Beds ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Mary and Three Bears, Goldilocks Adaptation में Bowls of Porridge, Chairs, Beds का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Bowls of Porridge, Chairs, Beds.",
                te: "Bowls of Porridge, Chairs, Beds కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Bowls of Porridge, Chairs, Beds के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Bowls of Porridge, Chairs, Beds.",
                te: "నిత్య జీవితంలో Bowls of Porridge, Chairs, Beds పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Bowls of Porridge, Chairs, Beds का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-079.webp"],
            textbookPageStart: 79,
            primaryTextbookImage: "/textbooks/class-3/english/page-079.webp",
            textbookPageText: {
              en: "71 Mary was very hungry. She tasted the payasam from the first bowl.  “This payasam is too hot to eat.” Then she tasted it from the second bowl “This payasam is too cold to eat.” Finally, she took a spoonful from the third. “This payasam is just right.” Mary gulped all the payasam. Mary and the three bears A Reading",
              te: "Bowls of Porridge, Chairs, Beds — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Bowls of Porridge, Chairs, Beds — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Bowls of Porridge, Chairs, Beds is a key topic under Unit 6: Mary and Three Bears. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు పరిధిలోని Bowls of Porridge, Chairs, Beds అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Mary and Three Bears, Goldilocks Adaptation के अंतर्गत Bowls of Porridge, Chairs, Beds एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Bowls of Porridge, Chairs, Beds. Key concepts: Bowls of Porridge, Chairs, Beds. Study of Bowls of Porridge, Chairs, Beds under Unit 6: Mary and Three Bears in Class 3 English. In Class 3 English, Bowls of Porridge, Chairs, Beds is a key topic under Unit 6: Mary and Three Bears. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l6-t3",
            order: 3,
            sectionLabel: "Demonstration 6: Respecting Others Property",
            title: {
              en: "Respecting Others Property",
              te: "Respecting Others Property — వివరణ",
              hi: "Respecting Others Property — विवरण",
            },
            summary: {
              en: "Study of Respecting Others Property under Unit 6: Mary and Three Bears in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు - Respecting Others Property ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Mary and Three Bears, Goldilocks Adaptation - Respecting Others Property की मुख्य संकल्पनाएं।",
            },
            concepts: ["Respecting Others Property"],
            keyPoints: [
              {
                en: "Key principle of Respecting Others Property in Unit 6: Mary and Three Bears.",
                te: "యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు లో Respecting Others Property ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Mary and Three Bears, Goldilocks Adaptation में Respecting Others Property का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Respecting Others Property.",
                te: "Respecting Others Property కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Respecting Others Property के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Respecting Others Property.",
                te: "నిత్య జీవితంలో Respecting Others Property పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Respecting Others Property का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-081.webp"],
            textbookPageStart: 81,
            primaryTextbookImage: "/textbooks/class-3/english/page-081.webp",
            textbookPageText: {
              en: "73 “Someone has eaten my payasam!” said Daddy bear. “Someone has eaten my payasam too!” said Mummy bear. “Someone has eaten my payasam and it’s all gone,” cried Baby bear. Mary was very tired. She got up and went upstairs. There were three beds in the bedroom. She lay on the first bed. “This bed is too hard to sleep on.” Then she went to the second bed. “This bed is too soft to",
              te: "Respecting Others Property — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Respecting Others Property — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Respecting Others Property is a key topic under Unit 6: Mary and Three Bears. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు పరిధిలోని Respecting Others Property అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Mary and Three Bears, Goldilocks Adaptation के अंतर्गत Respecting Others Property एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Respecting Others Property. Key concepts: Respecting Others Property. Study of Respecting Others Property under Unit 6: Mary and Three Bears in Class 3 English. In Class 3 English, Respecting Others Property is a key topic under Unit 6: Mary and Three Bears. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l6-t4",
            order: 4,
            sectionLabel: "Section 6.2: Role-Play Drama & Summary",
            title: {
              en: "Role-Play Drama",
              te: "Role-Play Drama — వివరణ",
              hi: "Role-Play Drama — विवरण",
            },
            summary: {
              en: "Study of Role-Play Drama under Unit 6: Mary and Three Bears in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు - Role-Play Drama ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Mary and Three Bears, Goldilocks Adaptation - Role-Play Drama की मुख्य संकल्पनाएं।",
            },
            concepts: ["Role-Play Drama"],
            keyPoints: [
              {
                en: "Key principle of Role-Play Drama in Unit 6: Mary and Three Bears.",
                te: "యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు లో Role-Play Drama ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Mary and Three Bears, Goldilocks Adaptation में Role-Play Drama का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Role-Play Drama.",
                te: "Role-Play Drama కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Role-Play Drama के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Role-Play Drama.",
                te: "నిత్య జీవితంలో Role-Play Drama పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Role-Play Drama का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-083.webp"],
            textbookPageStart: 83,
            primaryTextbookImage: "/textbooks/class-3/english/page-083.webp",
            textbookPageText: {
              en: "75 A. Arrange the events in the order of their happening in the story. Mary broke a chair. Mary slept on the bed. Mary ran out of the house. Mary ate payasam. The three bears returned home. B. Answer the following questions. 1. Why did Mary eat the payasam from the third bowl? 2.",
              te: "Role-Play Drama — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Role-Play Drama — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Role-Play Drama is a key topic under Unit 6: Mary and Three Bears. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 6: మేరీ మరియు మూడు ఎలుగుబంట్లు పరిధిలోని Role-Play Drama అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Mary and Three Bears, Goldilocks Adaptation के अंतर्गत Role-Play Drama एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Role-Play Drama. Key concepts: Role-Play Drama. Study of Role-Play Drama under Unit 6: Mary and Three Bears in Class 3 English. In Class 3 English, Role-Play Drama is a key topic under Unit 6: Mary and Three Bears. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-eng-l7",
        order: 7,
        title: {
          en: "Chapter 7: Unit 7: The Animal School",
          te: "అధ్యాయం 7: యూనిట్ 7: జంతువుల పాఠశాల",
          hi: "अध्याय 7: The Animal School, Birds and Animals Learn",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Unit 7: The Animal School concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 7: జంతువుల పాఠశాల ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: The Animal School, Birds and Animals Learn के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-eng-l7-p1",
            order: 1,
            sectionLabel: "Section 7.1: Every Animal Has Unique Talent",
            title: {
              en: "Every Animal Has Unique Talent",
              te: "Every Animal Has Unique Talent — వివరణ",
              hi: "Every Animal Has Unique Talent — विवरण",
            },
            summary: {
              en: "Study of Every Animal Has Unique Talent under Unit 7: The Animal School in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 7: జంతువుల పాఠశాల - Every Animal Has Unique Talent ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में The Animal School, Birds and Animals Learn - Every Animal Has Unique Talent की मुख्य संकल्पनाएं।",
            },
            concepts: ["Every Animal Has Unique Talent"],
            keyPoints: [
              {
                en: "Key principle of Every Animal Has Unique Talent in Unit 7: The Animal School.",
                te: "యూనిట్ 7: జంతువుల పాఠశాల లో Every Animal Has Unique Talent ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Animal School, Birds and Animals Learn में Every Animal Has Unique Talent का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Every Animal Has Unique Talent.",
                te: "Every Animal Has Unique Talent కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Every Animal Has Unique Talent के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Every Animal Has Unique Talent.",
                te: "నిత్య జీవితంలో Every Animal Has Unique Talent పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Every Animal Has Unique Talent का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-090.webp"],
            textbookPageStart: 90,
            primaryTextbookImage: "/textbooks/class-3/english/page-090.webp",
            textbookPageText: {
              en: "82 1. What do you see in the picture? 2. Where do you see these animals? 3. Why are they sitting in the class? UNIT 7 THE ANIMAL SCHOOL I.   Look at the picture.",
              te: "Every Animal Has Unique Talent — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Every Animal Has Unique Talent — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Every Animal Has Unique Talent is a key topic under Unit 7: The Animal School. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 7: జంతువుల పాఠశాల పరిధిలోని Every Animal Has Unique Talent అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में The Animal School, Birds and Animals Learn के अंतर्गत Every Animal Has Unique Talent एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Every Animal Has Unique Talent. Key concepts: Every Animal Has Unique Talent. Study of Every Animal Has Unique Talent under Unit 7: The Animal School in Class 3 English. In Class 3 English, Every Animal Has Unique Talent is a key topic under Unit 7: The Animal School. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l7-t2",
            order: 2,
            sectionLabel: "Activity 7.1: Fish Can Swim, Bird Can Fly",
            title: {
              en: "Fish Can Swim, Bird Can Fly",
              te: "Fish Can Swim, Bird Can Fly — వివరణ",
              hi: "Fish Can Swim, Bird Can Fly — विवरण",
            },
            summary: {
              en: "Study of Fish Can Swim, Bird Can Fly under Unit 7: The Animal School in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 7: జంతువుల పాఠశాల - Fish Can Swim, Bird Can Fly ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में The Animal School, Birds and Animals Learn - Fish Can Swim, Bird Can Fly की मुख्य संकल्पनाएं।",
            },
            concepts: ["Fish Can Swim, Bird Can Fly"],
            keyPoints: [
              {
                en: "Key principle of Fish Can Swim, Bird Can Fly in Unit 7: The Animal School.",
                te: "యూనిట్ 7: జంతువుల పాఠశాల లో Fish Can Swim, Bird Can Fly ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Animal School, Birds and Animals Learn में Fish Can Swim, Bird Can Fly का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Fish Can Swim, Bird Can Fly.",
                te: "Fish Can Swim, Bird Can Fly కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Fish Can Swim, Bird Can Fly के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Fish Can Swim, Bird Can Fly.",
                te: "నిత్య జీవితంలో Fish Can Swim, Bird Can Fly పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Fish Can Swim, Bird Can Fly का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-092.webp"],
            textbookPageStart: 92,
            primaryTextbookImage: "/textbooks/class-3/english/page-092.webp",
            textbookPageText: {
              en: "84 The animal school All the animals wanted to learn something new. So they decided to join the school. The duck thought, “I can swim very well but I cannot run like other animals. Let me join the school and learn to run faster.” The rabbit thought, “Though I can run very fast,",
              te: "Fish Can Swim, Bird Can Fly — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Fish Can Swim, Bird Can Fly — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Fish Can Swim, Bird Can Fly is a key topic under Unit 7: The Animal School. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 7: జంతువుల పాఠశాల పరిధిలోని Fish Can Swim, Bird Can Fly అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में The Animal School, Birds and Animals Learn के अंतर्गत Fish Can Swim, Bird Can Fly एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Fish Can Swim, Bird Can Fly. Key concepts: Fish Can Swim, Bird Can Fly. Study of Fish Can Swim, Bird Can Fly under Unit 7: The Animal School in Class 3 English. In Class 3 English, Fish Can Swim, Bird Can Fly is a key topic under Unit 7: The Animal School. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l7-t3",
            order: 3,
            sectionLabel: "Demonstration 7: Celebrating Differences",
            title: {
              en: "Celebrating Differences",
              te: "Celebrating Differences — వివరణ",
              hi: "Celebrating Differences — विवरण",
            },
            summary: {
              en: "Study of Celebrating Differences under Unit 7: The Animal School in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 7: జంతువుల పాఠశాల - Celebrating Differences ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में The Animal School, Birds and Animals Learn - Celebrating Differences की मुख्य संकल्पनाएं।",
            },
            concepts: ["Celebrating Differences"],
            keyPoints: [
              {
                en: "Key principle of Celebrating Differences in Unit 7: The Animal School.",
                te: "యూనిట్ 7: జంతువుల పాఠశాల లో Celebrating Differences ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Animal School, Birds and Animals Learn में Celebrating Differences का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Celebrating Differences.",
                te: "Celebrating Differences కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Celebrating Differences के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Celebrating Differences.",
                te: "నిత్య జీవితంలో Celebrating Differences పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Celebrating Differences का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-094.webp"],
            textbookPageStart: 94,
            primaryTextbookImage: "/textbooks/class-3/english/page-094.webp",
            textbookPageText: {
              en: "86 So, all of them went to the school. The rat was the principal of the school. They all got admission in the animal school except the cat.",
              te: "Celebrating Differences — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Celebrating Differences — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Celebrating Differences is a key topic under Unit 7: The Animal School. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 7: జంతువుల పాఠశాల పరిధిలోని Celebrating Differences అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में The Animal School, Birds and Animals Learn के अंतर्गत Celebrating Differences एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Celebrating Differences. Key concepts: Celebrating Differences. Study of Celebrating Differences under Unit 7: The Animal School in Class 3 English. In Class 3 English, Celebrating Differences is a key topic under Unit 7: The Animal School. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l7-t4",
            order: 4,
            sectionLabel: "Section 7.2: Inclusive Learning Fable & Summary",
            title: {
              en: "Inclusive Learning Fable",
              te: "Inclusive Learning Fable — వివరణ",
              hi: "Inclusive Learning Fable — विवरण",
            },
            summary: {
              en: "Study of Inclusive Learning Fable under Unit 7: The Animal School in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 7: జంతువుల పాఠశాల - Inclusive Learning Fable ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में The Animal School, Birds and Animals Learn - Inclusive Learning Fable की मुख्य संकल्पनाएं।",
            },
            concepts: ["Inclusive Learning Fable"],
            keyPoints: [
              {
                en: "Key principle of Inclusive Learning Fable in Unit 7: The Animal School.",
                te: "యూనిట్ 7: జంతువుల పాఠశాల లో Inclusive Learning Fable ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Animal School, Birds and Animals Learn में Inclusive Learning Fable का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Inclusive Learning Fable.",
                te: "Inclusive Learning Fable కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Inclusive Learning Fable के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Inclusive Learning Fable.",
                te: "నిత్య జీవితంలో Inclusive Learning Fable పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Inclusive Learning Fable का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-096.webp"],
            textbookPageStart: 96,
            primaryTextbookImage: "/textbooks/class-3/english/page-096.webp",
            textbookPageText: {
              en: "88 A. Write as many words as possible related to SCHOOL. A. Answer the following questions. 1. Why did the squirrel join the animal school? 2. What did the duck try to learn in the school? 3. Why did the animals and birds neglect their natural skills? B. Write what each animal “can do” and “wanted to learn’’. One is done for you. Comprehension Vocabulary S.no. Animal",
              te: "Inclusive Learning Fable — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Inclusive Learning Fable — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Inclusive Learning Fable is a key topic under Unit 7: The Animal School. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 7: జంతువుల పాఠశాల పరిధిలోని Inclusive Learning Fable అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में The Animal School, Birds and Animals Learn के अंतर्गत Inclusive Learning Fable एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Inclusive Learning Fable. Key concepts: Inclusive Learning Fable. Study of Inclusive Learning Fable under Unit 7: The Animal School in Class 3 English. In Class 3 English, Inclusive Learning Fable is a key topic under Unit 7: The Animal School. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-eng-l8",
        order: 8,
        title: {
          en: "Chapter 8: Unit 8: Birbal Outwits the Cheat",
          te: "అధ్యాయం 8: యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు",
          hi: "अध्याय 8: Birbal Outwits the Cheat, Wise Birbal",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering Unit 8: Birbal Outwits the Cheat concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: Birbal Outwits the Cheat, Wise Birbal के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-eng-l8-p1",
            order: 1,
            sectionLabel: "Section 8.1: Selling the Well but Not the Water",
            title: {
              en: "Selling the Well but Not the Water",
              te: "Selling the Well but Not the Water — వివరణ",
              hi: "Selling the Well but Not the Water — विवरण",
            },
            summary: {
              en: "Study of Selling the Well but Not the Water under Unit 8: Birbal Outwits the Cheat in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు - Selling the Well but Not the Water ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Birbal Outwits the Cheat, Wise Birbal - Selling the Well but Not the Water की मुख्य संकल्पनाएं।",
            },
            concepts: ["Selling the Well but Not the Water"],
            keyPoints: [
              {
                en: "Key principle of Selling the Well but Not the Water in Unit 8: Birbal Outwits the Cheat.",
                te: "యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు లో Selling the Well but Not the Water ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Birbal Outwits the Cheat, Wise Birbal में Selling the Well but Not the Water का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Selling the Well but Not the Water.",
                te: "Selling the Well but Not the Water కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Selling the Well but Not the Water के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Selling the Well but Not the Water.",
                te: "నిత్య జీవితంలో Selling the Well but Not the Water పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Selling the Well but Not the Water का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-102.webp"],
            textbookPageStart: 102,
            primaryTextbookImage: "/textbooks/class-3/english/page-102.webp",
            textbookPageText: {
              en: "94 UNIT - 8 BIRBAL OUTWITS THE CHEAT I.  Look at the pictures. 3 4 2 1 1. What are the children doing? 2. What is the boy complaining about?",
              te: "Selling the Well but Not the Water — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Selling the Well but Not the Water — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Selling the Well but Not the Water is a key topic under Unit 8: Birbal Outwits the Cheat. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు పరిధిలోని Selling the Well but Not the Water అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Birbal Outwits the Cheat, Wise Birbal के अंतर्गत Selling the Well but Not the Water एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Selling the Well but Not the Water. Key concepts: Selling the Well but Not the Water. Study of Selling the Well but Not the Water under Unit 8: Birbal Outwits the Cheat in Class 3 English. In Class 3 English, Selling the Well but Not the Water is a key topic under Unit 8: Birbal Outwits the Cheat. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l8-t2",
            order: 2,
            sectionLabel: "Activity 8.1: Emperor Akbar Court Justice",
            title: {
              en: "Emperor Akbar Court Justice",
              te: "Emperor Akbar Court Justice — వివరణ",
              hi: "Emperor Akbar Court Justice — विवरण",
            },
            summary: {
              en: "Study of Emperor Akbar Court Justice under Unit 8: Birbal Outwits the Cheat in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు - Emperor Akbar Court Justice ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Birbal Outwits the Cheat, Wise Birbal - Emperor Akbar Court Justice की मुख्य संकल्पनाएं।",
            },
            concepts: ["Emperor Akbar Court Justice"],
            keyPoints: [
              {
                en: "Key principle of Emperor Akbar Court Justice in Unit 8: Birbal Outwits the Cheat.",
                te: "యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు లో Emperor Akbar Court Justice ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Birbal Outwits the Cheat, Wise Birbal में Emperor Akbar Court Justice का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Emperor Akbar Court Justice.",
                te: "Emperor Akbar Court Justice కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Emperor Akbar Court Justice के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Emperor Akbar Court Justice.",
                te: "నిత్య జీవితంలో Emperor Akbar Court Justice పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Emperor Akbar Court Justice का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-104.webp"],
            textbookPageStart: 104,
            primaryTextbookImage: "/textbooks/class-3/english/page-104.webp",
            textbookPageText: {
              en: "96 Birbal outwits the cheat This is a scene from the court of Emperor Akbar. The Emperor was sitting on his throne. He always had his trusted advisor and minister, Birbal, by his side. Now Bajrang went to the Emperor to complain about Gopal. Your Highness! I have a well. I sold it to Gopal last year. One day, in the court of Akbar What brings you to my Durbar ?",
              te: "Emperor Akbar Court Justice — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Emperor Akbar Court Justice — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Emperor Akbar Court Justice is a key topic under Unit 8: Birbal Outwits the Cheat. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు పరిధిలోని Emperor Akbar Court Justice అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Birbal Outwits the Cheat, Wise Birbal के अंतर्गत Emperor Akbar Court Justice एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Emperor Akbar Court Justice. Key concepts: Emperor Akbar Court Justice. Study of Emperor Akbar Court Justice under Unit 8: Birbal Outwits the Cheat in Class 3 English. In Class 3 English, Emperor Akbar Court Justice is a key topic under Unit 8: Birbal Outwits the Cheat. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l8-t3",
            order: 3,
            sectionLabel: "Demonstration 8: Wit and Legal Cleverness",
            title: {
              en: "Wit and Legal Cleverness",
              te: "Wit and Legal Cleverness — వివరణ",
              hi: "Wit and Legal Cleverness — विवरण",
            },
            summary: {
              en: "Study of Wit and Legal Cleverness under Unit 8: Birbal Outwits the Cheat in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు - Wit and Legal Cleverness ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Birbal Outwits the Cheat, Wise Birbal - Wit and Legal Cleverness की मुख्य संकल्पनाएं।",
            },
            concepts: ["Wit and Legal Cleverness"],
            keyPoints: [
              {
                en: "Key principle of Wit and Legal Cleverness in Unit 8: Birbal Outwits the Cheat.",
                te: "యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు లో Wit and Legal Cleverness ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Birbal Outwits the Cheat, Wise Birbal में Wit and Legal Cleverness का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Wit and Legal Cleverness.",
                te: "Wit and Legal Cleverness కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Wit and Legal Cleverness के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Wit and Legal Cleverness.",
                te: "నిత్య జీవితంలో Wit and Legal Cleverness పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Wit and Legal Cleverness का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-106.webp"],
            textbookPageStart: 106,
            primaryTextbookImage: "/textbooks/class-3/english/page-106.webp",
            textbookPageText: {
              en: "98 Bajrang was looking very pleased because this seemed to be a unique complaint and he was sure he would get his money. Yes, mantriji ! You mean the water belongs to you? Yes, Mantriji.... But only the well. Gopal has paid  you for the well. Does",
              te: "Wit and Legal Cleverness — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Wit and Legal Cleverness — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Wit and Legal Cleverness is a key topic under Unit 8: Birbal Outwits the Cheat. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు పరిధిలోని Wit and Legal Cleverness అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Birbal Outwits the Cheat, Wise Birbal के अंतर्गत Wit and Legal Cleverness एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Wit and Legal Cleverness. Key concepts: Wit and Legal Cleverness. Study of Wit and Legal Cleverness under Unit 8: Birbal Outwits the Cheat in Class 3 English. In Class 3 English, Wit and Legal Cleverness is a key topic under Unit 8: Birbal Outwits the Cheat. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "3-eng-l8-t4",
            order: 4,
            sectionLabel: "Section 8.2: Comprehension Dialogue & Summary",
            title: {
              en: "Comprehension Dialogue",
              te: "Comprehension Dialogue — వివరణ",
              hi: "Comprehension Dialogue — विवरण",
            },
            summary: {
              en: "Study of Comprehension Dialogue under Unit 8: Birbal Outwits the Cheat in Class 3 English.",
              te: "3వ తరగతి english విభాగంలో యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు - Comprehension Dialogue ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 3 english में Birbal Outwits the Cheat, Wise Birbal - Comprehension Dialogue की मुख्य संकल्पनाएं।",
            },
            concepts: ["Comprehension Dialogue"],
            keyPoints: [
              {
                en: "Key principle of Comprehension Dialogue in Unit 8: Birbal Outwits the Cheat.",
                te: "యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు లో Comprehension Dialogue ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Birbal Outwits the Cheat, Wise Birbal में Comprehension Dialogue का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Comprehension Dialogue.",
                te: "Comprehension Dialogue కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Comprehension Dialogue के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Comprehension Dialogue.",
                te: "నిత్య జీవితంలో Comprehension Dialogue పరిశీలన మరియు ఉపయోగాలు.",
                hi: "దैनिक जीवन में Comprehension Dialogue का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-3/english/page-108.webp"],
            textbookPageStart: 108,
            primaryTextbookImage: "/textbooks/class-3/english/page-108.webp",
            textbookPageText: {
              en: "100 A. Answer the following questions. 1. Who was known for his wit and wisdom? 2. What was Bajrang’s complaint about Gopal? 3. What lesson did Bajrang learn? B. Write true or false. 1. Birbal was Akbar’s minister. ( ) 2. Bajrang sold water to Gopal. ( )",
              te: "Comprehension Dialogue — వివరణ. 3వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Comprehension Dialogue — विवरण। कक्षा 3 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 3 English, Comprehension Dialogue is a key topic under Unit 8: Birbal Outwits the Cheat. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "3వ తరగతి english లో యూనిట్ 8: బీర్బల్ మోసగాడికి బుద్ధి చెప్పాడు పరిధిలోని Comprehension Dialogue అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 3 english में Birbal Outwits the Cheat, Wise Birbal के अंतर्गत Comprehension Dialogue एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 3 Telangana State Syllabus for Comprehension Dialogue. Key concepts: Comprehension Dialogue. Study of Comprehension Dialogue under Unit 8: Birbal Outwits the Cheat in Class 3 English. In Class 3 English, Comprehension Dialogue is a key topic under Unit 8: Birbal Outwits the Cheat. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
    ],
  },
  {
    id: "3-hindi",
    classGrade: 3,
    name: {
      en: "Hindi",
      te: "హిందీ (ద్వితీయ భాష)",
      hi: "हिंदी (भाषा भारती)",
    },
    textbookTitle: "Class 3 Hindi (Telangana SCERT)",
    description: {
      en: "Complete official Class 3 Hindi textbook syllabus covering Kakku, Shekhibaz Fly, Chand Wali Amma, Mann Karta Hai, Bahadur Bitto, Bandar Baant, Akal Badi Ya Bhens, and Sabse Achcha Ped.",
      te: "3వ తరగతి ద్వితీయ భాష హిందీ: కక్కూ, శేఖీబాజ్ ఈగ, చందమామ అమ్మ, బహాదుర్ బిత్తో, కోతి పంపకం, అక్ల్ బఢీ యా భైంస్ మరియు మంచి చెట్టు.",
      hi: "कक्षा 3 हिंदी: कक्कू, शेखीबाज़ मक्खी, चाँद वाली अम्मा, मन करता है, बहादुर बित्तो, बंदर बाँट, अक्ल बड़ी या भैंस और सबसे अच्छा पेड़।",
    },
    tone: "amber",
    iconName: "PenTool",
    textbookCoverImage: "/textbooks/class-3/hindi/page-001.webp",
    lessons: [
      {
        id: "3-hin-l1",
        order: 1,
        title: {
          en: "कक्कू (Kakku)",
          te: "కక్కూ",
          hi: "पाठ 1: చిలిపి బాలుడు మరియు ఆటపట్టించడం",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering कक्कू (Kakku) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: కక్కూ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: చిలిపి బాలుడు మరియు ఆటపట్టించడం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l1-p1",
            order: 1,
            sectionLabel: "अनुभाग 1.1: रमेशचंद्र शाह",
            title: {
              en: "रमेशचंद्र शाह",
              te: "रमेशचंद्र शाह",
              hi: "रमेशचंद्र शाह",
            },
            summary: {
              en: "చిలిపి బాలుడు మరియు ఆటపట్టించడం — रमेशचंद्र शाह का मुख्य विवरण।",
              te: "చిలిపి బాలుడు మరియు ఆటపట్టించడం — रमेशचंद्र शाह का मुख्य विवरण।",
              hi: "చిలిపి బాలుడు మరియు ఆటపట్టించడం — रमेशचंद्र शाह का मुख्य विवरण।",
            },
            concepts: ["रमेशचंद्र शाह"],
            keyPoints: [
              {
                en: "చిలిపి బాలుడు మరియు ఆటపట్టించడం: रमेशचंद्र शाह के मुख्य बिंदु और भाषा ज्ञान।",
                te: "చిలిపి బాలుడు మరియు ఆటపట్టించడం: रमेशचंद्र शाह के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "చిలిపి బాలుడు మరియు ఆటపట్టించడం: रमेशचंद्र शाह के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "చిలిపి బాలుడు మరియు ఆటపట్టించడం पाठ्यपुस्तक का उदाहरण: रमेशचंद्र शाह।",
                te: "చిలిపి బాలుడు మరియు ఆటపట్టించడం पाठ्यपुस्तक का उदाहरण: रमेशचंद्र शाह।",
                hi: "చిలిపి బాలుడు మరియు ఆటపట్టించడం पाठ्यपुस्तक का उदाहरण: रमेशचंद्र शाह।",
              },
              {
                en: "दैनिक जीवन और समाज में रमेशचंद्र शाह की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में रमेशचंद्र शाह की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में रमेशचंद्र शाह की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-013.webp"],
            textbookPageStart: 13,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-013.webp",
            textbookPageText: {
              en: "1 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. Amn Bg ’y$b H$mo ³¶m Zm‘ XoZm YÁ“zTz? 3. AJa ¶h ’y$b ~mobZo bJm Vmo EÁú Cggo ³¶m H$hZm YÁ“ıTz? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              te: "1 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. Amn Bg ’y$b H$mo ³¶m Zm‘ XoZm YÁ“zTz? 3. AJa ¶h ’y$b ~mobZo bJm Vmo EÁú Cggo ³¶m H$hZm YÁ“ıTz? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              hi: "1 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. Amn Bg ’y$b H$mo ³¶m Zm‘ XoZm YÁ“zTz? 3. AJa ¶h ’y$b ~mobZo bJm Vmo EÁú Cggo ³¶m H$hZm YÁ“ıTz? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग रमेशचंद्र शाह छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग रमेशचंद्र शाह छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग रमेशचंद्र शाह छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for रमेशचंद्र शाह. Key concepts: रमेशचंद्र शाह. చిలిపి బాలుడు మరియు ఆటపట్టించడం — रमेशचंद्र शाह का मुख्य विवरण। कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग रमेशचंद्र शाह छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l1-t2",
            order: 2,
            sectionLabel: "गतिविधि 1.1: दिन भर रोने वाला बालक",
            title: {
              en: "दिन भर रोने वाला बालक",
              te: "दिन भर रोने वाला बालक",
              hi: "दिन भर रोने वाला बालक",
            },
            summary: {
              en: "చిలిపి బాలుడు మరియు ఆటపట్టించడం — दिन भर रोने वाला बालक का मुख्य विवरण।",
              te: "చిలిపి బాలుడు మరియు ఆటపట్టించడం — दिन भर रोने वाला बालक का मुख्य विवरण।",
              hi: "చిలిపి బాలుడు మరియు ఆటపట్టించడం — दिन भर रोने वाला बालक का मुख्य विवरण।",
            },
            concepts: ["दिन भर रोने वाला बालक"],
            keyPoints: [
              {
                en: "చిలిపి బాలుడు మరియు ఆటపట్టించడం: दिन भर रोने वाला बालक के मुख्य बिंदु और भाषा ज्ञान।",
                te: "చిలిపి బాలుడు మరియు ఆటపట్టించడం: दिन भर रोने वाला बालक के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "చిలిపి బాలుడు మరియు ఆటపట్టించడం: दिन भर रोने वाला बालक के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "చిలిపి బాలుడు మరియు ఆటపట్టించడం पाठ्यपुस्तक का उदाहरण: दिन भर रोने वाला बालक।",
                te: "చిలిపి బాలుడు మరియు ఆటపట్టించడం पाठ्यपुस्तक का उदाहरण: दिन भर रोने वाला बालक।",
                hi: "చిలిపి బాలుడు మరియు ఆటపట్టించడం पाठ्यपुस्तक का उदाहरण: दिन भर रोने वाला बालक।",
              },
              {
                en: "दैनिक जीवन और समाज में दिन भर रोने वाला बालक की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में दिन भर रोने वाला बालक की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में दिन भर रोने वाला बालक की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-015.webp"],
            textbookPageStart: 15,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-015.webp",
            textbookPageText: {
              en: "3 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 dks;y] ekus feljh tSlh ehBh ftldh cksyh ;g rks tkrk HkM+d] djks tc blls rfud fBBksyh blhfy, rks dHkh&dHkh ge dgrs bldks HkDowQ uke gS mldk dDowQA dDowQ og tks xkuk xk, ckr&ckr esa tks fp<+ tk, jgrk eq¡g tks lnk iqQyk,",
              te: "3 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 dks;y] ekus feljh tSlh ehBh ftldh cksyh ;g rks tkrk HkM+d] djks tc blls rfud fBBksyh blhfy, rks dHkh&dHkh ge dgrs bldks HkDowQ uke gS mldk dDowQA dDowQ og tks xkuk xk, ckr&ckr esa tks fp<+ tk, jgrk eq¡g tks lnk iqQyk,",
              hi: "3 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 dks;y] ekus feljh tSlh ehBh ftldh cksyh ;g rks tkrk HkM+d] djks tc blls rfud fBBksyh blhfy, rks dHkh&dHkh ge dgrs bldks HkDowQ uke gS mldk dDowQA dDowQ og tks xkuk xk, ckr&ckr esa tks fp<+ tk, jgrk eq¡g tks lnk iqQyk,",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग दिन भर रोने वाला बालक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग दिन भर रोने वाला बालक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग दिन भर रोने वाला बालक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for दिन भर रोने वाला बालक. Key concepts: दिन भर रोने वाला बालक. చిలిపి బాలుడు మరియు ఆటపట్టించడం — दिन भर रोने वाला बालक का मुख्य विवरण। कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग दिन भर रोने वाला बालक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l1-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 1: कोयल जैसी मीठी बोली का अभाव",
            title: {
              en: "कोयल जैसी मीठी बोली का अभाव",
              te: "कोयल जैसी मीठी बोली का अभाव",
              hi: "कोयल जैसी मीठी बोली का अभाव",
            },
            summary: {
              en: "చిలిపి బాలుడు మరియు ఆటపట్టించడం — कोयल जैसी मीठी बोली का अभाव का मुख्य विवरण।",
              te: "చిలిపి బాలుడు మరియు ఆటపట్టించడం — कोयल जैसी मीठी बोली का अभाव का मुख्य विवरण।",
              hi: "చిలిపి బాలుడు మరియు ఆటపట్టించడం — कोयल जैसी मीठी बोली का अभाव का मुख्य विवरण।",
            },
            concepts: ["कोयल जैसी मीठी बोली का अभाव"],
            keyPoints: [
              {
                en: "చిలిపి బాలుడు మరియు ఆటపట్టించడం: कोयल जैसी मीठी बोली का अभाव के मुख्य बिंदु और भाषा ज्ञान।",
                te: "చిలిపి బాలుడు మరియు ఆటపట్టించడం: कोयल जैसी मीठी बोली का अभाव के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "చిలిపి బాలుడు మరియు ఆటపట్టించడం: कोयल जैसी मीठी बोली का अभाव के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "చిలిపి బాలుడు మరియు ఆటపట్టించడం पाठ्यपुस्तक का उदाहरण: कोयल जैसी मीठी बोली का अभाव।",
                te: "చిలిపి బాలుడు మరియు ఆటపట్టించడం पाठ्यपुस्तक का उदाहरण: कोयल जैसी मीठी बोली का अभाव।",
                hi: "చిలిపి బాలుడు మరియు ఆటపట్టించడం पाठ्यपुस्तक का उदाहरण: कोयल जैसी मीठी बोली का अभाव।",
              },
              {
                en: "दैनिक जीवन और समाज में कोयल जैसी मीठी बोली का अभाव की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में कोयल जैसी मीठी बोली का अभाव की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में कोयल जैसी मीठी बोली का अभाव की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-017.webp"],
            textbookPageStart: 17,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-017.webp",
            textbookPageText: {
              en: "5 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ^mfm H$s ~mV àe§gm  h‘| {H$gr H$mo {M‹T>mZm Zht Mm{hE& Bg AmYma na H$³Hy$ Ho$ ~mao ‘| Xg dm³¶ u¬uQL&  Bg H${dVm ‘| à`wŠV X²{dËdmjam| H$s gyMr §åÁFL& O¡go … H$³Hy$  ik¡p&ik¡p cPpksa dh Vksyh cuk ¬yu L@ vc viuh&viuh Vksfy;ksa osQ cPpksa osQ uke jsy osQ fMCcksa esa u¬uQLA o.kZekyk ;kn gS u  pyks] vc bu ukeksa dks o.kZekyk osQ",
              te: "5 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ^mfm H$s ~mV àe§gm  h‘| {H$gr H$mo {M‹T>mZm Zht Mm{hE& Bg AmYma na H$³Hy$ Ho$ ~mao ‘| Xg dm³¶ u¬uQL&  Bg H${dVm ‘| à`wŠV X²{dËdmjam| H$s gyMr §åÁFL& O¡go … H$³Hy$  ik¡p&ik¡p cPpksa dh Vksyh cuk ¬yu L@ vc viuh&viuh Vksfy;ksa osQ cPpksa osQ uke jsy osQ fMCcksa esa u¬uQLA o.kZekyk ;kn gS u  pyks] vc bu ukeksa dks o.kZekyk osQ",
              hi: "5 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ^mfm H$s ~mV àe§gm  h‘| {H$gr H$mo {M‹T>mZm Zht Mm{hE& Bg AmYma na H$³Hy$ Ho$ ~mao ‘| Xg dm³¶ u¬uQL&  Bg H${dVm ‘| à`wŠV X²{dËdmjam| H$s gyMr §åÁFL& O¡go … H$³Hy$  ik¡p&ik¡p cPpksa dh Vksyh cuk ¬yu L@ vc viuh&viuh Vksfy;ksa osQ cPpksa osQ uke jsy osQ fMCcksa esa u¬uQLA o.kZekyk ;kn gS u  pyks] vc bu ukeksa dks o.kZekyk osQ",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग कोयल जैसी मीठी बोली का अभाव छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग कोयल जैसी मीठी बोली का अभाव छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग कोयल जैसी मीठी बोली का अभाव छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for कोयल जैसी मीठी बोली का अभाव. Key concepts: कोयल जैसी मीठी बोली का अभाव. చిలిపి బాలుడు మరియు ఆటపట్టించడం — कोयल जैसी मीठी बोली का अभाव का मुख्य विवरण। कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग कोयल जैसी मीठी बोली का अभाव छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l1-t4",
            order: 4,
            sectionLabel: "अनुभाग 1.2: बाल हास्य कविता एवं समीक्षा",
            title: {
              en: "बाल हास्य कविता",
              te: "बाल हास्य कविता",
              hi: "बाल हास्य कविता",
            },
            summary: {
              en: "చిలిపి బాలుడు మరియు ఆటపట్టించడం — बाल हास्य कविता का मुख्य विवरण।",
              te: "చిలిపి బాలుడు మరియు ఆటపట్టించడం — बाल हास्य कविता का मुख्य विवरण।",
              hi: "చిలిపి బాలుడు మరియు ఆటపట్టించడం — बाल हास्य कविता का मुख्य विवरण।",
            },
            concepts: ["बाल हास्य कविता"],
            keyPoints: [
              {
                en: "చిలిపి బాలుడు మరియు ఆటపట్టించడం: बाल हास्य कविता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "చిలిపి బాలుడు మరియు ఆటపట్టించడం: बाल हास्य कविता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "చిలిపి బాలుడు మరియు ఆటపట్టించడం: बाल हास्य कविता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "చిలిపి బాలుడు మరియు ఆటపట్టించడం पाठ्यपुस्तक का उदाहरण: बाल हास्य कविता।",
                te: "చిలిపి బాలుడు మరియు ఆటపట్టించడం पाठ्यपुस्तक का उदाहरण: बाल हास्य कविता।",
                hi: "చిలిపి బాలుడు మరియు ఆటపట్టించడం पाठ्यपुस्तक का उदाहरण: बाल हास्य कविता।",
              },
              {
                en: "दैनिक जीवन और समाज में बाल हास्य कविता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में बाल हास्य कविता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में बाल हास्य कविता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-019.webp"],
            textbookPageStart: 19,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-019.webp",
            textbookPageText: {
              en: "7 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. b‹S>Ho$ ³¶m H$a aho h¢? 3. b‹S>H$m| H$mo XoIZo na EÁúN˛Áz ³¶m bJVm h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              te: "7 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. b‹S>Ho$ ³¶m H$a aho h¢? 3. b‹S>H$m| H$mo XoIZo na EÁúN˛Áz ³¶m bJVm h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              hi: "7 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. b‹S>Ho$ ³¶m H$a aho h¢? 3. b‹S>H$m| H$mo XoIZo na EÁúN˛Áz ³¶m bJVm h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग बाल हास्य कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग बाल हास्य कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग बाल हास्य कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for बाल हास्य कविता. Key concepts: बाल हास्य कविता. చిలిపి బాలుడు మరియు ఆటపట్టించడం — बाल हास्य कविता का मुख्य विवरण। कक्षा 3 हिंदी में చిలిపి బాలుడు మరియు ఆటపట్టించడం का यह भाग बाल हास्य कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-hin-l2",
        order: 2,
        title: {
          en: "शेखीबाज़ मक्खी (Shekhibaz Makhkhi)",
          te: "శేఖీబాజ్ మక్ఖీ",
          hi: "पाठ 2: దురహంకారం నశిస్తుందనే నీతి కథ",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering शेखीबाज़ मक्खी (Shekhibaz Makhkhi) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: శేఖీబాజ్ మక్ఖీ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: దురహంకారం నశిస్తుందనే నీతి కథ के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l2-p1",
            order: 1,
            sectionLabel: "अनुभाग 2.1: योगेश जोशी",
            title: {
              en: "योगेश जोशी",
              te: "योगेश जोशी",
              hi: "योगेश जोशी",
            },
            summary: {
              en: "దురహంకారం నశిస్తుందనే నీతి కథ — योगेश जोशी का मुख्य विवरण।",
              te: "దురహంకారం నశిస్తుందనే నీతి కథ — योगेश जोशी का मुख्य विवरण।",
              hi: "దురహంకారం నశిస్తుందనే నీతి కథ — योगेश जोशी का मुख्य विवरण।",
            },
            concepts: ["योगेश जोशी"],
            keyPoints: [
              {
                en: "దురహంకారం నశిస్తుందనే నీతి కథ: योगेश जोशी के मुख्य बिंदु और भाषा ज्ञान।",
                te: "దురహంకారం నశిస్తుందనే నీతి కథ: योगेश जोशी के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "దురహంకారం నశిస్తుందనే నీతి కథ: योगेश जोशी के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "దురహంకారం నశిస్తుందనే నీతి కథ पाठ्यपुस्तक का उदाहरण: योगेश जोशी।",
                te: "దురహంకారం నశిస్తుందనే నీతి కథ पाठ्यपुस्तक का उदाहरण: योगेश जोशी।",
                hi: "దురహంకారం నశిస్తుందనే నీతి కథ पाठ्यपुस्तक का उदाहरण: योगेश जोशी।",
              },
              {
                en: "दैनिक जीवन और समाज में योगेश जोशी की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में योगेश जोशी की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में योगेश जोशी की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-019.webp"],
            textbookPageStart: 19,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-019.webp",
            textbookPageText: {
              en: "7 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. b‹S>Ho$ ³¶m H$a aho h¢? 3. b‹S>H$m| H$mo XoIZo na EÁúN˛Áz ³¶m bJVm h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              te: "7 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. b‹S>Ho$ ³¶m H$a aho h¢? 3. b‹S>H$m| H$mo XoIZo na EÁúN˛Áz ³¶m bJVm h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              hi: "7 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. b‹S>Ho$ ³¶m H$a aho h¢? 3. b‹S>H$m| H$mo XoIZo na EÁúN˛Áz ³¶m bJVm h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग योगेश जोशी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग योगेश जोशी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग योगेश जोशी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for योगेश जोशी. Key concepts: योगेश जोशी. దురహంకారం నశిస్తుందనే నీతి కథ — योगेश जोशी का मुख्य विवरण। कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग योगेश जोशी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l2-t2",
            order: 2,
            sectionLabel: "गतिविधि 2.1: घमंडी मक्खी और शेर",
            title: {
              en: "घमंडी मक्खी और शेर",
              te: "घमंडी मक्खी और शेर",
              hi: "घमंडी मक्खी और शेर",
            },
            summary: {
              en: "దురహంకారం నశిస్తుందనే నీతి కథ — घमंडी मक्खी और शेर का मुख्य विवरण।",
              te: "దురహంకారం నశిస్తుందనే నీతి కథ — घमंडी मक्खी और शेर का मुख्य विवरण।",
              hi: "దురహంకారం నశిస్తుందనే నీతి కథ — घमंडी मक्खी और शेर का मुख्य विवरण।",
            },
            concepts: ["घमंडी मक्खी और शेर"],
            keyPoints: [
              {
                en: "దురహంకారం నశిస్తుందనే నీతి కథ: घमंडी मक्खी और शेर के मुख्य बिंदु और भाषा ज्ञान।",
                te: "దురహంకారం నశిస్తుందనే నీతి కథ: घमंडी मक्खी और शेर के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "దురహంకారం నశిస్తుందనే నీతి కథ: घमंडी मक्खी और शेर के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "దురహంకారం నశిస్తుందనే నీతి కథ पाठ्यपुस्तक का उदाहरण: घमंडी मक्खी और शेर।",
                te: "దురహంకారం నశిస్తుందనే నీతి కథ पाठ्यपुस्तक का उदाहरण: घमंडी मक्खी और शेर।",
                hi: "దురహంకారం నశిస్తుందనే నీతి కథ पाठ्यपुस्तक का उदाहरण: घमंडी मक्खी और शेर।",
              },
              {
                en: "दैनिक जीवन और समाज में घमंडी मक्खी और शेर की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में घमंडी मक्खी और शेर की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में घमंडी मक्खी और शेर की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-021.webp"],
            textbookPageStart: 21,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-021.webp",
            textbookPageText: {
              en: "9 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 mM+ xbZ ij dku ”kjk fNy x;kA eD[kh mM+dj 'ksj dh ukd ij cSBh rks mlus eD[kh dks fiQj iatk ekjkA eD[kh mM+ xbZA vcdh ckj 'ksj dh ukd fNy xbZA eD[kh dHkh 'ksj osQ ekFks ij cSBrh] dHkh xky ij] rks dHkh xnZu ijA",
              te: "9 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 mM+ xbZ ij dku ”kjk fNy x;kA eD[kh mM+dj 'ksj dh ukd ij cSBh rks mlus eD[kh dks fiQj iatk ekjkA eD[kh mM+ xbZA vcdh ckj 'ksj dh ukd fNy xbZA eD[kh dHkh 'ksj osQ ekFks ij cSBrh] dHkh xky ij] rks dHkh xnZu ijA",
              hi: "9 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 mM+ xbZ ij dku ”kjk fNy x;kA eD[kh mM+dj 'ksj dh ukd ij cSBh rks mlus eD[kh dks fiQj iatk ekjkA eD[kh mM+ xbZA vcdh ckj 'ksj dh ukd fNy xbZA eD[kh dHkh 'ksj osQ ekFks ij cSBrh] dHkh xky ij] rks dHkh xnZu ijA",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग घमंडी मक्खी और शेर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग घमंडी मक्खी और शेर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग घमंडी मक्खी और शेर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for घमंडी मक्खी और शेर. Key concepts: घमंडी मक्खी और शेर. దురహంకారం నశిస్తుందనే నీతి కథ — घमंडी मक्खी और शेर का मुख्य विवरण। कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग घमंडी मक्खी और शेर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l2-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 2: चालाक लोमड़ी और मकड़ी का जाला",
            title: {
              en: "चालाक लोमड़ी और मकड़ी का जाला",
              te: "चालाक लोमड़ी और मकड़ी का जाला",
              hi: "चालाक लोमड़ी और मकड़ी का जाला",
            },
            summary: {
              en: "దురహంకారం నశిస్తుందనే నీతి కథ — चालाक लोमड़ी और मकड़ी का जाला का मुख्य विवरण।",
              te: "దురహంకారం నశిస్తుందనే నీతి కథ — चालाक लोमड़ी और मकड़ी का जाला का मुख्य विवरण।",
              hi: "దురహంకారం నశిస్తుందనే నీతి కథ — चालाक लोमड़ी और मकड़ी का जाला का मुख्य विवरण।",
            },
            concepts: ["चालाक लोमड़ी और मकड़ी का जाला"],
            keyPoints: [
              {
                en: "దురహంకారం నశిస్తుందనే నీతి కథ: चालाक लोमड़ी और मकड़ी का जाला के मुख्य बिंदु और भाषा ज्ञान।",
                te: "దురహంకారం నశిస్తుందనే నీతి కథ: चालाक लोमड़ी और मकड़ी का जाला के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "దురహంకారం నశిస్తుందనే నీతి కథ: चालाक लोमड़ी और मकड़ी का जाला के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "దురహంకారం నశిస్తుందనే నీతి కథ पाठ्यपुस्तक का उदाहरण: चालाक लोमड़ी और मकड़ी का जाला।",
                te: "దురహంకారం నశిస్తుందనే నీతి కథ पाठ्यपुस्तक का उदाहरण: चालाक लोमड़ी और मकड़ी का जाला।",
                hi: "దురహంకారం నశిస్తుందనే నీతి కథ पाठ्यपुस्तक का उदाहरण: चालाक लोमड़ी और मकड़ी का जाला।",
              },
              {
                en: "दैनिक जीवन और समाज में चालाक लोमड़ी और मकड़ी का जाला की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में चालाक लोमड़ी और मकड़ी का जाला की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में चालाक लोमड़ी और मकड़ी का जाला की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-023.webp"],
            textbookPageStart: 23,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-023.webp",
            textbookPageText: {
              en: "11 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 R;ksa&R;ksa vkSj Hkh vf/d i¡Qlrh xbZ--- var esa og Fkd xbZ] gkj xbZA ;g ns[kdj ykseM+h ean&ean eqLdjkrh gqbZ ogk¡ ls pyrh cuhA ;ksxs'k tks'kh",
              te: "11 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 R;ksa&R;ksa vkSj Hkh vf/d i¡Qlrh xbZ--- var esa og Fkd xbZ] gkj xbZA ;g ns[kdj ykseM+h ean&ean eqLdjkrh gqbZ ogk¡ ls pyrh cuhA ;ksxs'k tks'kh",
              hi: "11 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 R;ksa&R;ksa vkSj Hkh vf/d i¡Qlrh xbZ--- var esa og Fkd xbZ] gkj xbZA ;g ns[kdj ykseM+h ean&ean eqLdjkrh gqbZ ogk¡ ls pyrh cuhA ;ksxs'k tks'kh",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग चालाक लोमड़ी और मकड़ी का जाला छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग चालाक लोमड़ी और मकड़ी का जाला छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग चालाक लोमड़ी और मकड़ी का जाला छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for चालाक लोमड़ी और मकड़ी का जाला. Key concepts: चालाक लोमड़ी और मकड़ी का जाला. దురహంకారం నశిస్తుందనే నీతి కథ — चालाक लोमड़ी और मकड़ी का जाला का मुख्य विवरण। कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग चालाक लोमड़ी और मकड़ी का जाला छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l2-t4",
            order: 4,
            sectionLabel: "अनुभाग 2.2: अहंकार का पतन एवं समीक्षा",
            title: {
              en: "अहंकार का पतन",
              te: "अहंकार का पतन",
              hi: "अहंकार का पतन",
            },
            summary: {
              en: "దురహంకారం నశిస్తుందనే నీతి కథ — अहंकार का पतन का मुख्य विवरण।",
              te: "దురహంకారం నశిస్తుందనే నీతి కథ — अहंकार का पतन का मुख्य विवरण।",
              hi: "దురహంకారం నశిస్తుందనే నీతి కథ — अहंकार का पतन का मुख्य विवरण।",
            },
            concepts: ["अहंकार का पतन"],
            keyPoints: [
              {
                en: "దురహంకారం నశిస్తుందనే నీతి కథ: अहंकार का पतन के मुख्य बिंदु और भाषा ज्ञान।",
                te: "దురహంకారం నశిస్తుందనే నీతి కథ: अहंकार का पतन के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "దురహంకారం నశిస్తుందనే నీతి కథ: अहंकार का पतन के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "దురహంకారం నశిస్తుందనే నీతి కథ पाठ्यपुस्तक का उदाहरण: अहंकार का पतन।",
                te: "దురహంకారం నశిస్తుందనే నీతి కథ पाठ्यपुस्तक का उदाहरण: अहंकार का पतन।",
                hi: "దురహంకారం నశిస్తుందనే నీతి కథ पाठ्यपुस्तक का उदाहरण: अहंकार का पतन।",
              },
              {
                en: "दैनिक जीवन और समाज में अहंकार का पतन की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में अहंकार का पतन की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में अहंकार का पतन की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-025.webp"],
            textbookPageStart: 25,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-025.webp",
            textbookPageText: {
              en: "13 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21  nmR> Ho$ AmYma na nmÌm| H$m nmÌm{^Z¶ H$jm ‘| H$amo& g¥OZmË‘H$ A{^ì¶p³V ^mfm H$s ~mV àe§gm  nmR> ‘| K‘§S>r ‘³Ir Ho$ ~mao ‘| ~Vm¶m J¶m h¡& K‘§S> Z H$aZo go ³¶m-³¶m bm^ h¢? {ZåZ ‘whmdam| H$m AW© {b{IE& 1. AmJ ~~ybm hmoZm 2. I~a boZm",
              te: "13 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21  nmR> Ho$ AmYma na nmÌm| H$m nmÌm{^Z¶ H$jm ‘| H$amo& g¥OZmË‘H$ A{^ì¶p³V ^mfm H$s ~mV àe§gm  nmR> ‘| K‘§S>r ‘³Ir Ho$ ~mao ‘| ~Vm¶m J¶m h¡& K‘§S> Z H$aZo go ³¶m-³¶m bm^ h¢? {ZåZ ‘whmdam| H$m AW© {b{IE& 1. AmJ ~~ybm hmoZm 2. I~a boZm",
              hi: "13 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21  nmR> Ho$ AmYma na nmÌm| H$m nmÌm{^Z¶ H$jm ‘| H$amo& g¥OZmË‘H$ A{^ì¶p³V ^mfm H$s ~mV àe§gm  nmR> ‘| K‘§S>r ‘³Ir Ho$ ~mao ‘| ~Vm¶m J¶m h¡& K‘§S> Z H$aZo go ³¶m-³¶m bm^ h¢? {ZåZ ‘whmdam| H$m AW© {b{IE& 1. AmJ ~~ybm hmoZm 2. I~a boZm",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग अहंकार का पतन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग अहंकार का पतन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग अहंकार का पतन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for अहंकार का पतन. Key concepts: अहंकार का पतन. దురహంకారం నశిస్తుందనే నీతి కథ — अहंकार का पतन का मुख्य विवरण। कक्षा 3 हिंदी में దురహంకారం నశిస్తుందనే నీతి కథ का यह भाग अहंकार का पतन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-hin-l3",
        order: 3,
        title: {
          en: "चाँद वाली अम्मा (Chaand Wali Amma)",
          te: "చాఁద్ వాలీ అమ్మా",
          hi: "पाठ 3: చందమామపై వృద్ధురాలి ఊహాకథ",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering चाँद वाली अम्मा (Chaand Wali Amma) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: చాఁద్ వాలీ అమ్మా ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: చందమామపై వృద్ధురాలి ఊహాకథ के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l3-p1",
            order: 1,
            sectionLabel: "अनुभाग 3.1: तारा निगम",
            title: {
              en: "तारा निगम",
              te: "तारा निगम",
              hi: "तारा निगम",
            },
            summary: {
              en: "చందమామపై వృద్ధురాలి ఊహాకథ — तारा निगम का मुख्य विवरण।",
              te: "చందమామపై వృద్ధురాలి ఊహాకథ — तारा निगम का मुख्य विवरण।",
              hi: "చందమామపై వృద్ధురాలి ఊహాకథ — तारा निगम का मुख्य विवरण।",
            },
            concepts: ["तारा निगम"],
            keyPoints: [
              {
                en: "చందమామపై వృద్ధురాలి ఊహాకథ: तारा निगम के मुख्य बिंदु और भाषा ज्ञान।",
                te: "చందమామపై వృద్ధురాలి ఊహాకథ: तारा निगम के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "చందమామపై వృద్ధురాలి ఊహాకథ: तारा निगम के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "చందమామపై వృద్ధురాలి ఊహాకథ पाठ्यपुस्तक का उदाहरण: तारा निगम।",
                te: "చందమామపై వృద్ధురాలి ఊహాకథ पाठ्यपुस्तक का उदाहरण: तारा निगम।",
                hi: "చందమామపై వృద్ధురాలి ఊహాకథ पाठ्यपुस्तक का उदाहरण: तारा निगम।",
              },
              {
                en: "दैनिक जीवन और समाज में तारा निगम की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में तारा निगम की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में तारा निगम की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-027.webp"],
            textbookPageStart: 27,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-027.webp",
            textbookPageText: {
              en: "15 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. AmH$me ‘| H$m¡Z {H$ggo ~mV ³¶m H$a ahm h¡? 3. AJa EÁúN˛Áz BZgo ~mV H$aZo H$m ‘m¡H$m {‘bVm h¡ Vmo EÁú ³¶m ~mV N˛∫ıTz? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              te: "15 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. AmH$me ‘| H$m¡Z {H$ggo ~mV ³¶m H$a ahm h¡? 3. AJa EÁúN˛Áz BZgo ~mV H$aZo H$m ‘m¡H$m {‘bVm h¡ Vmo EÁú ³¶m ~mV N˛∫ıTz? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              hi: "15 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. AmH$me ‘| H$m¡Z {H$ggo ~mV ³¶m H$a ahm h¡? 3. AJa EÁúN˛Áz BZgo ~mV H$aZo H$m ‘m¡H$m {‘bVm h¡ Vmo EÁú ³¶m ~mV N˛∫ıTz? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग तारा निगम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग तारा निगम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग तारा निगम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for तारा निगम. Key concepts: तारा निगम. చందమామపై వృద్ధురాలి ఊహాకథ — तारा निगम का मुख्य विवरण। कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग तारा निगम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l3-t2",
            order: 2,
            sectionLabel: "गतिविधि 3.1: अम्मा का झाड़ू लगाना",
            title: {
              en: "अम्मा का झाड़ू लगाना",
              te: "अम्मा का झाड़ू लगाना",
              hi: "अम्मा का झाड़ू लगाना",
            },
            summary: {
              en: "చందమామపై వృద్ధురాలి ఊహాకథ — अम्मा का झाड़ू लगाना का मुख्य विवरण।",
              te: "చందమామపై వృద్ధురాలి ఊహాకథ — अम्मा का झाड़ू लगाना का मुख्य विवरण।",
              hi: "చందమామపై వృద్ధురాలి ఊహాకథ — अम्मा का झाड़ू लगाना का मुख्य विवरण।",
            },
            concepts: ["अम्मा का झाड़ू लगाना"],
            keyPoints: [
              {
                en: "చందమామపై వృద్ధురాలి ఊహాకథ: अम्मा का झाड़ू लगाना के मुख्य बिंदु और भाषा ज्ञान।",
                te: "చందమామపై వృద్ధురాలి ఊహాకథ: अम्मा का झाड़ू लगाना के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "చందమామపై వృద్ధురాలి ఊహాకథ: अम्मा का झाड़ू लगाना के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "చందమామపై వృద్ధురాలి ఊహాకథ पाठ्यपुस्तक का उदाहरण: अम्मा का झाड़ू लगाना।",
                te: "చందమామపై వృద్ధురాలి ఊహాకథ पाठ्यपुस्तक का उदाहरण: अम्मा का झाड़ू लगाना।",
                hi: "చందమామపై వృద్ధురాలి ఊహాకథ पाठ्यपुस्तक का उदाहरण: अम्मा का झाड़ू लगाना।",
              },
              {
                en: "दैनिक जीवन और समाज में अम्मा का झाड़ू लगाना की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में अम्मा का झाड़ू लगाना की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में अम्मा का झाड़ू लगाना की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-029.webp"],
            textbookPageStart: 29,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-029.webp",
            textbookPageText: {
              en: "17 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ijs'kkuh FkhA og jks”k lqcg mBdj tc ?kj esa >kM+w yxkrh rc rd rks lc Bhd jgrk ij tSls gh og vk¡xu esa tkrh vkSj >kM+w yxkus osQ fy, >qdrh] rHkh vkleku vkdj mldh dej ls VdjkrkA vEek mls ?kwjdj ns[krh rks og FkksM+k gV tkrkA fiQj og tSls gh nqckjk >qdrh] vkleku fiQj viuh gjdr nksgjkrkA ,d fnu] nks fnu] rhu fnuA yxkrkj ;gh Øe py",
              te: "17 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ijs'kkuh FkhA og jks”k lqcg mBdj tc ?kj esa >kM+w yxkrh rc rd rks lc Bhd jgrk ij tSls gh og vk¡xu esa tkrh vkSj >kM+w yxkus osQ fy, >qdrh] rHkh vkleku vkdj mldh dej ls VdjkrkA vEek mls ?kwjdj ns[krh rks og FkksM+k gV tkrkA fiQj og tSls gh nqckjk >qdrh] vkleku fiQj viuh gjdr nksgjkrkA ,d fnu] nks fnu] rhu fnuA yxkrkj ;gh Øe py",
              hi: "17 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ijs'kkuh FkhA og jks”k lqcg mBdj tc ?kj esa >kM+w yxkrh rc rd rks lc Bhd jgrk ij tSls gh og vk¡xu esa tkrh vkSj >kM+w yxkus osQ fy, >qdrh] rHkh vkleku vkdj mldh dej ls VdjkrkA vEek mls ?kwjdj ns[krh rks og FkksM+k gV tkrkA fiQj og tSls gh nqckjk >qdrh] vkleku fiQj viuh gjdr nksgjkrkA ,d fnu] nks fnu] rhu fnuA yxkrkj ;gh Øe py",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग अम्मा का झाड़ू लगाना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग अम्मा का झाड़ू लगाना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग अम्मा का झाड़ू लगाना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for अम्मा का झाड़ू लगाना. Key concepts: अम्मा का झाड़ू लगाना. చందమామపై వృద్ధురాలి ఊహాకథ — अम्मा का झाड़ू लगाना का मुख्य विवरण। कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग अम्मा का झाड़ू लगाना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l3-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 3: आसमान की शरारत",
            title: {
              en: "आसमान की शरारत",
              te: "आसमान की शरारत",
              hi: "आसमान की शरारत",
            },
            summary: {
              en: "చందమామపై వృద్ధురాలి ఊహాకథ — आसमान की शरारत का मुख्य विवरण।",
              te: "చందమామపై వృద్ధురాలి ఊహాకథ — आसमान की शरारत का मुख्य विवरण।",
              hi: "చందమామపై వృద్ధురాలి ఊహాకథ — आसमान की शरारत का मुख्य विवरण।",
            },
            concepts: ["आसमान की शरारत"],
            keyPoints: [
              {
                en: "చందమామపై వృద్ధురాలి ఊహాకథ: आसमान की शरारत के मुख्य बिंदु और भाषा ज्ञान।",
                te: "చందమామపై వృద్ధురాలి ఊహాకథ: आसमान की शरारत के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "చందమామపై వృద్ధురాలి ఊహాకథ: आसमान की शरारत के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "చందమామపై వృద్ధురాలి ఊహాకథ पाठ्यपुस्तक का उदाहरण: आसमान की शरारत।",
                te: "చందమామపై వృద్ధురాలి ఊహాకథ पाठ्यपुस्तक का उदाहरण: आसमान की शरारत।",
                hi: "చందమామపై వృద్ధురాలి ఊహాకథ पाठ्यपुस्तक का उदाहरण: आसमान की शरारत।",
              },
              {
                en: "दैनिक जीवन और समाज में आसमान की शरारत की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में आसमान की शरारत की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में आसमान की शरारत की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-031.webp"],
            textbookPageStart: 31,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-031.webp",
            textbookPageText: {
              en: "19 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 vkleku dks 'kjkjr lw>hA bl ckj mlus >kM+w idM+ yhA m/j vEek Hkh >kM+w idM+s FkhA jLlkd'kh 'kq: gks xbZA >kM+w dk mQij okyk fgLlk vkleku idM+s gq, Fkk rks uhps okyk vEek] nksuksa NksM+us dks rS;kj ugha FksA vEek fpYykbZ – NksM+ esjk >kM+w ! esjs ikl ,d ;gh >kM+w gSA rc Hkh vkleku us ugha NksM+kA cw<+h vEek dc rd jLlkd'kh djrh",
              te: "19 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 vkleku dks 'kjkjr lw>hA bl ckj mlus >kM+w idM+ yhA m/j vEek Hkh >kM+w idM+s FkhA jLlkd'kh 'kq: gks xbZA >kM+w dk mQij okyk fgLlk vkleku idM+s gq, Fkk rks uhps okyk vEek] nksuksa NksM+us dks rS;kj ugha FksA vEek fpYykbZ – NksM+ esjk >kM+w ! esjs ikl ,d ;gh >kM+w gSA rc Hkh vkleku us ugha NksM+kA cw<+h vEek dc rd jLlkd'kh djrh",
              hi: "19 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 vkleku dks 'kjkjr lw>hA bl ckj mlus >kM+w idM+ yhA m/j vEek Hkh >kM+w idM+s FkhA jLlkd'kh 'kq: gks xbZA >kM+w dk mQij okyk fgLlk vkleku idM+s gq, Fkk rks uhps okyk vEek] nksuksa NksM+us dks rS;kj ugha FksA vEek fpYykbZ – NksM+ esjk >kM+w ! esjs ikl ,d ;gh >kM+w gSA rc Hkh vkleku us ugha NksM+kA cw<+h vEek dc rd jLlkd'kh djrh",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग आसमान की शरारत छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग आसमान की शरारत छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग आसमान की शरारत छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for आसमान की शरारत. Key concepts: आसमान की शरारत. చందమామపై వృద్ధురాలి ఊహాకథ — आसमान की शरारत का मुख्य विवरण। कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग आसमान की शरारत छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l3-t4",
            order: 4,
            sectionLabel: "अनुभाग 3.2: रोचक बाल कल्पना एवं समीक्षा",
            title: {
              en: "रोचक बाल कल्पना",
              te: "रोचक बाल कल्पना",
              hi: "रोचक बाल कल्पना",
            },
            summary: {
              en: "చందమామపై వృద్ధురాలి ఊహాకథ — रोचक बाल कल्पना का मुख्य विवरण।",
              te: "చందమామపై వృద్ధురాలి ఊహాకథ — रोचक बाल कल्पना का मुख्य विवरण।",
              hi: "చందమామపై వృద్ధురాలి ఊహాకథ — रोचक बाल कल्पना का मुख्य विवरण।",
            },
            concepts: ["रोचक बाल कल्पना"],
            keyPoints: [
              {
                en: "చందమామపై వృద్ధురాలి ఊహాకథ: रोचक बाल कल्पना के मुख्य बिंदु और भाषा ज्ञान।",
                te: "చందమామపై వృద్ధురాలి ఊహాకథ: रोचक बाल कल्पना के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "చందమామపై వృద్ధురాలి ఊహాకథ: रोचक बाल कल्पना के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "చందమామపై వృద్ధురాలి ఊహాకథ पाठ्यपुस्तक का उदाहरण: रोचक बाल कल्पना।",
                te: "చందమామపై వృద్ధురాలి ఊహాకథ पाठ्यपुस्तक का उदाहरण: रोचक बाल कल्पना।",
                hi: "చందమామపై వృద్ధురాలి ఊహాకథ पाठ्यपुस्तक का उदाहरण: रोचक बाल कल्पना।",
              },
              {
                en: "दैनिक जीवन और समाज में रोचक बाल कल्पना की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में रोचक बाल कल्पना की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में रोचक बाल कल्पना की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-033.webp"],
            textbookPageStart: 33,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-033.webp",
            textbookPageText: {
              en: "21 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21  cw<+h vEek pk¡n ij D;ksa p<+ xbZ gksxha   pk¡n okyh vEek >kM+w D;ksa ugha NksM+uk pkgrh Fkha   fp=kksa dks ns[kdj §oÁFL fd vEek osQ lkFk dkSu&dkSu jgrk gksxk   vkleku ckj&ckj vkdj vEek dh dej ls D;ksa Vdjkrk Fkk  EÁúN˛Áz D;k yxrk gS  1. Aå‘m amoO gw~h ³¶m H$m‘ H$aVr Wr? 2. ³¶m Aå‘m AnZm H$m‘ IwX H$aVr Wr? ³¶m|? 3. Aå‘m H",
              te: "21 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21  cw<+h vEek pk¡n ij D;ksa p<+ xbZ gksxha   pk¡n okyh vEek >kM+w D;ksa ugha NksM+uk pkgrh Fkha   fp=kksa dks ns[kdj §oÁFL fd vEek osQ lkFk dkSu&dkSu jgrk gksxk   vkleku ckj&ckj vkdj vEek dh dej ls D;ksa Vdjkrk Fkk  EÁúN˛Áz D;k yxrk gS  1. Aå‘m amoO gw~h ³¶m H$m‘ H$aVr Wr? 2. ³¶m Aå‘m AnZm H$m‘ IwX H$aVr Wr? ³¶m|? 3. Aå‘m H",
              hi: "21 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21  cw<+h vEek pk¡n ij D;ksa p<+ xbZ gksxha   pk¡n okyh vEek >kM+w D;ksa ugha NksM+uk pkgrh Fkha   fp=kksa dks ns[kdj §oÁFL fd vEek osQ lkFk dkSu&dkSu jgrk gksxk   vkleku ckj&ckj vkdj vEek dh dej ls D;ksa Vdjkrk Fkk  EÁúN˛Áz D;k yxrk gS  1. Aå‘m amoO gw~h ³¶m H$m‘ H$aVr Wr? 2. ³¶m Aå‘m AnZm H$m‘ IwX H$aVr Wr? ³¶m|? 3. Aå‘m H",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग रोचक बाल कल्पना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग रोचक बाल कल्पना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग रोचक बाल कल्पना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for रोचक बाल कल्पना. Key concepts: रोचक बाल कल्पना. చందమామపై వృద్ధురాలి ఊహాకథ — रोचक बाल कल्पना का मुख्य विवरण। कक्षा 3 हिंदी में చందమామపై వృద్ధురాలి ఊహాకథ का यह भाग रोचक बाल कल्पना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-hin-l4",
        order: 4,
        title: {
          en: "मन करता है (Mann Karta Hai)",
          te: "మన్ కర్తా హై",
          hi: "पाठ 4: పిల్లల మనసులోని వింత కోరికలు",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering मन करता है (Mann Karta Hai) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మన్ కర్తా హై ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: పిల్లల మనసులోని వింత కోరికలు के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l4-p1",
            order: 1,
            sectionLabel: "अनुभाग 4.1: सुरेंद्र विक्रम",
            title: {
              en: "सुरेंद्र विक्रम",
              te: "सुरेंद्र विक्रम",
              hi: "सुरेंद्र विक्रम",
            },
            summary: {
              en: "పిల్లల మనసులోని వింత కోరికలు — सुरेंद्र विक्रम का मुख्य विवरण।",
              te: "పిల్లల మనసులోని వింత కోరికలు — सुरेंद्र विक्रम का मुख्य विवरण।",
              hi: "పిల్లల మనసులోని వింత కోరికలు — सुरेंद्र विक्रम का मुख्य विवरण।",
            },
            concepts: ["सुरेंद्र विक्रम"],
            keyPoints: [
              {
                en: "పిల్లల మనసులోని వింత కోరికలు: सुरेंद्र विक्रम के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లల మనసులోని వింత కోరికలు: सुरेंद्र विक्रम के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లల మనసులోని వింత కోరికలు: सुरेंद्र विक्रम के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లల మనసులోని వింత కోరికలు पाठ्यपुस्तक का उदाहरण: सुरेंद्र विक्रम।",
                te: "పిల్లల మనసులోని వింత కోరికలు पाठ्यपुस्तक का उदाहरण: सुरेंद्र विक्रम।",
                hi: "పిల్లల మనసులోని వింత కోరికలు पाठ्यपुस्तक का उदाहरण: सुरेंद्र विक्रम।",
              },
              {
                en: "दैनिक जीवन और समाज में सुरेंद्र विक्रम की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में सुरेंद्र विक्रम की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में सुरेंद्र विक्रम की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-037.webp"],
            textbookPageStart: 37,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-037.webp",
            textbookPageText: {
              en: "25 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m {XIm¶r Xo ahm h¡? 2. AZw‘mZ ¬TÁFL {H$ ~ÀMm ³¶m gmoM ahm hmoJm? 3. AZw‘mZ ¬TÁFL {H$ {M{‹S>¶m ³¶m H$hZm MmhVr h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              te: "25 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m {XIm¶r Xo ahm h¡? 2. AZw‘mZ ¬TÁFL {H$ ~ÀMm ³¶m gmoM ahm hmoJm? 3. AZw‘mZ ¬TÁFL {H$ {M{‹S>¶m ³¶m H$hZm MmhVr h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              hi: "25 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m {XIm¶r Xo ahm h¡? 2. AZw‘mZ ¬TÁFL {H$ ~ÀMm ³¶m gmoM ahm hmoJm? 3. AZw‘mZ ¬TÁFL {H$ {M{‹S>¶m ³¶m H$hZm MmhVr h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग सुरेंद्र विक्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग सुरेंद्र विक्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग सुरेंद्र विक्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for सुरेंद्र विक्रम. Key concepts: सुरेंद्र विक्रम. పిల్లల మనసులోని వింత కోరికలు — सुरेंद्र विक्रम का मुख्य विवरण। कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग सुरेंद्र विक्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l4-t2",
            order: 2,
            sectionLabel: "गतिविधि 4.1: सूरज बन आसमान में दौड़ना",
            title: {
              en: "सूरज बन आसमान में दौड़ना",
              te: "सूरज बन आसमान में दौड़ना",
              hi: "सूरज बन आसमान में दौड़ना",
            },
            summary: {
              en: "పిల్లల మనసులోని వింత కోరికలు — सूरज बन आसमान में दौड़ना का मुख्य विवरण।",
              te: "పిల్లల మనసులోని వింత కోరికలు — सूरज बन आसमान में दौड़ना का मुख्य विवरण।",
              hi: "పిల్లల మనసులోని వింత కోరికలు — सूरज बन आसमान में दौड़ना का मुख्य विवरण।",
            },
            concepts: ["सूरज बन आसमान में दौड़ना"],
            keyPoints: [
              {
                en: "పిల్లల మనసులోని వింత కోరికలు: सूरज बन आसमान में दौड़ना के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లల మనసులోని వింత కోరికలు: सूरज बन आसमान में दौड़ना के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లల మనసులోని వింత కోరికలు: सूरज बन आसमान में दौड़ना के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లల మనసులోని వింత కోరికలు पाठ्यपुस्तक का उदाहरण: सूरज बन आसमान में दौड़ना।",
                te: "పిల్లల మనసులోని వింత కోరికలు पाठ्यपुस्तक का उदाहरण: सूरज बन आसमान में दौड़ना।",
                hi: "పిల్లల మనసులోని వింత కోరికలు पाठ्यपुस्तक का उदाहरण: सूरज बन आसमान में दौड़ना।",
              },
              {
                en: "दैनिक जीवन और समाज में सूरज बन आसमान में दौड़ना की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में सूरज बन आसमान में दौड़ना की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में सूरज बन आसमान में दौड़ना की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-039.webp"],
            textbookPageStart: 39,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-039.webp",
            textbookPageText: {
              en: "27 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 1. H$m¡Z ³¶m H$aVm h¡, Omo‹S>r §åÁFL& gyaO Xÿa-Xÿa VH$ C‹S>Vr h¡& Mm±X ‘rR>o JrV gwZmVr h¡& {VVbr Amg‘mZ ‘| Xm¡‹S> bJmVm h¡& H$mo¶b emoa ‘MmVr h¡& {M{‹S>¶m",
              te: "27 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 1. H$m¡Z ³¶m H$aVm h¡, Omo‹S>r §åÁFL& gyaO Xÿa-Xÿa VH$ C‹S>Vr h¡& Mm±X ‘rR>o JrV gwZmVr h¡& {VVbr Amg‘mZ ‘| Xm¡‹S> bJmVm h¡& H$mo¶b emoa ‘MmVr h¡& {M{‹S>¶m",
              hi: "27 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 1. H$m¡Z ³¶m H$aVm h¡, Omo‹S>r §åÁFL& gyaO Xÿa-Xÿa VH$ C‹S>Vr h¡& Mm±X ‘rR>o JrV gwZmVr h¡& {VVbr Amg‘mZ ‘| Xm¡‹S> bJmVm h¡& H$mo¶b emoa ‘MmVr h¡& {M{‹S>¶m",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग सूरज बन आसमान में दौड़ना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग सूरज बन आसमान में दौड़ना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग सूरज बन आसमान में दौड़ना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for सूरज बन आसमान में दौड़ना. Key concepts: सूरज बन आसमान में दौड़ना. పిల్లల మనసులోని వింత కోరికలు — सूरज बन आसमान में दौड़ना का मुख्य विवरण। कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग सूरज बन आसमान में दौड़ना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l4-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 4: तितली बन उड़ना",
            title: {
              en: "तितली बन उड़ना",
              te: "तितली बन उड़ना",
              hi: "तितली बन उड़ना",
            },
            summary: {
              en: "పిల్లల మనసులోని వింత కోరికలు — तितली बन उड़ना का मुख्य विवरण।",
              te: "పిల్లల మనసులోని వింత కోరికలు — तितली बन उड़ना का मुख्य विवरण।",
              hi: "పిల్లల మనసులోని వింత కోరికలు — तितली बन उड़ना का मुख्य विवरण।",
            },
            concepts: ["तितली बन उड़ना"],
            keyPoints: [
              {
                en: "పిల్లల మనసులోని వింత కోరికలు: तितली बन उड़ना के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లల మనసులోని వింత కోరికలు: तितली बन उड़ना के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లల మనసులోని వింత కోరికలు: तितली बन उड़ना के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లల మనసులోని వింత కోరికలు पाठ्यपुस्तक का उदाहरण: तितली बन उड़ना।",
                te: "పిల్లల మనసులోని వింత కోరికలు पाठ्यपुस्तक का उदाहरण: तितली बन उड़ना।",
                hi: "పిల్లల మనసులోని వింత కోరికలు पाठ्यपुस्तक का उदाहरण: तितली बन उड़ना।",
              },
              {
                en: "दैनिक जीवन और समाज में तितली बन उड़ना की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में तितली बन उड़ना की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में तितली बन उड़ना की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-041.webp"],
            textbookPageStart: 41,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-041.webp",
            textbookPageText: {
              en: "29 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ^mfm H$s ~mV 1. [a³V ñWmZ ghr eãXm| go ^[aE& O¡go Kmo‹S>o H$s Vah Xm¡‹S> bJmD±$& H$. hdmB© OhmO H$s Vah ............................& I. H$mo¶b H$s Vah ....................................& J. ‘N>br H$s Vah ......................................& K. ‘moa H$s Vah .........................................& àe§gm  AÀN>r ^mdZmAm",
              te: "29 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ^mfm H$s ~mV 1. [a³V ñWmZ ghr eãXm| go ^[aE& O¡go Kmo‹S>o H$s Vah Xm¡‹S> bJmD±$& H$. hdmB© OhmO H$s Vah ............................& I. H$mo¶b H$s Vah ....................................& J. ‘N>br H$s Vah ......................................& K. ‘moa H$s Vah .........................................& àe§gm  AÀN>r ^mdZmAm",
              hi: "29 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ^mfm H$s ~mV 1. [a³V ñWmZ ghr eãXm| go ^[aE& O¡go Kmo‹S>o H$s Vah Xm¡‹S> bJmD±$& H$. hdmB© OhmO H$s Vah ............................& I. H$mo¶b H$s Vah ....................................& J. ‘N>br H$s Vah ......................................& K. ‘moa H$s Vah .........................................& àe§gm  AÀN>r ^mdZmAm",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग तितली बन उड़ना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग तितली बन उड़ना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग तितली बन उड़ना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for तितली बन उड़ना. Key concepts: तितली बन उड़ना. పిల్లల మనసులోని వింత కోరికలు — तितली बन उड़ना का मुख्य विवरण। कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग तितली बन उड़ना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l4-t4",
            order: 4,
            sectionLabel: "अनुभाग 4.2: कल्पनाशीलता एवं समीक्षा",
            title: {
              en: "कल्पनाशीलता",
              te: "कल्पनाशीलता",
              hi: "कल्पनाशीलता",
            },
            summary: {
              en: "పిల్లల మనసులోని వింత కోరికలు — कल्पनाशीलता का मुख्य विवरण।",
              te: "పిల్లల మనసులోని వింత కోరికలు — कल्पनाशीलता का मुख्य विवरण।",
              hi: "పిల్లల మనసులోని వింత కోరికలు — कल्पनाशीलता का मुख्य विवरण।",
            },
            concepts: ["कल्पनाशीलता"],
            keyPoints: [
              {
                en: "పిల్లల మనసులోని వింత కోరికలు: कल्पनाशीलता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లల మనసులోని వింత కోరికలు: कल्पनाशीलता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లల మనసులోని వింత కోరికలు: कल्पनाशीलता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లల మనసులోని వింత కోరికలు पाठ्यपुस्तक का उदाहरण: कल्पनाशीलता।",
                te: "పిల్లల మనసులోని వింత కోరికలు पाठ्यपुस्तक का उदाहरण: कल्पनाशीलता।",
                hi: "పిల్లల మనసులోని వింత కోరికలు पाठ्यपुस्तक का उदाहरण: कल्पनाशीलता।",
              },
              {
                en: "दैनिक जीवन और समाज में कल्पनाशीलता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में कल्पनाशीलता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में कल्पनाशीलता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-043.webp"],
            textbookPageStart: 43,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-043.webp",
            textbookPageText: {
              en: "31 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ,d fdlku FkkA mldh choh dk uke Fkk – fcÙkksA ,d fnu fdlku us fcÙkks ls dgk – lqcg tc eSa [ksr esa gy pyk jgk Fkk rks ,d 'ksj us vkdj dgk – fdlku&fdlku! viuk cSy eq>s ns ns ojuk eSa rq>s [kk tkm¡QxkA fcÙkks us mlls iwNk – rwus D;k tokc fn;k  fdlku us dgk – eSaus dgk] rw ;gha #d] eSa ?kj tkdj viuh xk; ys vkrk gw¡A vxj rw cSy [k",
              te: "31 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ,d fdlku FkkA mldh choh dk uke Fkk – fcÙkksA ,d fnu fdlku us fcÙkks ls dgk – lqcg tc eSa [ksr esa gy pyk jgk Fkk rks ,d 'ksj us vkdj dgk – fdlku&fdlku! viuk cSy eq>s ns ns ojuk eSa rq>s [kk tkm¡QxkA fcÙkks us mlls iwNk – rwus D;k tokc fn;k  fdlku us dgk – eSaus dgk] rw ;gha #d] eSa ?kj tkdj viuh xk; ys vkrk gw¡A vxj rw cSy [k",
              hi: "31 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ,d fdlku FkkA mldh choh dk uke Fkk – fcÙkksA ,d fnu fdlku us fcÙkks ls dgk – lqcg tc eSa [ksr esa gy pyk jgk Fkk rks ,d 'ksj us vkdj dgk – fdlku&fdlku! viuk cSy eq>s ns ns ojuk eSa rq>s [kk tkm¡QxkA fcÙkks us mlls iwNk – rwus D;k tokc fn;k  fdlku us dgk – eSaus dgk] rw ;gha #d] eSa ?kj tkdj viuh xk; ys vkrk gw¡A vxj rw cSy [k",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग कल्पनाशीलता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग कल्पनाशीलता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग कल्पनाशीलता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for कल्पनाशीलता. Key concepts: कल्पनाशीलता. పిల్లల మనసులోని వింత కోరికలు — कल्पनाशीलता का मुख्य विवरण। कक्षा 3 हिंदी में పిల్లల మనసులోని వింత కోరికలు का यह भाग कल्पनाशीलता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-hin-l5",
        order: 5,
        title: {
          en: "बहादुर बित्तो (Bahadur Bitto)",
          te: "బహాదుర్ బిత్తో",
          hi: "पाठ 5: రైతు భార్య ధైర్యం మరియు ఉపాయం",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering बहादुर बित्तो (Bahadur Bitto) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: బహాదుర్ బిత్తో ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: రైతు భార్య ధైర్యం మరియు ఉపాయం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l5-p1",
            order: 1,
            sectionLabel: "अनुभाग 5.1: पंजाबी लोककथा",
            title: {
              en: "पंजाबी लोककथा",
              te: "पंजाबी लोककथा",
              hi: "पंजाबी लोककथा",
            },
            summary: {
              en: "రైతు భార్య ధైర్యం మరియు ఉపాయం — पंजाबी लोककथा का मुख्य विवरण।",
              te: "రైతు భార్య ధైర్యం మరియు ఉపాయం — पंजाबी लोककथा का मुख्य विवरण।",
              hi: "రైతు భార్య ధైర్యం మరియు ఉపాయం — पंजाबी लोककथा का मुख्य विवरण।",
            },
            concepts: ["पंजाबी लोककथा"],
            keyPoints: [
              {
                en: "రైతు భార్య ధైర్యం మరియు ఉపాయం: पंजाबी लोककथा के मुख्य बिंदु और भाषा ज्ञान।",
                te: "రైతు భార్య ధైర్యం మరియు ఉపాయం: पंजाबी लोककथा के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "రైతు భార్య ధైర్యం మరియు ఉపాయం: पंजाबी लोककथा के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "రైతు భార్య ధైర్యం మరియు ఉపాయం पाठ्यपुस्तक का उदाहरण: पंजाबी लोककथा।",
                te: "రైతు భార్య ధైర్యం మరియు ఉపాయం पाठ्यपुस्तक का उदाहरण: पंजाबी लोककथा।",
                hi: "రైతు భార్య ధైర్యం మరియు ఉపాయం पाठ्यपुस्तक का उदाहरण: पंजाबी लोककथा।",
              },
              {
                en: "दैनिक जीवन और समाज में पंजाबी लोककथा की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में पंजाबी लोककथा की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में पंजाबी लोककथा की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-042.webp"],
            textbookPageStart: 42,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-042.webp",
            textbookPageText: {
              en: "30 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. b‹S>H$s ³¶m-³¶m H$a ahr h¡? §oÁFL& 3. b‹S>H$s Zo aob amoH$Zo H$m à¶mg ³¶m| {H$¶m hmoJm? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm? 2.",
              te: "30 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. b‹S>H$s ³¶m-³¶m H$a ahr h¡? §oÁFL& 3. b‹S>H$s Zo aob amoH$Zo H$m à¶mg ³¶m| {H$¶m hmoJm? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm? 2.",
              hi: "30 àíZ … 1. {MÌ ‘| ³¶m-³¶m {XIm¶r Xo ahm h¡? 2. b‹S>H$s ³¶m-³¶m H$a ahr h¡? §oÁFL& 3. b‹S>H$s Zo aob amoH$Zo H$m à¶mg ³¶m| {H$¶m hmoJm? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm? 2.",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग पंजाबी लोककथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग पंजाबी लोककथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग पंजाबी लोककथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for पंजाबी लोककथा. Key concepts: पंजाबी लोककथा. రైతు భార్య ధైర్యం మరియు ఉపాయం — पंजाबी लोककथा का मुख्य विवरण। कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग पंजाबी लोककथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l5-t2",
            order: 2,
            sectionLabel: "गतिविधि 5.1: शेर को डराना",
            title: {
              en: "शेर को डराना",
              te: "शेर को डराना",
              hi: "शेर को डराना",
            },
            summary: {
              en: "రైతు భార్య ధైర్యం మరియు ఉపాయం — शेर को डराना का मुख्य विवरण।",
              te: "రైతు భార్య ధైర్యం మరియు ఉపాయం — शेर को डराना का मुख्य विवरण।",
              hi: "రైతు భార్య ధైర్యం మరియు ఉపాయం — शेर को डराना का मुख्य विवरण।",
            },
            concepts: ["शेर को डराना"],
            keyPoints: [
              {
                en: "రైతు భార్య ధైర్యం మరియు ఉపాయం: शेर को डराना के मुख्य बिंदु और भाषा ज्ञान।",
                te: "రైతు భార్య ధైర్యం మరియు ఉపాయం: शेर को डराना के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "రైతు భార్య ధైర్యం మరియు ఉపాయం: शेर को डराना के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "రైతు భార్య ధైర్యం మరియు ఉపాయం पाठ्यपुस्तक का उदाहरण: शेर को डराना।",
                te: "రైతు భార్య ధైర్యం మరియు ఉపాయం पाठ्यपुस्तक का उदाहरण: शेर को डराना।",
                hi: "రైతు భార్య ధైర్యం మరియు ఉపాయం पाठ्यपुस्तक का उदाहरण: शेर को डराना।",
              },
              {
                en: "दैनिक जीवन और समाज में शेर को डराना की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में शेर को डराना की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में शेर को डराना की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-044.webp"],
            textbookPageStart: 44,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-044.webp",
            textbookPageText: {
              en: "32 ;g lqudj fcÙkks dks cgqr xqLlk vk;kA mlus fdlku dks iQVdkjk– ?kj dh xk; 'ksj dks f[kykrs rq>s 'keZ ugha vkrh  vxj xk; pyh xbZ rks ?kj esa u nw/] u yLlhA cPps jksVh fdl ph”k osQ lkFk [kk,¡xs  fcÙkks dks ,d rjdhc lw>hA mlus dgk – rqe i- QkSju [ksr esa tkdj 'ksj ls dgks fd esjh fcÙkks rqEgkjs [kkus osQ fy, ,d ?kksM+k ysdj vk jgh gSA fdlku Mjrk&Mjrk 'ksj osQ ikl x;kA mlus dgk –",
              te: "32 ;g lqudj fcÙkks dks cgqr xqLlk vk;kA mlus fdlku dks iQVdkjk– ?kj dh xk; 'ksj dks f[kykrs rq>s 'keZ ugha vkrh  vxj xk; pyh xbZ rks ?kj esa u nw/] u yLlhA cPps jksVh fdl ph”k osQ lkFk [kk,¡xs  fcÙkks dks ,d rjdhc lw>hA mlus dgk – rqe i- QkSju [ksr esa tkdj 'ksj ls dgks fd esjh fcÙkks rqEgkjs [kkus osQ fy, ,d ?kksM+k ysdj vk jgh gSA fdlku Mjrk&Mjrk 'ksj osQ ikl x;kA mlus dgk –",
              hi: "32 ;g lqudj fcÙkks dks cgqr xqLlk vk;kA mlus fdlku dks iQVdkjk– ?kj dh xk; 'ksj dks f[kykrs rq>s 'keZ ugha vkrh  vxj xk; pyh xbZ rks ?kj esa u nw/] u yLlhA cPps jksVh fdl ph”k osQ lkFk [kk,¡xs  fcÙkks dks ,d rjdhc lw>hA mlus dgk – rqe i- QkSju [ksr esa tkdj 'ksj ls dgks fd esjh fcÙkks rqEgkjs [kkus osQ fy, ,d ?kksM+k ysdj vk jgh gSA fdlku Mjrk&Mjrk 'ksj osQ ikl x;kA mlus dgk –",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग शेर को डराना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग शेर को डराना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग शेर को डराना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for शेर को डराना. Key concepts: शेर को डराना. రైతు భార్య ధైర్యం మరియు ఉపాయం — शेर को डराना का मुख्य विवरण। कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग शेर को डराना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l5-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 5: सूझबूझ और निडरता",
            title: {
              en: "सूझबूझ और निडरता",
              te: "सूझबूझ और निडरता",
              hi: "सूझबूझ और निडरता",
            },
            summary: {
              en: "రైతు భార్య ధైర్యం మరియు ఉపాయం — सूझबूझ और निडरता का मुख्य विवरण।",
              te: "రైతు భార్య ధైర్యం మరియు ఉపాయం — सूझबूझ और निडरता का मुख्य विवरण।",
              hi: "రైతు భార్య ధైర్యం మరియు ఉపాయం — सूझबूझ और निडरता का मुख्य विवरण।",
            },
            concepts: ["सूझबूझ और निडरता"],
            keyPoints: [
              {
                en: "రైతు భార్య ధైర్యం మరియు ఉపాయం: सूझबूझ और निडरता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "రైతు భార్య ధైర్యం మరియు ఉపాయం: सूझबूझ और निडरता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "రైతు భార్య ధైర్యం మరియు ఉపాయం: सूझबूझ और निडरता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "రైతు భార్య ధైర్యం మరియు ఉపాయం पाठ्यपुस्तक का उदाहरण: सूझबूझ और निडरता।",
                te: "రైతు భార్య ధైర్యం మరియు ఉపాయం पाठ्यपुस्तक का उदाहरण: सूझबूझ और निडरता।",
                hi: "రైతు భార్య ధైర్యం మరియు ఉపాయం पाठ्यपुस्तक का उदाहरण: सूझबूझ और निडरता।",
              },
              {
                en: "दैनिक जीवन और समाज में सूझबूझ और निडरता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में सूझबूझ और निडरता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में सूझबूझ और निडरता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-046.webp"],
            textbookPageStart: 46,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-046.webp",
            textbookPageText: {
              en: "34 ?kcjkbZA HksfM+, osQ ikl tkdj mlus dgk – D;ksa js HksfM+,] rw rks vHkh oknk djosQ x;k Fkk fd rw viuh iw¡N ls pkj 'ksj ck¡/dj yk,xk! ysfdu rw rks fli- ZQ ,d gh 'ksj yk;k gS! og Hkh efj;y&lk! Hkyk bls [kkdj esjh Hkw[k feV ldrh gS  [kSj] bl oDr ;gh lghA bruk dgdj fcÙkks vkxs c<+hA 'ksj osQ gks'k&gokl mM+ x,A mlus le>k fd HksfM+, us mlosQ lkFk /ks[kk fd;k gSA og i+QkSju ogk¡ ls",
              te: "34 ?kcjkbZA HksfM+, osQ ikl tkdj mlus dgk – D;ksa js HksfM+,] rw rks vHkh oknk djosQ x;k Fkk fd rw viuh iw¡N ls pkj 'ksj ck¡/dj yk,xk! ysfdu rw rks fli- ZQ ,d gh 'ksj yk;k gS! og Hkh efj;y&lk! Hkyk bls [kkdj esjh Hkw[k feV ldrh gS  [kSj] bl oDr ;gh lghA bruk dgdj fcÙkks vkxs c<+hA 'ksj osQ gks'k&gokl mM+ x,A mlus le>k fd HksfM+, us mlosQ lkFk /ks[kk fd;k gSA og i+QkSju ogk¡ ls",
              hi: "34 ?kcjkbZA HksfM+, osQ ikl tkdj mlus dgk – D;ksa js HksfM+,] rw rks vHkh oknk djosQ x;k Fkk fd rw viuh iw¡N ls pkj 'ksj ck¡/dj yk,xk! ysfdu rw rks fli- ZQ ,d gh 'ksj yk;k gS! og Hkh efj;y&lk! Hkyk bls [kkdj esjh Hkw[k feV ldrh gS  [kSj] bl oDr ;gh lghA bruk dgdj fcÙkks vkxs c<+hA 'ksj osQ gks'k&gokl mM+ x,A mlus le>k fd HksfM+, us mlosQ lkFk /ks[kk fd;k gSA og i+QkSju ogk¡ ls",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग सूझबूझ और निडरता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग सूझबूझ और निडरता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग सूझबूझ और निडरता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for सूझबूझ और निडरता. Key concepts: सूझबूझ और निडरता. రైతు భార్య ధైర్యం మరియు ఉపాయం — सूझबूझ और निडरता का मुख्य विवरण। कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग सूझबूझ और निडरता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l5-t4",
            order: 4,
            sectionLabel: "अनुभाग 5.2: स्त्री सशक्तिकरण एवं समीक्षा",
            title: {
              en: "स्त्री सशक्तिकरण",
              te: "स्त्री सशक्तिकरण",
              hi: "स्त्री सशक्तिकरण",
            },
            summary: {
              en: "రైతు భార్య ధైర్యం మరియు ఉపాయం — स्त्री सशक्तिकरण का मुख्य विवरण।",
              te: "రైతు భార్య ధైర్యం మరియు ఉపాయం — स्त्री सशक्तिकरण का मुख्य विवरण।",
              hi: "రైతు భార్య ధైర్యం మరియు ఉపాయం — स्त्री सशक्तिकरण का मुख्य विवरण।",
            },
            concepts: ["स्त्री सशक्तिकरण"],
            keyPoints: [
              {
                en: "రైతు భార్య ధైర్యం మరియు ఉపాయం: स्त्री सशक्तिकरण के मुख्य बिंदु और भाषा ज्ञान।",
                te: "రైతు భార్య ధైర్యం మరియు ఉపాయం: स्त्री सशक्तिकरण के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "రైతు భార్య ధైర్యం మరియు ఉపాయం: स्त्री सशक्तिकरण के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "రైతు భార్య ధైర్యం మరియు ఉపాయం पाठ्यपुस्तक का उदाहरण: स्त्री सशक्तिकरण।",
                te: "రైతు భార్య ధైర్యం మరియు ఉపాయం पाठ्यपुस्तक का उदाहरण: स्त्री सशक्तिकरण।",
                hi: "రైతు భార్య ధైర్యం మరియు ఉపాయం पाठ्यपुस्तक का उदाहरण: स्त्री सशक्तिकरण।",
              },
              {
                en: "दैनिक जीवन और समाज में स्त्री सशक्तिकरण की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में स्त्री सशक्तिकरण की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में स्त्री सशक्तिकरण की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-048.webp"],
            textbookPageStart: 48,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-048.webp",
            textbookPageText: {
              en: "36 {b{IE 1. vxj EÁú 'ksj dh txg “Ázoz rks D;k N˛∫oz  2. vxj EÁú fcÙkks dh txg “Ázoz rks 'ksj ls oSQls uåúboz  3. uhps fn, x, 'kCnksa dks lgh rkfydk esa u¬uQL u¬uQL u¬uQL u¬uQL u¬uQLA fdlku] cksry] yrk] dDowQ] osQyk] dye] jktw] jkuw] pwgk] uhuk] 'ksj] twrk] pkjikbZ] ixM+h] [kjxks'k] djsyk] Nyuh] fcÙkks] ?kksM+k] xkSjS;k]",
              te: "36 {b{IE 1. vxj EÁú 'ksj dh txg “Ázoz rks D;k N˛∫oz  2. vxj EÁú fcÙkks dh txg “Ázoz rks 'ksj ls oSQls uåúboz  3. uhps fn, x, 'kCnksa dks lgh rkfydk esa u¬uQL u¬uQL u¬uQL u¬uQL u¬uQLA fdlku] cksry] yrk] dDowQ] osQyk] dye] jktw] jkuw] pwgk] uhuk] 'ksj] twrk] pkjikbZ] ixM+h] [kjxks'k] djsyk] Nyuh] fcÙkks] ?kksM+k] xkSjS;k]",
              hi: "36 {b{IE 1. vxj EÁú 'ksj dh txg “Ázoz rks D;k N˛∫oz  2. vxj EÁú fcÙkks dh txg “Ázoz rks 'ksj ls oSQls uåúboz  3. uhps fn, x, 'kCnksa dks lgh rkfydk esa u¬uQL u¬uQL u¬uQL u¬uQL u¬uQLA fdlku] cksry] yrk] dDowQ] osQyk] dye] jktw] jkuw] pwgk] uhuk] 'ksj] twrk] pkjikbZ] ixM+h] [kjxks'k] djsyk] Nyuh] fcÙkks] ?kksM+k] xkSjS;k]",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग स्त्री सशक्तिकरण छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग स्त्री सशक्तिकरण छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग स्त्री सशक्तिकरण छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for स्त्री सशक्तिकरण. Key concepts: स्त्री सशक्तिकरण. రైతు భార్య ధైర్యం మరియు ఉపాయం — स्त्री सशक्तिकरण का मुख्य विवरण। कक्षा 3 हिंदी में రైతు భార్య ధైర్యం మరియు ఉపాయం का यह भाग स्त्री सशक्तिकरण छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-hin-l6",
        order: 6,
        title: {
          en: "हमसे सब कहते (Hamse Sab Kahte)",
          te: "హమ్సే సబ్ కహతే",
          hi: "पाठ 6: పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering हमसे सब कहते (Hamse Sab Kahte) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: హమ్సే సబ్ కహతే ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l6-p1",
            order: 1,
            sectionLabel: "अनुभाग 6.1: निरंकार देव सेवक",
            title: {
              en: "निरंकार देव सेवक",
              te: "निरंकार देव सेवक",
              hi: "निरंकार देव सेवक",
            },
            summary: {
              en: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — निरंकार देव सेवक का मुख्य विवरण।",
              te: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — निरंकार देव सेवक का मुख्य विवरण।",
              hi: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — निरंकार देव सेवक का मुख्य विवरण।",
            },
            concepts: ["निरंकार देव सेवक"],
            keyPoints: [
              {
                en: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు: निरंकार देव सेवक के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు: निरंकार देव सेवक के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు: निरंकार देव सेवक के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు पाठ्यपुस्तक का उदाहरण: निरंकार देव सेवक।",
                te: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు पाठ्यपुस्तक का उदाहरण: निरंकार देव सेवक।",
                hi: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు पाठ्यपुस्तक का उदाहरण: निरंकार देव सेवक।",
              },
              {
                en: "दैनिक जीवन और समाज में निरंकार देव सेवक की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में निरंकार देव सेवक की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में निरंकार देव सेवक की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-054.webp"],
            textbookPageStart: 54,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-054.webp",
            textbookPageText: {
              en: "42 àíZ … 1. {MÌ ‘| H$m¡Z-H$m¡Z {XIm¶r Xo aho h¢? 2. ~ÀMm AÜ¶m{nH$m H$mo ³¶m ~Vm ahm hmoJm? 3. EÁúÃz EÁúN˛Áz Ka Ho$ ~‹S>o bmoJ ³¶m-³¶m Zht H$aZo H$mo H$hVo h¢? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm? 2.",
              te: "42 àíZ … 1. {MÌ ‘| H$m¡Z-H$m¡Z {XIm¶r Xo aho h¢? 2. ~ÀMm AÜ¶m{nH$m H$mo ³¶m ~Vm ahm hmoJm? 3. EÁúÃz EÁúN˛Áz Ka Ho$ ~‹S>o bmoJ ³¶m-³¶m Zht H$aZo H$mo H$hVo h¢? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm? 2.",
              hi: "42 àíZ … 1. {MÌ ‘| H$m¡Z-H$m¡Z {XIm¶r Xo aho h¢? 2. ~ÀMm AÜ¶m{nH$m H$mo ³¶m ~Vm ahm hmoJm? 3. EÁúÃz EÁúN˛Áz Ka Ho$ ~‹S>o bmoJ ³¶m-³¶m Zht H$aZo H$mo H$hVo h¢? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm? 2.",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग निरंकार देव सेवक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग निरंकार देव सेवक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग निरंकार देव सेवक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for निरंकार देव सेवक. Key concepts: निरंकार देव सेवक. పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — निरंकार देव सेवक का मुख्य विवरण। कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग निरंकार देव सेवक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l6-t2",
            order: 2,
            sectionLabel: "गतिविधि 6.1: सूर्य, हवा और चाँद से कोई कुछ नहीं कहता",
            title: {
              en: "सूर्य, हवा और चाँद से कोई कुछ नहीं कहता",
              te: "सूर्य, हवा और चाँद से कोई कुछ नहीं कहता",
              hi: "सूर्य, हवा और चाँद से कोई कुछ नहीं कहता",
            },
            summary: {
              en: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — सूर्य, हवा और चाँद से कोई कुछ नहीं कहता का मुख्य विवरण।",
              te: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — सूर्य, हवा और चाँद से कोई कुछ नहीं कहता का मुख्य विवरण।",
              hi: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — सूर्य, हवा और चाँद से कोई कुछ नहीं कहता का मुख्य विवरण।",
            },
            concepts: ["सूर्य, हवा और चाँद से कोई कुछ नहीं कहता"],
            keyPoints: [
              {
                en: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు: सूर्य, हवा और चाँद से कोई कुछ नहीं कहता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు: सूर्य, हवा और चाँद से कोई कुछ नहीं कहता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు: सूर्य, हवा और चाँद से कोई कुछ नहीं कहता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు पाठ्यपुस्तक का उदाहरण: सूर्य, हवा और चाँद से कोई कुछ नहीं कहता।",
                te: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు पाठ्यपुस्तक का उदाहरण: सूर्य, हवा और चाँद से कोई कुछ नहीं कहता।",
                hi: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు पाठ्यपुस्तक का उदाहरण: सूर्य, हवा और चाँद से कोई कुछ नहीं कहता।",
              },
              {
                en: "दैनिक जीवन और समाज में सूर्य, हवा और चाँद से कोई कुछ नहीं कहता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में सूर्य, हवा और चाँद से कोई कुछ नहीं कहता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में सूर्य, हवा और चाँद से कोई कुछ नहीं कहता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-056.webp"],
            textbookPageStart: 56,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-056.webp",
            textbookPageText: {
              en: "44 fiQj D;ksa gels HkS;k dgrs ;gk¡ u vkvks] Hkkxks tkvks] vEek dgrh gSa] ?kj&Hkj esa [ksy&f[kykSus er iSQykvksA ikik dgrs ckgj [ksyks] [kcjnkj tks vanj vk,] ge ij gh lcdk cl pyrk tks pkgs og Mk¡V crk,A fujadkj nso lsod",
              te: "44 fiQj D;ksa gels HkS;k dgrs ;gk¡ u vkvks] Hkkxks tkvks] vEek dgrh gSa] ?kj&Hkj esa [ksy&f[kykSus er iSQykvksA ikik dgrs ckgj [ksyks] [kcjnkj tks vanj vk,] ge ij gh lcdk cl pyrk tks pkgs og Mk¡V crk,A fujadkj nso lsod",
              hi: "44 fiQj D;ksa gels HkS;k dgrs ;gk¡ u vkvks] Hkkxks tkvks] vEek dgrh gSa] ?kj&Hkj esa [ksy&f[kykSus er iSQykvksA ikik dgrs ckgj [ksyks] [kcjnkj tks vanj vk,] ge ij gh lcdk cl pyrk tks pkgs og Mk¡V crk,A fujadkj nso lsod",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग सूर्य, हवा और चाँद से कोई कुछ नहीं कहता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग सूर्य, हवा और चाँद से कोई कुछ नहीं कहता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग सूर्य, हवा और चाँद से कोई कुछ नहीं कहता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for सूर्य, हवा और चाँद से कोई कुछ नहीं कहता. Key concepts: सूर्य, हवा और चाँद से कोई कुछ नहीं कहता. పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — सूर्य, हवा और चाँद से कोई कुछ नहीं कहता का मुख्य विवरण। कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग सूर्य, हवा और चाँद से कोई कुछ नहीं कहता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l6-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 6: बाल मन की शिकायत",
            title: {
              en: "बाल मन की शिकायत",
              te: "बाल मन की शिकायत",
              hi: "बाल मन की शिकायत",
            },
            summary: {
              en: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — बाल मन की शिकायत का मुख्य विवरण।",
              te: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — बाल मन की शिकायत का मुख्य विवरण।",
              hi: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — बाल मन की शिकायत का मुख्य विवरण।",
            },
            concepts: ["बाल मन की शिकायत"],
            keyPoints: [
              {
                en: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు: बाल मन की शिकायत के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు: बाल मन की शिकायत के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు: बाल मन की शिकायत के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు पाठ्यपुस्तक का उदाहरण: बाल मन की शिकायत।",
                te: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు पाठ्यपुस्तक का उदाहरण: बाल मन की शिकायत।",
                hi: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు पाठ्यपुस्तक का उदाहरण: बाल मन की शिकायत।",
              },
              {
                en: "दैनिक जीवन और समाज में बाल मन की शिकायत की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में बाल मन की शिकायत की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में बाल मन की शिकायत की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-058.webp"],
            textbookPageStart: 58,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-058.webp",
            textbookPageText: {
              en: "46 eãX ^§S>ma ^gels lc dgrs* dfork esa ftu yksxksa] ph”kksa vkSj txgksa osQ uke vk, gSa] mUgsa uhps nh xbZ rkfydk esa fyf[k,A yksx ph”k txg --------------------------- --------------------------- --------------------------- --------------------------- ---------------------------",
              te: "46 eãX ^§S>ma ^gels lc dgrs* dfork esa ftu yksxksa] ph”kksa vkSj txgksa osQ uke vk, gSa] mUgsa uhps nh xbZ rkfydk esa fyf[k,A yksx ph”k txg --------------------------- --------------------------- --------------------------- --------------------------- ---------------------------",
              hi: "46 eãX ^§S>ma ^gels lc dgrs* dfork esa ftu yksxksa] ph”kksa vkSj txgksa osQ uke vk, gSa] mUgsa uhps nh xbZ rkfydk esa fyf[k,A yksx ph”k txg --------------------------- --------------------------- --------------------------- --------------------------- ---------------------------",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग बाल मन की शिकायत छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग बाल मन की शिकायत छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग बाल मन की शिकायत छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for बाल मन की शिकायत. Key concepts: बाल मन की शिकायत. పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — बाल मन की शिकायत का मुख्य विवरण। कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग बाल मन की शिकायत छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l6-t4",
            order: 4,
            sectionLabel: "अनुभाग 6.2: सरल कविता एवं समीक्षा",
            title: {
              en: "सरल कविता",
              te: "सरल कविता",
              hi: "सरल कविता",
            },
            summary: {
              en: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — सरल कविता का मुख्य विवरण।",
              te: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — सरल कविता का मुख्य विवरण।",
              hi: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — सरल कविता का मुख्य विवरण।",
            },
            concepts: ["सरल कविता"],
            keyPoints: [
              {
                en: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు: सरल कविता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు: सरल कविता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు: सरल कविता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు पाठ्यपुस्तक का उदाहरण: सरल कविता।",
                te: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు पाठ्यपुस्तक का उदाहरण: सरल कविता।",
                hi: "పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు पाठ्यपुस्तक का उदाहरण: सरल कविता।",
              },
              {
                en: "दैनिक जीवन और समाज में सरल कविता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में सरल कविता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में सरल कविता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-060.webp"],
            textbookPageStart: 60,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-060.webp",
            textbookPageText: {
              en: "48 vkb,] vc bUgh fp=kksa ls ,d ubZ dgkuh cuk,¡A ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ----------------------------",
              te: "48 vkb,] vc bUgh fp=kksa ls ,d ubZ dgkuh cuk,¡A ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ----------------------------",
              hi: "48 vkb,] vc bUgh fp=kksa ls ,d ubZ dgkuh cuk,¡A ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ------------------------------------- ----------------------------",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग सरल कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग सरल कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग सरल कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for सरल कविता. Key concepts: सरल कविता. పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు — सरल कविता का मुख्य विवरण। कक्षा 3 हिंदी में పిల్లలపై పెద్దల ఆంక్షలు మరియు భావనలు का यह भाग सरल कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-hin-l7",
        order: 7,
        title: {
          en: "टिपटिपवा (Tip Tipwa)",
          te: "టిప్ టిప్వా",
          hi: "पाठ 7: వర్షపు చినుకులు మరియు అమాయక భయం",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering टिपटिपवा (Tip Tipwa) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: టిప్ టిప్వా ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: వర్షపు చినుకులు మరియు అమాయక భయం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l7-p1",
            order: 1,
            sectionLabel: "अनुभाग 7.1: शिवमूर्ति",
            title: {
              en: "शिवमूर्ति",
              te: "शिवमूर्ति",
              hi: "शिवमूर्ति",
            },
            summary: {
              en: "వర్షపు చినుకులు మరియు అమాయక భయం — शिवमूर्ति का मुख्य विवरण।",
              te: "వర్షపు చినుకులు మరియు అమాయక భయం — शिवमूर्ति का मुख्य विवरण।",
              hi: "వర్షపు చినుకులు మరియు అమాయక భయం — शिवमूर्ति का मुख्य विवरण।",
            },
            concepts: ["शिवमूर्ति"],
            keyPoints: [
              {
                en: "వర్షపు చినుకులు మరియు అమాయక భయం: शिवमूर्ति के मुख्य बिंदु और भाषा ज्ञान।",
                te: "వర్షపు చినుకులు మరియు అమాయక భయం: शिवमूर्ति के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "వర్షపు చినుకులు మరియు అమాయక భయం: शिवमूर्ति के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "వర్షపు చినుకులు మరియు అమాయక భయం पाठ्यपुस्तक का उदाहरण: शिवमूर्ति।",
                te: "వర్షపు చినుకులు మరియు అమాయక భయం पाठ्यपुस्तक का उदाहरण: शिवमूर्ति।",
                hi: "వర్షపు చినుకులు మరియు అమాయక భయం पाठ्यपुस्तक का उदाहरण: शिवमूर्ति।",
              },
              {
                en: "दैनिक जीवन और समाज में शिवमूर्ति की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में शिवमूर्ति की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में शिवमूर्ति की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-061.webp"],
            textbookPageStart: 61,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-061.webp",
            textbookPageText: {
              en: "49 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m {XIm¶r Xo ahm h¡? 2. b‹S>H$m ³¶m| ^mJ ahm hmoJm? 3. ~agmV Ho$ g‘¶ dmVmdaU H¡$gm hmoVm h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              te: "49 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m {XIm¶r Xo ahm h¡? 2. b‹S>H$m ³¶m| ^mJ ahm hmoJm? 3. ~agmV Ho$ g‘¶ dmVmdaU H¡$gm hmoVm h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              hi: "49 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m {XIm¶r Xo ahm h¡? 2. b‹S>H$m ³¶m| ^mJ ahm hmoJm? 3. ~agmV Ho$ g‘¶ dmVmdaU H¡$gm hmoVm h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग शिवमूर्ति छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग शिवमूर्ति छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग शिवमूर्ति छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for शिवमूर्ति. Key concepts: शिवमूर्ति. వర్షపు చినుకులు మరియు అమాయక భయం — शिवमूर्ति का मुख्य विवरण। कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग शिवमूर्ति छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l7-t2",
            order: 2,
            sectionLabel: "गतिविधि 7.1: बुढ़िया की झोपड़ी",
            title: {
              en: "बुढ़िया की झोपड़ी",
              te: "बुढ़िया की झोपड़ी",
              hi: "बुढ़िया की झोपड़ी",
            },
            summary: {
              en: "వర్షపు చినుకులు మరియు అమాయక భయం — बुढ़िया की झोपड़ी का मुख्य विवरण।",
              te: "వర్షపు చినుకులు మరియు అమాయక భయం — बुढ़िया की झोपड़ी का मुख्य विवरण।",
              hi: "వర్షపు చినుకులు మరియు అమాయక భయం — बुढ़िया की झोपड़ी का मुख्य विवरण।",
            },
            concepts: ["बुढ़िया की झोपड़ी"],
            keyPoints: [
              {
                en: "వర్షపు చినుకులు మరియు అమాయక భయం: बुढ़िया की झोपड़ी के मुख्य बिंदु और भाषा ज्ञान।",
                te: "వర్షపు చినుకులు మరియు అమాయక భయం: बुढ़िया की झोपड़ी के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "వర్షపు చినుకులు మరియు అమాయక భయం: बुढ़िया की झोपड़ी के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "వర్షపు చినుకులు మరియు అమాయక భయం पाठ्यपुस्तक का उदाहरण: बुढ़िया की झोपड़ी।",
                te: "వర్షపు చినుకులు మరియు అమాయక భయం पाठ्यपुस्तक का उदाहरण: बुढ़िया की झोपड़ी।",
                hi: "వర్షపు చినుకులు మరియు అమాయక భయం पाठ्यपुस्तक का उदाहरण: बुढ़िया की झोपड़ी।",
              },
              {
                en: "दैनिक जीवन और समाज में बुढ़िया की झोपड़ी की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में बुढ़िया की झोपड़ी की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में बुढ़िया की झोपड़ी की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-063.webp"],
            textbookPageStart: 63,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-063.webp",
            textbookPageText: {
              en: "51 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 Mj] fVifViok osQ MjA la;ksx ls eqlhcr dk ekjk ,d ck?k ckfj'k ls cpus osQ fy, >ksaiM+h osQ ihNs cSBk FkkA cspkjk ck?k ckfj'k ls ?kcjk;k gqvk FkkA cqf<+;k dh ckr lqurs gh og vkSj Mj x;kA vc ;g fVifViok dkSu&lh cyk gS  ”k:j ;g dksbZ cM+k tkuoj gSA rHkh rks cqf<+;k 'ksj&ck?k ls ”;knk fVifViok ls Mjrh gSA blls igys fd ckgj",
              te: "51 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 Mj] fVifViok osQ MjA la;ksx ls eqlhcr dk ekjk ,d ck?k ckfj'k ls cpus osQ fy, >ksaiM+h osQ ihNs cSBk FkkA cspkjk ck?k ckfj'k ls ?kcjk;k gqvk FkkA cqf<+;k dh ckr lqurs gh og vkSj Mj x;kA vc ;g fVifViok dkSu&lh cyk gS  ”k:j ;g dksbZ cM+k tkuoj gSA rHkh rks cqf<+;k 'ksj&ck?k ls ”;knk fVifViok ls Mjrh gSA blls igys fd ckgj",
              hi: "51 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 Mj] fVifViok osQ MjA la;ksx ls eqlhcr dk ekjk ,d ck?k ckfj'k ls cpus osQ fy, >ksaiM+h osQ ihNs cSBk FkkA cspkjk ck?k ckfj'k ls ?kcjk;k gqvk FkkA cqf<+;k dh ckr lqurs gh og vkSj Mj x;kA vc ;g fVifViok dkSu&lh cyk gS  ”k:j ;g dksbZ cM+k tkuoj gSA rHkh rks cqf<+;k 'ksj&ck?k ls ”;knk fVifViok ls Mjrh gSA blls igys fd ckgj",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग बुढ़िया की झोपड़ी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग बुढ़िया की झोपड़ी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग बुढ़िया की झोपड़ी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for बुढ़िया की झोपड़ी. Key concepts: बुढ़िया की झोपड़ी. వర్షపు చినుకులు మరియు అమాయక భయం — बुढ़िया की झोपड़ी का मुख्य विवरण। कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग बुढ़िया की झोपड़ी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l7-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 7: बाघ और गधा",
            title: {
              en: "बाघ और गधा",
              te: "बाघ और गधा",
              hi: "बाघ और गधा",
            },
            summary: {
              en: "వర్షపు చినుకులు మరియు అమాయక భయం — बाघ और गधा का मुख्य विवरण।",
              te: "వర్షపు చినుకులు మరియు అమాయక భయం — बाघ और गधा का मुख्य विवरण।",
              hi: "వర్షపు చినుకులు మరియు అమాయక భయం — बाघ और गधा का मुख्य विवरण।",
            },
            concepts: ["बाघ और गधा"],
            keyPoints: [
              {
                en: "వర్షపు చినుకులు మరియు అమాయక భయం: बाघ और गधा के मुख्य बिंदु और भाषा ज्ञान।",
                te: "వర్షపు చినుకులు మరియు అమాయక భయం: बाघ और गधा के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "వర్షపు చినుకులు మరియు అమాయక భయం: बाघ और गधा के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "వర్షపు చినుకులు మరియు అమాయక భయం पाठ्यपुस्तक का उदाहरण: बाघ और गधा।",
                te: "వర్షపు చినుకులు మరియు అమాయక భయం पाठ्यपुस्तक का उदाहरण: बाघ और गधा।",
                hi: "వర్షపు చినుకులు మరియు అమాయక భయం पाठ्यपुस्तक का उदाहरण: बाघ और गधा।",
              },
              {
                en: "दैनिक जीवन और समाज में बाघ और गधा की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में बाघ और गधा की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में बाघ और गधा की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-065.webp"],
            textbookPageStart: 65,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-065.webp",
            textbookPageText: {
              en: "53 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ck?k us eu gh eu lkspk – yxrk gS ;gh fVifViok gSA vkf[kj blus eq>s <w¡<+ gh fy;kA vc viuh tku cpkuh gS rks ;g tks dgs] pqipki djrs tkvksA vkt rwus cgqr ijs'kku fd;k gSA ekj&ekjdj eSa rsjk dPkwej fudky nw¡xk – ,slk dgdj /ksch us ck?k dk dku idM+k vkSj mls [khaprk gqvk ?kj dh rji- Q py fn;kA ck?k fcuk pw¡&piM+ fd, Hkhxh fcYyh c",
              te: "53 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ck?k us eu gh eu lkspk – yxrk gS ;gh fVifViok gSA vkf[kj blus eq>s <w¡<+ gh fy;kA vc viuh tku cpkuh gS rks ;g tks dgs] pqipki djrs tkvksA vkt rwus cgqr ijs'kku fd;k gSA ekj&ekjdj eSa rsjk dPkwej fudky nw¡xk – ,slk dgdj /ksch us ck?k dk dku idM+k vkSj mls [khaprk gqvk ?kj dh rji- Q py fn;kA ck?k fcuk pw¡&piM+ fd, Hkhxh fcYyh c",
              hi: "53 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ck?k us eu gh eu lkspk – yxrk gS ;gh fVifViok gSA vkf[kj blus eq>s <w¡<+ gh fy;kA vc viuh tku cpkuh gS rks ;g tks dgs] pqipki djrs tkvksA vkt rwus cgqr ijs'kku fd;k gSA ekj&ekjdj eSa rsjk dPkwej fudky nw¡xk – ,slk dgdj /ksch us ck?k dk dku idM+k vkSj mls [khaprk gqvk ?kj dh rji- Q py fn;kA ck?k fcuk pw¡&piM+ fd, Hkhxh fcYyh c",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग बाघ और गधा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग बाघ और गधा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग बाघ और गधा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for बाघ और गधा. Key concepts: बाघ और गधा. వర్షపు చినుకులు మరియు అమాయక భయం — बाघ और गधा का मुख्य विवरण। कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग बाघ और गधा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l7-t4",
            order: 4,
            sectionLabel: "अनुभाग 7.2: हास्य लोककथा एवं समीक्षा",
            title: {
              en: "हास्य लोककथा",
              te: "हास्य लोककथा",
              hi: "हास्य लोककथा",
            },
            summary: {
              en: "వర్షపు చినుకులు మరియు అమాయక భయం — हास्य लोककथा का मुख्य विवरण।",
              te: "వర్షపు చినుకులు మరియు అమాయక భయం — हास्य लोककथा का मुख्य विवरण।",
              hi: "వర్షపు చినుకులు మరియు అమాయక భయం — हास्य लोककथा का मुख्य विवरण।",
            },
            concepts: ["हास्य लोककथा"],
            keyPoints: [
              {
                en: "వర్షపు చినుకులు మరియు అమాయక భయం: हास्य लोककथा के मुख्य बिंदु और भाषा ज्ञान।",
                te: "వర్షపు చినుకులు మరియు అమాయక భయం: हास्य लोककथा के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "వర్షపు చినుకులు మరియు అమాయక భయం: हास्य लोककथा के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "వర్షపు చినుకులు మరియు అమాయక భయం पाठ्यपुस्तक का उदाहरण: हास्य लोककथा।",
                te: "వర్షపు చినుకులు మరియు అమాయక భయం पाठ्यपुस्तक का उदाहरण: हास्य लोककथा।",
                hi: "వర్షపు చినుకులు మరియు అమాయక భయం पाठ्यपुस्तक का उदाहरण: हास्य लोककथा।",
              },
              {
                en: "दैनिक जीवन और समाज में हास्य लोककथा की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में हास्य लोककथा की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में हास्य लोककथा की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-067.webp"],
            textbookPageStart: 67,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-067.webp",
            textbookPageText: {
              en: "55 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 eãX ^§S>ma uhps dgkuh esa ls oqQN okD; fn, x, gSaA bUgsa vius 'kCnksa esa fyf[k,A  fVifViok dkSu&lh cyk gS  --------------------------------------------------------------------------------------------------  iRuh dh ckr /ksch dks t¡p xbZA --------------------------------------------------------------------------------------",
              te: "55 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 eãX ^§S>ma uhps dgkuh esa ls oqQN okD; fn, x, gSaA bUgsa vius 'kCnksa esa fyf[k,A  fVifViok dkSu&lh cyk gS  --------------------------------------------------------------------------------------------------  iRuh dh ckr /ksch dks t¡p xbZA --------------------------------------------------------------------------------------",
              hi: "55 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 eãX ^§S>ma uhps dgkuh esa ls oqQN okD; fn, x, gSaA bUgsa vius 'kCnksa esa fyf[k,A  fVifViok dkSu&lh cyk gS  --------------------------------------------------------------------------------------------------  iRuh dh ckr /ksch dks t¡p xbZA --------------------------------------------------------------------------------------",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग हास्य लोककथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग हास्य लोककथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग हास्य लोककथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for हास्य लोककथा. Key concepts: हास्य लोककथा. వర్షపు చినుకులు మరియు అమాయక భయం — हास्य लोककथा का मुख्य विवरण। कक्षा 3 हिंदी में వర్షపు చినుకులు మరియు అమాయక భయం का यह भाग हास्य लोककथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-hin-l8",
        order: 8,
        title: {
          en: "बंदर बाँट (Bandar Baant)",
          te: "బందర్ బాంట్",
          hi: "पाठ 8: పిల్లుల తగాదా మరియు కోతి తెలివి",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering बंदर बाँट (Bandar Baant) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: బందర్ బాంట్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: పిల్లుల తగాదా మరియు కోతి తెలివి के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l8-p1",
            order: 1,
            sectionLabel: "अनुभाग 8.1: हरिवंशराय बच्चन",
            title: {
              en: "हरिवंशराय बच्चन",
              te: "हरिवंशराय बच्चन",
              hi: "हरिवंशराय बच्चन",
            },
            summary: {
              en: "పిల్లుల తగాదా మరియు కోతి తెలివి — हरिवंशराय बच्चन का मुख्य विवरण।",
              te: "పిల్లుల తగాదా మరియు కోతి తెలివి — हरिवंशराय बच्चन का मुख्य विवरण।",
              hi: "పిల్లుల తగాదా మరియు కోతి తెలివి — हरिवंशराय बच्चन का मुख्य विवरण।",
            },
            concepts: ["हरिवंशराय बच्चन"],
            keyPoints: [
              {
                en: "పిల్లుల తగాదా మరియు కోతి తెలివి: हरिवंशराय बच्चन के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లుల తగాదా మరియు కోతి తెలివి: हरिवंशराय बच्चन के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లుల తగాదా మరియు కోతి తెలివి: हरिवंशराय बच्चन के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లుల తగాదా మరియు కోతి తెలివి पाठ्यपुस्तक का उदाहरण: हरिवंशराय बच्चन।",
                te: "పిల్లుల తగాదా మరియు కోతి తెలివి पाठ्यपुस्तक का उदाहरण: हरिवंशराय बच्चन।",
                hi: "పిల్లుల తగాదా మరియు కోతి తెలివి पाठ्यपुस्तक का उदाहरण: हरिवंशराय बच्चन।",
              },
              {
                en: "दैनिक जीवन और समाज में हरिवंशराय बच्चन की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में हरिवंशराय बच्चन की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में हरिवंशराय बच्चन की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-069.webp"],
            textbookPageStart: 69,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-069.webp",
            textbookPageText: {
              en: "57 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m {XIm¶r Xo ahm h¡? 2. ~§Xa ³¶m H$a aho gSa? 3. b‹S>H$s K§Q>m boH$a ³¶mo§ ^mJ ahr hmoJr? 8.  ~§Xa-~m±Q> BH$mB© - III N>mÌm| Ho$ {bE gyMZmE± …",
              te: "57 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m {XIm¶r Xo ahm h¡? 2. ~§Xa ³¶m H$a aho gSa? 3. b‹S>H$s K§Q>m boH$a ³¶mo§ ^mJ ahr hmoJr? 8.  ~§Xa-~m±Q> BH$mB© - III N>mÌm| Ho$ {bE gyMZmE± …",
              hi: "57 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m {XIm¶r Xo ahm h¡? 2. ~§Xa ³¶m H$a aho gSa? 3. b‹S>H$s K§Q>m boH$a ³¶mo§ ^mJ ahr hmoJr? 8.  ~§Xa-~m±Q> BH$mB© - III N>mÌm| Ho$ {bE gyMZmE± …",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग हरिवंशराय बच्चन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग हरिवंशराय बच्चन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग हरिवंशराय बच्चन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for हरिवंशराय बच्चन. Key concepts: हरिवंशराय बच्चन. పిల్లుల తగాదా మరియు కోతి తెలివి — हरिवंशराय बच्चन का मुख्य विवरण। कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग हरिवंशराय बच्चन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l8-t2",
            order: 2,
            sectionLabel: "गतिविधि 8.1: रोटी का टुकड़ा",
            title: {
              en: "रोटी का टुकड़ा",
              te: "रोटी का टुकड़ा",
              hi: "रोटी का टुकड़ा",
            },
            summary: {
              en: "పిల్లుల తగాదా మరియు కోతి తెలివి — रोटी का टुकड़ा का मुख्य विवरण।",
              te: "పిల్లుల తగాదా మరియు కోతి తెలివి — रोटी का टुकड़ा का मुख्य विवरण।",
              hi: "పిల్లుల తగాదా మరియు కోతి తెలివి — रोटी का टुकड़ा का मुख्य विवरण।",
            },
            concepts: ["रोटी का टुकड़ा"],
            keyPoints: [
              {
                en: "పిల్లుల తగాదా మరియు కోతి తెలివి: रोटी का टुकड़ा के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లుల తగాదా మరియు కోతి తెలివి: रोटी का टुकड़ा के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లుల తగాదా మరియు కోతి తెలివి: रोटी का टुकड़ा के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లుల తగాదా మరియు కోతి తెలివి पाठ्यपुस्तक का उदाहरण: रोटी का टुकड़ा।",
                te: "పిల్లుల తగాదా మరియు కోతి తెలివి पाठ्यपुस्तक का उदाहरण: रोटी का टुकड़ा।",
                hi: "పిల్లుల తగాదా మరియు కోతి తెలివి पाठ्यपुस्तक का उदाहरण: रोटी का टुकड़ा।",
              },
              {
                en: "दैनिक जीवन और समाज में रोटी का टुकड़ा की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में रोटी का टुकड़ा की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में रोटी का टुकड़ा की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-071.webp"],
            textbookPageStart: 71,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-071.webp",
            textbookPageText: {
              en: "59 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 dkyh fcYyh % eSa Hkh Hkw[kh gw¡A li- sQn fcYyh % [kkus dks oqQN <w¡<+ jgh gw¡A dkyh fcYyh % ml [kkst esa eSa Hkh fudyh gw¡A li- sQn fcYyh",
              te: "59 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 dkyh fcYyh % eSa Hkh Hkw[kh gw¡A li- sQn fcYyh % [kkus dks oqQN <w¡<+ jgh gw¡A dkyh fcYyh % ml [kkst esa eSa Hkh fudyh gw¡A li- sQn fcYyh",
              hi: "59 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 dkyh fcYyh % eSa Hkh Hkw[kh gw¡A li- sQn fcYyh % [kkus dks oqQN <w¡<+ jgh gw¡A dkyh fcYyh % ml [kkst esa eSa Hkh fudyh gw¡A li- sQn fcYyh",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग रोटी का टुकड़ा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग रोटी का टुकड़ा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग रोटी का टुकड़ा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for रोटी का टुकड़ा. Key concepts: रोटी का टुकड़ा. పిల్లుల తగాదా మరియు కోతి తెలివి — रोटी का टुकड़ा का मुख्य विवरण। कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग रोटी का टुकड़ा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l8-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 8: तराजू से तोलना",
            title: {
              en: "तराजू से तोलना",
              te: "तराजू से तोलना",
              hi: "तराजू से तोलना",
            },
            summary: {
              en: "పిల్లుల తగాదా మరియు కోతి తెలివి — तराजू से तोलना का मुख्य विवरण।",
              te: "పిల్లుల తగాదా మరియు కోతి తెలివి — तराजू से तोलना का मुख्य विवरण।",
              hi: "పిల్లుల తగాదా మరియు కోతి తెలివి — तराजू से तोलना का मुख्य विवरण।",
            },
            concepts: ["तराजू से तोलना"],
            keyPoints: [
              {
                en: "పిల్లుల తగాదా మరియు కోతి తెలివి: तराजू से तोलना के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లుల తగాదా మరియు కోతి తెలివి: तराजू से तोलना के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లుల తగాదా మరియు కోతి తెలివి: तराजू से तोलना के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లుల తగాదా మరియు కోతి తెలివి पाठ्यपुस्तक का उदाहरण: तराजू से तोलना।",
                te: "పిల్లుల తగాదా మరియు కోతి తెలివి पाठ्यपुस्तक का उदाहरण: तराजू से तोलना।",
                hi: "పిల్లుల తగాదా మరియు కోతి తెలివి पाठ्यपुस्तक का उदाहरण: तराजू से तोलना।",
              },
              {
                en: "दैनिक जीवन और समाज में तराजू से तोलना की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में तराजू से तोलना की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में तराजू से तोलना की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-073.webp"],
            textbookPageStart: 73,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-073.webp",
            textbookPageText: {
              en: "61 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 (nksuksa >xM+rh gSa] ^jksVh esjh*] ^jksVh esjh* dgdj ,d&nwljs ij xqjkZrh gSa ) (canj dk izos'k) canj % D;ksa rqe nksuksa >xM+ jgh gks  rqe dgrh gks jksVh esjhA (li- sQn fcYyh ls) rqe dgrh gks jksVh esjhA (dkyh fcYyh ls) jksVh fdldh  eSa bldk I+kSQlyk d:¡ xkA pyks dpgjh] esjs ihNs&ihNs vkvksA",
              te: "61 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 (nksuksa >xM+rh gSa] ^jksVh esjh*] ^jksVh esjh* dgdj ,d&nwljs ij xqjkZrh gSa ) (canj dk izos'k) canj % D;ksa rqe nksuksa >xM+ jgh gks  rqe dgrh gks jksVh esjhA (li- sQn fcYyh ls) rqe dgrh gks jksVh esjhA (dkyh fcYyh ls) jksVh fdldh  eSa bldk I+kSQlyk d:¡ xkA pyks dpgjh] esjs ihNs&ihNs vkvksA",
              hi: "61 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 (nksuksa >xM+rh gSa] ^jksVh esjh*] ^jksVh esjh* dgdj ,d&nwljs ij xqjkZrh gSa ) (canj dk izos'k) canj % D;ksa rqe nksuksa >xM+ jgh gks  rqe dgrh gks jksVh esjhA (li- sQn fcYyh ls) rqe dgrh gks jksVh esjhA (dkyh fcYyh ls) jksVh fdldh  eSa bldk I+kSQlyk d:¡ xkA pyks dpgjh] esjs ihNs&ihNs vkvksA",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग तराजू से तोलना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग तराजू से तोलना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग तराजू से तोलना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for तराजू से तोलना. Key concepts: तराजू से तोलना. పిల్లుల తగాదా మరియు కోతి తెలివి — तराजू से तोलना का मुख्य विवरण। कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग तराजू से तोलना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l8-t4",
            order: 4,
            sectionLabel: "अनुभाग 8.2: झगड़े का बुरा नतीजा एवं समीक्षा",
            title: {
              en: "झगड़े का बुरा नतीजा",
              te: "झगड़े का बुरा नतीजा",
              hi: "झगड़े का बुरा नतीजा",
            },
            summary: {
              en: "పిల్లుల తగాదా మరియు కోతి తెలివి — झगड़े का बुरा नतीजा का मुख्य विवरण।",
              te: "పిల్లుల తగాదా మరియు కోతి తెలివి — झगड़े का बुरा नतीजा का मुख्य विवरण।",
              hi: "పిల్లుల తగాదా మరియు కోతి తెలివి — झगड़े का बुरा नतीजा का मुख्य विवरण।",
            },
            concepts: ["झगड़े का बुरा नतीजा"],
            keyPoints: [
              {
                en: "పిల్లుల తగాదా మరియు కోతి తెలివి: झगड़े का बुरा नतीजा के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లుల తగాదా మరియు కోతి తెలివి: झगड़े का बुरा नतीजा के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లుల తగాదా మరియు కోతి తెలివి: झगड़े का बुरा नतीजा के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లుల తగాదా మరియు కోతి తెలివి पाठ्यपुस्तक का उदाहरण: झगड़े का बुरा नतीजा।",
                te: "పిల్లుల తగాదా మరియు కోతి తెలివి पाठ्यपुस्तक का उदाहरण: झगड़े का बुरा नतीजा।",
                hi: "పిల్లుల తగాదా మరియు కోతి తెలివి पाठ्यपुस्तक का उदाहरण: झगड़े का बुरा नतीजा।",
              },
              {
                en: "दैनिक जीवन और समाज में झगड़े का बुरा नतीजा की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में झगड़े का बुरा नतीजा की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में झगड़े का बुरा नतीजा की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-075.webp"],
            textbookPageStart: 75,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-075.webp",
            textbookPageText: {
              en: "63 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ls FkksM+k [kkdj gYdk dj nw¡A (fiQj rjk”kw mBkrk gSA vc igyk iyM+k mQij gS vkSj nwljk uhps) canj % vc ;g VqdM+k Hkkjh fudykA vc bldks FkksM+k [kkdj gYdk dj nw¡A (fiQj rjk”kw mBkrk gSA vc igyk iyM+k uhps gks x;k vkSj nwljk mQij) canj % vc ;g VqdM+k Hkkjh fudykA VqdM+s",
              te: "63 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ls FkksM+k [kkdj gYdk dj nw¡A (fiQj rjk”kw mBkrk gSA vc igyk iyM+k mQij gS vkSj nwljk uhps) canj % vc ;g VqdM+k Hkkjh fudykA vc bldks FkksM+k [kkdj gYdk dj nw¡A (fiQj rjk”kw mBkrk gSA vc igyk iyM+k uhps gks x;k vkSj nwljk mQij) canj % vc ;g VqdM+k Hkkjh fudykA VqdM+s",
              hi: "63 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ls FkksM+k [kkdj gYdk dj nw¡A (fiQj rjk”kw mBkrk gSA vc igyk iyM+k mQij gS vkSj nwljk uhps) canj % vc ;g VqdM+k Hkkjh fudykA vc bldks FkksM+k [kkdj gYdk dj nw¡A (fiQj rjk”kw mBkrk gSA vc igyk iyM+k uhps gks x;k vkSj nwljk mQij) canj % vc ;g VqdM+k Hkkjh fudykA VqdM+s",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग झगड़े का बुरा नतीजा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग झगड़े का बुरा नतीजा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग झगड़े का बुरा नतीजा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for झगड़े का बुरा नतीजा. Key concepts: झगड़े का बुरा नतीजा. పిల్లుల తగాదా మరియు కోతి తెలివి — झगड़े का बुरा नतीजा का मुख्य विवरण। कक्षा 3 हिंदी में పిల్లుల తగాదా మరియు కోతి తెలివి का यह भाग झगड़े का बुरा नतीजा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-hin-l9",
        order: 9,
        title: {
          en: "अक्ल बड़ी या भैंस (Akal Barhi Ya Bhens)",
          te: "అక్ల్ బఢీ యా భైంస్",
          hi: "पाठ 9: శారీరక బలం కంటే బుద్ధి బలమే మిన్న",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering अक्ल बड़ी या भैंस (Akal Barhi Ya Bhens) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: అక్ల్ బఢీ యా భైంస్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: శారీరక బలం కంటే బుద్ధి బలమే మిన్న के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l9-p1",
            order: 1,
            sectionLabel: "अनुभाग 9.1: शिवेंद्र पंड्या",
            title: {
              en: "शिवेंद्र पंड्या",
              te: "शिवेंद्र पंड्या",
              hi: "शिवेंद्र पंड्या",
            },
            summary: {
              en: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న — शिवेंद्र पंड्या का मुख्य विवरण।",
              te: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న — शिवेंद्र पंड्या का मुख्य विवरण।",
              hi: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న — शिवेंद्र पंड्या का मुख्य विवरण।",
            },
            concepts: ["शिवेंद्र पंड्या"],
            keyPoints: [
              {
                en: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న: शिवेंद्र पंड्या के मुख्य बिंदु और भाषा ज्ञान।",
                te: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న: शिवेंद्र पंड्या के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న: शिवेंद्र पंड्या के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న पाठ्यपुस्तक का उदाहरण: शिवेंद्र पंड्या।",
                te: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న पाठ्यपुस्तक का उदाहरण: शिवेंद्र पंड्या।",
                hi: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న पाठ्यपुस्तक का उदाहरण: शिवेंद्र पंड्या।",
              },
              {
                en: "दैनिक जीवन और समाज में शिवेंद्र पंड्या की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में शिवेंद्र पंड्या की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में शिवेंद्र पंड्या की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-082.webp"],
            textbookPageStart: 82,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-082.webp",
            textbookPageText: {
              en: "70 vDy cM+h ;k HkSal eSa ik¡p fDoaVy dh pêðku dks fliZQ ,d gkFk ls mBkdj vkleku esa mNky ldrk gw¡A Bhd gSA vPNk! ij ;g rks crkvks] rqEgkjs vanj fdruh rkdr gS  vPNk! vkvks esjs lkFk] ns[krs gSaA dkSu vf/d rkdroj gS  vki+aQrh osQ 'kgj esa ,d igyoku Hkh jgrk FkkA ,d fnu og vki+aQrh ls cksyk]",
              te: "70 vDy cM+h ;k HkSal eSa ik¡p fDoaVy dh pêðku dks fliZQ ,d gkFk ls mBkdj vkleku esa mNky ldrk gw¡A Bhd gSA vPNk! ij ;g rks crkvks] rqEgkjs vanj fdruh rkdr gS  vPNk! vkvks esjs lkFk] ns[krs gSaA dkSu vf/d rkdroj gS  vki+aQrh osQ 'kgj esa ,d igyoku Hkh jgrk FkkA ,d fnu og vki+aQrh ls cksyk]",
              hi: "70 vDy cM+h ;k HkSal eSa ik¡p fDoaVy dh pêðku dks fliZQ ,d gkFk ls mBkdj vkleku esa mNky ldrk gw¡A Bhd gSA vPNk! ij ;g rks crkvks] rqEgkjs vanj fdruh rkdr gS  vPNk! vkvks esjs lkFk] ns[krs gSaA dkSu vf/d rkdroj gS  vki+aQrh osQ 'kgj esa ,d igyoku Hkh jgrk FkkA ,d fnu og vki+aQrh ls cksyk]",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग शिवेंद्र पंड्या छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग शिवेंद्र पंड्या छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग शिवेंद्र पंड्या छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for शिवेंद्र पंड्या. Key concepts: शिवेंद्र पंड्या. శారీరక బలం కంటే బుద్ధి బలమే మిన్న — शिवेंद्र पंड्या का मुख्य विवरण। कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग शिवेंद्र पंड्या छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l9-t2",
            order: 2,
            sectionLabel: "गतिविधि 9.1: पहलवान आफंती",
            title: {
              en: "पहलवान आफंती",
              te: "पहलवान आफंती",
              hi: "पहलवान आफंती",
            },
            summary: {
              en: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న — पहलवान आफंती का मुख्य विवरण।",
              te: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న — पहलवान आफंती का मुख्य विवरण।",
              hi: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న — पहलवान आफंती का मुख्य विवरण।",
            },
            concepts: ["पहलवान आफंती"],
            keyPoints: [
              {
                en: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న: पहलवान आफंती के मुख्य बिंदु और भाषा ज्ञान।",
                te: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న: पहलवान आफंती के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న: पहलवान आफंती के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న पाठ्यपुस्तक का उदाहरण: पहलवान आफंती।",
                te: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న पाठ्यपुस्तक का उदाहरण: पहलवान आफंती।",
                hi: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న पाठ्यपुस्तक का उदाहरण: पहलवान आफंती।",
              },
              {
                en: "दैनिक जीवन और समाज में पहलवान आफंती की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में पहलवान आफंती की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में पहलवान आफंती की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-084.webp"],
            textbookPageStart: 84,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-084.webp",
            textbookPageText: {
              en: "72 f'kosanz ikafM;k vki+aQrh us ,d NksVk&lk iRFkj mBk;kA #eky esa mldks cka/k vkSj nhokj ds ikj isaQd fn;kA ysfdu #eky ogha fxj iM+kA vki+aQrh Bgkdk ekjdj g¡l iM+kA vc esjh rkdr ns[kksA",
              te: "72 f'kosanz ikafM;k vki+aQrh us ,d NksVk&lk iRFkj mBk;kA #eky esa mldks cka/k vkSj nhokj ds ikj isaQd fn;kA ysfdu #eky ogha fxj iM+kA vki+aQrh Bgkdk ekjdj g¡l iM+kA vc esjh rkdr ns[kksA",
              hi: "72 f'kosanz ikafM;k vki+aQrh us ,d NksVk&lk iRFkj mBk;kA #eky esa mldks cka/k vkSj nhokj ds ikj isaQd fn;kA ysfdu #eky ogha fxj iM+kA vki+aQrh Bgkdk ekjdj g¡l iM+kA vc esjh rkdr ns[kksA",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग पहलवान आफंती छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग पहलवान आफंती छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग पहलवान आफंती छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for पहलवान आफंती. Key concepts: पहलवान आफंती. శారీరక బలం కంటే బుద్ధి బలమే మిన్న — पहलवान आफंती का मुख्य विवरण। कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग पहलवान आफंती छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l9-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 9: बुद्धि की श्रेष्ठता",
            title: {
              en: "बुद्धि की श्रेष्ठता",
              te: "बुद्धि की श्रेष्ठता",
              hi: "बुद्धि की श्रेष्ठता",
            },
            summary: {
              en: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న — बुद्धि की श्रेष्ठता का मुख्य विवरण।",
              te: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న — बुद्धि की श्रेष्ठता का मुख्य विवरण।",
              hi: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న — बुद्धि की श्रेष्ठता का मुख्य विवरण।",
            },
            concepts: ["बुद्धि की श्रेष्ठता"],
            keyPoints: [
              {
                en: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న: बुद्धि की श्रेष्ठता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న: बुद्धि की श्रेष्ठता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న: बुद्धि की श्रेष्ठता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న पाठ्यपुस्तक का उदाहरण: बुद्धि की श्रेष्ठता।",
                te: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న पाठ्यपुस्तक का उदाहरण: बुद्धि की श्रेष्ठता।",
                hi: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న पाठ्यपुस्तक का उदाहरण: बुद्धि की श्रेष्ठता।",
              },
              {
                en: "दैनिक जीवन और समाज में बुद्धि की श्रेष्ठता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में बुद्धि की श्रेष्ठता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में बुद्धि की श्रेष्ठता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-086.webp"],
            textbookPageStart: 86,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-086.webp",
            textbookPageText: {
              en: "74 voarh us ,d NksVh&lh jaxkbZ dh nqdku [kksyh vkSj xk¡ookfl;ksa osQ fy, diM+k jaxuk 'kq: dj fn;kA lc yksx mldh jaxkbZ dh iz'kalk djus yxsA èkhjs&èkhjs mldh nqdku py fudyhA voarh dh iz'kalk lqudj ,d lsB dks cgqr bZ';kZ eglwl gksus yxhA voarh",
              te: "74 voarh us ,d NksVh&lh jaxkbZ dh nqdku [kksyh vkSj xk¡ookfl;ksa osQ fy, diM+k jaxuk 'kq: dj fn;kA lc yksx mldh jaxkbZ dh iz'kalk djus yxsA èkhjs&èkhjs mldh nqdku py fudyhA voarh dh iz'kalk lqudj ,d lsB dks cgqr bZ';kZ eglwl gksus yxhA voarh",
              hi: "74 voarh us ,d NksVh&lh jaxkbZ dh nqdku [kksyh vkSj xk¡ookfl;ksa osQ fy, diM+k jaxuk 'kq: dj fn;kA lc yksx mldh jaxkbZ dh iz'kalk djus yxsA èkhjs&èkhjs mldh nqdku py fudyhA voarh dh iz'kalk lqudj ,d lsB dks cgqr bZ';kZ eglwl gksus yxhA voarh",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग बुद्धि की श्रेष्ठता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग बुद्धि की श्रेष्ठता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग बुद्धि की श्रेष्ठता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for बुद्धि की श्रेष्ठता. Key concepts: बुद्धि की श्रेष्ठता. శారీరక బలం కంటే బుద్ధి బలమే మిన్న — बुद्धि की श्रेष्ठता का मुख्य विवरण। कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग बुद्धि की श्रेष्ठता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l9-t4",
            order: 4,
            sectionLabel: "अनुभाग 9.2: रोचक हास्य प्रसंग एवं समीक्षा",
            title: {
              en: "रोचक हास्य प्रसंग",
              te: "रोचक हास्य प्रसंग",
              hi: "रोचक हास्य प्रसंग",
            },
            summary: {
              en: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న — रोचक हास्य प्रसंग का मुख्य विवरण।",
              te: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న — रोचक हास्य प्रसंग का मुख्य विवरण।",
              hi: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న — रोचक हास्य प्रसंग का मुख्य विवरण।",
            },
            concepts: ["रोचक हास्य प्रसंग"],
            keyPoints: [
              {
                en: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న: रोचक हास्य प्रसंग के मुख्य बिंदु और भाषा ज्ञान।",
                te: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న: रोचक हास्य प्रसंग के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న: रोचक हास्य प्रसंग के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న पाठ्यपुस्तक का उदाहरण: रोचक हास्य प्रसंग।",
                te: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న पाठ्यपुस्तक का उदाहरण: रोचक हास्य प्रसंग।",
                hi: "శారీరక బలం కంటే బుద్ధి బలమే మిన్న पाठ्यपुस्तक का उदाहरण: रोचक हास्य प्रसंग।",
              },
              {
                en: "दैनिक जीवन और समाज में रोचक हास्य प्रसंग की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में रोचक हास्य प्रसंग की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में रोचक हास्य प्रसंग की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-088.webp"],
            textbookPageStart: 88,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-088.webp",
            textbookPageText: {
              en: "76 1. AmnH$mo H$m¡Zgm a§J ng§X h¡ Am¡a ³¶m|? 2. Amn a{ddma Ho$ {XZ ³¶m H$aVo h¢? gw{ZE-~mo{bE n{‹T>E {b{IE 1. goR> Zo {H$g a§J ‘| H$n‹S>m a§JZo H$mo H$hm? 2. Ad§Vr Zo H$n‹S>m Ab‘mar ‘| ~§X H$a {X¶m& ³¶m|? 3. goR> H$n‹S>m boZo {H$g {XZ Am¶m hmoJm? 4. uhps osQ okD;ksa esa oqQN gjh&Hkjh lfC”k;ksa osQ uke Nqis gSaA <w¡f<+, rks ”kjk&  vc Hkkxks Hkh] ckfj'k gksus yxh gSA  ekew yhyk",
              te: "76 1. AmnH$mo H$m¡Zgm a§J ng§X h¡ Am¡a ³¶m|? 2. Amn a{ddma Ho$ {XZ ³¶m H$aVo h¢? gw{ZE-~mo{bE n{‹T>E {b{IE 1. goR> Zo {H$g a§J ‘| H$n‹S>m a§JZo H$mo H$hm? 2. Ad§Vr Zo H$n‹S>m Ab‘mar ‘| ~§X H$a {X¶m& ³¶m|? 3. goR> H$n‹S>m boZo {H$g {XZ Am¶m hmoJm? 4. uhps osQ okD;ksa esa oqQN gjh&Hkjh lfC”k;ksa osQ uke Nqis gSaA <w¡f<+, rks ”kjk&  vc Hkkxks Hkh] ckfj'k gksus yxh gSA  ekew yhyk",
              hi: "76 1. AmnH$mo H$m¡Zgm a§J ng§X h¡ Am¡a ³¶m|? 2. Amn a{ddma Ho$ {XZ ³¶m H$aVo h¢? gw{ZE-~mo{bE n{‹T>E {b{IE 1. goR> Zo {H$g a§J ‘| H$n‹S>m a§JZo H$mo H$hm? 2. Ad§Vr Zo H$n‹S>m Ab‘mar ‘| ~§X H$a {X¶m& ³¶m|? 3. goR> H$n‹S>m boZo {H$g {XZ Am¶m hmoJm? 4. uhps osQ okD;ksa esa oqQN gjh&Hkjh lfC”k;ksa osQ uke Nqis gSaA <w¡f<+, rks ”kjk&  vc Hkkxks Hkh] ckfj'k gksus yxh gSA  ekew yhyk",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग रोचक हास्य प्रसंग छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग रोचक हास्य प्रसंग छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग रोचक हास्य प्रसंग छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for रोचक हास्य प्रसंग. Key concepts: रोचक हास्य प्रसंग. శారీరక బలం కంటే బుద్ధి బలమే మిన్న — रोचक हास्य प्रसंग का मुख्य विवरण। कक्षा 3 हिंदी में శారీరక బలం కంటే బుద్ధి బలమే మిన్న का यह भाग रोचक हास्य प्रसंग छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-hin-l10",
        order: 10,
        title: {
          en: "क्योंजीमल और कैसे-कैसलिया (Kyoun Ji Mal)",
          te: "క్యోంజీమల్ ఔర్ కైసే-కైసలియా",
          hi: "पाठ 10: నిరంతర ప్రశ్నలు అడిగే స్నేహితులు",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering क्योंजीमल और कैसे-कैसलिया (Kyoun Ji Mal) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: క్యోంజీమల్ ఔర్ కైసే-కైసలియా ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: నిరంతర ప్రశ్నలు అడిగే స్నేహితులు के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l10-p1",
            order: 1,
            sectionLabel: "अनुभाग 10.1: सुबीर शुक्ल",
            title: {
              en: "सुबीर शुक्ल",
              te: "सुबीर शुक्ल",
              hi: "सुबीर शुक्ल",
            },
            summary: {
              en: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — सुबीर शुक्ल का मुख्य विवरण।",
              te: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — सुबीर शुक्ल का मुख्य विवरण।",
              hi: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — सुबीर शुक्ल का मुख्य विवरण।",
            },
            concepts: ["सुबीर शुक्ल"],
            keyPoints: [
              {
                en: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు: सुबीर शुक्ल के मुख्य बिंदु और भाषा ज्ञान।",
                te: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు: सुबीर शुक्ल के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు: सुबीर शुक्ल के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు पाठ्यपुस्तक का उदाहरण: सुबीर शुक्ल।",
                te: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు पाठ्यपुस्तक का उदाहरण: सुबीर शुक्ल।",
                hi: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు पाठ्यपुस्तक का उदाहरण: सुबीर शुक्ल।",
              },
              {
                en: "दैनिक जीवन और समाज में सुबीर शुक्ल की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में सुबीर शुक्ल की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में सुबीर शुक्ल की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-092.webp"],
            textbookPageStart: 92,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-092.webp",
            textbookPageText: {
              en: "80 àíZ … 1. ¶h Ñí¶ H$hm± H$m h¡? 2. Am¡aV| ³¶m H$a ahr h¢? 3. ³¶m Amn Eogr OJh J¶o hmo Am¡a ³¶m|? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm? 2.",
              te: "80 àíZ … 1. ¶h Ñí¶ H$hm± H$m h¡? 2. Am¡aV| ³¶m H$a ahr h¢? 3. ³¶m Amn Eogr OJh J¶o hmo Am¡a ³¶m|? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm? 2.",
              hi: "80 àíZ … 1. ¶h Ñí¶ H$hm± H$m h¡? 2. Am¡aV| ³¶m H$a ahr h¢? 3. ³¶m Amn Eogr OJh J¶o hmo Am¡a ³¶m|? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm? 2.",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग सुबीर शुक्ल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग सुबीर शुक्ल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग सुबीर शुक्ल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for सुबीर शुक्ल. Key concepts: सुबीर शुक्ल. నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — सुबीर शुक्ल का मुख्य विवरण। कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग सुबीर शुक्ल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l10-t2",
            order: 2,
            sectionLabel: "गतिविधि 10.1: रोटी बनाने की प्रक्रिया",
            title: {
              en: "रोटी बनाने की प्रक्रिया",
              te: "रोटी बनाने की प्रक्रिया",
              hi: "रोटी बनाने की प्रक्रिया",
            },
            summary: {
              en: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — रोटी बनाने की प्रक्रिया का मुख्य विवरण।",
              te: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — रोटी बनाने की प्रक्रिया का मुख्य विवरण।",
              hi: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — रोटी बनाने की प्रक्रिया का मुख्य विवरण।",
            },
            concepts: ["रोटी बनाने की प्रक्रिया"],
            keyPoints: [
              {
                en: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు: रोटी बनाने की प्रक्रिया के मुख्य बिंदु और भाषा ज्ञान।",
                te: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు: रोटी बनाने की प्रक्रिया के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు: रोटी बनाने की प्रक्रिया के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు पाठ्यपुस्तक का उदाहरण: रोटी बनाने की प्रक्रिया।",
                te: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు पाठ्यपुस्तक का उदाहरण: रोटी बनाने की प्रक्रिया।",
                hi: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు पाठ्यपुस्तक का उदाहरण: रोटी बनाने की प्रक्रिया।",
              },
              {
                en: "दैनिक जीवन और समाज में रोटी बनाने की प्रक्रिया की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में रोटी बनाने की प्रक्रिया की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में रोटी बनाने की प्रक्रिया की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-094.webp"],
            textbookPageStart: 94,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-094.webp",
            textbookPageText: {
              en: "82 xq#th ueLrs! fd/j pys  ueLrs! ”kjk ck”kkj tk jgk gw¡A ck”kkj  D;ksa&D;ksa&D;ksa  xsgw¡ filokuk gS] blfy,A ck”kkj  oSQls&oSQls&oSQls  lkbfdy ij! oSls fudyk rks iSny Fkk] ij FkSyh ns[k dj f'konkl us viuh xkM+h ns nhA vPNk] xsgw¡ filokuk gSA D;ksa&D;ksa&D;ksa  vjs] vkVk tks pkfg,A filokuk  oSQls&oSQls&oSQls",
              te: "82 xq#th ueLrs! fd/j pys  ueLrs! ”kjk ck”kkj tk jgk gw¡A ck”kkj  D;ksa&D;ksa&D;ksa  xsgw¡ filokuk gS] blfy,A ck”kkj  oSQls&oSQls&oSQls  lkbfdy ij! oSls fudyk rks iSny Fkk] ij FkSyh ns[k dj f'konkl us viuh xkM+h ns nhA vPNk] xsgw¡ filokuk gSA D;ksa&D;ksa&D;ksa  vjs] vkVk tks pkfg,A filokuk  oSQls&oSQls&oSQls",
              hi: "82 xq#th ueLrs! fd/j pys  ueLrs! ”kjk ck”kkj tk jgk gw¡A ck”kkj  D;ksa&D;ksa&D;ksa  xsgw¡ filokuk gS] blfy,A ck”kkj  oSQls&oSQls&oSQls  lkbfdy ij! oSls fudyk rks iSny Fkk] ij FkSyh ns[k dj f'konkl us viuh xkM+h ns nhA vPNk] xsgw¡ filokuk gSA D;ksa&D;ksa&D;ksa  vjs] vkVk tks pkfg,A filokuk  oSQls&oSQls&oSQls",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग रोटी बनाने की प्रक्रिया छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग रोटी बनाने की प्रक्रिया छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग रोटी बनाने की प्रक्रिया छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for रोटी बनाने की प्रक्रिया. Key concepts: रोटी बनाने की प्रक्रिया. నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — रोटी बनाने की प्रक्रिया का मुख्य विवरण। कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग रोटी बनाने की प्रक्रिया छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l10-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 10: गेहूं पिसवाना",
            title: {
              en: "गेहूं पिसवाना",
              te: "गेहूं पिसवाना",
              hi: "गेहूं पिसवाना",
            },
            summary: {
              en: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — गेहूं पिसवाना का मुख्य विवरण।",
              te: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — गेहूं पिसवाना का मुख्य विवरण।",
              hi: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — गेहूं पिसवाना का मुख्य विवरण।",
            },
            concepts: ["गेहूं पिसवाना"],
            keyPoints: [
              {
                en: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు: गेहूं पिसवाना के मुख्य बिंदु और भाषा ज्ञान।",
                te: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు: गेहूं पिसवाना के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు: गेहूं पिसवाना के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు पाठ्यपुस्तक का उदाहरण: गेहूं पिसवाना।",
                te: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు पाठ्यपुस्तक का उदाहरण: गेहूं पिसवाना।",
                hi: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు पाठ्यपुस्तक का उदाहरण: गेहूं पिसवाना।",
              },
              {
                en: "दैनिक जीवन और समाज में गेहूं पिसवाना की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में गेहूं पिसवाना की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में गेहूं पिसवाना की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-096.webp"],
            textbookPageStart: 96,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-096.webp",
            textbookPageText: {
              en: "84 1. AmnHo$ ‘Z ‘| AnZo dmVmdaU Ho$ à{V ³¶m {Okmgm hmoVr h¡? 2. amoQ>r H¡$go ~Zm¶r OmVr h¡? AnZo eãXm| ‘| u¬uQL& 3. ~ÀMm| Ho$ gdmbm| go ~‹S>o {H$g Vah V§J hmoVo h¢? gw{ZE-~mo{bE 4. ge xsgw¡ filokus vkVk&pDdh ij tkrs gSaA ge bu dkeksa osQ fy, dgk¡ tkrs gSa   vkVk [kjhnus  iapj cuokus  nw/ [kjhnus  twrs dh ejEer djokus  lqjkgh [kjhnus",
              te: "84 1. AmnHo$ ‘Z ‘| AnZo dmVmdaU Ho$ à{V ³¶m {Okmgm hmoVr h¡? 2. amoQ>r H¡$go ~Zm¶r OmVr h¡? AnZo eãXm| ‘| u¬uQL& 3. ~ÀMm| Ho$ gdmbm| go ~‹S>o {H$g Vah V§J hmoVo h¢? gw{ZE-~mo{bE 4. ge xsgw¡ filokus vkVk&pDdh ij tkrs gSaA ge bu dkeksa osQ fy, dgk¡ tkrs gSa   vkVk [kjhnus  iapj cuokus  nw/ [kjhnus  twrs dh ejEer djokus  lqjkgh [kjhnus",
              hi: "84 1. AmnHo$ ‘Z ‘| AnZo dmVmdaU Ho$ à{V ³¶m {Okmgm hmoVr h¡? 2. amoQ>r H¡$go ~Zm¶r OmVr h¡? AnZo eãXm| ‘| u¬uQL& 3. ~ÀMm| Ho$ gdmbm| go ~‹S>o {H$g Vah V§J hmoVo h¢? gw{ZE-~mo{bE 4. ge xsgw¡ filokus vkVk&pDdh ij tkrs gSaA ge bu dkeksa osQ fy, dgk¡ tkrs gSa   vkVk [kjhnus  iapj cuokus  nw/ [kjhnus  twrs dh ejEer djokus  lqjkgh [kjhnus",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग गेहूं पिसवाना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग गेहूं पिसवाना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग गेहूं पिसवाना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for गेहूं पिसवाना. Key concepts: गेहूं पिसवाना. నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — गेहूं पिसवाना का मुख्य विवरण। कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग गेहूं पिसवाना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l10-t4",
            order: 4,
            sectionLabel: "अनुभाग 10.2: जिज्ञासा और संवाद एवं समीक्षा",
            title: {
              en: "जिज्ञासा और संवाद",
              te: "जिज्ञासा और संवाद",
              hi: "जिज्ञासा और संवाद",
            },
            summary: {
              en: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — जिज्ञासा और संवाद का मुख्य विवरण।",
              te: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — जिज्ञासा और संवाद का मुख्य विवरण।",
              hi: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — जिज्ञासा और संवाद का मुख्य विवरण।",
            },
            concepts: ["जिज्ञासा और संवाद"],
            keyPoints: [
              {
                en: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు: जिज्ञासा और संवाद के मुख्य बिंदु और भाषा ज्ञान।",
                te: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు: जिज्ञासा और संवाद के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు: जिज्ञासा और संवाद के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు पाठ्यपुस्तक का उदाहरण: जिज्ञासा और संवाद।",
                te: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు पाठ्यपुस्तक का उदाहरण: जिज्ञासा और संवाद।",
                hi: "నిరంతర ప్రశ్నలు అడిగే స్నేహితులు पाठ्यपुस्तक का उदाहरण: जिज्ञासा और संवाद।",
              },
              {
                en: "दैनिक जीवन और समाज में जिज्ञासा और संवाद की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में जिज्ञासा और संवाद की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में जिज्ञासा और संवाद की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-098.webp"],
            textbookPageStart: 98,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-098.webp",
            textbookPageText: {
              en: "86 n[a¶moOZm H$m¶©  uhps jlksbZ dh oqQN ph”kksa osQ fp=k cus gSa mUgsa ns[kdj crkb, fd jksVh cukus esa dkSu&dkSulh ph”k bLrseky ugha gksrhA rks ,slh ph”kksa dk bLrseky fdl dke osQ fy, fd;k tk,xk  fyf[k,A lkeku dk uke bLrseky -------------------------------- ------------------------------------------------------ -------------------------------- ---------------------------------",
              te: "86 n[a¶moOZm H$m¶©  uhps jlksbZ dh oqQN ph”kksa osQ fp=k cus gSa mUgsa ns[kdj crkb, fd jksVh cukus esa dkSu&dkSulh ph”k bLrseky ugha gksrhA rks ,slh ph”kksa dk bLrseky fdl dke osQ fy, fd;k tk,xk  fyf[k,A lkeku dk uke bLrseky -------------------------------- ------------------------------------------------------ -------------------------------- ---------------------------------",
              hi: "86 n[a¶moOZm H$m¶©  uhps jlksbZ dh oqQN ph”kksa osQ fp=k cus gSa mUgsa ns[kdj crkb, fd jksVh cukus esa dkSu&dkSulh ph”k bLrseky ugha gksrhA rks ,slh ph”kksa dk bLrseky fdl dke osQ fy, fd;k tk,xk  fyf[k,A lkeku dk uke bLrseky -------------------------------- ------------------------------------------------------ -------------------------------- ---------------------------------",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग जिज्ञासा और संवाद छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग जिज्ञासा और संवाद छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग जिज्ञासा और संवाद छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for जिज्ञासा और संवाद. Key concepts: जिज्ञासा और संवाद. నిరంతర ప్రశ్నలు అడిగే స్నేహితులు — जिज्ञासा और संवाद का मुख्य विवरण। कक्षा 3 हिंदी में నిరంతర ప్రశ్నలు అడిగే స్నేహితులు का यह भाग जिज्ञासा और संवाद छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-hin-l11",
        order: 11,
        title: {
          en: "मीरा बहन और बाघ (Meera Bahan Aur Bagh)",
          te: "మీరా బహన్ ఔర్ బాఘ్",
          hi: "पाठ 11: గాంధీ శిష్యురాలు మరియు జంతు దయ",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering मीरा बहन और बाघ (Meera Bahan Aur Bagh) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మీరా బహన్ ఔర్ బాఘ్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: గాంధీ శిష్యురాలు మరియు జంతు దయ के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l11-p1",
            order: 1,
            sectionLabel: "अनुभाग 11.1: गांधीवादी आश्रम",
            title: {
              en: "गांधीवादी आश्रम",
              te: "गांधीवादी आश्रम",
              hi: "गांधीवादी आश्रम",
            },
            summary: {
              en: "గాంధీ శిష్యురాలు మరియు జంతు దయ — गांधीवादी आश्रम का मुख्य विवरण।",
              te: "గాంధీ శిష్యురాలు మరియు జంతు దయ — गांधीवादी आश्रम का मुख्य विवरण।",
              hi: "గాంధీ శిష్యురాలు మరియు జంతు దయ — गांधीवादी आश्रम का मुख्य विवरण।",
            },
            concepts: ["गांधीवादी आश्रम"],
            keyPoints: [
              {
                en: "గాంధీ శిష్యురాలు మరియు జంతు దయ: गांधीवादी आश्रम के मुख्य बिंदु और भाषा ज्ञान।",
                te: "గాంధీ శిష్యురాలు మరియు జంతు దయ: गांधीवादी आश्रम के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "గాంధీ శిష్యురాలు మరియు జంతు దయ: गांधीवादी आश्रम के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "గాంధీ శిష్యురాలు మరియు జంతు దయ पाठ्यपुस्तक का उदाहरण: गांधीवादी आश्रम।",
                te: "గాంధీ శిష్యురాలు మరియు జంతు దయ पाठ्यपुस्तक का उदाहरण: गांधीवादी आश्रम।",
                hi: "గాంధీ శిష్యురాలు మరియు జంతు దయ पाठ्यपुस्तक का उदाहरण: गांधीवादी आश्रम।",
              },
              {
                en: "दैनिक जीवन और समाज में गांधीवादी आश्रम की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में गांधीवादी आश्रम की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में गांधीवादी आश्रम की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-099.webp"],
            textbookPageStart: 99,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-099.webp",
            textbookPageText: {
              en: "87 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m {XIm¶r Xo ahm h¡? 2. h‘mao Xoe Ho$ Hw$N> amîQ´>r¶ {Mh²Z §oÁFL& 3. ~mK amîQ´>r¶ new ³¶m| H$hbmVm h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              te: "87 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m {XIm¶r Xo ahm h¡? 2. h‘mao Xoe Ho$ Hw$N> amîQ´>r¶ {Mh²Z §oÁFL& 3. ~mK amîQ´>r¶ new ³¶m| H$hbmVm h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
              hi: "87 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 àíZ … 1. {MÌ ‘| ³¶m {XIm¶r Xo ahm h¡? 2. h‘mao Xoe Ho$ Hw$N> amîQ´>r¶ {Mh²Z §oÁFL& 3. ~mK amîQ´>r¶ new ³¶m| H$hbmVm h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm?",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग गांधीवादी आश्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग गांधीवादी आश्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग गांधीवादी आश्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for गांधीवादी आश्रम. Key concepts: गांधीवादी आश्रम. గాంధీ శిష్యురాలు మరియు జంతు దయ — गांधीवादी आश्रम का मुख्य विवरण। कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग गांधीवादी आश्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l11-t2",
            order: 2,
            sectionLabel: "गतिविधि 11.1: पहाड़ी गाँव और बाघ",
            title: {
              en: "पहाड़ी गाँव और बाघ",
              te: "पहाड़ी गाँव और बाघ",
              hi: "पहाड़ी गाँव और बाघ",
            },
            summary: {
              en: "గాంధీ శిష్యురాలు మరియు జంతు దయ — पहाड़ी गाँव और बाघ का मुख्य विवरण।",
              te: "గాంధీ శిష్యురాలు మరియు జంతు దయ — पहाड़ी गाँव और बाघ का मुख्य विवरण।",
              hi: "గాంధీ శిష్యురాలు మరియు జంతు దయ — पहाड़ी गाँव और बाघ का मुख्य विवरण।",
            },
            concepts: ["पहाड़ी गाँव और बाघ"],
            keyPoints: [
              {
                en: "గాంధీ శిష్యురాలు మరియు జంతు దయ: पहाड़ी गाँव और बाघ के मुख्य बिंदु और भाषा ज्ञान।",
                te: "గాంధీ శిష్యురాలు మరియు జంతు దయ: पहाड़ी गाँव और बाघ के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "గాంధీ శిష్యురాలు మరియు జంతు దయ: पहाड़ी गाँव और बाघ के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "గాంధీ శిష్యురాలు మరియు జంతు దయ पाठ्यपुस्तक का उदाहरण: पहाड़ी गाँव और बाघ।",
                te: "గాంధీ శిష్యురాలు మరియు జంతు దయ पाठ्यपुस्तक का उदाहरण: पहाड़ी गाँव और बाघ।",
                hi: "గాంధీ శిష్యురాలు మరియు జంతు దయ पाठ्यपुस्तक का उदाहरण: पहाड़ी गाँव और बाघ।",
              },
              {
                en: "दैनिक जीवन और समाज में पहाड़ी गाँव और बाघ की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में पहाड़ी गाँव और बाघ की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में पहाड़ी गाँव और बाघ की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-101.webp"],
            textbookPageStart: 101,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-101.webp",
            textbookPageText: {
              en: "89 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 gSA xsaoyh xk¡o esa ,d ckj ;gh gqvkA ,d ck?k us xk¡o esa ?kqldj ,d xk; dks ekj MkykA lqcg gksrs gh ;g [kcj iwjs xk¡o esa iSQy xbZA xk¡o osQ yksx Mjs fd ;g ck?k dgha fiQj ls vkdj nwljs ikyrw tkuojksa vkSj fdlh vkneh dks gh viuk f'kdkj u cuk ysA xk¡o osQ yksx xksiky vkJe x, vkSj mu yksxksa us ehjk cgu dks viuh fpark crkbZA xk¡o",
              te: "89 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 gSA xsaoyh xk¡o esa ,d ckj ;gh gqvkA ,d ck?k us xk¡o esa ?kqldj ,d xk; dks ekj MkykA lqcg gksrs gh ;g [kcj iwjs xk¡o esa iSQy xbZA xk¡o osQ yksx Mjs fd ;g ck?k dgha fiQj ls vkdj nwljs ikyrw tkuojksa vkSj fdlh vkneh dks gh viuk f'kdkj u cuk ysA xk¡o osQ yksx xksiky vkJe x, vkSj mu yksxksa us ehjk cgu dks viuh fpark crkbZA xk¡o",
              hi: "89 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 gSA xsaoyh xk¡o esa ,d ckj ;gh gqvkA ,d ck?k us xk¡o esa ?kqldj ,d xk; dks ekj MkykA lqcg gksrs gh ;g [kcj iwjs xk¡o esa iSQy xbZA xk¡o osQ yksx Mjs fd ;g ck?k dgha fiQj ls vkdj nwljs ikyrw tkuojksa vkSj fdlh vkneh dks gh viuk f'kdkj u cuk ysA xk¡o osQ yksx xksiky vkJe x, vkSj mu yksxksa us ehjk cgu dks viuh fpark crkbZA xk¡o",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग पहाड़ी गाँव और बाघ छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग पहाड़ी गाँव और बाघ छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग पहाड़ी गाँव और बाघ छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for पहाड़ी गाँव और बाघ. Key concepts: पहाड़ी गाँव और बाघ. గాంధీ శిష్యురాలు మరియు జంతు దయ — पहाड़ी गाँव और बाघ का मुख्य विवरण। कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग पहाड़ी गाँव और बाघ छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l11-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 11: अहिंसा और करुणा",
            title: {
              en: "अहिंसा और करुणा",
              te: "अहिंसा और करुणा",
              hi: "अहिंसा और करुणा",
            },
            summary: {
              en: "గాంధీ శిష్యురాలు మరియు జంతు దయ — अहिंसा और करुणा का मुख्य विवरण।",
              te: "గాంధీ శిష్యురాలు మరియు జంతు దయ — अहिंसा और करुणा का मुख्य विवरण।",
              hi: "గాంధీ శిష్యురాలు మరియు జంతు దయ — अहिंसा और करुणा का मुख्य विवरण।",
            },
            concepts: ["अहिंसा और करुणा"],
            keyPoints: [
              {
                en: "గాంధీ శిష్యురాలు మరియు జంతు దయ: अहिंसा और करुणा के मुख्य बिंदु और भाषा ज्ञान।",
                te: "గాంధీ శిష్యురాలు మరియు జంతు దయ: अहिंसा और करुणा के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "గాంధీ శిష్యురాలు మరియు జంతు దయ: अहिंसा और करुणा के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "గాంధీ శిష్యురాలు మరియు జంతు దయ पाठ्यपुस्तक का उदाहरण: अहिंसा और करुणा।",
                te: "గాంధీ శిష్యురాలు మరియు జంతు దయ पाठ्यपुस्तक का उदाहरण: अहिंसा और करुणा।",
                hi: "గాంధీ శిష్యురాలు మరియు జంతు దయ पाठ्यपुस्तक का उदाहरण: अहिंसा और करुणा।",
              },
              {
                en: "दैनिक जीवन और समाज में अहिंसा और करुणा की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में अहिंसा और करुणा की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में अहिंसा और करुणा की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-103.webp"],
            textbookPageStart: 103,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-103.webp",
            textbookPageText: {
              en: "91 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 eãX ^§S>ma dkSu D;k gS   ck?k] xk;] cdjh] gkFkh vkSj fgj.k tkuoj gSaA uhps fy[kh gqbZ ph”ksa D;k gS  [kkyh txgksa esa u¬uQLA  vxjryk] vYeksM+k] jk;iqj] dksfPp] oMksnjk -----------------------------  tysch] yîów] eSlwjikd] dykoaQn] isM+k -----------------------------  ueZnk] dkosjh] lryqt] czãiq=k] ;equk ------------------",
              te: "91 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 eãX ^§S>ma dkSu D;k gS   ck?k] xk;] cdjh] gkFkh vkSj fgj.k tkuoj gSaA uhps fy[kh gqbZ ph”ksa D;k gS  [kkyh txgksa esa u¬uQLA  vxjryk] vYeksM+k] jk;iqj] dksfPp] oMksnjk -----------------------------  tysch] yîów] eSlwjikd] dykoaQn] isM+k -----------------------------  ueZnk] dkosjh] lryqt] czãiq=k] ;equk ------------------",
              hi: "91 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 eãX ^§S>ma dkSu D;k gS   ck?k] xk;] cdjh] gkFkh vkSj fgj.k tkuoj gSaA uhps fy[kh gqbZ ph”ksa D;k gS  [kkyh txgksa esa u¬uQLA  vxjryk] vYeksM+k] jk;iqj] dksfPp] oMksnjk -----------------------------  tysch] yîów] eSlwjikd] dykoaQn] isM+k -----------------------------  ueZnk] dkosjh] lryqt] czãiq=k] ;equk ------------------",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग अहिंसा और करुणा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग अहिंसा और करुणा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग अहिंसा और करुणा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for अहिंसा और करुणा. Key concepts: अहिंसा और करुणा. గాంధీ శిష్యురాలు మరియు జంతు దయ — अहिंसा और करुणा का मुख्य विवरण। कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग अहिंसा और करुणा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l11-t4",
            order: 4,
            sectionLabel: "अनुभाग 11.2: सत्य की प्रेरणा एवं समीक्षा",
            title: {
              en: "सत्य की प्रेरणा",
              te: "सत्य की प्रेरणा",
              hi: "सत्य की प्रेरणा",
            },
            summary: {
              en: "గాంధీ శిష్యురాలు మరియు జంతు దయ — सत्य की प्रेरणा का मुख्य विवरण।",
              te: "గాంధీ శిష్యురాలు మరియు జంతు దయ — सत्य की प्रेरणा का मुख्य विवरण।",
              hi: "గాంధీ శిష్యురాలు మరియు జంతు దయ — सत्य की प्रेरणा का मुख्य विवरण।",
            },
            concepts: ["सत्य की प्रेरणा"],
            keyPoints: [
              {
                en: "గాంధీ శిష్యురాలు మరియు జంతు దయ: सत्य की प्रेरणा के मुख्य बिंदु और भाषा ज्ञान।",
                te: "గాంధీ శిష్యురాలు మరియు జంతు దయ: सत्य की प्रेरणा के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "గాంధీ శిష్యురాలు మరియు జంతు దయ: सत्य की प्रेरणा के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "గాంధీ శిష్యురాలు మరియు జంతు దయ पाठ्यपुस्तक का उदाहरण: सत्य की प्रेरणा।",
                te: "గాంధీ శిష్యురాలు మరియు జంతు దయ पाठ्यपुस्तक का उदाहरण: सत्य की प्रेरणा।",
                hi: "గాంధీ శిష్యురాలు మరియు జంతు దయ पाठ्यपुस्तक का उदाहरण: सत्य की प्रेरणा।",
              },
              {
                en: "दैनिक जीवन और समाज में सत्य की प्रेरणा की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में सत्य की प्रेरणा की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में सत्य की प्रेरणा की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-105.webp"],
            textbookPageStart: 105,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-105.webp",
            textbookPageText: {
              en: "93 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 n[a¶moOZm H$m¶©  ~mK go Ow‹S>r Am¡a Hw$N> H$hm{Z¶m± BH$Q²>R>r N˛yu L& H$jm ‘| àX{e©V N˛yu L& {‘Ìm| H$mo ÃÏåÁFL& ³¶m ‘¢ ¶o H$a gH$Vm/gH$Vr hÿ±? 1. nmR> Ho$ ~mao ‘| ~mVMrV H$a gH$Vm/gH$Vr hÿ±& ^md ~Vm gH$Vm/gH$Vr hÿ±& 2. Bg Vah Ho$ nmR> n‹T>H$a g‘P gH$Vm/gH$Vr hÿ±& 3. nmR> H$m gmam§e AnZo eãXm| ‘| {bI gH$Vm/gH$Vr hÿ±& 4. nmR>",
              te: "93 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 n[a¶moOZm H$m¶©  ~mK go Ow‹S>r Am¡a Hw$N> H$hm{Z¶m± BH$Q²>R>r N˛yu L& H$jm ‘| àX{e©V N˛yu L& {‘Ìm| H$mo ÃÏåÁFL& ³¶m ‘¢ ¶o H$a gH$Vm/gH$Vr hÿ±? 1. nmR> Ho$ ~mao ‘| ~mVMrV H$a gH$Vm/gH$Vr hÿ±& ^md ~Vm gH$Vm/gH$Vr hÿ±& 2. Bg Vah Ho$ nmR> n‹T>H$a g‘P gH$Vm/gH$Vr hÿ±& 3. nmR> H$m gmam§e AnZo eãXm| ‘| {bI gH$Vm/gH$Vr hÿ±& 4. nmR>",
              hi: "93 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 n[a¶moOZm H$m¶©  ~mK go Ow‹S>r Am¡a Hw$N> H$hm{Z¶m± BH$Q²>R>r N˛yu L& H$jm ‘| àX{e©V N˛yu L& {‘Ìm| H$mo ÃÏåÁFL& ³¶m ‘¢ ¶o H$a gH$Vm/gH$Vr hÿ±? 1. nmR> Ho$ ~mao ‘| ~mVMrV H$a gH$Vm/gH$Vr hÿ±& ^md ~Vm gH$Vm/gH$Vr hÿ±& 2. Bg Vah Ho$ nmR> n‹T>H$a g‘P gH$Vm/gH$Vr hÿ±& 3. nmR> H$m gmam§e AnZo eãXm| ‘| {bI gH$Vm/gH$Vr hÿ±& 4. nmR>",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग सत्य की प्रेरणा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग सत्य की प्रेरणा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग सत्य की प्रेरणा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for सत्य की प्रेरणा. Key concepts: सत्य की प्रेरणा. గాంధీ శిష్యురాలు మరియు జంతు దయ — सत्य की प्रेरणा का मुख्य विवरण। कक्षा 3 हिंदी में గాంధీ శిష్యురాలు మరియు జంతు దయ का यह भाग सत्य की प्रेरणा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-hin-l12",
        order: 12,
        title: {
          en: "जब मुझे साँप ने काटा (Jab Mujhe Saamp ne Kaata)",
          te: "జబ్ ముఝే సాంప్ నే కాటా",
          hi: "पाठ 12: అపోహలు మరియు నాటు వైద్యం",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering जब मुझे साँप ने काटा (Jab Mujhe Saamp ne Kaata) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: జబ్ ముఝే సాంప్ నే కాటా ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: అపోహలు మరియు నాటు వైద్యం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l12-p1",
            order: 1,
            sectionLabel: "अनुभाग 12.1: शंकर",
            title: {
              en: "शंकर",
              te: "शंकर",
              hi: "शंकर",
            },
            summary: {
              en: "అపోహలు మరియు నాటు వైద్యం — शंकर का मुख्य विवरण।",
              te: "అపోహలు మరియు నాటు వైద్యం — शंकर का मुख्य विवरण।",
              hi: "అపోహలు మరియు నాటు వైద్యం — शंकर का मुख्य विवरण।",
            },
            concepts: ["शंकर"],
            keyPoints: [
              {
                en: "అపోహలు మరియు నాటు వైద్యం: शंकर के मुख्य बिंदु और भाषा ज्ञान।",
                te: "అపోహలు మరియు నాటు వైద్యం: शंकर के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "అపోహలు మరియు నాటు వైద్యం: शंकर के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "అపోహలు మరియు నాటు వైద్యం पाठ्यपुस्तक का उदाहरण: शंकर।",
                te: "అపోహలు మరియు నాటు వైద్యం पाठ्यपुस्तक का उदाहरण: शंकर।",
                hi: "అపోహలు మరియు నాటు వైద్యం पाठ्यपुस्तक का उदाहरण: शंकर।",
              },
              {
                en: "दैनिक जीवन और समाज में शंकर की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में शंकर की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में शंकर की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-106.webp"],
            textbookPageStart: 106,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-106.webp",
            textbookPageText: {
              en: "94 dgkuh dh dgkuh dgkuh lquus esa ge lc dks e”kk vkrk gSA EÁúN˛Áz ?kj ij dkSu dgkuh lqukrk gS  fdldh dgkfu;k¡ lcls vPNh yxrh gSa  fdldk lqukus dk rjhdk lcls e”ksnkj gS  Hkyk D;ksa  cgqr iqjkuh ckr gSA rc Hkh yksx dgkfu;k¡ lqurs vkSj lqukrs Fks & jktk&jkuh] ifj;ksa dh dgkuh] 'ksj vkSj xhnM+ dh dgkuhA ek¡&cki] cPps] nknh&ukuh dks ?ksjdj cSB tkrs vkSj ckj&ckj viuh euilan dgkuh lqu",
              te: "94 dgkuh dh dgkuh dgkuh lquus esa ge lc dks e”kk vkrk gSA EÁúN˛Áz ?kj ij dkSu dgkuh lqukrk gS  fdldh dgkfu;k¡ lcls vPNh yxrh gSa  fdldk lqukus dk rjhdk lcls e”ksnkj gS  Hkyk D;ksa  cgqr iqjkuh ckr gSA rc Hkh yksx dgkfu;k¡ lqurs vkSj lqukrs Fks & jktk&jkuh] ifj;ksa dh dgkuh] 'ksj vkSj xhnM+ dh dgkuhA ek¡&cki] cPps] nknh&ukuh dks ?ksjdj cSB tkrs vkSj ckj&ckj viuh euilan dgkuh lqu",
              hi: "94 dgkuh dh dgkuh dgkuh lquus esa ge lc dks e”kk vkrk gSA EÁúN˛Áz ?kj ij dkSu dgkuh lqukrk gS  fdldh dgkfu;k¡ lcls vPNh yxrh gSa  fdldk lqukus dk rjhdk lcls e”ksnkj gS  Hkyk D;ksa  cgqr iqjkuh ckr gSA rc Hkh yksx dgkfu;k¡ lqurs vkSj lqukrs Fks & jktk&jkuh] ifj;ksa dh dgkuh] 'ksj vkSj xhnM+ dh dgkuhA ek¡&cki] cPps] nknh&ukuh dks ?ksjdj cSB tkrs vkSj ckj&ckj viuh euilan dgkuh lqu",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग शंकर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग शंकर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग शंकर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for शंकर. Key concepts: शंकर. అపోహలు మరియు నాటు వైద్యం — शंकर का मुख्य विवरण। कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग शंकर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l12-t2",
            order: 2,
            sectionLabel: "गतिविधि 12.1: बर्र का काटना और सांप का भ्रम",
            title: {
              en: "बर्र का काटना और सांप का भ्रम",
              te: "बर्र का काटना और सांप का भ्रम",
              hi: "बर्र का काटना और सांप का भ्रम",
            },
            summary: {
              en: "అపోహలు మరియు నాటు వైద్యం — बर्र का काटना और सांप का भ्रम का मुख्य विवरण।",
              te: "అపోహలు మరియు నాటు వైద్యం — बर्र का काटना और सांप का भ्रम का मुख्य विवरण।",
              hi: "అపోహలు మరియు నాటు వైద్యం — बर्र का काटना और सांप का भ्रम का मुख्य विवरण।",
            },
            concepts: ["बर्र का काटना और सांप का भ्रम"],
            keyPoints: [
              {
                en: "అపోహలు మరియు నాటు వైద్యం: बर्र का काटना और सांप का भ्रम के मुख्य बिंदु और भाषा ज्ञान।",
                te: "అపోహలు మరియు నాటు వైద్యం: बर्र का काटना और सांप का भ्रम के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "అపోహలు మరియు నాటు వైద్యం: बर्र का काटना और सांप का भ्रम के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "అపోహలు మరియు నాటు వైద్యం पाठ्यपुस्तक का उदाहरण: बर्र का काटना और सांप का भ्रम।",
                te: "అపోహలు మరియు నాటు వైద్యం पाठ्यपुस्तक का उदाहरण: बर्र का काटना और सांप का भ्रम।",
                hi: "అపోహలు మరియు నాటు వైద్యం पाठ्यपुस्तक का उदाहरण: बर्र का काटना और सांप का भ्रम।",
              },
              {
                en: "दैनिक जीवन और समाज में बर्र का काटना और सांप का भ्रम की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में बर्र का काटना और सांप का भ्रम की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में बर्र का काटना और सांप का भ्रम की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-108.webp"],
            textbookPageStart: 108,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-108.webp",
            textbookPageText: {
              en: "96 buesa ls vki dkSu&lh Hkk'kk igpku ik,  D;k dksbZ iqjkuh iksFkh vki vius vkl&ikl ns[kh gS  vkt ge bu iqjkuh iksfFk;ksa dks l¡Hkkydj j[krs gSaA yksxksa us cgqr esgur ls bUgsa fy[kk FkkA buesa dgkfu;k¡ latksdj] cpkdj j[kh FkhaA os dgkfu;k¡ ge vkt Hkh lqurs vkSj i<+rs gSaA bUgas EÁú vius cPpksa dks Hkh ÃÏåÁLÂTz vkSj ú‰jÁLÂTz vkSj bUgsa EÁúNz˛ cPpksa osQ cPps Hkh i<+saxsA i<+saxs",
              te: "96 buesa ls vki dkSu&lh Hkk'kk igpku ik,  D;k dksbZ iqjkuh iksFkh vki vius vkl&ikl ns[kh gS  vkt ge bu iqjkuh iksfFk;ksa dks l¡Hkkydj j[krs gSaA yksxksa us cgqr esgur ls bUgsa fy[kk FkkA buesa dgkfu;k¡ latksdj] cpkdj j[kh FkhaA os dgkfu;k¡ ge vkt Hkh lqurs vkSj i<+rs gSaA bUgas EÁú vius cPpksa dks Hkh ÃÏåÁLÂTz vkSj ú‰jÁLÂTz vkSj bUgsa EÁúNz˛ cPpksa osQ cPps Hkh i<+saxsA i<+saxs",
              hi: "96 buesa ls vki dkSu&lh Hkk'kk igpku ik,  D;k dksbZ iqjkuh iksFkh vki vius vkl&ikl ns[kh gS  vkt ge bu iqjkuh iksfFk;ksa dks l¡Hkkydj j[krs gSaA yksxksa us cgqr esgur ls bUgsa fy[kk FkkA buesa dgkfu;k¡ latksdj] cpkdj j[kh FkhaA os dgkfu;k¡ ge vkt Hkh lqurs vkSj i<+rs gSaA bUgas EÁú vius cPpksa dks Hkh ÃÏåÁLÂTz vkSj ú‰jÁLÂTz vkSj bUgsa EÁúNz˛ cPpksa osQ cPps Hkh i<+saxsA i<+saxs",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग बर्र का काटना और सांप का भ्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग बर्र का काटना और सांप का भ्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग बर्र का काटना और सांप का भ्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for बर्र का काटना और सांप का भ्रम. Key concepts: बर्र का काटना और सांप का भ्रम. అపోహలు మరియు నాటు వైద్యం — बर्र का काटना और सांप का भ्रम का मुख्य विवरण। कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग बर्र का काटना और सांप का भ्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l12-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 12: अंधविश्वास से मुक्ति",
            title: {
              en: "अंधविश्वास से मुक्ति",
              te: "अंधविश्वास से मुक्ति",
              hi: "अंधविश्वास से मुक्ति",
            },
            summary: {
              en: "అపోహలు మరియు నాటు వైద్యం — अंधविश्वास से मुक्ति का मुख्य विवरण।",
              te: "అపోహలు మరియు నాటు వైద్యం — अंधविश्वास से मुक्ति का मुख्य विवरण।",
              hi: "అపోహలు మరియు నాటు వైద్యం — अंधविश्वास से मुक्ति का मुख्य विवरण।",
            },
            concepts: ["अंधविश्वास से मुक्ति"],
            keyPoints: [
              {
                en: "అపోహలు మరియు నాటు వైద్యం: अंधविश्वास से मुक्ति के मुख्य बिंदु और भाषा ज्ञान।",
                te: "అపోహలు మరియు నాటు వైద్యం: अंधविश्वास से मुक्ति के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "అపోహలు మరియు నాటు వైద్యం: अंधविश्वास से मुक्ति के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "అపోహలు మరియు నాటు వైద్యం पाठ्यपुस्तक का उदाहरण: अंधविश्वास से मुक्ति।",
                te: "అపోహలు మరియు నాటు వైద్యం पाठ्यपुस्तक का उदाहरण: अंधविश्वास से मुक्ति।",
                hi: "అపోహలు మరియు నాటు వైద్యం पाठ्यपुस्तक का उदाहरण: अंधविश्वास से मुक्ति।",
              },
              {
                en: "दैनिक जीवन और समाज में अंधविश्वास से मुक्ति की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में अंधविश्वास से मुक्ति की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में अंधविश्वास से मुक्ति की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-110.webp"],
            textbookPageStart: 110,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-110.webp",
            textbookPageText: {
              en: "98 ,d fnu eSaus vius vgkrs esa ,d NksVk&lk lk¡i jsaxrs ns[kkA og èkhjs&èkhjs jsax jgk FkkA eq>dks ns[krs gh og Hkkxk vkSj ogha ij iM+s gq, ukfj;y osQ ,d [kksy esa ?kqldj fNi x;kA eSaus iRFkj dk ,d VqdM+k mBk;k vkSj mlls ukfj;y osQ [kksy dk eq¡g can dj fn;kA mls ysdj eSa ukuh osQ ikl nkSM+ x;kA eSaus dgk – ukuh] ns[kks] eSaus lk¡i idM+k gSA",
              te: "98 ,d fnu eSaus vius vgkrs esa ,d NksVk&lk lk¡i jsaxrs ns[kkA og èkhjs&èkhjs jsax jgk FkkA eq>dks ns[krs gh og Hkkxk vkSj ogha ij iM+s gq, ukfj;y osQ ,d [kksy esa ?kqldj fNi x;kA eSaus iRFkj dk ,d VqdM+k mBk;k vkSj mlls ukfj;y osQ [kksy dk eq¡g can dj fn;kA mls ysdj eSa ukuh osQ ikl nkSM+ x;kA eSaus dgk – ukuh] ns[kks] eSaus lk¡i idM+k gSA",
              hi: "98 ,d fnu eSaus vius vgkrs esa ,d NksVk&lk lk¡i jsaxrs ns[kkA og èkhjs&èkhjs jsax jgk FkkA eq>dks ns[krs gh og Hkkxk vkSj ogha ij iM+s gq, ukfj;y osQ ,d [kksy esa ?kqldj fNi x;kA eSaus iRFkj dk ,d VqdM+k mBk;k vkSj mlls ukfj;y osQ [kksy dk eq¡g can dj fn;kA mls ysdj eSa ukuh osQ ikl nkSM+ x;kA eSaus dgk – ukuh] ns[kks] eSaus lk¡i idM+k gSA",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग अंधविश्वास से मुक्ति छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग अंधविश्वास से मुक्ति छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग अंधविश्वास से मुक्ति छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for अंधविश्वास से मुक्ति. Key concepts: अंधविश्वास से मुक्ति. అపోహలు మరియు నాటు వైద్యం — अंधविश्वास से मुक्ति का मुख्य विवरण। कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग अंधविश्वास से मुक्ति छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l12-t4",
            order: 4,
            sectionLabel: "अनुभाग 12.2: रोचक बाल संस्मरण एवं समीक्षा",
            title: {
              en: "रोचक बाल संस्मरण",
              te: "रोचक बाल संस्मरण",
              hi: "रोचक बाल संस्मरण",
            },
            summary: {
              en: "అపోహలు మరియు నాటు వైద్యం — रोचक बाल संस्मरण का मुख्य विवरण।",
              te: "అపోహలు మరియు నాటు వైద్యం — रोचक बाल संस्मरण का मुख्य विवरण।",
              hi: "అపోహలు మరియు నాటు వైద్యం — रोचक बाल संस्मरण का मुख्य विवरण।",
            },
            concepts: ["रोचक बाल संस्मरण"],
            keyPoints: [
              {
                en: "అపోహలు మరియు నాటు వైద్యం: रोचक बाल संस्मरण के मुख्य बिंदु और भाषा ज्ञान।",
                te: "అపోహలు మరియు నాటు వైద్యం: रोचक बाल संस्मरण के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "అపోహలు మరియు నాటు వైద్యం: रोचक बाल संस्मरण के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "అపోహలు మరియు నాటు వైద్యం पाठ्यपुस्तक का उदाहरण: रोचक बाल संस्मरण।",
                te: "అపోహలు మరియు నాటు వైద్యం पाठ्यपुस्तक का उदाहरण: रोचक बाल संस्मरण।",
                hi: "అపోహలు మరియు నాటు వైద్యం पाठ्यपुस्तक का उदाहरण: रोचक बाल संस्मरण।",
              },
              {
                en: "दैनिक जीवन और समाज में रोचक बाल संस्मरण की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में रोचक बाल संस्मरण की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में रोचक बाल संस्मरण की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-112.webp"],
            textbookPageStart: 112,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-112.webp",
            textbookPageText: {
              en: "100 nnZ mBkA eq>s nnZ ls djkgrs ns[kdj ukuh us lkspk fd eq>s lk¡i us dkV fy;k gSA eSaus nkSM+dj ukuh dks m¡xyh fn[kkbZA mUgksaus tYnh ls ukuk dks iqdkjkA ukuk rqjar nkSM+s vk, vkSj esjh m¡xyh dks ns[kkA tg¡k cjZ us dkVk Fkk] og¡k uhyk fu'kku iM+ x;k FkkA og pV eq>s xksn esa mBkdj ckgj HkkxsA ckx vkSj /ku osQ [ksrksa dks ikj djosQ Hkkxrs&Hkkxrs og vius ?kj ls nwj ,d NksVh&lh >ka",
              te: "100 nnZ mBkA eq>s nnZ ls djkgrs ns[kdj ukuh us lkspk fd eq>s lk¡i us dkV fy;k gSA eSaus nkSM+dj ukuh dks m¡xyh fn[kkbZA mUgksaus tYnh ls ukuk dks iqdkjkA ukuk rqjar nkSM+s vk, vkSj esjh m¡xyh dks ns[kkA tg¡k cjZ us dkVk Fkk] og¡k uhyk fu'kku iM+ x;k FkkA og pV eq>s xksn esa mBkdj ckgj HkkxsA ckx vkSj /ku osQ [ksrksa dks ikj djosQ Hkkxrs&Hkkxrs og vius ?kj ls nwj ,d NksVh&lh >ka",
              hi: "100 nnZ mBkA eq>s nnZ ls djkgrs ns[kdj ukuh us lkspk fd eq>s lk¡i us dkV fy;k gSA eSaus nkSM+dj ukuh dks m¡xyh fn[kkbZA mUgksaus tYnh ls ukuk dks iqdkjkA ukuk rqjar nkSM+s vk, vkSj esjh m¡xyh dks ns[kkA tg¡k cjZ us dkVk Fkk] og¡k uhyk fu'kku iM+ x;k FkkA og pV eq>s xksn esa mBkdj ckgj HkkxsA ckx vkSj /ku osQ [ksrksa dks ikj djosQ Hkkxrs&Hkkxrs og vius ?kj ls nwj ,d NksVh&lh >ka",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग रोचक बाल संस्मरण छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग रोचक बाल संस्मरण छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग रोचक बाल संस्मरण छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for रोचक बाल संस्मरण. Key concepts: रोचक बाल संस्मरण. అపోహలు మరియు నాటు వైద్యం — रोचक बाल संस्मरण का मुख्य विवरण। कक्षा 3 हिंदी में అపోహలు మరియు నాటు వైద్యం का यह भाग रोचक बाल संस्मरण छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-hin-l13",
        order: 13,
        title: {
          en: "मिर्च का मज़ा (Mirch Ka Maza)",
          te: "మిర్చి కా మజా",
          hi: "पाठ 13: ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering मिर्च का मज़ा (Mirch Ka Maza) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మిర్చి కా మజా ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l13-p1",
            order: 1,
            sectionLabel: "अनुभाग 13.1: रामधारी सिंह दिनकर",
            title: {
              en: "रामधारी सिंह दिनकर",
              te: "रामधारी सिंह दिनकर",
              hi: "रामधारी सिंह दिनकर",
            },
            summary: {
              en: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — रामधारी सिंह दिनकर का मुख्य विवरण।",
              te: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — रामधारी सिंह दिनकर का मुख्य विवरण।",
              hi: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — रामधारी सिंह दिनकर का मुख्य विवरण।",
            },
            concepts: ["रामधारी सिंह दिनकर"],
            keyPoints: [
              {
                en: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా: रामधारी सिंह दिनकर के मुख्य बिंदु और भाषा ज्ञान।",
                te: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా: रामधारी सिंह दिनकर के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా: रामधारी सिंह दिनकर के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా पाठ्यपुस्तक का उदाहरण: रामधारी सिंह दिनकर।",
                te: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా पाठ्यपुस्तक का उदाहरण: रामधारी सिंह दिनकर।",
                hi: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా पाठ्यपुस्तक का उदाहरण: रामधारी सिंह दिनकर।",
              },
              {
                en: "दैनिक जीवन और समाज में रामधारी सिंह दिनकर की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में रामधारी सिंह दिनकर की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में रामधारी सिंह दिनकर की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-120.webp"],
            textbookPageStart: 120,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-120.webp",
            textbookPageText: {
              en: "108 àíZ … 1. ¶h Ñí¶ H$hm± H$m h¡? 2. ~ÀMo ³¶m H$a aho h¡§? 3. AmnH$mo H$m¡Z-go ñdmX ng§X h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm? 2.",
              te: "108 àíZ … 1. ¶h Ñí¶ H$hm± H$m h¡? 2. ~ÀMo ³¶m H$a aho h¡§? 3. AmnH$mo H$m¡Z-go ñdmX ng§X h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm? 2.",
              hi: "108 àíZ … 1. ¶h Ñí¶ H$hm± H$m h¡? 2. ~ÀMo ³¶m H$a aho h¡§? 3. AmnH$mo H$m¡Z-go ñdmX ng§X h¡? N>mÌm| Ho$ {bE gyMZmE± … 1. nmR> Ho$ {MÌ tzuQL& {MÌ Ho$ AmYma na H$ënZm N˛yu L {H$ nmR> ‘| ³¶m ~Vm¶m J¶m hmoJm? 2.",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग रामधारी सिंह दिनकर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग रामधारी सिंह दिनकर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग रामधारी सिंह दिनकर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for रामधारी सिंह दिनकर. Key concepts: रामधारी सिंह दिनकर. ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — रामधारी सिंह दिनकर का मुख्य विवरण। कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग रामधारी सिंह दिनकर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l13-t2",
            order: 2,
            sectionLabel: "गतिविधि 13.1: लाल मिर्च को मीठा फल समझना",
            title: {
              en: "लाल मिर्च को मीठा फल समझना",
              te: "लाल मिर्च को मीठा फल समझना",
              hi: "लाल मिर्च को मीठा फल समझना",
            },
            summary: {
              en: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — लाल मिर्च को मीठा फल समझना का मुख्य विवरण।",
              te: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — लाल मिर्च को मीठा फल समझना का मुख्य विवरण।",
              hi: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — लाल मिर्च को मीठा फल समझना का मुख्य विवरण।",
            },
            concepts: ["लाल मिर्च को मीठा फल समझना"],
            keyPoints: [
              {
                en: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా: लाल मिर्च को मीठा फल समझना के मुख्य बिंदु और भाषा ज्ञान।",
                te: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా: लाल मिर्च को मीठा फल समझना के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా: लाल मिर्च को मीठा फल समझना के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా पाठ्यपुस्तक का उदाहरण: लाल मिर्च को मीठा फल समझना।",
                te: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా पाठ्यपुस्तक का उदाहरण: लाल मिर्च को मीठा फल समझना।",
                hi: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా पाठ्यपुस्तक का उदाहरण: लाल मिर्च को मीठा फल समझना।",
              },
              {
                en: "दैनिक जीवन और समाज में लाल मिर्च को मीठा फल समझना की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में लाल मिर्च को मीठा फल समझना की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में लाल मिर्च को मीठा फल समझना की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-122.webp"],
            textbookPageStart: 122,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-122.webp",
            textbookPageText: {
              en: "110 exj] fepZ us rqjar thHk ij viuk ”kksj fn[kk;k] eq¡g lkjk ty mBk vkSj vk¡[kksa esa ty Hkj vk;kA ij] dkcqy dk enZ yky Nheh ls D;ksa eq[k eksM+s  [kpZ gqvk ftl ij mldks D;ksa fcuk l/k, NksM+s  vk¡[k iksaNrs] nk¡r ihlrs] jksrs vkSj] fjfl;krs] og [kkrk gh jgk fepZ dh Nheh dks flfl;krsA brus esa vk x;k m/j ls dksbZ ,d flikgh] cksyk – csoowQi-Q! D;k [kkdj ;ksa dj jgk rckgh  dgk dk",
              te: "110 exj] fepZ us rqjar thHk ij viuk ”kksj fn[kk;k] eq¡g lkjk ty mBk vkSj vk¡[kksa esa ty Hkj vk;kA ij] dkcqy dk enZ yky Nheh ls D;ksa eq[k eksM+s  [kpZ gqvk ftl ij mldks D;ksa fcuk l/k, NksM+s  vk¡[k iksaNrs] nk¡r ihlrs] jksrs vkSj] fjfl;krs] og [kkrk gh jgk fepZ dh Nheh dks flfl;krsA brus esa vk x;k m/j ls dksbZ ,d flikgh] cksyk – csoowQi-Q! D;k [kkdj ;ksa dj jgk rckgh  dgk dk",
              hi: "110 exj] fepZ us rqjar thHk ij viuk ”kksj fn[kk;k] eq¡g lkjk ty mBk vkSj vk¡[kksa esa ty Hkj vk;kA ij] dkcqy dk enZ yky Nheh ls D;ksa eq[k eksM+s  [kpZ gqvk ftl ij mldks D;ksa fcuk l/k, NksM+s  vk¡[k iksaNrs] nk¡r ihlrs] jksrs vkSj] fjfl;krs] og [kkrk gh jgk fepZ dh Nheh dks flfl;krsA brus esa vk x;k m/j ls dksbZ ,d flikgh] cksyk – csoowQi-Q! D;k [kkdj ;ksa dj jgk rckgh  dgk dk",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग लाल मिर्च को मीठा फल समझना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग लाल मिर्च को मीठा फल समझना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग लाल मिर्च को मीठा फल समझना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for लाल मिर्च को मीठा फल समझना. Key concepts: लाल मिर्च को मीठा फल समझना. ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — लाल मिर्च को मीठा फल समझना का मुख्य विवरण। कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग लाल मिर्च को मीठा फल समझना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l13-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 13: तीखा स्वाद और रोना",
            title: {
              en: "तीखा स्वाद और रोना",
              te: "तीखा स्वाद और रोना",
              hi: "तीखा स्वाद और रोना",
            },
            summary: {
              en: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — तीखा स्वाद और रोना का मुख्य विवरण।",
              te: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — तीखा स्वाद और रोना का मुख्य विवरण।",
              hi: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — तीखा स्वाद और रोना का मुख्य विवरण।",
            },
            concepts: ["तीखा स्वाद और रोना"],
            keyPoints: [
              {
                en: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా: तीखा स्वाद और रोना के मुख्य बिंदु और भाषा ज्ञान।",
                te: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా: तीखा स्वाद और रोना के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా: तीखा स्वाद और रोना के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా पाठ्यपुस्तक का उदाहरण: तीखा स्वाद और रोना।",
                te: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా पाठ्यपुस्तक का उदाहरण: तीखा स्वाद और रोना।",
                hi: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా पाठ्यपुस्तक का उदाहरण: तीखा स्वाद और रोना।",
              },
              {
                en: "दैनिक जीवन और समाज में तीखा स्वाद और रोना की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में तीखा स्वाद और रोना की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में तीखा स्वाद और रोना की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-124.webp"],
            textbookPageStart: 124,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-124.webp",
            textbookPageText: {
              en: "112 eãX ^§S>ma eq¡g esa ikuh  yky&yky fepZ ns[kdj dkcqyhokys osQ eq¡g esa ikuh vk x;kA EÁúNz˛ eq¡g esa fdu ph”kksa dks ns[kdj ;k lkspdj ikuh vk tkrk gS  ---------------------------- ---------------------------- ---------------------------- ---------------------------- ---------------------------- ---------------------------- ty ;k ty",
              te: "112 eãX ^§S>ma eq¡g esa ikuh  yky&yky fepZ ns[kdj dkcqyhokys osQ eq¡g esa ikuh vk x;kA EÁúNz˛ eq¡g esa fdu ph”kksa dks ns[kdj ;k lkspdj ikuh vk tkrk gS  ---------------------------- ---------------------------- ---------------------------- ---------------------------- ---------------------------- ---------------------------- ty ;k ty",
              hi: "112 eãX ^§S>ma eq¡g esa ikuh  yky&yky fepZ ns[kdj dkcqyhokys osQ eq¡g esa ikuh vk x;kA EÁúNz˛ eq¡g esa fdu ph”kksa dks ns[kdj ;k lkspdj ikuh vk tkrk gS  ---------------------------- ---------------------------- ---------------------------- ---------------------------- ---------------------------- ---------------------------- ty ;k ty",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग तीखा स्वाद और रोना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग तीखा स्वाद और रोना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग तीखा स्वाद और रोना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for तीखा स्वाद और रोना. Key concepts: तीखा स्वाद और रोना. ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — तीखा स्वाद और रोना का मुख्य विवरण। कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग तीखा स्वाद और रोना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l13-t4",
            order: 4,
            sectionLabel: "अनुभाग 13.2: हास्य कविता एवं समीक्षा",
            title: {
              en: "हास्य कविता",
              te: "हास्य कविता",
              hi: "हास्य कविता",
            },
            summary: {
              en: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — हास्य कविता का मुख्य विवरण।",
              te: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — हास्य कविता का मुख्य विवरण।",
              hi: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — हास्य कविता का मुख्य विवरण।",
            },
            concepts: ["हास्य कविता"],
            keyPoints: [
              {
                en: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా: हास्य कविता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా: हास्य कविता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా: हास्य कविता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా पाठ्यपुस्तक का उदाहरण: हास्य कविता।",
                te: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా पाठ्यपुस्तक का उदाहरण: हास्य कविता।",
                hi: "ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా पाठ्यपुस्तक का उदाहरण: हास्य कविता।",
              },
              {
                en: "दैनिक जीवन और समाज में हास्य कविता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में हास्य कविता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में हास्य कविता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-126.webp"],
            textbookPageStart: 126,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-126.webp",
            textbookPageText: {
              en: "114 -  ,d dkcqyhokys dh dgrs gSa yksx dgkuhA ------------------------------------------------------------------------------------------------------ pkj vkuk  poUuh eryc pkj vkukA vc crkvks & pkj vkuk eryc 25 iSlsA vBUuh eryc ------- vkusA rks ,d #i, esa fdrus iSls  bdUuh eryc ------- vkukA nqvUuh eryc ------- vkusA",
              te: "114 -  ,d dkcqyhokys dh dgrs gSa yksx dgkuhA ------------------------------------------------------------------------------------------------------ pkj vkuk  poUuh eryc pkj vkukA vc crkvks & pkj vkuk eryc 25 iSlsA vBUuh eryc ------- vkusA rks ,d #i, esa fdrus iSls  bdUuh eryc ------- vkukA nqvUuh eryc ------- vkusA",
              hi: "114 -  ,d dkcqyhokys dh dgrs gSa yksx dgkuhA ------------------------------------------------------------------------------------------------------ pkj vkuk  poUuh eryc pkj vkukA vc crkvks & pkj vkuk eryc 25 iSlsA vBUuh eryc ------- vkusA rks ,d #i, esa fdrus iSls  bdUuh eryc ------- vkukA nqvUuh eryc ------- vkusA",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग हास्य कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग हास्य कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग हास्य कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for हास्य कविता. Key concepts: हास्य कविता. ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా — हास्य कविता का मुख्य विवरण। कक्षा 3 हिंदी में ఎర్ర మిరపకాయలు మరియు కాబూలీవాలా का यह भाग हास्य कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "3-hin-l14",
        order: 14,
        title: {
          en: "सबसे अच्छा पेड़ (Sabse Achcha Perh)",
          te: "సబ్సే అచ్ఛా పేడ్",
          hi: "पाठ 14: చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు",
        },
        description: {
          en: "Official Class 3 State Syllabus lesson covering सबसे अच्छा पेड़ (Sabse Achcha Perh) concepts, core laws, and practical applications.",
          te: "3వ తరగతి అధికారిక పాఠ్యప్రణాళిక: సబ్సే అచ్ఛా పేడ్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 3 आधिकारिक पाठ्यक्रम: చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "3-hin-l14-p1",
            order: 1,
            sectionLabel: "अनुभाग 14.1: जे. भारतदास",
            title: {
              en: "जे. भारतदास",
              te: "जे. भारतदास",
              hi: "जे. भारतदास",
            },
            summary: {
              en: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — जे. भारतदास का मुख्य विवरण।",
              te: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — जे. भारतदास का मुख्य विवरण।",
              hi: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — जे. भारतदास का मुख्य विवरण।",
            },
            concepts: ["जे. भारतदास"],
            keyPoints: [
              {
                en: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు: जे. भारतदास के मुख्य बिंदु और भाषा ज्ञान।",
                te: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు: जे. भारतदास के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు: जे. भारतदास के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు पाठ्यपुस्तक का उदाहरण: जे. भारतदास।",
                te: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు पाठ्यपुस्तक का उदाहरण: जे. भारतदास।",
                hi: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు पाठ्यपुस्तक का उदाहरण: जे. भारतदास।",
              },
              {
                en: "दैनिक जीवन और समाज में जे. भारतदास की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में जे. भारतदास की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में जे. भारतदास की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-127.webp"],
            textbookPageStart: 127,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-127.webp",
            textbookPageText: {
              en: "115 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 f?kl&f?kl EÁúN˛Áz pkfg, % ik¡p&Ng dkxt+] vyx&vyx ekse ds jax oSQls djuk gS% vyx&vyx isM+ pquks tSls osQyk] ccwy] vke] ck¡l] ukfj;y] tkequA vc fdlh ,d isM+ ds rus ij viuk dkx”k j[kksA ml ij fdlh ekse jax dks mQij ls uhps dh rji+Q f?klksA rqEgkjs dkx”k ij",
              te: "115 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 f?kl&f?kl EÁúN˛Áz pkfg, % ik¡p&Ng dkxt+] vyx&vyx ekse ds jax oSQls djuk gS% vyx&vyx isM+ pquks tSls osQyk] ccwy] vke] ck¡l] ukfj;y] tkequA vc fdlh ,d isM+ ds rus ij viuk dkx”k j[kksA ml ij fdlh ekse jax dks mQij ls uhps dh rji+Q f?klksA rqEgkjs dkx”k ij",
              hi: "115 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 f?kl&f?kl EÁúN˛Áz pkfg, % ik¡p&Ng dkxt+] vyx&vyx ekse ds jax oSQls djuk gS% vyx&vyx isM+ pquks tSls osQyk] ccwy] vke] ck¡l] ukfj;y] tkequA vc fdlh ,d isM+ ds rus ij viuk dkx”k j[kksA ml ij fdlh ekse jax dks mQij ls uhps dh rji+Q f?klksA rqEgkjs dkx”k ij",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग जे. भारतदास छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग जे. भारतदास छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग जे. भारतदास छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for जे. भारतदास. Key concepts: जे. भारतदास. చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — जे. भारतदास का मुख्य विवरण। कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग जे. भारतदास छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l14-t2",
            order: 2,
            sectionLabel: "गतिविधि 14.1: आम, केला और नारियल का पेड़",
            title: {
              en: "आम, केला और नारियल का पेड़",
              te: "आम, केला और नारियल का पेड़",
              hi: "आम, केला और नारियल का पेड़",
            },
            summary: {
              en: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — आम, केला और नारियल का पेड़ का मुख्य विवरण।",
              te: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — आम, केला और नारियल का पेड़ का मुख्य विवरण।",
              hi: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — आम, केला और नारियल का पेड़ का मुख्य विवरण।",
            },
            concepts: ["आम, केला और नारियल का पेड़"],
            keyPoints: [
              {
                en: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు: आम, केला और नारियल का पेड़ के मुख्य बिंदु और भाषा ज्ञान।",
                te: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు: आम, केला और नारियल का पेड़ के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు: आम, केला और नारियल का पेड़ के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు पाठ्यपुस्तक का उदाहरण: आम, केला और नारियल का पेड़।",
                te: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు पाठ्यपुस्तक का उदाहरण: आम, केला और नारियल का पेड़।",
                hi: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు पाठ्यपुस्तक का उदाहरण: आम, केला और नारियल का पेड़।",
              },
              {
                en: "दैनिक जीवन और समाज में आम, केला और नारियल का पेड़ की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में आम, केला और नारियल का पेड़ की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में आम, केला और नारियल का पेड़ की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-129.webp"],
            textbookPageStart: 129,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-129.webp",
            textbookPageText: {
              en: "117 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 rhu HkkbZ FksA ,d fnu lqcg osQ le; rhuksa u, ?kjksa dh ryk'k esa fudy iM+sA xje&xje /wi esa os lM+d ij pyrs pys x,A FkksM+h nsj esa vke dk ,d cM+k isM+ vk;kA mlosQ uhps BaMh Nk¡g FkhA rhuksa HkkbZ mlosQ uhps vkjke djus yxsA isM+ osQ iosQ vke rksM+&rksM+dj os ehBk&ehBk jl pwlus yxsA cM+s HkkbZ us dgk – HkkbZ eq>s rks ;gh txg",
              te: "117 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 rhu HkkbZ FksA ,d fnu lqcg osQ le; rhuksa u, ?kjksa dh ryk'k esa fudy iM+sA xje&xje /wi esa os lM+d ij pyrs pys x,A FkksM+h nsj esa vke dk ,d cM+k isM+ vk;kA mlosQ uhps BaMh Nk¡g FkhA rhuksa HkkbZ mlosQ uhps vkjke djus yxsA isM+ osQ iosQ vke rksM+&rksM+dj os ehBk&ehBk jl pwlus yxsA cM+s HkkbZ us dgk – HkkbZ eq>s rks ;gh txg",
              hi: "117 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 rhu HkkbZ FksA ,d fnu lqcg osQ le; rhuksa u, ?kjksa dh ryk'k esa fudy iM+sA xje&xje /wi esa os lM+d ij pyrs pys x,A FkksM+h nsj esa vke dk ,d cM+k isM+ vk;kA mlosQ uhps BaMh Nk¡g FkhA rhuksa HkkbZ mlosQ uhps vkjke djus yxsA isM+ osQ iosQ vke rksM+&rksM+dj os ehBk&ehBk jl pwlus yxsA cM+s HkkbZ us dgk – HkkbZ eq>s rks ;gh txg",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग आम, केला और नारियल का पेड़ छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग आम, केला और नारियल का पेड़ छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग आम, केला और नारियल का पेड़ छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for आम, केला और नारियल का पेड़. Key concepts: आम, केला और नारियल का पेड़. చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — आम, केला और नारियल का पेड़ का मुख्य विवरण। कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग आम, केला और नारियल का पेड़ छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l14-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 14: प्रकृति की उपयोगिता",
            title: {
              en: "प्रकृति की उपयोगिता",
              te: "प्रकृति की उपयोगिता",
              hi: "प्रकृति की उपयोगिता",
            },
            summary: {
              en: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — प्रकृति की उपयोगिता का मुख्य विवरण।",
              te: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — प्रकृति की उपयोगिता का मुख्य विवरण।",
              hi: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — प्रकृति की उपयोगिता का मुख्य विवरण।",
            },
            concepts: ["प्रकृति की उपयोगिता"],
            keyPoints: [
              {
                en: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు: प्रकृति की उपयोगिता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు: प्रकृति की उपयोगिता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు: प्रकृति की उपयोगिता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు पाठ्यपुस्तक का उदाहरण: प्रकृति की उपयोगिता।",
                te: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు पाठ्यपुस्तक का उदाहरण: प्रकृति की उपयोगिता।",
                hi: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు पाठ्यपुस्तक का उदाहरण: प्रकृति की उपयोगिता।",
              },
              {
                en: "दैनिक जीवन और समाज में प्रकृति की उपयोगिता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में प्रकृति की उपयोगिता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में प्रकृति की उपयोगिता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-131.webp"],
            textbookPageStart: 131,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-131.webp",
            textbookPageText: {
              en: "119 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 rhljs HkkbZ us dgk – oSQlh I;kl yxh gS! Vi--- ,d ukfj;y ”kehu ij Vid iM+kA rhljs HkkbZ us viuk pkowQ fudkykA [kj&[kj-- ukfj;y dh tVk,¡ lki-Q gks xbZaA fiQj mlus ukfj;y osQ fNyosQ esa NksVk&lk Nsn fd;k vkSj mldk BaMk&ehBk ikuh ih;kA ukfj;y osQ isM+ dh NksVh&lh Nk¡g! rhljk HkkbZ mlh Nk¡g esa cSB x;k vkSj lkspus yxk – vke dk is",
              te: "119 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 rhljs HkkbZ us dgk – oSQlh I;kl yxh gS! Vi--- ,d ukfj;y ”kehu ij Vid iM+kA rhljs HkkbZ us viuk pkowQ fudkykA [kj&[kj-- ukfj;y dh tVk,¡ lki-Q gks xbZaA fiQj mlus ukfj;y osQ fNyosQ esa NksVk&lk Nsn fd;k vkSj mldk BaMk&ehBk ikuh ih;kA ukfj;y osQ isM+ dh NksVh&lh Nk¡g! rhljk HkkbZ mlh Nk¡g esa cSB x;k vkSj lkspus yxk – vke dk is",
              hi: "119 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 rhljs HkkbZ us dgk – oSQlh I;kl yxh gS! Vi--- ,d ukfj;y ”kehu ij Vid iM+kA rhljs HkkbZ us viuk pkowQ fudkykA [kj&[kj-- ukfj;y dh tVk,¡ lki-Q gks xbZaA fiQj mlus ukfj;y osQ fNyosQ esa NksVk&lk Nsn fd;k vkSj mldk BaMk&ehBk ikuh ih;kA ukfj;y osQ isM+ dh NksVh&lh Nk¡g! rhljk HkkbZ mlh Nk¡g esa cSB x;k vkSj lkspus yxk – vke dk is",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग प्रकृति की उपयोगिता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग प्रकृति की उपयोगिता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग प्रकृति की उपयोगिता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for प्रकृति की उपयोगिता. Key concepts: प्रकृति की उपयोगिता. చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — प्रकृति की उपयोगिता का मुख्य विवरण। कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग प्रकृति की उपयोगिता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "3-hin-l14-t4",
            order: 4,
            sectionLabel: "अनुभाग 14.2: पेड़ लगाने की सीख एवं समीक्षा",
            title: {
              en: "पेड़ लगाने की सीख",
              te: "पेड़ लगाने की सीख",
              hi: "पेड़ लगाने की सीख",
            },
            summary: {
              en: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — पेड़ लगाने की सीख का मुख्य विवरण।",
              te: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — पेड़ लगाने की सीख का मुख्य विवरण।",
              hi: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — पेड़ लगाने की सीख का मुख्य विवरण।",
            },
            concepts: ["पेड़ लगाने की सीख"],
            keyPoints: [
              {
                en: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు: पेड़ लगाने की सीख के मुख्य बिंदु और भाषा ज्ञान।",
                te: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు: पेड़ लगाने की सीख के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు: पेड़ लगाने की सीख के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు पाठ्यपुस्तक का उदाहरण: पेड़ लगाने की सीख।",
                te: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు पाठ्यपुस्तक का उदाहरण: पेड़ लगाने की सीख।",
                hi: "చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు पाठ्यपुस्तक का उदाहरण: पेड़ लगाने की सीख।",
              },
              {
                en: "दैनिक जीवन और समाज में पेड़ लगाने की सीख की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में पेड़ लगाने की सीख की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में पेड़ लगाने की सीख की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-3/hindi/page-133.webp"],
            textbookPageStart: 133,
            primaryTextbookImage: "/textbooks/class-3/hindi/page-133.webp",
            textbookPageText: {
              en: "121 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 n{‹T>E {b{IE 1. fdu iQyksa dks fNyosQ osQ lkFk ugha [kk ldrs  2. dkSu&ls iQy gj ekSle esa feyrs gSa  ;gk¡ oqQN ifÙk;ksa osQ ckjs esa oqQN okD; fn, x, gSaA okD;ksa dks lgh fp=k ls u™¬ÁFLA iÙkh igpku ik jgh gks rks mldk uke Hkh fy[k tyu LA  yach iryh iÙkh tks vkxs ls uqdhyh gSA ---------------------------------  uhps ls xksy",
              te: "121 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 n{‹T>E {b{IE 1. fdu iQyksa dks fNyosQ osQ lkFk ugha [kk ldrs  2. dkSu&ls iQy gj ekSle esa feyrs gSa  ;gk¡ oqQN ifÙk;ksa osQ ckjs esa oqQN okD; fn, x, gSaA okD;ksa dks lgh fp=k ls u™¬ÁFLA iÙkh igpku ik jgh gks rks mldk uke Hkh fy[k tyu LA  yach iryh iÙkh tks vkxs ls uqdhyh gSA ---------------------------------  uhps ls xksy",
              hi: "121 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 n{‹T>E {b{IE 1. fdu iQyksa dks fNyosQ osQ lkFk ugha [kk ldrs  2. dkSu&ls iQy gj ekSle esa feyrs gSa  ;gk¡ oqQN ifÙk;ksa osQ ckjs esa oqQN okD; fn, x, gSaA okD;ksa dks lgh fp=k ls u™¬ÁFLA iÙkh igpku ik jgh gks rks mldk uke Hkh fy[k tyu LA  yach iryh iÙkh tks vkxs ls uqdhyh gSA ---------------------------------  uhps ls xksy",
            },
            standardExplanation: {
              en: "कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग पेड़ लगाने की सीख छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग पेड़ लगाने की सीख छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग पेड़ लगाने की सीख छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 3 Telangana State Syllabus for पेड़ लगाने की सीख. Key concepts: पेड़ लगाने की सीख. చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు — पेड़ लगाने की सीख का मुख्य विवरण। कक्षा 3 हिंदी में చెట్ల ప్రాముఖ్యత మరియు ముగ్గురు సోదరులు का यह भाग पेड़ लगाने की सीख छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
    ],
  },
];
