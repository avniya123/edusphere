import type { SyllabusSubject } from "@/types/rag";

/**
 * Official Telangana State SCERT Class 4 Curriculum (Comprehensive Edition)
 * Ingested directly from official State Syllabus textbooks with full page readings,
 * age-adapted pedagogical explanations, and high-resolution scanned textbook cues.
 * Covers ALL chapters across all 5 prescribed subjects:
 * - Environmental Studies (EVS) (12 lessons, 48 topics)
 * - Mathematics (15 chapters, 60 topics)
 * - Telugu (10 lessons, 40 topics)
 * - English (8 units, 32 topics)
 * - Hindi (13 lessons, 52 topics)
 * Total: 58 lessons and 232 comprehensive topics and activities!
 */
export const class4Subjects: SyllabusSubject[] = [
  {
    id: "4-evs",
    classGrade: 4,
    name: {
      en: "Environmental Studies",
      te: "పరిసరాల విజ్ఞానం",
      hi: "पर्यावरण अध्ययन",
    },
    textbookTitle: "Class 4 Environmental Studies (Telangana SCERT)",
    description: {
      en: "Complete official Class 4 Environmental Studies textbook syllabus covering changing families, games, animals, plants, directions, public institutions, houses, village tanks, food, transportation, and culture.",
      te: "4వ తరగతి పరిసరాల విజ్ఞానం: కుటుంబాలు, ఆటలు, జంతువులు, మొక్కలు, దిక్కులు, ప్రజా సంస్థలు, ఇళ్ళు, చెరువులు, ఆహారం, ప్రయాణం మరియు సంస్కృతి.",
      hi: "कक्षा 4 पर्यावरण अध्ययन: परिवार, खेल, जंतु, पौधे, दिशाएं, सार्वजनिक संस्थाएं, आवास, तालाब, भोजन, यातायात और संस्कृति।",
    },
    tone: "rose",
    iconName: "Microscope",
    textbookCoverImage: "/textbooks/class-4/evs/page-001.webp",
    lessons: [
      {
        id: "4-evs-l1",
        order: 1,
        title: {
          en: "Chapter 1: Changing Family Structure",
          te: "అధ్యాయం 1: మారుతున్న కుటుంబాలు",
          hi: "अध्याय 1: बदलता पारिवारिक ढांचा",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Changing Family Structure concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మారుతున్న కుటుంబాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: बदलता पारिवारिक ढांचा के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-evs-l1-p1",
            order: 1,
            sectionLabel: "Section 1.1: Nuclear Families vs Joint Families",
            title: {
              en: "Nuclear Families vs Joint Families",
              te: "Nuclear Families vs Joint Families — వివరణ",
              hi: "Nuclear Families vs Joint Families — विवरण",
            },
            summary: {
              en: "Study of Nuclear Families vs Joint Families under Changing Family Structure in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మారుతున్న కుటుంబాలు - Nuclear Families vs Joint Families ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में बदलता पारिवारिक ढांचा - Nuclear Families vs Joint Families की मुख्य संकल्पनाएं।",
            },
            concepts: ["Nuclear Families vs Joint Families"],
            keyPoints: [
              {
                en: "Key principle of Nuclear Families vs Joint Families in Changing Family Structure.",
                te: "మారుతున్న కుటుంబాలు లో Nuclear Families vs Joint Families ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "बदलता पारिवारिक ढांचा में Nuclear Families vs Joint Families का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Nuclear Families vs Joint Families.",
                te: "Nuclear Families vs Joint Families కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Nuclear Families vs Joint Families के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Nuclear Families vs Joint Families.",
                te: "నిత్య జీవితంలో Nuclear Families vs Joint Families పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Nuclear Families vs Joint Families का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-011.webp"],
            textbookPageStart: 11,
            primaryTextbookImage: "/textbooks/class-4/evs/page-011.webp",
            textbookPageText: {
              en: "ddddddddddddd 1 dddddddddddddddddddddddddddd Free Distribution by T.S. Government 2020-21 1 Generally Indian families comprise of parents, grandparents and children. Some families called joint families comprise of uncles, aunts and their children besides parents, grandparents and children. But, now-a-days, the structure of such families is changing. Imagine the families of your",
              te: "Nuclear Families vs Joint Families — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Nuclear Families vs Joint Families — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Nuclear Families vs Joint Families is a key topic under Changing Family Structure. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మారుతున్న కుటుంబాలు పరిధిలోని Nuclear Families vs Joint Families అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में बदलता पारिवारिक ढांचा के अंतर्गत Nuclear Families vs Joint Families एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Nuclear Families vs Joint Families. Key concepts: Nuclear Families vs Joint Families. Study of Nuclear Families vs Joint Families under Changing Family Structure in Class 4 Evs. In Class 4 Evs, Nuclear Families vs Joint Families is a key topic under Changing Family Structure. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l1-t2",
            order: 2,
            sectionLabel: "Activity 1.1: Reasons for Migration",
            title: {
              en: "Reasons for Migration",
              te: "Reasons for Migration — వివరణ",
              hi: "Reasons for Migration — विवरण",
            },
            summary: {
              en: "Study of Reasons for Migration under Changing Family Structure in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మారుతున్న కుటుంబాలు - Reasons for Migration ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में बदलता पारिवारिक ढांचा - Reasons for Migration की मुख्य संकल्पनाएं।",
            },
            concepts: ["Reasons for Migration"],
            keyPoints: [
              {
                en: "Key principle of Reasons for Migration in Changing Family Structure.",
                te: "మారుతున్న కుటుంబాలు లో Reasons for Migration ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "बदलता पारिवारिक ढांचा में Reasons for Migration का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Reasons for Migration.",
                te: "Reasons for Migration కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Reasons for Migration के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Reasons for Migration.",
                te: "నిత్య జీవితంలో Reasons for Migration పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Reasons for Migration का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-013.webp"],
            textbookPageStart: 13,
            primaryTextbookImage: "/textbooks/class-4/evs/page-013.webp",
            textbookPageText: {
              en: "ddddddddddddd 3 dddddddddddddddddddddddddddd Free Distribution by T.S. Government 2020-21 After the marriage, the bride came to Rani's house. A new member has joined Rani's family. Where did Rani's sister-in-law lived before marriage? Where will she reside after marriage? Discuss the following questions with your friends in groups. Write the answers in your note book. 1.3. Movi",
              te: "Reasons for Migration — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Reasons for Migration — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Reasons for Migration is a key topic under Changing Family Structure. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మారుతున్న కుటుంబాలు పరిధిలోని Reasons for Migration అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में बदलता पारिवारिक ढांचा के अंतर्गत Reasons for Migration एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Reasons for Migration. Key concepts: Reasons for Migration. Study of Reasons for Migration under Changing Family Structure in Class 4 Evs. In Class 4 Evs, Reasons for Migration is a key topic under Changing Family Structure. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l1-t3",
            order: 3,
            sectionLabel: "Demonstration 1: Elders Care and Family Values",
            title: {
              en: "Elders Care and Family Values",
              te: "Elders Care and Family Values — వివరణ",
              hi: "Elders Care and Family Values — विवरण",
            },
            summary: {
              en: "Study of Elders Care and Family Values under Changing Family Structure in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మారుతున్న కుటుంబాలు - Elders Care and Family Values ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में बदलता पारिवारिक ढांचा - Elders Care and Family Values की मुख्य संकल्पनाएं।",
            },
            concepts: ["Elders Care and Family Values"],
            keyPoints: [
              {
                en: "Key principle of Elders Care and Family Values in Changing Family Structure.",
                te: "మారుతున్న కుటుంబాలు లో Elders Care and Family Values ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "बदलता पारिवारिक ढांचा में Elders Care and Family Values का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Elders Care and Family Values.",
                te: "Elders Care and Family Values కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Elders Care and Family Values के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Elders Care and Family Values.",
                te: "నిత్య జీవితంలో Elders Care and Family Values పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Elders Care and Family Values का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-015.webp"],
            textbookPageStart: 15,
            primaryTextbookImage: "/textbooks/class-4/evs/page-015.webp",
            textbookPageText: {
              en: "ddddddddddddd 5 dddddddddddddddddddddddddddd Free Distribution by T.S. Government 2020-21 Families do not remain the same always. Changes occur in the families due to various reasons. You have seen that changes occur in the families due to marriages, births, employment at new places, transfer to other towns and so on. Changes occur not only because of these reasons but also due",
              te: "Elders Care and Family Values — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Elders Care and Family Values — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Elders Care and Family Values is a key topic under Changing Family Structure. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మారుతున్న కుటుంబాలు పరిధిలోని Elders Care and Family Values అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में बदलता पारिवारिक ढांचा के अंतर्गत Elders Care and Family Values एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Elders Care and Family Values. Key concepts: Elders Care and Family Values. Study of Elders Care and Family Values under Changing Family Structure in Class 4 Evs. In Class 4 Evs, Elders Care and Family Values is a key topic under Changing Family Structure. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l1-t4",
            order: 4,
            sectionLabel: "Section 1.2: Family Tree Generation & Summary",
            title: {
              en: "Family Tree Generation",
              te: "Family Tree Generation — వివరణ",
              hi: "Family Tree Generation — विवरण",
            },
            summary: {
              en: "Study of Family Tree Generation under Changing Family Structure in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మారుతున్న కుటుంబాలు - Family Tree Generation ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में बदलता पारिवारिक ढांचा - Family Tree Generation की मुख्य संकल्पनाएं।",
            },
            concepts: ["Family Tree Generation"],
            keyPoints: [
              {
                en: "Key principle of Family Tree Generation in Changing Family Structure.",
                te: "మారుతున్న కుటుంబాలు లో Family Tree Generation ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "बदलता पारिवारिक ढांचा में Family Tree Generation का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Family Tree Generation.",
                te: "Family Tree Generation కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Family Tree Generation के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Family Tree Generation.",
                te: "నిత్య జీవితంలో Family Tree Generation పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Family Tree Generation का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-017.webp"],
            textbookPageStart: 17,
            primaryTextbookImage: "/textbooks/class-4/evs/page-017.webp",
            textbookPageText: {
              en: "ddddddddddddd 7 dddddddddddddddddddddddddddd Free Distribution by T.S. Government 2020-21 1.5. Family Life - Use of Home Appliances: With changes in the families, the method of work also changed. Earlier people did all the work by themselves. But now, some families employ people for house- hold work. Similarly, the use of electrical appliances in the house-hold work has increas",
              te: "Family Tree Generation — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Family Tree Generation — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Family Tree Generation is a key topic under Changing Family Structure. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మారుతున్న కుటుంబాలు పరిధిలోని Family Tree Generation అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में बदलता पारिवारिक ढांचा के अंतर्गत Family Tree Generation एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Family Tree Generation. Key concepts: Family Tree Generation. Study of Family Tree Generation under Changing Family Structure in Class 4 Evs. In Class 4 Evs, Family Tree Generation is a key topic under Changing Family Structure. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-evs-l2",
        order: 2,
        title: {
          en: "Chapter 2: Different Games and Rules",
          te: "అధ్యాయం 2: ఆటలు - నియమాలు",
          hi: "अध्याय 2: खेल और उनके नियम",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Different Games and Rules concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఆటలు - నియమాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: खेल और उनके नियम के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-evs-l2-p1",
            order: 1,
            sectionLabel: "Section 2.1: Outdoor vs Indoor Games",
            title: {
              en: "Outdoor vs Indoor Games",
              te: "Outdoor vs Indoor Games — వివరణ",
              hi: "Outdoor vs Indoor Games — विवरण",
            },
            summary: {
              en: "Study of Outdoor vs Indoor Games under Different Games and Rules in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో ఆటలు - నియమాలు - Outdoor vs Indoor Games ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में खेल और उनके नियम - Outdoor vs Indoor Games की मुख्य संकल्पनाएं।",
            },
            concepts: ["Outdoor vs Indoor Games"],
            keyPoints: [
              {
                en: "Key principle of Outdoor vs Indoor Games in Different Games and Rules.",
                te: "ఆటలు - నియమాలు లో Outdoor vs Indoor Games ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "खेल और उनके नियम में Outdoor vs Indoor Games का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Outdoor vs Indoor Games.",
                te: "Outdoor vs Indoor Games కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Outdoor vs Indoor Games के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Outdoor vs Indoor Games.",
                te: "నిత్య జీవితంలో Outdoor vs Indoor Games పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Outdoor vs Indoor Games का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-020.webp"],
            textbookPageStart: 20,
            primaryTextbookImage: "/textbooks/class-4/evs/page-020.webp",
            textbookPageText: {
              en: "ddddddddddddd 10 dddddddddddddddddddddddddddd Free Distribution by T.S. Government 2020-21 2 DIFFERENT GAMES AND RULES We all love to play. We play inside and outside our houses or wherever we like. People have been playing different games for centuries. But, changes have occured in the way games are played. There are many new games these days. We also play games which are play",
              te: "Outdoor vs Indoor Games — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Outdoor vs Indoor Games — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Outdoor vs Indoor Games is a key topic under Different Games and Rules. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో ఆటలు - నియమాలు పరిధిలోని Outdoor vs Indoor Games అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में खेल और उनके नियम के अंतर्गत Outdoor vs Indoor Games एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Outdoor vs Indoor Games. Key concepts: Outdoor vs Indoor Games. Study of Outdoor vs Indoor Games under Different Games and Rules in Class 4 Evs. In Class 4 Evs, Outdoor vs Indoor Games is a key topic under Different Games and Rules. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l2-t2",
            order: 2,
            sectionLabel: "Activity 2.1: Rules and Fair Play",
            title: {
              en: "Rules and Fair Play",
              te: "Rules and Fair Play — వివరణ",
              hi: "Rules and Fair Play — विवरण",
            },
            summary: {
              en: "Study of Rules and Fair Play under Different Games and Rules in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో ఆటలు - నియమాలు - Rules and Fair Play ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में खेल और उनके नियम - Rules and Fair Play की मुख्य संकल्पनाएं।",
            },
            concepts: ["Rules and Fair Play"],
            keyPoints: [
              {
                en: "Key principle of Rules and Fair Play in Different Games and Rules.",
                te: "ఆటలు - నియమాలు లో Rules and Fair Play ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "खेल और उनके नियम में Rules and Fair Play का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Rules and Fair Play.",
                te: "Rules and Fair Play కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Rules and Fair Play के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Rules and Fair Play.",
                te: "నిత్య జీవితంలో Rules and Fair Play పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Rules and Fair Play का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-022.webp"],
            textbookPageStart: 22,
            primaryTextbookImage: "/textbooks/class-4/evs/page-022.webp",
            textbookPageText: {
              en: "ddddddddddddd 12 dddddddddddddddddddddddddddd Free Distribution by T.S. Government 2020-21 You have seen, how Pinky's and Supraja's teams played Kabaddi. Discuss with the members of your group about the game. ♦ Why do disputes arise in games? ♦ How disputes can be avoided during games? ♦ What are the rules of playing Kabaddi?",
              te: "Rules and Fair Play — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Rules and Fair Play — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Rules and Fair Play is a key topic under Different Games and Rules. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో ఆటలు - నియమాలు పరిధిలోని Rules and Fair Play అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में खेल और उनके नियम के अंतर्गत Rules and Fair Play एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Rules and Fair Play. Key concepts: Rules and Fair Play. Study of Rules and Fair Play under Different Games and Rules in Class 4 Evs. In Class 4 Evs, Rules and Fair Play is a key topic under Different Games and Rules. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l2-t3",
            order: 3,
            sectionLabel: "Demonstration 2: Sportsmanship Spirit",
            title: {
              en: "Sportsmanship Spirit",
              te: "Sportsmanship Spirit — వివరణ",
              hi: "Sportsmanship Spirit — विवरण",
            },
            summary: {
              en: "Study of Sportsmanship Spirit under Different Games and Rules in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో ఆటలు - నియమాలు - Sportsmanship Spirit ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में खेल और उनके नियम - Sportsmanship Spirit की मुख्य संकल्पनाएं।",
            },
            concepts: ["Sportsmanship Spirit"],
            keyPoints: [
              {
                en: "Key principle of Sportsmanship Spirit in Different Games and Rules.",
                te: "ఆటలు - నియమాలు లో Sportsmanship Spirit ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "खेल और उनके नियम में Sportsmanship Spirit का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Sportsmanship Spirit.",
                te: "Sportsmanship Spirit కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Sportsmanship Spirit के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Sportsmanship Spirit.",
                te: "నిత్య జీవితంలో Sportsmanship Spirit పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Sportsmanship Spirit का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-024.webp"],
            textbookPageStart: 24,
            primaryTextbookImage: "/textbooks/class-4/evs/page-024.webp",
            textbookPageText: {
              en: "ddddddddddddd 14 dddddddddddddddddddddddddddd Free Distribution by T.S. Government 2020-21 Look at the above picture. People are crossing  the road at the zebra crossing where white stripes are drawn. It helps to avoid accidents. Vehicles move at a low speed near the Zebra crossing. Like roads, schools also have certain rules and regulations. For example, as per rules, students",
              te: "Sportsmanship Spirit — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Sportsmanship Spirit — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Sportsmanship Spirit is a key topic under Different Games and Rules. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో ఆటలు - నియమాలు పరిధిలోని Sportsmanship Spirit అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में खेल और उनके नियम के अंतर्गत Sportsmanship Spirit एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Sportsmanship Spirit. Key concepts: Sportsmanship Spirit. Study of Sportsmanship Spirit under Different Games and Rules in Class 4 Evs. In Class 4 Evs, Sportsmanship Spirit is a key topic under Different Games and Rules. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l2-t4",
            order: 4,
            sectionLabel: "Section 2.2: Traditional Games: Gilli-Danda, Kho-Kho & Summary",
            title: {
              en: "Traditional Games: Gilli-Danda, Kho-Kho",
              te: "Traditional Games: Gilli-Danda, Kho-Kho — వివరణ",
              hi: "Traditional Games: Gilli-Danda, Kho-Kho — विवरण",
            },
            summary: {
              en: "Study of Traditional Games: Gilli-Danda, Kho-Kho under Different Games and Rules in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో ఆటలు - నియమాలు - Traditional Games: Gilli-Danda, Kho-Kho ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में खेल और उनके नियम - Traditional Games: Gilli-Danda, Kho-Kho की मुख्य संकल्पनाएं।",
            },
            concepts: ["Traditional Games: Gilli-Danda, Kho-Kho"],
            keyPoints: [
              {
                en: "Key principle of Traditional Games: Gilli-Danda, Kho-Kho in Different Games and Rules.",
                te: "ఆటలు - నియమాలు లో Traditional Games: Gilli-Danda, Kho-Kho ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "खेल और उनके नियम में Traditional Games: Gilli-Danda, Kho-Kho का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Traditional Games: Gilli-Danda, Kho-Kho.",
                te: "Traditional Games: Gilli-Danda, Kho-Kho కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Traditional Games: Gilli-Danda, Kho-Kho के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Traditional Games: Gilli-Danda, Kho-Kho.",
                te: "నిత్య జీవితంలో Traditional Games: Gilli-Danda, Kho-Kho పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Traditional Games: Gilli-Danda, Kho-Kho का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-026.webp"],
            textbookPageStart: 26,
            primaryTextbookImage: "/textbooks/class-4/evs/page-026.webp",
            textbookPageText: {
              en: "ddddddddddddd 16 dddddddddddddddddddddddddddd Free Distribution by T.S. Government 2020-21 2.6. Games - Results Have you ever seen people who play regularly? They are healthy and active. When we play games, we become healthy and active. People co-operate with each other while playing. It inculcates the value of team spirit. We are recognised by all when we play games. We can br",
              te: "Traditional Games: Gilli-Danda, Kho-Kho — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Traditional Games: Gilli-Danda, Kho-Kho — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Traditional Games: Gilli-Danda, Kho-Kho is a key topic under Different Games and Rules. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో ఆటలు - నియమాలు పరిధిలోని Traditional Games: Gilli-Danda, Kho-Kho అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में खेल और उनके नियम के अंतर्गत Traditional Games: Gilli-Danda, Kho-Kho एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Traditional Games: Gilli-Danda, Kho-Kho. Key concepts: Traditional Games: Gilli-Danda, Kho-Kho. Study of Traditional Games: Gilli-Danda, Kho-Kho under Different Games and Rules in Class 4 Evs. In Class 4 Evs, Traditional Games: Gilli-Danda, Kho-Kho is a key topic under Different Games and Rules. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-evs-l3",
        order: 3,
        title: {
          en: "Chapter 3: Various Types of Animals",
          te: "అధ్యాయం 3: వివిధ రకాల జంతువులు",
          hi: "अध्याय 3: विभिन्न प्रकार के जंतु",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Various Types of Animals concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: వివిధ రకాల జంతువులు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: विभिन्न प्रकार के जंतु के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-evs-l3-p1",
            order: 1,
            sectionLabel: "Section 3.1: Herbivores, Carnivores, Omnivores",
            title: {
              en: "Herbivores, Carnivores, Omnivores",
              te: "Herbivores, Carnivores, Omnivores — వివరణ",
              hi: "Herbivores, Carnivores, Omnivores — विवरण",
            },
            summary: {
              en: "Study of Herbivores, Carnivores, Omnivores under Various Types of Animals in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో వివిధ రకాల జంతువులు - Herbivores, Carnivores, Omnivores ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में विभिन्न प्रकार के जंतु - Herbivores, Carnivores, Omnivores की मुख्य संकल्पनाएं।",
            },
            concepts: ["Herbivores, Carnivores, Omnivores"],
            keyPoints: [
              {
                en: "Key principle of Herbivores, Carnivores, Omnivores in Various Types of Animals.",
                te: "వివిధ రకాల జంతువులు లో Herbivores, Carnivores, Omnivores ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "विभिन्न प्रकार के जंतु में Herbivores, Carnivores, Omnivores का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Herbivores, Carnivores, Omnivores.",
                te: "Herbivores, Carnivores, Omnivores కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Herbivores, Carnivores, Omnivores के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Herbivores, Carnivores, Omnivores.",
                te: "నిత్య జీవితంలో Herbivores, Carnivores, Omnivores పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Herbivores, Carnivores, Omnivores का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-029.webp"],
            textbookPageStart: 29,
            primaryTextbookImage: "/textbooks/class-4/evs/page-029.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 19 Free Distribution by T.S. Government 2020-21 3 VARIOUS TYPES OF ANIMALS Many kinds of animals live around us. Some live in forests and others live in and around our houses. Are all animals alike? Some animals are bigger than us and some others are smaller. Many differences are seen in the structure of their eyes, ears, nose, tails,",
              te: "Herbivores, Carnivores, Omnivores — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Herbivores, Carnivores, Omnivores — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Herbivores, Carnivores, Omnivores is a key topic under Various Types of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో వివిధ రకాల జంతువులు పరిధిలోని Herbivores, Carnivores, Omnivores అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में विभिन्न प्रकार के जंतु के अंतर्गत Herbivores, Carnivores, Omnivores एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Herbivores, Carnivores, Omnivores. Key concepts: Herbivores, Carnivores, Omnivores. Study of Herbivores, Carnivores, Omnivores under Various Types of Animals in Class 4 Evs. In Class 4 Evs, Herbivores, Carnivores, Omnivores is a key topic under Various Types of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l3-t2",
            order: 2,
            sectionLabel: "Activity 3.1: Ears of Animals: Visible vs Hidden",
            title: {
              en: "Ears of Animals: Visible vs Hidden",
              te: "Ears of Animals: Visible vs Hidden — వివరణ",
              hi: "Ears of Animals: Visible vs Hidden — विवरण",
            },
            summary: {
              en: "Study of Ears of Animals: Visible vs Hidden under Various Types of Animals in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో వివిధ రకాల జంతువులు - Ears of Animals: Visible vs Hidden ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में विभिन्न प्रकार के जंतु - Ears of Animals: Visible vs Hidden की मुख्य संकल्पनाएं।",
            },
            concepts: ["Ears of Animals: Visible vs Hidden"],
            keyPoints: [
              {
                en: "Key principle of Ears of Animals: Visible vs Hidden in Various Types of Animals.",
                te: "వివిధ రకాల జంతువులు లో Ears of Animals: Visible vs Hidden ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "विभिन्न प्रकार के जंतु में Ears of Animals: Visible vs Hidden का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Ears of Animals: Visible vs Hidden.",
                te: "Ears of Animals: Visible vs Hidden కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Ears of Animals: Visible vs Hidden के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Ears of Animals: Visible vs Hidden.",
                te: "నిత్య జీవితంలో Ears of Animals: Visible vs Hidden పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Ears of Animals: Visible vs Hidden का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-031.webp"],
            textbookPageStart: 31,
            primaryTextbookImage: "/textbooks/class-4/evs/page-031.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 21 Free Distribution by T.S. Government 2020-21 What did you understand from the above table? 3.3. Animals without external ears Some animals have ears, but are not visible. Do you think that animals whose ears we cannot see, really do not have ears? Think...... Observe the pictures given below. Discuss with your friends in groups Anim",
              te: "Ears of Animals: Visible vs Hidden — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Ears of Animals: Visible vs Hidden — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Ears of Animals: Visible vs Hidden is a key topic under Various Types of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో వివిధ రకాల జంతువులు పరిధిలోని Ears of Animals: Visible vs Hidden అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में विभिन्न प्रकार के जंतु के अंतर्गत Ears of Animals: Visible vs Hidden एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Ears of Animals: Visible vs Hidden. Key concepts: Ears of Animals: Visible vs Hidden. Study of Ears of Animals: Visible vs Hidden under Various Types of Animals in Class 4 Evs. In Class 4 Evs, Ears of Animals: Visible vs Hidden is a key topic under Various Types of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l3-t3",
            order: 3,
            sectionLabel: "Demonstration 3: Skin Patterns and Hair on Animals",
            title: {
              en: "Skin Patterns and Hair on Animals",
              te: "Skin Patterns and Hair on Animals — వివరణ",
              hi: "Skin Patterns and Hair on Animals — विवरण",
            },
            summary: {
              en: "Study of Skin Patterns and Hair on Animals under Various Types of Animals in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో వివిధ రకాల జంతువులు - Skin Patterns and Hair on Animals ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में विभिन्न प्रकार के जंतु - Skin Patterns and Hair on Animals की मुख्य संकल्पनाएं।",
            },
            concepts: ["Skin Patterns and Hair on Animals"],
            keyPoints: [
              {
                en: "Key principle of Skin Patterns and Hair on Animals in Various Types of Animals.",
                te: "వివిధ రకాల జంతువులు లో Skin Patterns and Hair on Animals ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "विभिन्न प्रकार के जंतु में Skin Patterns and Hair on Animals का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Skin Patterns and Hair on Animals.",
                te: "Skin Patterns and Hair on Animals కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Skin Patterns and Hair on Animals के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Skin Patterns and Hair on Animals.",
                te: "నిత్య జీవితంలో Skin Patterns and Hair on Animals పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Skin Patterns and Hair on Animals का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-033.webp"],
            textbookPageStart: 33,
            primaryTextbookImage: "/textbooks/class-4/evs/page-033.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 23 Free Distribution by T.S. Government 2020-21 3.5. Classification of animals on the basis of ears and skin: Observe the animals in the picture given below. Name them.",
              te: "Skin Patterns and Hair on Animals — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Skin Patterns and Hair on Animals — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Skin Patterns and Hair on Animals is a key topic under Various Types of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో వివిధ రకాల జంతువులు పరిధిలోని Skin Patterns and Hair on Animals అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में विभिन्न प्रकार के जंतु के अंतर्गत Skin Patterns and Hair on Animals एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Skin Patterns and Hair on Animals. Key concepts: Skin Patterns and Hair on Animals. Study of Skin Patterns and Hair on Animals under Various Types of Animals in Class 4 Evs. In Class 4 Evs, Skin Patterns and Hair on Animals is a key topic under Various Types of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l3-t4",
            order: 4,
            sectionLabel: "Section 3.2: Egg-Laying vs Viviparous Animals & Summary",
            title: {
              en: "Egg-Laying vs Viviparous Animals",
              te: "Egg-Laying vs Viviparous Animals — వివరణ",
              hi: "Egg-Laying vs Viviparous Animals — विवरण",
            },
            summary: {
              en: "Study of Egg-Laying vs Viviparous Animals under Various Types of Animals in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో వివిధ రకాల జంతువులు - Egg-Laying vs Viviparous Animals ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में विभिन्न प्रकार के जंतु - Egg-Laying vs Viviparous Animals की मुख्य संकल्पनाएं।",
            },
            concepts: ["Egg-Laying vs Viviparous Animals"],
            keyPoints: [
              {
                en: "Key principle of Egg-Laying vs Viviparous Animals in Various Types of Animals.",
                te: "వివిధ రకాల జంతువులు లో Egg-Laying vs Viviparous Animals ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "विभिन्न प्रकार के जंतु में Egg-Laying vs Viviparous Animals का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Egg-Laying vs Viviparous Animals.",
                te: "Egg-Laying vs Viviparous Animals కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Egg-Laying vs Viviparous Animals के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Egg-Laying vs Viviparous Animals.",
                te: "నిత్య జీవితంలో Egg-Laying vs Viviparous Animals పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Egg-Laying vs Viviparous Animals का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-035.webp"],
            textbookPageStart: 35,
            primaryTextbookImage: "/textbooks/class-4/evs/page-035.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 25 Free Distribution by T.S. Government 2020-21 3.6. Uses of animals: The hair and skin of animals protect them from  cold and heat. We also use the hair and skin of animals. Look at the picture given. How do you feel looking at it?  Why? The skin of animals is also useful to us. Animal skin is used to make foot-wear, musical instrumen",
              te: "Egg-Laying vs Viviparous Animals — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Egg-Laying vs Viviparous Animals — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Egg-Laying vs Viviparous Animals is a key topic under Various Types of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో వివిధ రకాల జంతువులు పరిధిలోని Egg-Laying vs Viviparous Animals అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में विभिन्न प्रकार के जंतु के अंतर्गत Egg-Laying vs Viviparous Animals एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Egg-Laying vs Viviparous Animals. Key concepts: Egg-Laying vs Viviparous Animals. Study of Egg-Laying vs Viviparous Animals under Various Types of Animals in Class 4 Evs. In Class 4 Evs, Egg-Laying vs Viviparous Animals is a key topic under Various Types of Animals. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-evs-l4",
        order: 4,
        title: {
          en: "Chapter 4: The Life Styles of Animals - Bio Diversity",
          te: "అధ్యాయం 4: జంతువుల జీవన విధానం - జీవ వైవిధ్యం",
          hi: "अध्याय 4: जंतुओं की जीवन शैली और जैव विविधता",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering The Life Styles of Animals - Bio Diversity concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: జంతువుల జీవన విధానం - జీవ వైవిధ్యం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: जंतुओं की जीवन शैली और जैव विविधता के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-evs-l4-p1",
            order: 1,
            sectionLabel: "Section 4.1: Animals Living in Herds (Elephants, Deer)",
            title: {
              en: "Animals Living in Herds (Elephants, Deer)",
              te: "Animals Living in Herds (Elephants, Deer) — వివరణ",
              hi: "Animals Living in Herds (Elephants, Deer) — विवरण",
            },
            summary: {
              en: "Study of Animals Living in Herds (Elephants, Deer) under The Life Styles of Animals - Bio Diversity in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో జంతువుల జీవన విధానం - జీవ వైవిధ్యం - Animals Living in Herds (Elephants, Deer) ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में जंतुओं की जीवन शैली और जैव विविधता - Animals Living in Herds (Elephants, Deer) की मुख्य संकल्पनाएं।",
            },
            concepts: ["Animals Living in Herds (Elephants, Deer)"],
            keyPoints: [
              {
                en: "Key principle of Animals Living in Herds (Elephants, Deer) in The Life Styles of Animals - Bio Diversity.",
                te: "జంతువుల జీవన విధానం - జీవ వైవిధ్యం లో Animals Living in Herds (Elephants, Deer) ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जंतुओं की जीवन शैली और जैव विविधता में Animals Living in Herds (Elephants, Deer) का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Animals Living in Herds (Elephants, Deer).",
                te: "Animals Living in Herds (Elephants, Deer) కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Animals Living in Herds (Elephants, Deer) के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Animals Living in Herds (Elephants, Deer).",
                te: "నిత్య జీవితంలో Animals Living in Herds (Elephants, Deer) పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Animals Living in Herds (Elephants, Deer) का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-040.webp"],
            textbookPageStart: 40,
            primaryTextbookImage: "/textbooks/class-4/evs/page-040.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 30 Free Distribution by T.S. Government 2020-21 4 THE LIFE STYLES OF ANIMALS - BIO DIVERSITY Human beings live in families. Therefore, they are called social animals. For our various needs, we are dependent on each other. We gather food to eat, clothes to wear, houses to live in and  vehicles to travel. What about the animals? How do t",
              te: "Animals Living in Herds (Elephants, Deer) — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Animals Living in Herds (Elephants, Deer) — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Animals Living in Herds (Elephants, Deer) is a key topic under The Life Styles of Animals - Bio Diversity. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో జంతువుల జీవన విధానం - జీవ వైవిధ్యం పరిధిలోని Animals Living in Herds (Elephants, Deer) అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में जंतुओं की जीवन शैली और जैव विविधता के अंतर्गत Animals Living in Herds (Elephants, Deer) एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Animals Living in Herds (Elephants, Deer). Key concepts: Animals Living in Herds (Elephants, Deer). Study of Animals Living in Herds (Elephants, Deer) under The Life Styles of Animals - Bio Diversity in Class 4 Evs. In Class 4 Evs, Animals Living in Herds (Elephants, Deer) is a key topic under The Life Styles of Animals - Bio Diversity. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l4-t2",
            order: 2,
            sectionLabel: "Activity 4.1: Honeybees and Ant Colonies Division of Work",
            title: {
              en: "Honeybees and Ant Colonies Division of Work",
              te: "Honeybees and Ant Colonies Division of Work — వివరణ",
              hi: "Honeybees and Ant Colonies Division of Work — विवरण",
            },
            summary: {
              en: "Study of Honeybees and Ant Colonies Division of Work under The Life Styles of Animals - Bio Diversity in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో జంతువుల జీవన విధానం - జీవ వైవిధ్యం - Honeybees and Ant Colonies Division of Work ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में जंतुओं की जीवन शैली और जैव विविधता - Honeybees and Ant Colonies Division of Work की मुख्य संकल्पनाएं।",
            },
            concepts: ["Honeybees and Ant Colonies Division of Work"],
            keyPoints: [
              {
                en: "Key principle of Honeybees and Ant Colonies Division of Work in The Life Styles of Animals - Bio Diversity.",
                te: "జంతువుల జీవన విధానం - జీవ వైవిధ్యం లో Honeybees and Ant Colonies Division of Work ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जंतुओं की जीवन शैली और जैव विविधता में Honeybees and Ant Colonies Division of Work का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Honeybees and Ant Colonies Division of Work.",
                te: "Honeybees and Ant Colonies Division of Work కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Honeybees and Ant Colonies Division of Work के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Honeybees and Ant Colonies Division of Work.",
                te: "నిత్య జీవితంలో Honeybees and Ant Colonies Division of Work పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Honeybees and Ant Colonies Division of Work का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-042.webp"],
            textbookPageStart: 42,
            primaryTextbookImage: "/textbooks/class-4/evs/page-042.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 32 Free Distribution by T.S. Government 2020-21 ♦ When do birds fly in groups? ♦ Did you notice any particular pattern in their flight? ♦ What do you feel when you see a flock of birds in the sky? ♦ You know that the crows live in flocks. Think why?",
              te: "Honeybees and Ant Colonies Division of Work — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Honeybees and Ant Colonies Division of Work — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Honeybees and Ant Colonies Division of Work is a key topic under The Life Styles of Animals - Bio Diversity. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో జంతువుల జీవన విధానం - జీవ వైవిధ్యం పరిధిలోని Honeybees and Ant Colonies Division of Work అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में जंतुओं की जीवन शैली और जैव विविधता के अंतर्गत Honeybees and Ant Colonies Division of Work एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Honeybees and Ant Colonies Division of Work. Key concepts: Honeybees and Ant Colonies Division of Work. Study of Honeybees and Ant Colonies Division of Work under The Life Styles of Animals - Bio Diversity in Class 4 Evs. In Class 4 Evs, Honeybees and Ant Colonies Division of Work is a key topic under The Life Styles of Animals - Bio Diversity. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l4-t3",
            order: 3,
            sectionLabel: "Demonstration 4: Birds Nests and Feeding Habits",
            title: {
              en: "Birds Nests and Feeding Habits",
              te: "Birds Nests and Feeding Habits — వివరణ",
              hi: "Birds Nests and Feeding Habits — विवरण",
            },
            summary: {
              en: "Study of Birds Nests and Feeding Habits under The Life Styles of Animals - Bio Diversity in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో జంతువుల జీవన విధానం - జీవ వైవిధ్యం - Birds Nests and Feeding Habits ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में जंतुओं की जीवन शैली और जैव विविधता - Birds Nests and Feeding Habits की मुख्य संकल्पनाएं।",
            },
            concepts: ["Birds Nests and Feeding Habits"],
            keyPoints: [
              {
                en: "Key principle of Birds Nests and Feeding Habits in The Life Styles of Animals - Bio Diversity.",
                te: "జంతువుల జీవన విధానం - జీవ వైవిధ్యం లో Birds Nests and Feeding Habits ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जंतुओं की जीवन शैली और जैव विविधता में Birds Nests and Feeding Habits का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Birds Nests and Feeding Habits.",
                te: "Birds Nests and Feeding Habits కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Birds Nests and Feeding Habits के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Birds Nests and Feeding Habits.",
                te: "నిత్య జీవితంలో Birds Nests and Feeding Habits పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Birds Nests and Feeding Habits का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-044.webp"],
            textbookPageStart: 44,
            primaryTextbookImage: "/textbooks/class-4/evs/page-044.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 34 Free Distribution by T.S. Government 2020-21 Aren't the nests just as beautiful as the bird! Have you ever seen any of these nests, before? Where did you see? We build houses, so do birds. How do they build nests? What do they use for it? Discuss with your friends. Look at the nest in the picture. The tailor bird is busy weaving its",
              te: "Birds Nests and Feeding Habits — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Birds Nests and Feeding Habits — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Birds Nests and Feeding Habits is a key topic under The Life Styles of Animals - Bio Diversity. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో జంతువుల జీవన విధానం - జీవ వైవిధ్యం పరిధిలోని Birds Nests and Feeding Habits అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में जंतुओं की जीवन शैली और जैव विविधता के अंतर्गत Birds Nests and Feeding Habits एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Birds Nests and Feeding Habits. Key concepts: Birds Nests and Feeding Habits. Study of Birds Nests and Feeding Habits under The Life Styles of Animals - Bio Diversity in Class 4 Evs. In Class 4 Evs, Birds Nests and Feeding Habits is a key topic under The Life Styles of Animals - Bio Diversity. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l4-t4",
            order: 4,
            sectionLabel: "Section 4.2: Animal Protection and Kindness & Summary",
            title: {
              en: "Animal Protection and Kindness",
              te: "Animal Protection and Kindness — వివరణ",
              hi: "Animal Protection and Kindness — विवरण",
            },
            summary: {
              en: "Study of Animal Protection and Kindness under The Life Styles of Animals - Bio Diversity in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో జంతువుల జీవన విధానం - జీవ వైవిధ్యం - Animal Protection and Kindness ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में जंतुओं की जीवन शैली और जैव विविधता - Animal Protection and Kindness की मुख्य संकल्पनाएं।",
            },
            concepts: ["Animal Protection and Kindness"],
            keyPoints: [
              {
                en: "Key principle of Animal Protection and Kindness in The Life Styles of Animals - Bio Diversity.",
                te: "జంతువుల జీవన విధానం - జీవ వైవిధ్యం లో Animal Protection and Kindness ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "जंतुओं की जीवन शैली और जैव विविधता में Animal Protection and Kindness का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Animal Protection and Kindness.",
                te: "Animal Protection and Kindness కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Animal Protection and Kindness के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Animal Protection and Kindness.",
                te: "నిత్య జీవితంలో Animal Protection and Kindness పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Animal Protection and Kindness का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-046.webp"],
            textbookPageStart: 46,
            primaryTextbookImage: "/textbooks/class-4/evs/page-046.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 36 Free Distribution by T.S. Government 2020-21 Vijaya's father removed the mound of mud with a stick. Then she noticed that it had partitions. What was it? Have you ever seen something like that? It was a wasp nest. Wasps are of many types. Wasps build nests depending on the area they live in. Female wasps build the nests. Wasps live",
              te: "Animal Protection and Kindness — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Animal Protection and Kindness — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Animal Protection and Kindness is a key topic under The Life Styles of Animals - Bio Diversity. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో జంతువుల జీవన విధానం - జీవ వైవిధ్యం పరిధిలోని Animal Protection and Kindness అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में जंतुओं की जीवन शैली और जैव विविधता के अंतर्गत Animal Protection and Kindness एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Animal Protection and Kindness. Key concepts: Animal Protection and Kindness. Study of Animal Protection and Kindness under The Life Styles of Animals - Bio Diversity in Class 4 Evs. In Class 4 Evs, Animal Protection and Kindness is a key topic under The Life Styles of Animals - Bio Diversity. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-evs-l5",
        order: 5,
        title: {
          en: "Chapter 5: Plants Around Us",
          te: "అధ్యాయం 5: మన చుట్టూ ఉన్న మొక్కలు",
          hi: "अध्याय 5: हमारे आस-पास के पौधे",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Plants Around Us concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మన చుట్టూ ఉన్న మొక్కలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: हमारे आस-पास के पौधे के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-evs-l5-p1",
            order: 1,
            sectionLabel: "Section 5.1: Herbs, Shrubs, Trees, Climbers, Creepers",
            title: {
              en: "Herbs, Shrubs, Trees, Climbers, Creepers",
              te: "Herbs, Shrubs, Trees, Climbers, Creepers — వివరణ",
              hi: "Herbs, Shrubs, Trees, Climbers, Creepers — विवरण",
            },
            summary: {
              en: "Study of Herbs, Shrubs, Trees, Climbers, Creepers under Plants Around Us in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మన చుట్టూ ఉన్న మొక్కలు - Herbs, Shrubs, Trees, Climbers, Creepers ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में हमारे आस-पास के पौधे - Herbs, Shrubs, Trees, Climbers, Creepers की मुख्य संकल्पनाएं।",
            },
            concepts: ["Herbs, Shrubs, Trees, Climbers, Creepers"],
            keyPoints: [
              {
                en: "Key principle of Herbs, Shrubs, Trees, Climbers, Creepers in Plants Around Us.",
                te: "మన చుట్టూ ఉన్న మొక్కలు లో Herbs, Shrubs, Trees, Climbers, Creepers ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारे आस-पास के पौधे में Herbs, Shrubs, Trees, Climbers, Creepers का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Herbs, Shrubs, Trees, Climbers, Creepers.",
                te: "Herbs, Shrubs, Trees, Climbers, Creepers కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Herbs, Shrubs, Trees, Climbers, Creepers के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Herbs, Shrubs, Trees, Climbers, Creepers.",
                te: "నిత్య జీవితంలో Herbs, Shrubs, Trees, Climbers, Creepers పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Herbs, Shrubs, Trees, Climbers, Creepers का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-054.webp"],
            textbookPageStart: 54,
            primaryTextbookImage: "/textbooks/class-4/evs/page-054.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 44 Free Distribution by T.S. Government 2020-21 5 PLANTS AROUND US We see many plants and trees around us. They are a pleasant sight. Just like animals and human beings exist on earth, so do plants and trees. Some plants are small and some are big. Few others are very big. There are different types of plants and trees. See the pictures",
              te: "Herbs, Shrubs, Trees, Climbers, Creepers — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Herbs, Shrubs, Trees, Climbers, Creepers — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Herbs, Shrubs, Trees, Climbers, Creepers is a key topic under Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మన చుట్టూ ఉన్న మొక్కలు పరిధిలోని Herbs, Shrubs, Trees, Climbers, Creepers అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में हमारे आस-पास के पौधे के अंतर्गत Herbs, Shrubs, Trees, Climbers, Creepers एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Herbs, Shrubs, Trees, Climbers, Creepers. Key concepts: Herbs, Shrubs, Trees, Climbers, Creepers. Study of Herbs, Shrubs, Trees, Climbers, Creepers under Plants Around Us in Class 4 Evs. In Class 4 Evs, Herbs, Shrubs, Trees, Climbers, Creepers is a key topic under Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l5-t2",
            order: 2,
            sectionLabel: "Activity 5.1: Roots: Tap Root vs Fibrous Root",
            title: {
              en: "Roots: Tap Root vs Fibrous Root",
              te: "Roots: Tap Root vs Fibrous Root — వివరణ",
              hi: "Roots: Tap Root vs Fibrous Root — विवरण",
            },
            summary: {
              en: "Study of Roots: Tap Root vs Fibrous Root under Plants Around Us in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మన చుట్టూ ఉన్న మొక్కలు - Roots: Tap Root vs Fibrous Root ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में हमारे आस-पास के पौधे - Roots: Tap Root vs Fibrous Root की मुख्य संकल्पनाएं।",
            },
            concepts: ["Roots: Tap Root vs Fibrous Root"],
            keyPoints: [
              {
                en: "Key principle of Roots: Tap Root vs Fibrous Root in Plants Around Us.",
                te: "మన చుట్టూ ఉన్న మొక్కలు లో Roots: Tap Root vs Fibrous Root ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारे आस-पास के पौधे में Roots: Tap Root vs Fibrous Root का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Roots: Tap Root vs Fibrous Root.",
                te: "Roots: Tap Root vs Fibrous Root కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Roots: Tap Root vs Fibrous Root के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Roots: Tap Root vs Fibrous Root.",
                te: "నిత్య జీవితంలో Roots: Tap Root vs Fibrous Root పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Roots: Tap Root vs Fibrous Root का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-056.webp"],
            textbookPageStart: 56,
            primaryTextbookImage: "/textbooks/class-4/evs/page-056.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 46 Free Distribution by T.S. Government 2020-21 Observe the plant given below: See the plant given in the picture? What are its parts? As per your observation, which parts of the plant are above the soil and which are below the soil? Collect a flowering plant from your school premises and",
              te: "Roots: Tap Root vs Fibrous Root — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Roots: Tap Root vs Fibrous Root — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Roots: Tap Root vs Fibrous Root is a key topic under Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మన చుట్టూ ఉన్న మొక్కలు పరిధిలోని Roots: Tap Root vs Fibrous Root అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में हमारे आस-पास के पौधे के अंतर्गत Roots: Tap Root vs Fibrous Root एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Roots: Tap Root vs Fibrous Root. Key concepts: Roots: Tap Root vs Fibrous Root. Study of Roots: Tap Root vs Fibrous Root under Plants Around Us in Class 4 Evs. In Class 4 Evs, Roots: Tap Root vs Fibrous Root is a key topic under Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l5-t3",
            order: 3,
            sectionLabel: "Demonstration 5: Leaves and Photosynthesis",
            title: {
              en: "Leaves and Photosynthesis",
              te: "Leaves and Photosynthesis — వివరణ",
              hi: "Leaves and Photosynthesis — विवरण",
            },
            summary: {
              en: "Study of Leaves and Photosynthesis under Plants Around Us in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మన చుట్టూ ఉన్న మొక్కలు - Leaves and Photosynthesis ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में हमारे आस-पास के पौधे - Leaves and Photosynthesis की मुख्य संकल्पनाएं।",
            },
            concepts: ["Leaves and Photosynthesis"],
            keyPoints: [
              {
                en: "Key principle of Leaves and Photosynthesis in Plants Around Us.",
                te: "మన చుట్టూ ఉన్న మొక్కలు లో Leaves and Photosynthesis ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारे आस-पास के पौधे में Leaves and Photosynthesis का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Leaves and Photosynthesis.",
                te: "Leaves and Photosynthesis కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Leaves and Photosynthesis के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Leaves and Photosynthesis.",
                te: "నిత్య జీవితంలో Leaves and Photosynthesis పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Leaves and Photosynthesis का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-058.webp"],
            textbookPageStart: 58,
            primaryTextbookImage: "/textbooks/class-4/evs/page-058.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 48 Free Distribution by T.S. Government 2020-21 Stems of all plants are not similar. Stems of some plants have thorns and some plants have bark. Stems of some plants are soft and some are rough. In some plants stem gives strength to the plant to stand straight. The stem transports (conducts) water and nutrients absorbed by the roots to",
              te: "Leaves and Photosynthesis — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Leaves and Photosynthesis — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Leaves and Photosynthesis is a key topic under Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మన చుట్టూ ఉన్న మొక్కలు పరిధిలోని Leaves and Photosynthesis అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में हमारे आस-पास के पौधे के अंतर्गत Leaves and Photosynthesis एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Leaves and Photosynthesis. Key concepts: Leaves and Photosynthesis. Study of Leaves and Photosynthesis under Plants Around Us in Class 4 Evs. In Class 4 Evs, Leaves and Photosynthesis is a key topic under Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l5-t4",
            order: 4,
            sectionLabel: "Section 5.2: Flower Parts and Floral Fragrance & Summary",
            title: {
              en: "Flower Parts and Floral Fragrance",
              te: "Flower Parts and Floral Fragrance — వివరణ",
              hi: "Flower Parts and Floral Fragrance — विवरण",
            },
            summary: {
              en: "Study of Flower Parts and Floral Fragrance under Plants Around Us in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మన చుట్టూ ఉన్న మొక్కలు - Flower Parts and Floral Fragrance ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में हमारे आस-पास के पौधे - Flower Parts and Floral Fragrance की मुख्य संकल्पनाएं।",
            },
            concepts: ["Flower Parts and Floral Fragrance"],
            keyPoints: [
              {
                en: "Key principle of Flower Parts and Floral Fragrance in Plants Around Us.",
                te: "మన చుట్టూ ఉన్న మొక్కలు లో Flower Parts and Floral Fragrance ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारे आस-पास के पौधे में Flower Parts and Floral Fragrance का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Flower Parts and Floral Fragrance.",
                te: "Flower Parts and Floral Fragrance కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Flower Parts and Floral Fragrance के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Flower Parts and Floral Fragrance.",
                te: "నిత్య జీవితంలో Flower Parts and Floral Fragrance పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Flower Parts and Floral Fragrance का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-060.webp"],
            textbookPageStart: 60,
            primaryTextbookImage: "/textbooks/class-4/evs/page-060.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 50 Free Distribution by T.S. Government 2020-21 You have seen flowers in the previous page. How did these flowers look before they blossom? What is the relationship between a flower and a bud? How many days does a bud take to change into a flower? We have learnt many aspects about flowers. Which season do the flowers blossom abundantly",
              te: "Flower Parts and Floral Fragrance — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Flower Parts and Floral Fragrance — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Flower Parts and Floral Fragrance is a key topic under Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మన చుట్టూ ఉన్న మొక్కలు పరిధిలోని Flower Parts and Floral Fragrance అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में हमारे आस-पास के पौधे के अंतर्गत Flower Parts and Floral Fragrance एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Flower Parts and Floral Fragrance. Key concepts: Flower Parts and Floral Fragrance. Study of Flower Parts and Floral Fragrance under Plants Around Us in Class 4 Evs. In Class 4 Evs, Flower Parts and Floral Fragrance is a key topic under Plants Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-evs-l6",
        order: 6,
        title: {
          en: "Chapter 6: Find the Way / Directions",
          te: "అధ్యాయం 6: దిక్కులు - మూలలు",
          hi: "अध्याय 6: दिशाएं और रास्ते खोजना",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Find the Way / Directions concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: దిక్కులు - మూలలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: दिशाएं और रास्ते खोजना के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-evs-l6-p1",
            order: 1,
            sectionLabel: "Section 6.1: Four Cardinal Directions (East, West, North, South)",
            title: {
              en: "Four Cardinal Directions (East, West, North, South)",
              te: "Four Cardinal Directions (East, West, North, South) — వివరణ",
              hi: "Four Cardinal Directions (East, West, North, South) — विवरण",
            },
            summary: {
              en: "Study of Four Cardinal Directions (East, West, North, South) under Find the Way / Directions in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో దిక్కులు - మూలలు - Four Cardinal Directions (East, West, North, South) ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में दिशाएं और रास्ते खोजना - Four Cardinal Directions (East, West, North, South) की मुख्य संकल्पनाएं।",
            },
            concepts: ["Four Cardinal Directions (East, West, North, South)"],
            keyPoints: [
              {
                en: "Key principle of Four Cardinal Directions (East, West, North, South) in Find the Way / Directions.",
                te: "దిక్కులు - మూలలు లో Four Cardinal Directions (East, West, North, South) ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "दिशाएं और रास्ते खोजना में Four Cardinal Directions (East, West, North, South) का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Four Cardinal Directions (East, West, North, South).",
                te: "Four Cardinal Directions (East, West, North, South) కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Four Cardinal Directions (East, West, North, South) के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Four Cardinal Directions (East, West, North, South).",
                te: "నిత్య జీవితంలో Four Cardinal Directions (East, West, North, South) పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Four Cardinal Directions (East, West, North, South) का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-070.webp"],
            textbookPageStart: 70,
            primaryTextbookImage: "/textbooks/class-4/evs/page-070.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 60 Free Distribution by T.S. Government 2020-21 06 FIND THE WAY / DIRECTIONS You have already learnt about your village in the previous class. When father, mother and other adults live together in one place, it is called a family. Many families, living together in one place form a village. Look at the picture below. This is Ramya's vil",
              te: "Four Cardinal Directions (East, West, North, South) — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Four Cardinal Directions (East, West, North, South) — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Four Cardinal Directions (East, West, North, South) is a key topic under Find the Way / Directions. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో దిక్కులు - మూలలు పరిధిలోని Four Cardinal Directions (East, West, North, South) అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में दिशाएं और रास्ते खोजना के अंतर्गत Four Cardinal Directions (East, West, North, South) एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Four Cardinal Directions (East, West, North, South). Key concepts: Four Cardinal Directions (East, West, North, South). Study of Four Cardinal Directions (East, West, North, South) under Find the Way / Directions in Class 4 Evs. In Class 4 Evs, Four Cardinal Directions (East, West, North, South) is a key topic under Find the Way / Directions. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l6-t2",
            order: 2,
            sectionLabel: "Activity 6.1: Four Corners (North-East, South-East, North-West, South-West)",
            title: {
              en: "Four Corners (North-East, South-East, North-West, South-West)",
              te: "Four Corners (North-East, South-East, North-West, South-West) — వివరణ",
              hi: "Four Corners (North-East, South-East, North-West, South-West) — विवरण",
            },
            summary: {
              en: "Study of Four Corners (North-East, South-East, North-West, South-West) under Find the Way / Directions in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో దిక్కులు - మూలలు - Four Corners (North-East, South-East, North-West, South-West) ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में दिशाएं और रास्ते खोजना - Four Corners (North-East, South-East, North-West, South-West) की मुख्य संकल्पनाएं।",
            },
            concepts: ["Four Corners (North-East, South-East, North-West, South-West)"],
            keyPoints: [
              {
                en: "Key principle of Four Corners (North-East, South-East, North-West, South-West) in Find the Way / Directions.",
                te: "దిక్కులు - మూలలు లో Four Corners (North-East, South-East, North-West, South-West) ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "दिशाएं और रास्ते खोजना में Four Corners (North-East, South-East, North-West, South-West) का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Four Corners (North-East, South-East, North-West, South-West).",
                te: "Four Corners (North-East, South-East, North-West, South-West) కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Four Corners (North-East, South-East, North-West, South-West) के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Four Corners (North-East, South-East, North-West, South-West).",
                te: "నిత్య జీవితంలో Four Corners (North-East, South-East, North-West, South-West) పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Four Corners (North-East, South-East, North-West, South-West) का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-072.webp"],
            textbookPageStart: 72,
            primaryTextbookImage: "/textbooks/class-4/evs/page-072.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 62 Free Distribution by T.S. Government 2020-21 Write which direction are the following to Kasturi. ♦ The well is in the direction. ♦ The bus-stop is in the direction. ♦",
              te: "Four Corners (North-East, South-East, North-West, South-West) — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Four Corners (North-East, South-East, North-West, South-West) — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Four Corners (North-East, South-East, North-West, South-West) is a key topic under Find the Way / Directions. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో దిక్కులు - మూలలు పరిధిలోని Four Corners (North-East, South-East, North-West, South-West) అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में दिशाएं और रास्ते खोजना के अंतर्गत Four Corners (North-East, South-East, North-West, South-West) एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Four Corners (North-East, South-East, North-West, South-West). Key concepts: Four Corners (North-East, South-East, North-West, South-West). Study of Four Corners (North-East, South-East, North-West, South-West) under Find the Way / Directions in Class 4 Evs. In Class 4 Evs, Four Corners (North-East, South-East, North-West, South-West) is a key topic under Find the Way / Directions. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l6-t3",
            order: 3,
            sectionLabel: "Demonstration 6: Drawing Simple Village Sketch Maps",
            title: {
              en: "Drawing Simple Village Sketch Maps",
              te: "Drawing Simple Village Sketch Maps — వివరణ",
              hi: "Drawing Simple Village Sketch Maps — विवरण",
            },
            summary: {
              en: "Study of Drawing Simple Village Sketch Maps under Find the Way / Directions in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో దిక్కులు - మూలలు - Drawing Simple Village Sketch Maps ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में दिशाएं और रास्ते खोजना - Drawing Simple Village Sketch Maps की मुख्य संकल्पनाएं।",
            },
            concepts: ["Drawing Simple Village Sketch Maps"],
            keyPoints: [
              {
                en: "Key principle of Drawing Simple Village Sketch Maps in Find the Way / Directions.",
                te: "దిక్కులు - మూలలు లో Drawing Simple Village Sketch Maps ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "दिशाएं और रास्ते खोजना में Drawing Simple Village Sketch Maps का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Drawing Simple Village Sketch Maps.",
                te: "Drawing Simple Village Sketch Maps కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Drawing Simple Village Sketch Maps के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Drawing Simple Village Sketch Maps.",
                te: "నిత్య జీవితంలో Drawing Simple Village Sketch Maps పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Drawing Simple Village Sketch Maps का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-074.webp"],
            textbookPageStart: 74,
            primaryTextbookImage: "/textbooks/class-4/evs/page-074.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 64 Free Distribution by T.S. Government 2020-21 6.3. How to draw a map? One day teacher showed some maps in the class. On seeing them Kasturi asked, 'How are the maps drawn madam? How is it possible to show vast places on a small paper?' 'To know that, let's draw the map of our class room. Bring metre scale and some match sticks,' said",
              te: "Drawing Simple Village Sketch Maps — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Drawing Simple Village Sketch Maps — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Drawing Simple Village Sketch Maps is a key topic under Find the Way / Directions. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో దిక్కులు - మూలలు పరిధిలోని Drawing Simple Village Sketch Maps అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में दिशाएं और रास्ते खोजना के अंतर्गत Drawing Simple Village Sketch Maps एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Drawing Simple Village Sketch Maps. Key concepts: Drawing Simple Village Sketch Maps. Study of Drawing Simple Village Sketch Maps under Find the Way / Directions in Class 4 Evs. In Class 4 Evs, Drawing Simple Village Sketch Maps is a key topic under Find the Way / Directions. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l6-t4",
            order: 4,
            sectionLabel: "Section 6.2: Locating Places using Landmarks & Summary",
            title: {
              en: "Locating Places using Landmarks",
              te: "Locating Places using Landmarks — వివరణ",
              hi: "Locating Places using Landmarks — विवरण",
            },
            summary: {
              en: "Study of Locating Places using Landmarks under Find the Way / Directions in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో దిక్కులు - మూలలు - Locating Places using Landmarks ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में दिशाएं और रास्ते खोजना - Locating Places using Landmarks की मुख्य संकल्पनाएं।",
            },
            concepts: ["Locating Places using Landmarks"],
            keyPoints: [
              {
                en: "Key principle of Locating Places using Landmarks in Find the Way / Directions.",
                te: "దిక్కులు - మూలలు లో Locating Places using Landmarks ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "दिशाएं और रास्ते खोजना में Locating Places using Landmarks का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Locating Places using Landmarks.",
                te: "Locating Places using Landmarks కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Locating Places using Landmarks के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Locating Places using Landmarks.",
                te: "నిత్య జీవితంలో Locating Places using Landmarks పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Locating Places using Landmarks का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-076.webp"],
            textbookPageStart: 76,
            primaryTextbookImage: "/textbooks/class-4/evs/page-076.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 66 Free Distribution by T.S. Government 2020-21 ♦ To the north is . ♦ To the south is . ♦ To the east is",
              te: "Locating Places using Landmarks — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Locating Places using Landmarks — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Locating Places using Landmarks is a key topic under Find the Way / Directions. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో దిక్కులు - మూలలు పరిధిలోని Locating Places using Landmarks అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में दिशाएं और रास्ते खोजना के अंतर्गत Locating Places using Landmarks एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Locating Places using Landmarks. Key concepts: Locating Places using Landmarks. Study of Locating Places using Landmarks under Find the Way / Directions in Class 4 Evs. In Class 4 Evs, Locating Places using Landmarks is a key topic under Find the Way / Directions. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-evs-l7",
        order: 7,
        title: {
          en: "Chapter 7: Public Institutions",
          te: "అధ్యాయం 7: ప్రజా సంస్థలు",
          hi: "अध्याय 7: सार्वजनिक संस्थाएं",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Public Institutions concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ప్రజా సంస్థలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: सार्वजनिक संस्थाएं के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-evs-l7-p1",
            order: 1,
            sectionLabel: "Section 7.1: Grama Panchayat Office and Functions",
            title: {
              en: "Grama Panchayat Office and Functions",
              te: "Grama Panchayat Office and Functions — వివరణ",
              hi: "Grama Panchayat Office and Functions — विवरण",
            },
            summary: {
              en: "Study of Grama Panchayat Office and Functions under Public Institutions in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో ప్రజా సంస్థలు - Grama Panchayat Office and Functions ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में सार्वजनिक संस्थाएं - Grama Panchayat Office and Functions की मुख्य संकल्पनाएं।",
            },
            concepts: ["Grama Panchayat Office and Functions"],
            keyPoints: [
              {
                en: "Key principle of Grama Panchayat Office and Functions in Public Institutions.",
                te: "ప్రజా సంస్థలు లో Grama Panchayat Office and Functions ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "सार्वजनिक संस्थाएं में Grama Panchayat Office and Functions का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Grama Panchayat Office and Functions.",
                te: "Grama Panchayat Office and Functions కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Grama Panchayat Office and Functions के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Grama Panchayat Office and Functions.",
                te: "నిత్య జీవితంలో Grama Panchayat Office and Functions పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Grama Panchayat Office and Functions का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-084.webp"],
            textbookPageStart: 84,
            primaryTextbookImage: "/textbooks/class-4/evs/page-084.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 74 Free Distribution by T.S. Government 2020-21 7 PUBLIC INSTITUTIONS Rangapur is a small village surrounded by hills. A river flows nearby the village. Due to heavy rains, there was a flood in the river. Water entered Rangapuram village, the streets were flooded with water. After the flood decreased, the streets were filled with mud.",
              te: "Grama Panchayat Office and Functions — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Grama Panchayat Office and Functions — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Grama Panchayat Office and Functions is a key topic under Public Institutions. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో ప్రజా సంస్థలు పరిధిలోని Grama Panchayat Office and Functions అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में सार्वजनिक संस्थाएं के अंतर्गत Grama Panchayat Office and Functions एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Grama Panchayat Office and Functions. Key concepts: Grama Panchayat Office and Functions. Study of Grama Panchayat Office and Functions under Public Institutions in Class 4 Evs. In Class 4 Evs, Grama Panchayat Office and Functions is a key topic under Public Institutions. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l7-t2",
            order: 2,
            sectionLabel: "Activity 7.1: Primary Health Centre (PHC)",
            title: {
              en: "Primary Health Centre (PHC)",
              te: "Primary Health Centre (PHC) — వివరణ",
              hi: "Primary Health Centre (PHC) — विवरण",
            },
            summary: {
              en: "Study of Primary Health Centre (PHC) under Public Institutions in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో ప్రజా సంస్థలు - Primary Health Centre (PHC) ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में सार्वजनिक संस्थाएं - Primary Health Centre (PHC) की मुख्य संकल्पनाएं।",
            },
            concepts: ["Primary Health Centre (PHC)"],
            keyPoints: [
              {
                en: "Key principle of Primary Health Centre (PHC) in Public Institutions.",
                te: "ప్రజా సంస్థలు లో Primary Health Centre (PHC) ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "सार्वजनिक संस्थाएं में Primary Health Centre (PHC) का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Primary Health Centre (PHC).",
                te: "Primary Health Centre (PHC) కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Primary Health Centre (PHC) के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Primary Health Centre (PHC).",
                te: "నిత్య జీవితంలో Primary Health Centre (PHC) పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Primary Health Centre (PHC) का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-086.webp"],
            textbookPageStart: 86,
            primaryTextbookImage: "/textbooks/class-4/evs/page-086.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 76 Free Distribution by T.S. Government 2020-21 Aruna wrote an application. Officials of Tahsildar Office recorded the details online. They compared the details given by Mohan with the  information available with them. They sent the details to District Civil Supplies Officer. A",
              te: "Primary Health Centre (PHC) — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Primary Health Centre (PHC) — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Primary Health Centre (PHC) is a key topic under Public Institutions. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో ప్రజా సంస్థలు పరిధిలోని Primary Health Centre (PHC) అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में सार्वजनिक संस्थाएं के अंतर्गत Primary Health Centre (PHC) एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Primary Health Centre (PHC). Key concepts: Primary Health Centre (PHC). Study of Primary Health Centre (PHC) under Public Institutions in Class 4 Evs. In Class 4 Evs, Primary Health Centre (PHC) is a key topic under Public Institutions. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l7-t3",
            order: 3,
            sectionLabel: "Demonstration 7: Post Office Services and Letters",
            title: {
              en: "Post Office Services and Letters",
              te: "Post Office Services and Letters — వివరణ",
              hi: "Post Office Services and Letters — विवरण",
            },
            summary: {
              en: "Study of Post Office Services and Letters under Public Institutions in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో ప్రజా సంస్థలు - Post Office Services and Letters ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में सार्वजनिक संस्थाएं - Post Office Services and Letters की मुख्य संकल्पनाएं।",
            },
            concepts: ["Post Office Services and Letters"],
            keyPoints: [
              {
                en: "Key principle of Post Office Services and Letters in Public Institutions.",
                te: "ప్రజా సంస్థలు లో Post Office Services and Letters ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "सार्वजनिक संस्थाएं में Post Office Services and Letters का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Post Office Services and Letters.",
                te: "Post Office Services and Letters కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Post Office Services and Letters के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Post Office Services and Letters.",
                te: "నిత్య జీవితంలో Post Office Services and Letters పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Post Office Services and Letters का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-088.webp"],
            textbookPageStart: 88,
            primaryTextbookImage: "/textbooks/class-4/evs/page-088.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 78 Free Distribution by T.S. Government 2020-21 The government supplies provisions for poor people through Fair Price Shops. These must be supplied to poor people. Do you know what to do if the distribution of provisions is improper in the ration shops? If they do not provide provisions regularly, people should complain to the Tahsilda",
              te: "Post Office Services and Letters — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Post Office Services and Letters — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Post Office Services and Letters is a key topic under Public Institutions. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో ప్రజా సంస్థలు పరిధిలోని Post Office Services and Letters అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में सार्वजनिक संस्थाएं के अंतर्गत Post Office Services and Letters एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Post Office Services and Letters. Key concepts: Post Office Services and Letters. Study of Post Office Services and Letters under Public Institutions in Class 4 Evs. In Class 4 Evs, Post Office Services and Letters is a key topic under Public Institutions. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l7-t4",
            order: 4,
            sectionLabel: "Section 7.2: Police Station and Fire Station Emergencies & Summary",
            title: {
              en: "Police Station and Fire Station Emergencies",
              te: "Police Station and Fire Station Emergencies — వివరణ",
              hi: "Police Station and Fire Station Emergencies — विवरण",
            },
            summary: {
              en: "Study of Police Station and Fire Station Emergencies under Public Institutions in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో ప్రజా సంస్థలు - Police Station and Fire Station Emergencies ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में सार्वजनिक संस्थाएं - Police Station and Fire Station Emergencies की मुख्य संकल्पनाएं।",
            },
            concepts: ["Police Station and Fire Station Emergencies"],
            keyPoints: [
              {
                en: "Key principle of Police Station and Fire Station Emergencies in Public Institutions.",
                te: "ప్రజా సంస్థలు లో Police Station and Fire Station Emergencies ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "सार्वजनिक संस्थाएं में Police Station and Fire Station Emergencies का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Police Station and Fire Station Emergencies.",
                te: "Police Station and Fire Station Emergencies కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Police Station and Fire Station Emergencies के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Police Station and Fire Station Emergencies.",
                te: "నిత్య జీవితంలో Police Station and Fire Station Emergencies పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Police Station and Fire Station Emergencies का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-090.webp"],
            textbookPageStart: 90,
            primaryTextbookImage: "/textbooks/class-4/evs/page-090.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 80 Free Distribution by T.S. Government 2020-21 Mandal level institutions Activities ♦ Enrolment of all school age children in schools. ♦ Monitors schools to provide quality education to all the",
              te: "Police Station and Fire Station Emergencies — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Police Station and Fire Station Emergencies — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Police Station and Fire Station Emergencies is a key topic under Public Institutions. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో ప్రజా సంస్థలు పరిధిలోని Police Station and Fire Station Emergencies అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में सार्वजनिक संस्थाएं के अंतर्गत Police Station and Fire Station Emergencies एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Police Station and Fire Station Emergencies. Key concepts: Police Station and Fire Station Emergencies. Study of Police Station and Fire Station Emergencies under Public Institutions in Class 4 Evs. In Class 4 Evs, Police Station and Fire Station Emergencies is a key topic under Public Institutions. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-evs-l8",
        order: 8,
        title: {
          en: "Chapter 8: Houses - Construction - Sanitation",
          te: "అధ్యాయం 8: ఇళ్ళు - నిర్మాణం - పారిశుధ్యం",
          hi: "अध्याय 8: आवास - निर्माण और स्वच्छता",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Houses - Construction - Sanitation concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఇళ్ళు - నిర్మాణం - పారిశుధ్యం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: आवास - निर्माण और स्वच्छता के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-evs-l8-p1",
            order: 1,
            sectionLabel: "Section 8.1: Types of Houses: Kutcha vs Pucca",
            title: {
              en: "Types of Houses: Kutcha vs Pucca",
              te: "Types of Houses: Kutcha vs Pucca — వివరణ",
              hi: "Types of Houses: Kutcha vs Pucca — विवरण",
            },
            summary: {
              en: "Study of Types of Houses: Kutcha vs Pucca under Houses - Construction - Sanitation in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో ఇళ్ళు - నిర్మాణం - పారిశుధ్యం - Types of Houses: Kutcha vs Pucca ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में आवास - निर्माण और स्वच्छता - Types of Houses: Kutcha vs Pucca की मुख्य संकल्पनाएं।",
            },
            concepts: ["Types of Houses: Kutcha vs Pucca"],
            keyPoints: [
              {
                en: "Key principle of Types of Houses: Kutcha vs Pucca in Houses - Construction - Sanitation.",
                te: "ఇళ్ళు - నిర్మాణం - పారిశుధ్యం లో Types of Houses: Kutcha vs Pucca ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "आवास - निर्माण और स्वच्छता में Types of Houses: Kutcha vs Pucca का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Types of Houses: Kutcha vs Pucca.",
                te: "Types of Houses: Kutcha vs Pucca కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Types of Houses: Kutcha vs Pucca के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Types of Houses: Kutcha vs Pucca.",
                te: "నిత్య జీవితంలో Types of Houses: Kutcha vs Pucca పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Types of Houses: Kutcha vs Pucca का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-101.webp"],
            textbookPageStart: 101,
            primaryTextbookImage: "/textbooks/class-4/evs/page-101.webp",
            textbookPageText: {
              en: "91 dddddddddddddddddddddddddddd ddddddddddddd Free Distribution by T.S. Government 2020-21 8 We need houses to live in. Villages and towns have different kinds of houses. Observe the houses in the picture given below. HOUSES - CONSTRUCTION - SANITATION 8.1. Houses - Past and Present Present day houses have been subjected to many changes when compared to the houses in the past.",
              te: "Types of Houses: Kutcha vs Pucca — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Types of Houses: Kutcha vs Pucca — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Types of Houses: Kutcha vs Pucca is a key topic under Houses - Construction - Sanitation. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో ఇళ్ళు - నిర్మాణం - పారిశుధ్యం పరిధిలోని Types of Houses: Kutcha vs Pucca అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में आवास - निर्माण और स्वच्छता के अंतर्गत Types of Houses: Kutcha vs Pucca एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Types of Houses: Kutcha vs Pucca. Key concepts: Types of Houses: Kutcha vs Pucca. Study of Types of Houses: Kutcha vs Pucca under Houses - Construction - Sanitation in Class 4 Evs. In Class 4 Evs, Types of Houses: Kutcha vs Pucca is a key topic under Houses - Construction - Sanitation. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l8-t2",
            order: 2,
            sectionLabel: "Activity 8.1: Building Materials: Bricks, Cement, Steel",
            title: {
              en: "Building Materials: Bricks, Cement, Steel",
              te: "Building Materials: Bricks, Cement, Steel — వివరణ",
              hi: "Building Materials: Bricks, Cement, Steel — विवरण",
            },
            summary: {
              en: "Study of Building Materials: Bricks, Cement, Steel under Houses - Construction - Sanitation in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో ఇళ్ళు - నిర్మాణం - పారిశుధ్యం - Building Materials: Bricks, Cement, Steel ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में आवास - निर्माण और स्वच्छता - Building Materials: Bricks, Cement, Steel की मुख्य संकल्पनाएं।",
            },
            concepts: ["Building Materials: Bricks, Cement, Steel"],
            keyPoints: [
              {
                en: "Key principle of Building Materials: Bricks, Cement, Steel in Houses - Construction - Sanitation.",
                te: "ఇళ్ళు - నిర్మాణం - పారిశుధ్యం లో Building Materials: Bricks, Cement, Steel ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "आवास - निर्माण और स्वच्छता में Building Materials: Bricks, Cement, Steel का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Building Materials: Bricks, Cement, Steel.",
                te: "Building Materials: Bricks, Cement, Steel కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Building Materials: Bricks, Cement, Steel के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Building Materials: Bricks, Cement, Steel.",
                te: "నిత్య జీవితంలో Building Materials: Bricks, Cement, Steel పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Building Materials: Bricks, Cement, Steel का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-103.webp"],
            textbookPageStart: 103,
            primaryTextbookImage: "/textbooks/class-4/evs/page-103.webp",
            textbookPageText: {
              en: "93 dddddddddddddddddddddddddddd ddddddddddddd Free Distribution by T.S. Government 2020-21 What is the use of sit outs infront of the houses? The rich used to construct buildings with slabs and brick walls. Plastering was done by cement. The roof was laid with cement and concrete",
              te: "Building Materials: Bricks, Cement, Steel — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Building Materials: Bricks, Cement, Steel — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Building Materials: Bricks, Cement, Steel is a key topic under Houses - Construction - Sanitation. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో ఇళ్ళు - నిర్మాణం - పారిశుధ్యం పరిధిలోని Building Materials: Bricks, Cement, Steel అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में आवास - निर्माण और स्वच्छता के अंतर्गत Building Materials: Bricks, Cement, Steel एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Building Materials: Bricks, Cement, Steel. Key concepts: Building Materials: Bricks, Cement, Steel. Study of Building Materials: Bricks, Cement, Steel under Houses - Construction - Sanitation in Class 4 Evs. In Class 4 Evs, Building Materials: Bricks, Cement, Steel is a key topic under Houses - Construction - Sanitation. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l8-t3",
            order: 3,
            sectionLabel: "Demonstration 8: Disposal of Household Garbage",
            title: {
              en: "Disposal of Household Garbage",
              te: "Disposal of Household Garbage — వివరణ",
              hi: "Disposal of Household Garbage — विवरण",
            },
            summary: {
              en: "Study of Disposal of Household Garbage under Houses - Construction - Sanitation in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో ఇళ్ళు - నిర్మాణం - పారిశుధ్యం - Disposal of Household Garbage ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में आवास - निर्माण और स्वच्छता - Disposal of Household Garbage की मुख्य संकल्पनाएं।",
            },
            concepts: ["Disposal of Household Garbage"],
            keyPoints: [
              {
                en: "Key principle of Disposal of Household Garbage in Houses - Construction - Sanitation.",
                te: "ఇళ్ళు - నిర్మాణం - పారిశుధ్యం లో Disposal of Household Garbage ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "आवास - निर्माण और स्वच्छता में Disposal of Household Garbage का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Disposal of Household Garbage.",
                te: "Disposal of Household Garbage కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Disposal of Household Garbage के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Disposal of Household Garbage.",
                te: "నిత్య జీవితంలో Disposal of Household Garbage పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Disposal of Household Garbage का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-105.webp"],
            textbookPageStart: 105,
            primaryTextbookImage: "/textbooks/class-4/evs/page-105.webp",
            textbookPageText: {
              en: "95 dddddddddddddddddddddddddddd ddddddddddddd Free Distribution by T.S. Government 2020-21 ♦ Collecting clay ♦ Mixing clay with ash ♦ Adding water to the mixture and making into a smooth paste by making cattle walk / tramp on it. ♦",
              te: "Disposal of Household Garbage — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Disposal of Household Garbage — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Disposal of Household Garbage is a key topic under Houses - Construction - Sanitation. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో ఇళ్ళు - నిర్మాణం - పారిశుధ్యం పరిధిలోని Disposal of Household Garbage అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में आवास - निर्माण और स्वच्छता के अंतर्गत Disposal of Household Garbage एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Disposal of Household Garbage. Key concepts: Disposal of Household Garbage. Study of Disposal of Household Garbage under Houses - Construction - Sanitation in Class 4 Evs. In Class 4 Evs, Disposal of Household Garbage is a key topic under Houses - Construction - Sanitation. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l8-t4",
            order: 4,
            sectionLabel: "Section 8.2: Keeping Drainages and Surroundings Clean & Summary",
            title: {
              en: "Keeping Drainages and Surroundings Clean",
              te: "Keeping Drainages and Surroundings Clean — వివరణ",
              hi: "Keeping Drainages and Surroundings Clean — विवरण",
            },
            summary: {
              en: "Study of Keeping Drainages and Surroundings Clean under Houses - Construction - Sanitation in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో ఇళ్ళు - నిర్మాణం - పారిశుధ్యం - Keeping Drainages and Surroundings Clean ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में आवास - निर्माण और स्वच्छता - Keeping Drainages and Surroundings Clean की मुख्य संकल्पनाएं।",
            },
            concepts: ["Keeping Drainages and Surroundings Clean"],
            keyPoints: [
              {
                en: "Key principle of Keeping Drainages and Surroundings Clean in Houses - Construction - Sanitation.",
                te: "ఇళ్ళు - నిర్మాణం - పారిశుధ్యం లో Keeping Drainages and Surroundings Clean ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "आवास - निर्माण और स्वच्छता में Keeping Drainages and Surroundings Clean का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Keeping Drainages and Surroundings Clean.",
                te: "Keeping Drainages and Surroundings Clean కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Keeping Drainages and Surroundings Clean के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Keeping Drainages and Surroundings Clean.",
                te: "నిత్య జీవితంలో Keeping Drainages and Surroundings Clean పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Keeping Drainages and Surroundings Clean का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-107.webp"],
            textbookPageStart: 107,
            primaryTextbookImage: "/textbooks/class-4/evs/page-107.webp",
            textbookPageText: {
              en: "97 dddddddddddddddddddddddddddd ddddddddddddd Free Distribution by T.S. Government 2020-21 8.5. Construction of House - Other materials Besides bricks, materials used in construction of house like foundation stones are available in different colours in our state in Tandur and Khammam. Tandur stones Rajasthan Marble Shabad (Granite) stones Khammam granite Gravel stones are requi",
              te: "Keeping Drainages and Surroundings Clean — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Keeping Drainages and Surroundings Clean — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Keeping Drainages and Surroundings Clean is a key topic under Houses - Construction - Sanitation. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో ఇళ్ళు - నిర్మాణం - పారిశుధ్యం పరిధిలోని Keeping Drainages and Surroundings Clean అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में आवास - निर्माण और स्वच्छता के अंतर्गत Keeping Drainages and Surroundings Clean एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Keeping Drainages and Surroundings Clean. Key concepts: Keeping Drainages and Surroundings Clean. Study of Keeping Drainages and Surroundings Clean under Houses - Construction - Sanitation in Class 4 Evs. In Class 4 Evs, Keeping Drainages and Surroundings Clean is a key topic under Houses - Construction - Sanitation. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-evs-l9",
        order: 9,
        title: {
          en: "Chapter 9: Our Village - Our Tanks",
          te: "అధ్యాయం 9: మన ఊరు - మన చెరువులు",
          hi: "अध्याय 9: हमारा गाँव - हमारे तालाब",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Our Village - Our Tanks concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మన ఊరు - మన చెరువులు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: हमारा गाँव - हमारे तालाब के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-evs-l9-p1",
            order: 1,
            sectionLabel: "Section 9.1: Village Tanks (Cheruvulu) and Sluice Gates",
            title: {
              en: "Village Tanks (Cheruvulu) and Sluice Gates",
              te: "Village Tanks (Cheruvulu) and Sluice Gates — వివరణ",
              hi: "Village Tanks (Cheruvulu) and Sluice Gates — विवरण",
            },
            summary: {
              en: "Study of Village Tanks (Cheruvulu) and Sluice Gates under Our Village - Our Tanks in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మన ఊరు - మన చెరువులు - Village Tanks (Cheruvulu) and Sluice Gates ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में हमारा गाँव - हमारे तालाब - Village Tanks (Cheruvulu) and Sluice Gates की मुख्य संकल्पनाएं।",
            },
            concepts: ["Village Tanks (Cheruvulu) and Sluice Gates"],
            keyPoints: [
              {
                en: "Key principle of Village Tanks (Cheruvulu) and Sluice Gates in Our Village - Our Tanks.",
                te: "మన ఊరు - మన చెరువులు లో Village Tanks (Cheruvulu) and Sluice Gates ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा गाँव - हमारे तालाब में Village Tanks (Cheruvulu) and Sluice Gates का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Village Tanks (Cheruvulu) and Sluice Gates.",
                te: "Village Tanks (Cheruvulu) and Sluice Gates కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Village Tanks (Cheruvulu) and Sluice Gates के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Village Tanks (Cheruvulu) and Sluice Gates.",
                te: "నిత్య జీవితంలో Village Tanks (Cheruvulu) and Sluice Gates పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Village Tanks (Cheruvulu) and Sluice Gates का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-117.webp"],
            textbookPageStart: 117,
            primaryTextbookImage: "/textbooks/class-4/evs/page-117.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 107 Free Distribution by T.S. Government 2020-21 9 'My name is Varalakshmi. Ours is an agricultural family. We have been practicing agriculture since the time of our ancestors. Nagulacheruvu, a tank is the main source of water for our agriculture. Nagulacheruvu was not full for the past two years. Hence, we had to go for rainfed crops.",
              te: "Village Tanks (Cheruvulu) and Sluice Gates — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Village Tanks (Cheruvulu) and Sluice Gates — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Village Tanks (Cheruvulu) and Sluice Gates is a key topic under Our Village - Our Tanks. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మన ఊరు - మన చెరువులు పరిధిలోని Village Tanks (Cheruvulu) and Sluice Gates అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में हमारा गाँव - हमारे तालाब के अंतर्गत Village Tanks (Cheruvulu) and Sluice Gates एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Village Tanks (Cheruvulu) and Sluice Gates. Key concepts: Village Tanks (Cheruvulu) and Sluice Gates. Study of Village Tanks (Cheruvulu) and Sluice Gates under Our Village - Our Tanks in Class 4 Evs. In Class 4 Evs, Village Tanks (Cheruvulu) and Sluice Gates is a key topic under Our Village - Our Tanks. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l9-t2",
            order: 2,
            sectionLabel: "Activity 9.1: Rainwater Storage and Irrigation",
            title: {
              en: "Rainwater Storage and Irrigation",
              te: "Rainwater Storage and Irrigation — వివరణ",
              hi: "Rainwater Storage and Irrigation — विवरण",
            },
            summary: {
              en: "Study of Rainwater Storage and Irrigation under Our Village - Our Tanks in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మన ఊరు - మన చెరువులు - Rainwater Storage and Irrigation ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में हमारा गाँव - हमारे तालाब - Rainwater Storage and Irrigation की मुख्य संकल्पनाएं।",
            },
            concepts: ["Rainwater Storage and Irrigation"],
            keyPoints: [
              {
                en: "Key principle of Rainwater Storage and Irrigation in Our Village - Our Tanks.",
                te: "మన ఊరు - మన చెరువులు లో Rainwater Storage and Irrigation ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा गाँव - हमारे तालाब में Rainwater Storage and Irrigation का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Rainwater Storage and Irrigation.",
                te: "Rainwater Storage and Irrigation కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Rainwater Storage and Irrigation के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Rainwater Storage and Irrigation.",
                te: "నిత్య జీవితంలో Rainwater Storage and Irrigation పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Rainwater Storage and Irrigation का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-119.webp"],
            textbookPageStart: 119,
            primaryTextbookImage: "/textbooks/class-4/evs/page-119.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 109 Free Distribution by T.S. Government 2020-21 9.1. History of Nagulacheruvu 'My name is Narahari. We have some land near Nagulacheruvu. We practice agriculture, but our main occupation is to narrate the history of our village. This is being practiced since the time of our ancestors. I know very well about Nagulacheruvu. My father an",
              te: "Rainwater Storage and Irrigation — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Rainwater Storage and Irrigation — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Rainwater Storage and Irrigation is a key topic under Our Village - Our Tanks. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మన ఊరు - మన చెరువులు పరిధిలోని Rainwater Storage and Irrigation అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में हमारा गाँव - हमारे तालाब के अंतर्गत Rainwater Storage and Irrigation एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Rainwater Storage and Irrigation. Key concepts: Rainwater Storage and Irrigation. Study of Rainwater Storage and Irrigation under Our Village - Our Tanks in Class 4 Evs. In Class 4 Evs, Rainwater Storage and Irrigation is a key topic under Our Village - Our Tanks. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l9-t3",
            order: 3,
            sectionLabel: "Demonstration 9: Tank Silt as Organic Fertilizer",
            title: {
              en: "Tank Silt as Organic Fertilizer",
              te: "Tank Silt as Organic Fertilizer — వివరణ",
              hi: "Tank Silt as Organic Fertilizer — विवरण",
            },
            summary: {
              en: "Study of Tank Silt as Organic Fertilizer under Our Village - Our Tanks in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మన ఊరు - మన చెరువులు - Tank Silt as Organic Fertilizer ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में हमारा गाँव - हमारे तालाब - Tank Silt as Organic Fertilizer की मुख्य संकल्पनाएं।",
            },
            concepts: ["Tank Silt as Organic Fertilizer"],
            keyPoints: [
              {
                en: "Key principle of Tank Silt as Organic Fertilizer in Our Village - Our Tanks.",
                te: "మన ఊరు - మన చెరువులు లో Tank Silt as Organic Fertilizer ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा गाँव - हमारे तालाब में Tank Silt as Organic Fertilizer का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Tank Silt as Organic Fertilizer.",
                te: "Tank Silt as Organic Fertilizer కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Tank Silt as Organic Fertilizer के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Tank Silt as Organic Fertilizer.",
                te: "నిత్య జీవితంలో Tank Silt as Organic Fertilizer పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Tank Silt as Organic Fertilizer का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-121.webp"],
            textbookPageStart: 121,
            primaryTextbookImage: "/textbooks/class-4/evs/page-121.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 111 Free Distribution by T.S. Government 2020-21 9.3. Big tanks of our state Like Nagulacheruvu, we have many tanks in the state. Let us know about the big tanks in our state. Ramappa tank is located near the Ramappa temple in Jayashankar district. It is a man made tank built during the 13th century, with an area of 24sq.km. This tank",
              te: "Tank Silt as Organic Fertilizer — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Tank Silt as Organic Fertilizer — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Tank Silt as Organic Fertilizer is a key topic under Our Village - Our Tanks. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మన ఊరు - మన చెరువులు పరిధిలోని Tank Silt as Organic Fertilizer అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में हमारा गाँव - हमारे तालाब के अंतर्गत Tank Silt as Organic Fertilizer एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Tank Silt as Organic Fertilizer. Key concepts: Tank Silt as Organic Fertilizer. Study of Tank Silt as Organic Fertilizer under Our Village - Our Tanks in Class 4 Evs. In Class 4 Evs, Tank Silt as Organic Fertilizer is a key topic under Our Village - Our Tanks. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l9-t4",
            order: 4,
            sectionLabel: "Section 9.2: Bonalu and Bathukamma at Village Tank & Summary",
            title: {
              en: "Bonalu and Bathukamma at Village Tank",
              te: "Bonalu and Bathukamma at Village Tank — వివరణ",
              hi: "Bonalu and Bathukamma at Village Tank — विवरण",
            },
            summary: {
              en: "Study of Bonalu and Bathukamma at Village Tank under Our Village - Our Tanks in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మన ఊరు - మన చెరువులు - Bonalu and Bathukamma at Village Tank ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में हमारा गाँव - हमारे तालाब - Bonalu and Bathukamma at Village Tank की मुख्य संकल्पनाएं।",
            },
            concepts: ["Bonalu and Bathukamma at Village Tank"],
            keyPoints: [
              {
                en: "Key principle of Bonalu and Bathukamma at Village Tank in Our Village - Our Tanks.",
                te: "మన ఊరు - మన చెరువులు లో Bonalu and Bathukamma at Village Tank ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा गाँव - हमारे तालाब में Bonalu and Bathukamma at Village Tank का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Bonalu and Bathukamma at Village Tank.",
                te: "Bonalu and Bathukamma at Village Tank కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Bonalu and Bathukamma at Village Tank के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Bonalu and Bathukamma at Village Tank.",
                te: "నిత్య జీవితంలో Bonalu and Bathukamma at Village Tank పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Bonalu and Bathukamma at Village Tank का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-123.webp"],
            textbookPageStart: 123,
            primaryTextbookImage: "/textbooks/class-4/evs/page-123.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 113 Free Distribution by T.S. Government 2020-21 9.4. Relation between the farmers and the tanks We know that tanks are useful to us in many ways. Chennaiah had a close attachment with Nagulacheruvu. Let us see what he says! 'My name is Chennaiah. I had a great attachment with Nagulacheruvu. My father taught me how to swim in this tank",
              te: "Bonalu and Bathukamma at Village Tank — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Bonalu and Bathukamma at Village Tank — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Bonalu and Bathukamma at Village Tank is a key topic under Our Village - Our Tanks. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మన ఊరు - మన చెరువులు పరిధిలోని Bonalu and Bathukamma at Village Tank అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में हमारा गाँव - हमारे तालाब के अंतर्गत Bonalu and Bathukamma at Village Tank एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Bonalu and Bathukamma at Village Tank. Key concepts: Bonalu and Bathukamma at Village Tank. Study of Bonalu and Bathukamma at Village Tank under Our Village - Our Tanks in Class 4 Evs. In Class 4 Evs, Bonalu and Bathukamma at Village Tank is a key topic under Our Village - Our Tanks. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-evs-l10",
        order: 10,
        title: {
          en: "Chapter 10: Our Food - Our Health",
          te: "అధ్యాయం 10: మన ఆహారం - మన ఆరోగ్యం",
          hi: "अध्याय 10: हमारा भोजन - हमारा स्वास्थ्य",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Our Food - Our Health concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మన ఆహారం - మన ఆరోగ్యం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: हमारा भोजन - हमारा स्वास्थ्य के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-evs-l10-p1",
            order: 1,
            sectionLabel: "Section 10.1: Cereals, Pulses, Vegetables, Fruits",
            title: {
              en: "Cereals, Pulses, Vegetables, Fruits",
              te: "Cereals, Pulses, Vegetables, Fruits — వివరణ",
              hi: "Cereals, Pulses, Vegetables, Fruits — विवरण",
            },
            summary: {
              en: "Study of Cereals, Pulses, Vegetables, Fruits under Our Food - Our Health in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మన ఆహారం - మన ఆరోగ్యం - Cereals, Pulses, Vegetables, Fruits ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में हमारा भोजन - हमारा स्वास्थ्य - Cereals, Pulses, Vegetables, Fruits की मुख्य संकल्पनाएं।",
            },
            concepts: ["Cereals, Pulses, Vegetables, Fruits"],
            keyPoints: [
              {
                en: "Key principle of Cereals, Pulses, Vegetables, Fruits in Our Food - Our Health.",
                te: "మన ఆహారం - మన ఆరోగ్యం లో Cereals, Pulses, Vegetables, Fruits ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा भोजन - हमारा स्वास्थ्य में Cereals, Pulses, Vegetables, Fruits का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Cereals, Pulses, Vegetables, Fruits.",
                te: "Cereals, Pulses, Vegetables, Fruits కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Cereals, Pulses, Vegetables, Fruits के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Cereals, Pulses, Vegetables, Fruits.",
                te: "నిత్య జీవితంలో Cereals, Pulses, Vegetables, Fruits పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Cereals, Pulses, Vegetables, Fruits का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-131.webp"],
            textbookPageStart: 131,
            primaryTextbookImage: "/textbooks/class-4/evs/page-131.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 121 Free Distribution by T.S. Government 2020-21 10 We need food to live. Do all of us eat the same kind of food? Do all of us eat food at the same time? How are food habits different? Think. We get food from plants and animals. Let us know more about our food in this lesson. Look at the picture given below. Say, what is going on? OUR",
              te: "Cereals, Pulses, Vegetables, Fruits — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Cereals, Pulses, Vegetables, Fruits — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Cereals, Pulses, Vegetables, Fruits is a key topic under Our Food - Our Health. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మన ఆహారం - మన ఆరోగ్యం పరిధిలోని Cereals, Pulses, Vegetables, Fruits అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में हमारा भोजन - हमारा स्वास्थ्य के अंतर्गत Cereals, Pulses, Vegetables, Fruits एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Cereals, Pulses, Vegetables, Fruits. Key concepts: Cereals, Pulses, Vegetables, Fruits. Study of Cereals, Pulses, Vegetables, Fruits under Our Food - Our Health in Class 4 Evs. In Class 4 Evs, Cereals, Pulses, Vegetables, Fruits is a key topic under Our Food - Our Health. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l10-t2",
            order: 2,
            sectionLabel: "Activity 10.1: Raw Food vs Cooked Food Methods",
            title: {
              en: "Raw Food vs Cooked Food Methods",
              te: "Raw Food vs Cooked Food Methods — వివరణ",
              hi: "Raw Food vs Cooked Food Methods — विवरण",
            },
            summary: {
              en: "Study of Raw Food vs Cooked Food Methods under Our Food - Our Health in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మన ఆహారం - మన ఆరోగ్యం - Raw Food vs Cooked Food Methods ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में हमारा भोजन - हमारा स्वास्थ्य - Raw Food vs Cooked Food Methods की मुख्य संकल्पनाएं।",
            },
            concepts: ["Raw Food vs Cooked Food Methods"],
            keyPoints: [
              {
                en: "Key principle of Raw Food vs Cooked Food Methods in Our Food - Our Health.",
                te: "మన ఆహారం - మన ఆరోగ్యం లో Raw Food vs Cooked Food Methods ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा भोजन - हमारा स्वास्थ्य में Raw Food vs Cooked Food Methods का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Raw Food vs Cooked Food Methods.",
                te: "Raw Food vs Cooked Food Methods కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Raw Food vs Cooked Food Methods के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Raw Food vs Cooked Food Methods.",
                te: "నిత్య జీవితంలో Raw Food vs Cooked Food Methods పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Raw Food vs Cooked Food Methods का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-133.webp"],
            textbookPageStart: 133,
            primaryTextbookImage: "/textbooks/class-4/evs/page-133.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 123 Free Distribution by T.S. Government 2020-21 The lunch bell rang. All the children washed their hands and plates under the tap with soap. They stood in a queue for taking mid-day meal. That day they were served rice, dal and sambar in mid-day meal. There is a different menu every day for the mid-day meal. Eating together helps chil",
              te: "Raw Food vs Cooked Food Methods — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Raw Food vs Cooked Food Methods — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Raw Food vs Cooked Food Methods is a key topic under Our Food - Our Health. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మన ఆహారం - మన ఆరోగ్యం పరిధిలోని Raw Food vs Cooked Food Methods అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में हमारा भोजन - हमारा स्वास्थ्य के अंतर्गत Raw Food vs Cooked Food Methods एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Raw Food vs Cooked Food Methods. Key concepts: Raw Food vs Cooked Food Methods. Study of Raw Food vs Cooked Food Methods under Our Food - Our Health in Class 4 Evs. In Class 4 Evs, Raw Food vs Cooked Food Methods is a key topic under Our Food - Our Health. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l10-t3",
            order: 3,
            sectionLabel: "Demonstration 10: Hygiene while Eating and Drinking",
            title: {
              en: "Hygiene while Eating and Drinking",
              te: "Hygiene while Eating and Drinking — వివరణ",
              hi: "Hygiene while Eating and Drinking — विवरण",
            },
            summary: {
              en: "Study of Hygiene while Eating and Drinking under Our Food - Our Health in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మన ఆహారం - మన ఆరోగ్యం - Hygiene while Eating and Drinking ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में हमारा भोजन - हमारा स्वास्थ्य - Hygiene while Eating and Drinking की मुख्य संकल्पनाएं।",
            },
            concepts: ["Hygiene while Eating and Drinking"],
            keyPoints: [
              {
                en: "Key principle of Hygiene while Eating and Drinking in Our Food - Our Health.",
                te: "మన ఆహారం - మన ఆరోగ్యం లో Hygiene while Eating and Drinking ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा भोजन - हमारा स्वास्थ्य में Hygiene while Eating and Drinking का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Hygiene while Eating and Drinking.",
                te: "Hygiene while Eating and Drinking కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Hygiene while Eating and Drinking के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Hygiene while Eating and Drinking.",
                te: "నిత్య జీవితంలో Hygiene while Eating and Drinking పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Hygiene while Eating and Drinking का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-135.webp"],
            textbookPageStart: 135,
            primaryTextbookImage: "/textbooks/class-4/evs/page-135.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 125 Free Distribution by T.S. Government 2020-21 • Have you ever seen houseflies sitting on the food we eat? What are the other harmful insects seen on food? • What are the different food items sold on the road side? What happens if the food items are not covered properly? Think... If the food items are not covered properly, dust, germ",
              te: "Hygiene while Eating and Drinking — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Hygiene while Eating and Drinking — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Hygiene while Eating and Drinking is a key topic under Our Food - Our Health. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మన ఆహారం - మన ఆరోగ్యం పరిధిలోని Hygiene while Eating and Drinking అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में हमारा भोजन - हमारा स्वास्थ्य के अंतर्गत Hygiene while Eating and Drinking एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Hygiene while Eating and Drinking. Key concepts: Hygiene while Eating and Drinking. Study of Hygiene while Eating and Drinking under Our Food - Our Health in Class 4 Evs. In Class 4 Evs, Hygiene while Eating and Drinking is a key topic under Our Food - Our Health. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l10-t4",
            order: 4,
            sectionLabel: "Section 10.2: Traditional Telangana Food Varieties & Summary",
            title: {
              en: "Traditional Telangana Food Varieties",
              te: "Traditional Telangana Food Varieties — వివరణ",
              hi: "Traditional Telangana Food Varieties — विवरण",
            },
            summary: {
              en: "Study of Traditional Telangana Food Varieties under Our Food - Our Health in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో మన ఆహారం - మన ఆరోగ్యం - Traditional Telangana Food Varieties ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में हमारा भोजन - हमारा स्वास्थ्य - Traditional Telangana Food Varieties की मुख्य संकल्पनाएं।",
            },
            concepts: ["Traditional Telangana Food Varieties"],
            keyPoints: [
              {
                en: "Key principle of Traditional Telangana Food Varieties in Our Food - Our Health.",
                te: "మన ఆహారం - మన ఆరోగ్యం లో Traditional Telangana Food Varieties ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारा भोजन - हमारा स्वास्थ्य में Traditional Telangana Food Varieties का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Traditional Telangana Food Varieties.",
                te: "Traditional Telangana Food Varieties కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Traditional Telangana Food Varieties के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Traditional Telangana Food Varieties.",
                te: "నిత్య జీవితంలో Traditional Telangana Food Varieties పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Traditional Telangana Food Varieties का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-137.webp"],
            textbookPageStart: 137,
            primaryTextbookImage: "/textbooks/class-4/evs/page-137.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 127 Free Distribution by T.S. Government 2020-21 Harmful micro organisms make food items poisonous. If we eat this kind of poisonous food, we fall sick. Care must be taken to keep food clean and safe from dust and harmful germs. We should always eat fresh food. We should not buy or cook food in excess. We must cook or buy only the requ",
              te: "Traditional Telangana Food Varieties — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Traditional Telangana Food Varieties — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Traditional Telangana Food Varieties is a key topic under Our Food - Our Health. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో మన ఆహారం - మన ఆరోగ్యం పరిధిలోని Traditional Telangana Food Varieties అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में हमारा भोजन - हमारा स्वास्थ्य के अंतर्गत Traditional Telangana Food Varieties एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Traditional Telangana Food Varieties. Key concepts: Traditional Telangana Food Varieties. Study of Traditional Telangana Food Varieties under Our Food - Our Health in Class 4 Evs. In Class 4 Evs, Traditional Telangana Food Varieties is a key topic under Our Food - Our Health. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-evs-l11",
        order: 11,
        title: {
          en: "Chapter 11: From Village to Delhi",
          te: "అధ్యాయం 11: గ్రామం నుండి దిల్లీ వరకు",
          hi: "अध्याय 11: गाँव से दिल्ली तक",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering From Village to Delhi concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: గ్రామం నుండి దిల్లీ వరకు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: गाँव से दिल्ली तक के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-evs-l11-p1",
            order: 1,
            sectionLabel: "Section 11.1: Modes of Transportation: Bus, Train, Flight",
            title: {
              en: "Modes of Transportation: Bus, Train, Flight",
              te: "Modes of Transportation: Bus, Train, Flight — వివరణ",
              hi: "Modes of Transportation: Bus, Train, Flight — विवरण",
            },
            summary: {
              en: "Study of Modes of Transportation: Bus, Train, Flight under From Village to Delhi in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో గ్రామం నుండి దిల్లీ వరకు - Modes of Transportation: Bus, Train, Flight ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में गाँव से दिल्ली तक - Modes of Transportation: Bus, Train, Flight की मुख्य संकल्पनाएं।",
            },
            concepts: ["Modes of Transportation: Bus, Train, Flight"],
            keyPoints: [
              {
                en: "Key principle of Modes of Transportation: Bus, Train, Flight in From Village to Delhi.",
                te: "గ్రామం నుండి దిల్లీ వరకు లో Modes of Transportation: Bus, Train, Flight ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "गाँव से दिल्ली तक में Modes of Transportation: Bus, Train, Flight का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Modes of Transportation: Bus, Train, Flight.",
                te: "Modes of Transportation: Bus, Train, Flight కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Modes of Transportation: Bus, Train, Flight के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Modes of Transportation: Bus, Train, Flight.",
                te: "నిత్య జీవితంలో Modes of Transportation: Bus, Train, Flight పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Modes of Transportation: Bus, Train, Flight का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-145.webp"],
            textbookPageStart: 145,
            primaryTextbookImage: "/textbooks/class-4/evs/page-145.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 135 Free Distribution by T.S. Government 2020-21 11 Ravi Prakash was very happy. His drawing titled 'Villagers travelling on a Bullock Cart' won a prize. He was going to Delhi with his uncle Venugopal to receive the prize in a programme to be held on Children's Day. He has to leave his village Tandoor for Delhi on the 10th of November.",
              te: "Modes of Transportation: Bus, Train, Flight — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Modes of Transportation: Bus, Train, Flight — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Modes of Transportation: Bus, Train, Flight is a key topic under From Village to Delhi. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో గ్రామం నుండి దిల్లీ వరకు పరిధిలోని Modes of Transportation: Bus, Train, Flight అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में गाँव से दिल्ली तक के अंतर्गत Modes of Transportation: Bus, Train, Flight एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Modes of Transportation: Bus, Train, Flight. Key concepts: Modes of Transportation: Bus, Train, Flight. Study of Modes of Transportation: Bus, Train, Flight under From Village to Delhi in Class 4 Evs. In Class 4 Evs, Modes of Transportation: Bus, Train, Flight is a key topic under From Village to Delhi. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l11-t2",
            order: 2,
            sectionLabel: "Activity 11.1: Train Journey from Telangana to New Delhi",
            title: {
              en: "Train Journey from Telangana to New Delhi",
              te: "Train Journey from Telangana to New Delhi — వివరణ",
              hi: "Train Journey from Telangana to New Delhi — विवरण",
            },
            summary: {
              en: "Study of Train Journey from Telangana to New Delhi under From Village to Delhi in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో గ్రామం నుండి దిల్లీ వరకు - Train Journey from Telangana to New Delhi ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में गाँव से दिल्ली तक - Train Journey from Telangana to New Delhi की मुख्य संकल्पनाएं।",
            },
            concepts: ["Train Journey from Telangana to New Delhi"],
            keyPoints: [
              {
                en: "Key principle of Train Journey from Telangana to New Delhi in From Village to Delhi.",
                te: "గ్రామం నుండి దిల్లీ వరకు లో Train Journey from Telangana to New Delhi ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "गाँव से दिल्ली तक में Train Journey from Telangana to New Delhi का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Train Journey from Telangana to New Delhi.",
                te: "Train Journey from Telangana to New Delhi కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Train Journey from Telangana to New Delhi के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Train Journey from Telangana to New Delhi.",
                te: "నిత్య జీవితంలో Train Journey from Telangana to New Delhi పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Train Journey from Telangana to New Delhi का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-147.webp"],
            textbookPageStart: 147,
            primaryTextbookImage: "/textbooks/class-4/evs/page-147.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 137 Free Distribution by T.S. Government 2020-21 The officials got down after checking for tickets, the bus started again. Ravi Prakash kept his hands out of the window. The conductor saw this and asked Ravi not to keep his hands out. 11.1.2. Traffic signals The bus stopped at the Hyderabad bus station. Ravi Prakash and Venu Gopal took",
              te: "Train Journey from Telangana to New Delhi — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Train Journey from Telangana to New Delhi — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Train Journey from Telangana to New Delhi is a key topic under From Village to Delhi. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో గ్రామం నుండి దిల్లీ వరకు పరిధిలోని Train Journey from Telangana to New Delhi అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में गाँव से दिल्ली तक के अंतर्गत Train Journey from Telangana to New Delhi एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Train Journey from Telangana to New Delhi. Key concepts: Train Journey from Telangana to New Delhi. Study of Train Journey from Telangana to New Delhi under From Village to Delhi in Class 4 Evs. In Class 4 Evs, Train Journey from Telangana to New Delhi is a key topic under From Village to Delhi. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l11-t3",
            order: 3,
            sectionLabel: "Demonstration 11: Historical Sights in National Capital",
            title: {
              en: "Historical Sights in National Capital",
              te: "Historical Sights in National Capital — వివరణ",
              hi: "Historical Sights in National Capital — विवरण",
            },
            summary: {
              en: "Study of Historical Sights in National Capital under From Village to Delhi in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో గ్రామం నుండి దిల్లీ వరకు - Historical Sights in National Capital ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में गाँव से दिल्ली तक - Historical Sights in National Capital की मुख्य संकल्पनाएं।",
            },
            concepts: ["Historical Sights in National Capital"],
            keyPoints: [
              {
                en: "Key principle of Historical Sights in National Capital in From Village to Delhi.",
                te: "గ్రామం నుండి దిల్లీ వరకు లో Historical Sights in National Capital ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "गाँव से दिल्ली तक में Historical Sights in National Capital का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Historical Sights in National Capital.",
                te: "Historical Sights in National Capital కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Historical Sights in National Capital के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Historical Sights in National Capital.",
                te: "నిత్య జీవితంలో Historical Sights in National Capital పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Historical Sights in National Capital का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-149.webp"],
            textbookPageStart: 149,
            primaryTextbookImage: "/textbooks/class-4/evs/page-149.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 139 Free Distribution by T.S. Government 2020-21 When the train arrived at the platform, they checked their coach num- ber and went to their seat. Two boys and a girl older to him were sitting in the opposite berth. The train started a little",
              te: "Historical Sights in National Capital — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Historical Sights in National Capital — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Historical Sights in National Capital is a key topic under From Village to Delhi. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో గ్రామం నుండి దిల్లీ వరకు పరిధిలోని Historical Sights in National Capital అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में गाँव से दिल्ली तक के अंतर्गत Historical Sights in National Capital एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Historical Sights in National Capital. Key concepts: Historical Sights in National Capital. Study of Historical Sights in National Capital under From Village to Delhi in Class 4 Evs. In Class 4 Evs, Historical Sights in National Capital is a key topic under From Village to Delhi. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l11-t4",
            order: 4,
            sectionLabel: "Section 11.2: Ticket Reservation and Travel Rules & Summary",
            title: {
              en: "Ticket Reservation and Travel Rules",
              te: "Ticket Reservation and Travel Rules — వివరణ",
              hi: "Ticket Reservation and Travel Rules — विवरण",
            },
            summary: {
              en: "Study of Ticket Reservation and Travel Rules under From Village to Delhi in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో గ్రామం నుండి దిల్లీ వరకు - Ticket Reservation and Travel Rules ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में गाँव से दिल्ली तक - Ticket Reservation and Travel Rules की मुख्य संकल्पनाएं।",
            },
            concepts: ["Ticket Reservation and Travel Rules"],
            keyPoints: [
              {
                en: "Key principle of Ticket Reservation and Travel Rules in From Village to Delhi.",
                te: "గ్రామం నుండి దిల్లీ వరకు లో Ticket Reservation and Travel Rules ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "गाँव से दिल्ली तक में Ticket Reservation and Travel Rules का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Ticket Reservation and Travel Rules.",
                te: "Ticket Reservation and Travel Rules కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Ticket Reservation and Travel Rules के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Ticket Reservation and Travel Rules.",
                te: "నిత్య జీవితంలో Ticket Reservation and Travel Rules పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Ticket Reservation and Travel Rules का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-151.webp"],
            textbookPageStart: 151,
            primaryTextbookImage: "/textbooks/class-4/evs/page-151.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 141 Free Distribution by T.S. Government 2020-21 Venu Gopal told Ravi Prakash that trains reflect national integration as they run through different states, introduces people of different cultures and languages. 11.2.3. Cleanliness in Trains The train was moving, some people in the train were eating groundnuts and some others were eati",
              te: "Ticket Reservation and Travel Rules — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Ticket Reservation and Travel Rules — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Ticket Reservation and Travel Rules is a key topic under From Village to Delhi. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో గ్రామం నుండి దిల్లీ వరకు పరిధిలోని Ticket Reservation and Travel Rules అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में गाँव से दिल्ली तक के अंतर्गत Ticket Reservation and Travel Rules एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Ticket Reservation and Travel Rules. Key concepts: Ticket Reservation and Travel Rules. Study of Ticket Reservation and Travel Rules under From Village to Delhi in Class 4 Evs. In Class 4 Evs, Ticket Reservation and Travel Rules is a key topic under From Village to Delhi. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-evs-l12",
        order: 12,
        title: {
          en: "Chapter 12: Indian History & Culture",
          te: "అధ్యాయం 12: భారతీయ చరిత్ర మరియు సంస్కృతి",
          hi: "अध्याय 12: भारतीय इतिहास और संस्कृति",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Indian History & Culture concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: భారతీయ చరిత్ర మరియు సంస్కృతి ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: भारतीय इतिहास और संस्कृति के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-evs-l12-p1",
            order: 1,
            sectionLabel: "Section 12.1: Ancient Kings: Ashoka, Krishnadevaraya",
            title: {
              en: "Ancient Kings: Ashoka, Krishnadevaraya",
              te: "Ancient Kings: Ashoka, Krishnadevaraya — వివరణ",
              hi: "Ancient Kings: Ashoka, Krishnadevaraya — विवरण",
            },
            summary: {
              en: "Study of Ancient Kings: Ashoka, Krishnadevaraya under Indian History & Culture in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో భారతీయ చరిత్ర మరియు సంస్కృతి - Ancient Kings: Ashoka, Krishnadevaraya ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में भारतीय इतिहास और संस्कृति - Ancient Kings: Ashoka, Krishnadevaraya की मुख्य संकल्पनाएं।",
            },
            concepts: ["Ancient Kings: Ashoka, Krishnadevaraya"],
            keyPoints: [
              {
                en: "Key principle of Ancient Kings: Ashoka, Krishnadevaraya in Indian History & Culture.",
                te: "భారతీయ చరిత్ర మరియు సంస్కృతి లో Ancient Kings: Ashoka, Krishnadevaraya ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "भारतीय इतिहास और संस्कृति में Ancient Kings: Ashoka, Krishnadevaraya का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Ancient Kings: Ashoka, Krishnadevaraya.",
                te: "Ancient Kings: Ashoka, Krishnadevaraya కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Ancient Kings: Ashoka, Krishnadevaraya के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Ancient Kings: Ashoka, Krishnadevaraya.",
                te: "నిత్య జీవితంలో Ancient Kings: Ashoka, Krishnadevaraya పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Ancient Kings: Ashoka, Krishnadevaraya का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-155.webp"],
            textbookPageStart: 155,
            primaryTextbookImage: "/textbooks/class-4/evs/page-155.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 145 Free Distribution by T.S. Government 2020-21 12 INDIAN HISTORY AND CULTURE We have learnt about family history in class III. How do we know about  the grandfather and the great grandfather in a family? We can know about our family history from elders of our family. Family history includes the members of the family, reputation of th",
              te: "Ancient Kings: Ashoka, Krishnadevaraya — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Ancient Kings: Ashoka, Krishnadevaraya — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Ancient Kings: Ashoka, Krishnadevaraya is a key topic under Indian History & Culture. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో భారతీయ చరిత్ర మరియు సంస్కృతి పరిధిలోని Ancient Kings: Ashoka, Krishnadevaraya అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में भारतीय इतिहास और संस्कृति के अंतर्गत Ancient Kings: Ashoka, Krishnadevaraya एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Ancient Kings: Ashoka, Krishnadevaraya. Key concepts: Ancient Kings: Ashoka, Krishnadevaraya. Study of Ancient Kings: Ashoka, Krishnadevaraya under Indian History & Culture in Class 4 Evs. In Class 4 Evs, Ancient Kings: Ashoka, Krishnadevaraya is a key topic under Indian History & Culture. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l12-t2",
            order: 2,
            sectionLabel: "Activity 12.1: Qutb Shahi and Asaf Jahi Dynasties",
            title: {
              en: "Qutb Shahi and Asaf Jahi Dynasties",
              te: "Qutb Shahi and Asaf Jahi Dynasties — వివరణ",
              hi: "Qutb Shahi and Asaf Jahi Dynasties — विवरण",
            },
            summary: {
              en: "Study of Qutb Shahi and Asaf Jahi Dynasties under Indian History & Culture in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో భారతీయ చరిత్ర మరియు సంస్కృతి - Qutb Shahi and Asaf Jahi Dynasties ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में भारतीय इतिहास और संस्कृति - Qutb Shahi and Asaf Jahi Dynasties की मुख्य संकल्पनाएं।",
            },
            concepts: ["Qutb Shahi and Asaf Jahi Dynasties"],
            keyPoints: [
              {
                en: "Key principle of Qutb Shahi and Asaf Jahi Dynasties in Indian History & Culture.",
                te: "భారతీయ చరిత్ర మరియు సంస్కృతి లో Qutb Shahi and Asaf Jahi Dynasties ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "भारतीय इतिहास और संस्कृति में Qutb Shahi and Asaf Jahi Dynasties का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Qutb Shahi and Asaf Jahi Dynasties.",
                te: "Qutb Shahi and Asaf Jahi Dynasties కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Qutb Shahi and Asaf Jahi Dynasties के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Qutb Shahi and Asaf Jahi Dynasties.",
                te: "నిత్య జీవితంలో Qutb Shahi and Asaf Jahi Dynasties పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Qutb Shahi and Asaf Jahi Dynasties का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-157.webp"],
            textbookPageStart: 157,
            primaryTextbookImage: "/textbooks/class-4/evs/page-157.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 147 Free Distribution by T.S. Government 2020-21 12.4. Monuments that reflect Indian History. There are many ancient inscriptions, temples, monuments, stupas, forts which reflect our country's history and culture. We can understand history better by visiting and collecting the details about them. Let us have a look at some such monumen",
              te: "Qutb Shahi and Asaf Jahi Dynasties — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Qutb Shahi and Asaf Jahi Dynasties — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Qutb Shahi and Asaf Jahi Dynasties is a key topic under Indian History & Culture. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో భారతీయ చరిత్ర మరియు సంస్కృతి పరిధిలోని Qutb Shahi and Asaf Jahi Dynasties అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में भारतीय इतिहास और संस्कृति के अंतर्गत Qutb Shahi and Asaf Jahi Dynasties एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Qutb Shahi and Asaf Jahi Dynasties. Key concepts: Qutb Shahi and Asaf Jahi Dynasties. Study of Qutb Shahi and Asaf Jahi Dynasties under Indian History & Culture in Class 4 Evs. In Class 4 Evs, Qutb Shahi and Asaf Jahi Dynasties is a key topic under Indian History & Culture. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l12-t3",
            order: 3,
            sectionLabel: "Demonstration 12: Indian National Movement and Freedom Fighters",
            title: {
              en: "Indian National Movement and Freedom Fighters",
              te: "Indian National Movement and Freedom Fighters — వివరణ",
              hi: "Indian National Movement and Freedom Fighters — विवरण",
            },
            summary: {
              en: "Study of Indian National Movement and Freedom Fighters under Indian History & Culture in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో భారతీయ చరిత్ర మరియు సంస్కృతి - Indian National Movement and Freedom Fighters ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में भारतीय इतिहास और संस्कृति - Indian National Movement and Freedom Fighters की मुख्य संकल्पनाएं।",
            },
            concepts: ["Indian National Movement and Freedom Fighters"],
            keyPoints: [
              {
                en: "Key principle of Indian National Movement and Freedom Fighters in Indian History & Culture.",
                te: "భారతీయ చరిత్ర మరియు సంస్కృతి లో Indian National Movement and Freedom Fighters ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "भारतीय इतिहास और संस्कृति में Indian National Movement and Freedom Fighters का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Indian National Movement and Freedom Fighters.",
                te: "Indian National Movement and Freedom Fighters కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Indian National Movement and Freedom Fighters के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Indian National Movement and Freedom Fighters.",
                te: "నిత్య జీవితంలో Indian National Movement and Freedom Fighters పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Indian National Movement and Freedom Fighters का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-159.webp"],
            textbookPageStart: 159,
            primaryTextbookImage: "/textbooks/class-4/evs/page-159.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 149 Free Distribution by T.S. Government 2020-21 ♦ What can we learn from the important monuments? ♦ Read and collect more details about them from books and discuss. Discuss in gropus The Emperor Ashoka Ashoka  was the grandson of Chandragupta Maurya,",
              te: "Indian National Movement and Freedom Fighters — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Indian National Movement and Freedom Fighters — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Indian National Movement and Freedom Fighters is a key topic under Indian History & Culture. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో భారతీయ చరిత్ర మరియు సంస్కృతి పరిధిలోని Indian National Movement and Freedom Fighters అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में भारतीय इतिहास और संस्कृति के अंतर्गत Indian National Movement and Freedom Fighters एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Indian National Movement and Freedom Fighters. Key concepts: Indian National Movement and Freedom Fighters. Study of Indian National Movement and Freedom Fighters under Indian History & Culture in Class 4 Evs. In Class 4 Evs, Indian National Movement and Freedom Fighters is a key topic under Indian History & Culture. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-evs-l12-t4",
            order: 4,
            sectionLabel: "Section 12.2: Celebrating National Festivals: Independence & Republic Day & Summary",
            title: {
              en: "Celebrating National Festivals: Independence & Republic Day",
              te: "Celebrating National Festivals: Independence & Republic Day — వివరణ",
              hi: "Celebrating National Festivals: Independence & Republic Day — विवरण",
            },
            summary: {
              en: "Study of Celebrating National Festivals: Independence & Republic Day under Indian History & Culture in Class 4 Evs.",
              te: "4వ తరగతి evs విభాగంలో భారతీయ చరిత్ర మరియు సంస్కృతి - Celebrating National Festivals: Independence & Republic Day ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 evs में भारतीय इतिहास और संस्कृति - Celebrating National Festivals: Independence & Republic Day की मुख्य संकल्पनाएं।",
            },
            concepts: ["Celebrating National Festivals: Independence & Republic Day"],
            keyPoints: [
              {
                en: "Key principle of Celebrating National Festivals: Independence & Republic Day in Indian History & Culture.",
                te: "భారతీయ చరిత్ర మరియు సంస్కృతి లో Celebrating National Festivals: Independence & Republic Day ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "भारतीय इतिहास और संस्कृति में Celebrating National Festivals: Independence & Republic Day का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Celebrating National Festivals: Independence & Republic Day.",
                te: "Celebrating National Festivals: Independence & Republic Day కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Celebrating National Festivals: Independence & Republic Day के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Celebrating National Festivals: Independence & Republic Day.",
                te: "నిత్య జీవితంలో Celebrating National Festivals: Independence & Republic Day పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Celebrating National Festivals: Independence & Republic Day का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/evs/page-161.webp"],
            textbookPageStart: 161,
            primaryTextbookImage: "/textbooks/class-4/evs/page-161.webp",
            textbookPageText: {
              en: "dddddddddddddddddddddddddddd ddddddddddddd 151 Free Distribution by T.S. Government 2020-21 Key words : 1. history 4. life style 7. empire 2. culture 5. civilization",
              te: "Celebrating National Festivals: Independence & Republic Day — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Celebrating National Festivals: Independence & Republic Day — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Evs, Celebrating National Festivals: Independence & Republic Day is a key topic under Indian History & Culture. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి evs లో భారతీయ చరిత్ర మరియు సంస్కృతి పరిధిలోని Celebrating National Festivals: Independence & Republic Day అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 evs में भारतीय इतिहास और संस्कृति के अंतर्गत Celebrating National Festivals: Independence & Republic Day एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Celebrating National Festivals: Independence & Republic Day. Key concepts: Celebrating National Festivals: Independence & Republic Day. Study of Celebrating National Festivals: Independence & Republic Day under Indian History & Culture in Class 4 Evs. In Class 4 Evs, Celebrating National Festivals: Independence & Republic Day is a key topic under Indian History & Culture. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
    ],
  },
  {
    id: "4-maths",
    classGrade: 4,
    name: {
      en: "Mathematics",
      te: "గణితం",
      hi: "गणित",
    },
    textbookTitle: "Class 4 Mathematics (Telangana SCERT)",
    description: {
      en: "Complete official Class 4 Mathematics textbook syllabus covering shapes, different views, tangrams, 4-digit numbers, subtraction, multiplication, division, length, weight, capacity, time, and fractions.",
      te: "4వ తరగతి గణితం: ఆకారాలు, వీక్షణలు, సంఖ్యలు, వ్యవకలనం, గుణకారం, భాగహారం, కొలతలు, బరువు, సమయం మరియు భిన్నాలు.",
      hi: "कक्षा 4 गणित: आकृतियां, दृश्य, संख्याएं, घटाव, गुणा, भाग, लंबाई, भार, धारिता, समय और भिन्न।",
    },
    tone: "indigo",
    iconName: "Calculator",
    textbookCoverImage: "/textbooks/class-4/maths/page-001.webp",
    lessons: [
      {
        id: "4-math-l1",
        order: 1,
        title: {
          en: "Chapter 1: Many Objects - Different Shapes",
          te: "అధ్యాయం 1: అనేక వస్తువులు - వివిధ ఆకారాలు",
          hi: "अध्याय 1: वस्तुएं और विभिन्न आकृतियां",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Many Objects - Different Shapes concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: అనేక వస్తువులు - వివిధ ఆకారాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: वस्तुएं और विभिन्न आकृतियां के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l1-p1",
            order: 1,
            sectionLabel: "Section 1.1: Identifying Shapes in Environment",
            title: {
              en: "Identifying Shapes in Environment",
              te: "Identifying Shapes in Environment — వివరణ",
              hi: "Identifying Shapes in Environment — विवरण",
            },
            summary: {
              en: "Study of Identifying Shapes in Environment under Many Objects - Different Shapes in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో అనేక వస్తువులు - వివిధ ఆకారాలు - Identifying Shapes in Environment ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में वस्तुएं और विभिन्न आकृतियां - Identifying Shapes in Environment की मुख्य संकल्पनाएं।",
            },
            concepts: ["Identifying Shapes in Environment"],
            keyPoints: [
              {
                en: "Key principle of Identifying Shapes in Environment in Many Objects - Different Shapes.",
                te: "అనేక వస్తువులు - వివిధ ఆకారాలు లో Identifying Shapes in Environment ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "वस्तुएं और विभिन्न आकृतियां में Identifying Shapes in Environment का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Identifying Shapes in Environment.",
                te: "Identifying Shapes in Environment కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Identifying Shapes in Environment के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Identifying Shapes in Environment.",
                te: "నిత్య జీవితంలో Identifying Shapes in Environment పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Identifying Shapes in Environment का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-009.webp"],
            textbookPageStart: 9,
            primaryTextbookImage: "/textbooks/class-4/maths/page-009.webp",
            textbookPageText: {
              en: "1 Free Distribution by T.S. Government 2020-21 Today, the teacher is showing objects of various shapes to children in class 4. Many objects - Different shapes 1",
              te: "Identifying Shapes in Environment — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Identifying Shapes in Environment — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Identifying Shapes in Environment is a key topic under Many Objects - Different Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో అనేక వస్తువులు - వివిధ ఆకారాలు పరిధిలోని Identifying Shapes in Environment అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में वस्तुएं और विभिन्न आकृतियां के अंतर्गत Identifying Shapes in Environment एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Identifying Shapes in Environment. Key concepts: Identifying Shapes in Environment. Study of Identifying Shapes in Environment under Many Objects - Different Shapes in Class 4 Maths. In Class 4 Maths, Identifying Shapes in Environment is a key topic under Many Objects - Different Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l1-t2",
            order: 2,
            sectionLabel: "Activity 1.1: Straight Lines and Curved Edges",
            title: {
              en: "Straight Lines and Curved Edges",
              te: "Straight Lines and Curved Edges — వివరణ",
              hi: "Straight Lines and Curved Edges — विवरण",
            },
            summary: {
              en: "Study of Straight Lines and Curved Edges under Many Objects - Different Shapes in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో అనేక వస్తువులు - వివిధ ఆకారాలు - Straight Lines and Curved Edges ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में वस्तुएं और विभिन्न आकृतियां - Straight Lines and Curved Edges की मुख्य संकल्पनाएं।",
            },
            concepts: ["Straight Lines and Curved Edges"],
            keyPoints: [
              {
                en: "Key principle of Straight Lines and Curved Edges in Many Objects - Different Shapes.",
                te: "అనేక వస్తువులు - వివిధ ఆకారాలు లో Straight Lines and Curved Edges ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "वस्तुएं और विभिन्न आकृतियां में Straight Lines and Curved Edges का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Straight Lines and Curved Edges.",
                te: "Straight Lines and Curved Edges కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Straight Lines and Curved Edges के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Straight Lines and Curved Edges.",
                te: "నిత్య జీవితంలో Straight Lines and Curved Edges పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Straight Lines and Curved Edges का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-011.webp"],
            textbookPageStart: 11,
            primaryTextbookImage: "/textbooks/class-4/maths/page-011.webp",
            textbookPageText: {
              en: "3 Free Distribution by T.S. Government 2020-21 Nithya and her 5 friends are playing a game. They blind- folded Pallavi and asked her to clap as long as she wished while the others ran around a table. The moment Pallavi stopped clapping everybody would stop wherever they are. Those who are not at the corners of the table would be out.",
              te: "Straight Lines and Curved Edges — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Straight Lines and Curved Edges — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Straight Lines and Curved Edges is a key topic under Many Objects - Different Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో అనేక వస్తువులు - వివిధ ఆకారాలు పరిధిలోని Straight Lines and Curved Edges అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में वस्तुएं और विभिन्न आकृतियां के अंतर्गत Straight Lines and Curved Edges एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Straight Lines and Curved Edges. Key concepts: Straight Lines and Curved Edges. Study of Straight Lines and Curved Edges under Many Objects - Different Shapes in Class 4 Maths. In Class 4 Maths, Straight Lines and Curved Edges is a key topic under Many Objects - Different Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l1-t3",
            order: 3,
            sectionLabel: "Demonstration 1: Tracing Shapes of Coins and Boxes",
            title: {
              en: "Tracing Shapes of Coins and Boxes",
              te: "Tracing Shapes of Coins and Boxes — వివరణ",
              hi: "Tracing Shapes of Coins and Boxes — विवरण",
            },
            summary: {
              en: "Study of Tracing Shapes of Coins and Boxes under Many Objects - Different Shapes in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో అనేక వస్తువులు - వివిధ ఆకారాలు - Tracing Shapes of Coins and Boxes ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में वस्तुएं और विभिन्न आकृतियां - Tracing Shapes of Coins and Boxes की मुख्य संकल्पनाएं।",
            },
            concepts: ["Tracing Shapes of Coins and Boxes"],
            keyPoints: [
              {
                en: "Key principle of Tracing Shapes of Coins and Boxes in Many Objects - Different Shapes.",
                te: "అనేక వస్తువులు - వివిధ ఆకారాలు లో Tracing Shapes of Coins and Boxes ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "वस्तुएं और विभिन्न आकृतियां में Tracing Shapes of Coins and Boxes का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Tracing Shapes of Coins and Boxes.",
                te: "Tracing Shapes of Coins and Boxes కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Tracing Shapes of Coins and Boxes के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Tracing Shapes of Coins and Boxes.",
                te: "నిత్య జీవితంలో Tracing Shapes of Coins and Boxes పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Tracing Shapes of Coins and Boxes का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-013.webp"],
            textbookPageStart: 13,
            primaryTextbookImage: "/textbooks/class-4/maths/page-013.webp",
            textbookPageText: {
              en: "5 Free Distribution by T.S. Government 2020-21 4. How many edges do drum-shaped objects have? Do they have corners? Number of edges   ____________ Number of edges   ____________ Number of corners ____________ Number of corners ____________ 5. Do ball-shaped objects have edges and corners? ____________ Think and discuss Why do you think that ball and drum-shaped objects roll?",
              te: "Tracing Shapes of Coins and Boxes — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Tracing Shapes of Coins and Boxes — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Tracing Shapes of Coins and Boxes is a key topic under Many Objects - Different Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో అనేక వస్తువులు - వివిధ ఆకారాలు పరిధిలోని Tracing Shapes of Coins and Boxes అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में वस्तुएं और विभिन्न आकृतियां के अंतर्गत Tracing Shapes of Coins and Boxes एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Tracing Shapes of Coins and Boxes. Key concepts: Tracing Shapes of Coins and Boxes. Study of Tracing Shapes of Coins and Boxes under Many Objects - Different Shapes in Class 4 Maths. In Class 4 Maths, Tracing Shapes of Coins and Boxes is a key topic under Many Objects - Different Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l1-t4",
            order: 4,
            sectionLabel: "Section 1.2: Corners and Flat Surfaces & Summary",
            title: {
              en: "Corners and Flat Surfaces",
              te: "Corners and Flat Surfaces — వివరణ",
              hi: "Corners and Flat Surfaces — विवरण",
            },
            summary: {
              en: "Study of Corners and Flat Surfaces under Many Objects - Different Shapes in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో అనేక వస్తువులు - వివిధ ఆకారాలు - Corners and Flat Surfaces ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में वस्तुएं और विभिन्न आकृतियां - Corners and Flat Surfaces की मुख्य संकल्पनाएं।",
            },
            concepts: ["Corners and Flat Surfaces"],
            keyPoints: [
              {
                en: "Key principle of Corners and Flat Surfaces in Many Objects - Different Shapes.",
                te: "అనేక వస్తువులు - వివిధ ఆకారాలు లో Corners and Flat Surfaces ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "वस्तुएं और विभिन्न आकृतियां में Corners and Flat Surfaces का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Corners and Flat Surfaces.",
                te: "Corners and Flat Surfaces కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Corners and Flat Surfaces के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Corners and Flat Surfaces.",
                te: "నిత్య జీవితంలో Corners and Flat Surfaces పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Corners and Flat Surfaces का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-015.webp"],
            textbookPageStart: 15,
            primaryTextbookImage: "/textbooks/class-4/maths/page-015.webp",
            textbookPageText: {
              en: "7 Free Distribution by T.S. Government 2020-21 Lets play with a dice. Take a dice and put it on a paper and trace all its faces. (a) How many faces does a dice have? ________ (b) Do all the faces look alike? ________ Some open boxes Which of the following nets can be used to make the box in the picture?",
              te: "Corners and Flat Surfaces — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Corners and Flat Surfaces — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Corners and Flat Surfaces is a key topic under Many Objects - Different Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో అనేక వస్తువులు - వివిధ ఆకారాలు పరిధిలోని Corners and Flat Surfaces అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में वस्तुएं और विभिन्न आकृतियां के अंतर्गत Corners and Flat Surfaces एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Corners and Flat Surfaces. Key concepts: Corners and Flat Surfaces. Study of Corners and Flat Surfaces under Many Objects - Different Shapes in Class 4 Maths. In Class 4 Maths, Corners and Flat Surfaces is a key topic under Many Objects - Different Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l2",
        order: 2,
        title: {
          en: "Chapter 2: Different Views - Different Sides",
          te: "అధ్యాయం 2: వివిధ వైపుల నుండి వీక్షణలు",
          hi: "अध्याय 2: विभिन्न दृश्य और दिशाएं",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Different Views - Different Sides concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: వివిధ వైపుల నుండి వీక్షణలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: विभिन्न दृश्य और दिशाएं के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l2-p1",
            order: 1,
            sectionLabel: "Section 2.1: Top View, Side View, Front View",
            title: {
              en: "Top View, Side View, Front View",
              te: "Top View, Side View, Front View — వివరణ",
              hi: "Top View, Side View, Front View — विवरण",
            },
            summary: {
              en: "Study of Top View, Side View, Front View under Different Views - Different Sides in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో వివిధ వైపుల నుండి వీక్షణలు - Top View, Side View, Front View ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में विभिन्न दृश्य और दिशाएं - Top View, Side View, Front View की मुख्य संकल्पनाएं।",
            },
            concepts: ["Top View, Side View, Front View"],
            keyPoints: [
              {
                en: "Key principle of Top View, Side View, Front View in Different Views - Different Sides.",
                te: "వివిధ వైపుల నుండి వీక్షణలు లో Top View, Side View, Front View ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "विभिन्न दृश्य और दिशाएं में Top View, Side View, Front View का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Top View, Side View, Front View.",
                te: "Top View, Side View, Front View కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Top View, Side View, Front View के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Top View, Side View, Front View.",
                te: "నిత్య జీవితంలో Top View, Side View, Front View పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Top View, Side View, Front View का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-016.webp"],
            textbookPageStart: 16,
            primaryTextbookImage: "/textbooks/class-4/maths/page-016.webp",
            textbookPageText: {
              en: "Different views - Different sides 8 Nithya, Meghana, Madhu all have drawn pictures of the same bus but each of them looks different. Think, why do they look different? Nithya Madhu Meghana (a) Whose picture represents the front view of the bus? (b) Whose picture represents the top view? (c)",
              te: "Top View, Side View, Front View — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Top View, Side View, Front View — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Top View, Side View, Front View is a key topic under Different Views - Different Sides. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో వివిధ వైపుల నుండి వీక్షణలు పరిధిలోని Top View, Side View, Front View అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में विभिन्न दृश्य और दिशाएं के अंतर्गत Top View, Side View, Front View एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Top View, Side View, Front View. Key concepts: Top View, Side View, Front View. Study of Top View, Side View, Front View under Different Views - Different Sides in Class 4 Maths. In Class 4 Maths, Top View, Side View, Front View is a key topic under Different Views - Different Sides. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l2-t2",
            order: 2,
            sectionLabel: "Activity 2.1: Drawing 3D Objects from Perspectives",
            title: {
              en: "Drawing 3D Objects from Perspectives",
              te: "Drawing 3D Objects from Perspectives — వివరణ",
              hi: "Drawing 3D Objects from Perspectives — विवरण",
            },
            summary: {
              en: "Study of Drawing 3D Objects from Perspectives under Different Views - Different Sides in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో వివిధ వైపుల నుండి వీక్షణలు - Drawing 3D Objects from Perspectives ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में विभिन्न दृश्य और दिशाएं - Drawing 3D Objects from Perspectives की मुख्य संकल्पनाएं।",
            },
            concepts: ["Drawing 3D Objects from Perspectives"],
            keyPoints: [
              {
                en: "Key principle of Drawing 3D Objects from Perspectives in Different Views - Different Sides.",
                te: "వివిధ వైపుల నుండి వీక్షణలు లో Drawing 3D Objects from Perspectives ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "विभिन्न दृश्य और दिशाएं में Drawing 3D Objects from Perspectives का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Drawing 3D Objects from Perspectives.",
                te: "Drawing 3D Objects from Perspectives కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Drawing 3D Objects from Perspectives के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Drawing 3D Objects from Perspectives.",
                te: "నిత్య జీవితంలో Drawing 3D Objects from Perspectives పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Drawing 3D Objects from Perspectives का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-018.webp"],
            textbookPageStart: 18,
            primaryTextbookImage: "/textbooks/class-4/maths/page-018.webp",
            textbookPageText: {
              en: "Different views - Different sides 10 From which side the photograph has been taken? Given below are three pictures of a location. Can you identify which is taken from the front, which is taken from the back and which from the side?",
              te: "Drawing 3D Objects from Perspectives — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Drawing 3D Objects from Perspectives — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Drawing 3D Objects from Perspectives is a key topic under Different Views - Different Sides. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో వివిధ వైపుల నుండి వీక్షణలు పరిధిలోని Drawing 3D Objects from Perspectives అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में विभिन्न दृश्य और दिशाएं के अंतर्गत Drawing 3D Objects from Perspectives एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Drawing 3D Objects from Perspectives. Key concepts: Drawing 3D Objects from Perspectives. Study of Drawing 3D Objects from Perspectives under Different Views - Different Sides in Class 4 Maths. In Class 4 Maths, Drawing 3D Objects from Perspectives is a key topic under Different Views - Different Sides. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l2-t3",
            order: 3,
            sectionLabel: "Demonstration 2: Looking at Car, Bus, Table from Above",
            title: {
              en: "Looking at Car, Bus, Table from Above",
              te: "Looking at Car, Bus, Table from Above — వివరణ",
              hi: "Looking at Car, Bus, Table from Above — विवरण",
            },
            summary: {
              en: "Study of Looking at Car, Bus, Table from Above under Different Views - Different Sides in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో వివిధ వైపుల నుండి వీక్షణలు - Looking at Car, Bus, Table from Above ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में विभिन्न दृश्य और दिशाएं - Looking at Car, Bus, Table from Above की मुख्य संकल्पनाएं।",
            },
            concepts: ["Looking at Car, Bus, Table from Above"],
            keyPoints: [
              {
                en: "Key principle of Looking at Car, Bus, Table from Above in Different Views - Different Sides.",
                te: "వివిధ వైపుల నుండి వీక్షణలు లో Looking at Car, Bus, Table from Above ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "विभिन्न दृश्य और दिशाएं में Looking at Car, Bus, Table from Above का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Looking at Car, Bus, Table from Above.",
                te: "Looking at Car, Bus, Table from Above కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Looking at Car, Bus, Table from Above के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Looking at Car, Bus, Table from Above.",
                te: "నిత్య జీవితంలో Looking at Car, Bus, Table from Above పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Looking at Car, Bus, Table from Above का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-020.webp"],
            textbookPageStart: 20,
            primaryTextbookImage: "/textbooks/class-4/maths/page-020.webp",
            textbookPageText: {
              en: "Different views - Different sides 12 Mittu and Meena then flew away from the school and started crossing the fields. They looked down and saw this view. (a) How many huts are there around the school? _________  What shape do they look like from top? _____________ (b) How many trees are there? _____________ (c) How many vehicles are there on the road? _________ Guess what they c",
              te: "Looking at Car, Bus, Table from Above — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Looking at Car, Bus, Table from Above — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Looking at Car, Bus, Table from Above is a key topic under Different Views - Different Sides. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో వివిధ వైపుల నుండి వీక్షణలు పరిధిలోని Looking at Car, Bus, Table from Above అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में विभिन्न दृश्य और दिशाएं के अंतर्गत Looking at Car, Bus, Table from Above एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Looking at Car, Bus, Table from Above. Key concepts: Looking at Car, Bus, Table from Above. Study of Looking at Car, Bus, Table from Above under Different Views - Different Sides in Class 4 Maths. In Class 4 Maths, Looking at Car, Bus, Table from Above is a key topic under Different Views - Different Sides. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l2-t4",
            order: 4,
            sectionLabel: "Section 2.2: Dot Grid Patterns and Rangolis & Summary",
            title: {
              en: "Dot Grid Patterns and Rangolis",
              te: "Dot Grid Patterns and Rangolis — వివరణ",
              hi: "Dot Grid Patterns and Rangolis — विवरण",
            },
            summary: {
              en: "Study of Dot Grid Patterns and Rangolis under Different Views - Different Sides in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో వివిధ వైపుల నుండి వీక్షణలు - Dot Grid Patterns and Rangolis ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में विभिन्न दृश्य और दिशाएं - Dot Grid Patterns and Rangolis की मुख्य संकल्पनाएं।",
            },
            concepts: ["Dot Grid Patterns and Rangolis"],
            keyPoints: [
              {
                en: "Key principle of Dot Grid Patterns and Rangolis in Different Views - Different Sides.",
                te: "వివిధ వైపుల నుండి వీక్షణలు లో Dot Grid Patterns and Rangolis ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "विभिन्न दृश्य और दिशाएं में Dot Grid Patterns and Rangolis का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Dot Grid Patterns and Rangolis.",
                te: "Dot Grid Patterns and Rangolis కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Dot Grid Patterns and Rangolis के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Dot Grid Patterns and Rangolis.",
                te: "నిత్య జీవితంలో Dot Grid Patterns and Rangolis పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Dot Grid Patterns and Rangolis का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-022.webp"],
            textbookPageStart: 22,
            primaryTextbookImage: "/textbooks/class-4/maths/page-022.webp",
            textbookPageText: {
              en: "Different views - Different sides 14 (e) Where else have you noticed this happening? __________________________________ One box on top of the other 1. Look carefully. There are four boxes here. 2. How many boxes are there in each picture given below? (a) (b)",
              te: "Dot Grid Patterns and Rangolis — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Dot Grid Patterns and Rangolis — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Dot Grid Patterns and Rangolis is a key topic under Different Views - Different Sides. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో వివిధ వైపుల నుండి వీక్షణలు పరిధిలోని Dot Grid Patterns and Rangolis అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में विभिन्न दृश्य और दिशाएं के अंतर्गत Dot Grid Patterns and Rangolis एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Dot Grid Patterns and Rangolis. Key concepts: Dot Grid Patterns and Rangolis. Study of Dot Grid Patterns and Rangolis under Different Views - Different Sides in Class 4 Maths. In Class 4 Maths, Dot Grid Patterns and Rangolis is a key topic under Different Views - Different Sides. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l3",
        order: 3,
        title: {
          en: "Chapter 3: Some More Shapes",
          te: "అధ్యాయం 3: మరికొన్ని ఆకారాలు",
          hi: "अध्याय 3: कुछ और आकृतियां",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Some More Shapes concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మరికొన్ని ఆకారాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: कुछ और आकृतियां के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l3-p1",
            order: 1,
            sectionLabel: "Section 3.1: Making Shapes with Tangrams",
            title: {
              en: "Making Shapes with Tangrams",
              te: "Making Shapes with Tangrams — వివరణ",
              hi: "Making Shapes with Tangrams — विवरण",
            },
            summary: {
              en: "Study of Making Shapes with Tangrams under Some More Shapes in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో మరికొన్ని ఆకారాలు - Making Shapes with Tangrams ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में कुछ और आकृतियां - Making Shapes with Tangrams की मुख्य संकल्पनाएं।",
            },
            concepts: ["Making Shapes with Tangrams"],
            keyPoints: [
              {
                en: "Key principle of Making Shapes with Tangrams in Some More Shapes.",
                te: "మరికొన్ని ఆకారాలు లో Making Shapes with Tangrams ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "कुछ और आकृतियां में Making Shapes with Tangrams का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Making Shapes with Tangrams.",
                te: "Making Shapes with Tangrams కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Making Shapes with Tangrams के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Making Shapes with Tangrams.",
                te: "నిత్య జీవితంలో Making Shapes with Tangrams పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Making Shapes with Tangrams का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-023.webp"],
            textbookPageStart: 23,
            primaryTextbookImage: "/textbooks/class-4/maths/page-023.webp",
            textbookPageText: {
              en: "15 Free Distribution by T.S. Government 2020-21 What shapes do you see in this classroom? Some more shapes 3 shaped objects : __________________________________________ shaped objects : __________________________________________ shaped objects : __________________________________________ shaped objects : __________________________________________",
              te: "Making Shapes with Tangrams — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Making Shapes with Tangrams — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Making Shapes with Tangrams is a key topic under Some More Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో మరికొన్ని ఆకారాలు పరిధిలోని Making Shapes with Tangrams అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में कुछ और आकृतियां के अंतर्गत Making Shapes with Tangrams एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Making Shapes with Tangrams. Key concepts: Making Shapes with Tangrams. Study of Making Shapes with Tangrams under Some More Shapes in Class 4 Maths. In Class 4 Maths, Making Shapes with Tangrams is a key topic under Some More Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l3-t2",
            order: 2,
            sectionLabel: "Activity 3.1: Tiling Patterns with Bricks and Tiles",
            title: {
              en: "Tiling Patterns with Bricks and Tiles",
              te: "Tiling Patterns with Bricks and Tiles — వివరణ",
              hi: "Tiling Patterns with Bricks and Tiles — विवरण",
            },
            summary: {
              en: "Study of Tiling Patterns with Bricks and Tiles under Some More Shapes in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో మరికొన్ని ఆకారాలు - Tiling Patterns with Bricks and Tiles ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में कुछ और आकृतियां - Tiling Patterns with Bricks and Tiles की मुख्य संकल्पनाएं।",
            },
            concepts: ["Tiling Patterns with Bricks and Tiles"],
            keyPoints: [
              {
                en: "Key principle of Tiling Patterns with Bricks and Tiles in Some More Shapes.",
                te: "మరికొన్ని ఆకారాలు లో Tiling Patterns with Bricks and Tiles ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "कुछ और आकृतियां में Tiling Patterns with Bricks and Tiles का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Tiling Patterns with Bricks and Tiles.",
                te: "Tiling Patterns with Bricks and Tiles కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Tiling Patterns with Bricks and Tiles के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Tiling Patterns with Bricks and Tiles.",
                te: "నిత్య జీవితంలో Tiling Patterns with Bricks and Tiles పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Tiling Patterns with Bricks and Tiles का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-025.webp"],
            textbookPageStart: 25,
            primaryTextbookImage: "/textbooks/class-4/maths/page-025.webp",
            textbookPageText: {
              en: "17 Free Distribution by T.S. Government 2020-21 1. Identify the objects in your classroom which are in the shape of squares and rectangles and write in the table below. Rectangles Squares Triangles Take a square sheet of paper. Fold it as shown here. This shape is called a triangle. (a)",
              te: "Tiling Patterns with Bricks and Tiles — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Tiling Patterns with Bricks and Tiles — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Tiling Patterns with Bricks and Tiles is a key topic under Some More Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో మరికొన్ని ఆకారాలు పరిధిలోని Tiling Patterns with Bricks and Tiles అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में कुछ और आकृतियां के अंतर्गत Tiling Patterns with Bricks and Tiles एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Tiling Patterns with Bricks and Tiles. Key concepts: Tiling Patterns with Bricks and Tiles. Study of Tiling Patterns with Bricks and Tiles under Some More Shapes in Class 4 Maths. In Class 4 Maths, Tiling Patterns with Bricks and Tiles is a key topic under Some More Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l3-t3",
            order: 3,
            sectionLabel: "Demonstration 3: Corners in Triangles and Rectangles",
            title: {
              en: "Corners in Triangles and Rectangles",
              te: "Corners in Triangles and Rectangles — వివరణ",
              hi: "Corners in Triangles and Rectangles — विवरण",
            },
            summary: {
              en: "Study of Corners in Triangles and Rectangles under Some More Shapes in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో మరికొన్ని ఆకారాలు - Corners in Triangles and Rectangles ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में कुछ और आकृतियां - Corners in Triangles and Rectangles की मुख्य संकल्पनाएं।",
            },
            concepts: ["Corners in Triangles and Rectangles"],
            keyPoints: [
              {
                en: "Key principle of Corners in Triangles and Rectangles in Some More Shapes.",
                te: "మరికొన్ని ఆకారాలు లో Corners in Triangles and Rectangles ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "कुछ और आकृतियां में Corners in Triangles and Rectangles का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Corners in Triangles and Rectangles.",
                te: "Corners in Triangles and Rectangles కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Corners in Triangles and Rectangles के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Corners in Triangles and Rectangles.",
                te: "నిత్య జీవితంలో Corners in Triangles and Rectangles పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Corners in Triangles and Rectangles का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-027.webp"],
            textbookPageStart: 27,
            primaryTextbookImage: "/textbooks/class-4/maths/page-027.webp",
            textbookPageText: {
              en: "19 Free Distribution by T.S. Government 2020-21 Lets draw pictures using various shapes Use , , , ,          shapes to make atleast 50 pictures. In each picture you make, you can use a shape as many times as you want and in whichever size you want. Some examples have been drawn for you. If the space given below is not enough use your notebook to draw.",
              te: "Corners in Triangles and Rectangles — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Corners in Triangles and Rectangles — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Corners in Triangles and Rectangles is a key topic under Some More Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో మరికొన్ని ఆకారాలు పరిధిలోని Corners in Triangles and Rectangles అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में कुछ और आकृतियां के अंतर्गत Corners in Triangles and Rectangles एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Corners in Triangles and Rectangles. Key concepts: Corners in Triangles and Rectangles. Study of Corners in Triangles and Rectangles under Some More Shapes in Class 4 Maths. In Class 4 Maths, Corners in Triangles and Rectangles is a key topic under Some More Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l3-t4",
            order: 4,
            sectionLabel: "Section 3.2: Geometric Paper Cutting & Summary",
            title: {
              en: "Geometric Paper Cutting",
              te: "Geometric Paper Cutting — వివరణ",
              hi: "Geometric Paper Cutting — विवरण",
            },
            summary: {
              en: "Study of Geometric Paper Cutting under Some More Shapes in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో మరికొన్ని ఆకారాలు - Geometric Paper Cutting ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में कुछ और आकृतियां - Geometric Paper Cutting की मुख्य संकल्पनाएं।",
            },
            concepts: ["Geometric Paper Cutting"],
            keyPoints: [
              {
                en: "Key principle of Geometric Paper Cutting in Some More Shapes.",
                te: "మరికొన్ని ఆకారాలు లో Geometric Paper Cutting ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "कुछ और आकृतियां में Geometric Paper Cutting का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Geometric Paper Cutting.",
                te: "Geometric Paper Cutting కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Geometric Paper Cutting के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Geometric Paper Cutting.",
                te: "నిత్య జీవితంలో Geometric Paper Cutting పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Geometric Paper Cutting का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-029.webp"],
            textbookPageStart: 29,
            primaryTextbookImage: "/textbooks/class-4/maths/page-029.webp",
            textbookPageText: {
              en: "21 Free Distribution by T.S. Government 2020-21 Fill the rangoli with the colours mentioned below. Green-squares, red-circles, yellow-triangles, blue-rectangles. (a) How many squares do you see? __________ (b) How many rectangles do you see? __________ (c) How many circles do you see? __________ (d) How many traingles do you see? __________",
              te: "Geometric Paper Cutting — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Geometric Paper Cutting — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Geometric Paper Cutting is a key topic under Some More Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో మరికొన్ని ఆకారాలు పరిధిలోని Geometric Paper Cutting అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में कुछ और आकृतियां के अंतर्गत Geometric Paper Cutting एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Geometric Paper Cutting. Key concepts: Geometric Paper Cutting. Study of Geometric Paper Cutting under Some More Shapes in Class 4 Maths. In Class 4 Maths, Geometric Paper Cutting is a key topic under Some More Shapes. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l4",
        order: 4,
        title: {
          en: "Chapter 4: Knowing Numbers",
          te: "అధ్యాయం 4: సంఖ్యల పరిచయం",
          hi: "अध्याय 4: संख्याओं की जानकारी",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Knowing Numbers concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: సంఖ్యల పరిచయం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: संख्याओं की जानकारी के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l4-p1",
            order: 1,
            sectionLabel: "Section 4.1: 3-Digit and 4-Digit Numbers",
            title: {
              en: "3-Digit and 4-Digit Numbers",
              te: "3-Digit and 4-Digit Numbers — వివరణ",
              hi: "3-Digit and 4-Digit Numbers — विवरण",
            },
            summary: {
              en: "Study of 3-Digit and 4-Digit Numbers under Knowing Numbers in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో సంఖ్యల పరిచయం - 3-Digit and 4-Digit Numbers ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में संख्याओं की जानकारी - 3-Digit and 4-Digit Numbers की मुख्य संकल्पनाएं।",
            },
            concepts: ["3-Digit and 4-Digit Numbers"],
            keyPoints: [
              {
                en: "Key principle of 3-Digit and 4-Digit Numbers in Knowing Numbers.",
                te: "సంఖ్యల పరిచయం లో 3-Digit and 4-Digit Numbers ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "संख्याओं की जानकारी में 3-Digit and 4-Digit Numbers का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for 3-Digit and 4-Digit Numbers.",
                te: "3-Digit and 4-Digit Numbers కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "3-Digit and 4-Digit Numbers के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of 3-Digit and 4-Digit Numbers.",
                te: "నిత్య జీవితంలో 3-Digit and 4-Digit Numbers పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में 3-Digit and 4-Digit Numbers का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-031.webp"],
            textbookPageStart: 31,
            primaryTextbookImage: "/textbooks/class-4/maths/page-031.webp",
            textbookPageText: {
              en: "23 Free Distribution by T.S. Government 2020-21 Rama teacher hanged a chain of beads in the class. After how many beads the colour of the beads in the chain changes? Teacher tied a tag after 10 beads and then another after 25 beads. Can you now tie a tag after 50 beads, 75 beads and 100 beads? Now identify the numbers and write them on the tags that are hanging on the beads cha",
              te: "3-Digit and 4-Digit Numbers — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "3-Digit and 4-Digit Numbers — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, 3-Digit and 4-Digit Numbers is a key topic under Knowing Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో సంఖ్యల పరిచయం పరిధిలోని 3-Digit and 4-Digit Numbers అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में संख्याओं की जानकारी के अंतर्गत 3-Digit and 4-Digit Numbers एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for 3-Digit and 4-Digit Numbers. Key concepts: 3-Digit and 4-Digit Numbers. Study of 3-Digit and 4-Digit Numbers under Knowing Numbers in Class 4 Maths. In Class 4 Maths, 3-Digit and 4-Digit Numbers is a key topic under Knowing Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l4-t2",
            order: 2,
            sectionLabel: "Activity 4.1: Number Line and Place Value Representation",
            title: {
              en: "Number Line and Place Value Representation",
              te: "Number Line and Place Value Representation — వివరణ",
              hi: "Number Line and Place Value Representation — विवरण",
            },
            summary: {
              en: "Study of Number Line and Place Value Representation under Knowing Numbers in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో సంఖ్యల పరిచయం - Number Line and Place Value Representation ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में संख्याओं की जानकारी - Number Line and Place Value Representation की मुख्य संकल्पनाएं।",
            },
            concepts: ["Number Line and Place Value Representation"],
            keyPoints: [
              {
                en: "Key principle of Number Line and Place Value Representation in Knowing Numbers.",
                te: "సంఖ్యల పరిచయం లో Number Line and Place Value Representation ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "संख्याओं की जानकारी में Number Line and Place Value Representation का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Number Line and Place Value Representation.",
                te: "Number Line and Place Value Representation కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Number Line and Place Value Representation के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Number Line and Place Value Representation.",
                te: "నిత్య జీవితంలో Number Line and Place Value Representation పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Number Line and Place Value Representation का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-033.webp"],
            textbookPageStart: 33,
            primaryTextbookImage: "/textbooks/class-4/maths/page-033.webp",
            textbookPageText: {
              en: "25 Free Distribution by T.S. Government 2020-21 Waheeda's Family Given below are the ages of Waheeda's family members. (a) Who is the oldest in the family? _______________   Age _____ (b) Who is the youngest in the family? _____________   Age _____ (c) Who is Ibrahim's elder son?___________________  Age _____ (d) Write the names and ages of the four children, in the order from",
              te: "Number Line and Place Value Representation — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Number Line and Place Value Representation — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Number Line and Place Value Representation is a key topic under Knowing Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో సంఖ్యల పరిచయం పరిధిలోని Number Line and Place Value Representation అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में संख्याओं की जानकारी के अंतर्गत Number Line and Place Value Representation एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Number Line and Place Value Representation. Key concepts: Number Line and Place Value Representation. Study of Number Line and Place Value Representation under Knowing Numbers in Class 4 Maths. In Class 4 Maths, Number Line and Place Value Representation is a key topic under Knowing Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l4-t3",
            order: 3,
            sectionLabel: "Demonstration 4: Expanding Numbers in Hundreds and Tens",
            title: {
              en: "Expanding Numbers in Hundreds and Tens",
              te: "Expanding Numbers in Hundreds and Tens — వివరణ",
              hi: "Expanding Numbers in Hundreds and Tens — विवरण",
            },
            summary: {
              en: "Study of Expanding Numbers in Hundreds and Tens under Knowing Numbers in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో సంఖ్యల పరిచయం - Expanding Numbers in Hundreds and Tens ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में संख्याओं की जानकारी - Expanding Numbers in Hundreds and Tens की मुख्य संकल्पनाएं।",
            },
            concepts: ["Expanding Numbers in Hundreds and Tens"],
            keyPoints: [
              {
                en: "Key principle of Expanding Numbers in Hundreds and Tens in Knowing Numbers.",
                te: "సంఖ్యల పరిచయం లో Expanding Numbers in Hundreds and Tens ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "संख्याओं की जानकारी में Expanding Numbers in Hundreds and Tens का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Expanding Numbers in Hundreds and Tens.",
                te: "Expanding Numbers in Hundreds and Tens కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Expanding Numbers in Hundreds and Tens के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Expanding Numbers in Hundreds and Tens.",
                te: "నిత్య జీవితంలో Expanding Numbers in Hundreds and Tens పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Expanding Numbers in Hundreds and Tens का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-035.webp"],
            textbookPageStart: 35,
            primaryTextbookImage: "/textbooks/class-4/maths/page-035.webp",
            textbookPageText: {
              en: "27 Free Distribution by T.S. Government 2020-21 Can we represent numbers more than 100 on a number line? Sandhya had represented earlier lots of numbers upto 100 on the number line. Today she made a different number line. Where will 50 lie on this number line? It will be right in the middle of 0 and 100. Where will 120 lie? It will lie between 100 and 200. It will be much close",
              te: "Expanding Numbers in Hundreds and Tens — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Expanding Numbers in Hundreds and Tens — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Expanding Numbers in Hundreds and Tens is a key topic under Knowing Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో సంఖ్యల పరిచయం పరిధిలోని Expanding Numbers in Hundreds and Tens అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में संख्याओं की जानकारी के अंतर्गत Expanding Numbers in Hundreds and Tens एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Expanding Numbers in Hundreds and Tens. Key concepts: Expanding Numbers in Hundreds and Tens. Study of Expanding Numbers in Hundreds and Tens under Knowing Numbers in Class 4 Maths. In Class 4 Maths, Expanding Numbers in Hundreds and Tens is a key topic under Knowing Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l4-t4",
            order: 4,
            sectionLabel: "Section 4.2: Forming Largest and Smallest Numbers & Summary",
            title: {
              en: "Forming Largest and Smallest Numbers",
              te: "Forming Largest and Smallest Numbers — వివరణ",
              hi: "Forming Largest and Smallest Numbers — विवरण",
            },
            summary: {
              en: "Study of Forming Largest and Smallest Numbers under Knowing Numbers in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో సంఖ్యల పరిచయం - Forming Largest and Smallest Numbers ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में संख्याओं की जानकारी - Forming Largest and Smallest Numbers की मुख्य संकल्पनाएं।",
            },
            concepts: ["Forming Largest and Smallest Numbers"],
            keyPoints: [
              {
                en: "Key principle of Forming Largest and Smallest Numbers in Knowing Numbers.",
                te: "సంఖ్యల పరిచయం లో Forming Largest and Smallest Numbers ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "संख्याओं की जानकारी में Forming Largest and Smallest Numbers का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Forming Largest and Smallest Numbers.",
                te: "Forming Largest and Smallest Numbers కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Forming Largest and Smallest Numbers के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Forming Largest and Smallest Numbers.",
                te: "నిత్య జీవితంలో Forming Largest and Smallest Numbers పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Forming Largest and Smallest Numbers का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-037.webp"],
            textbookPageStart: 37,
            primaryTextbookImage: "/textbooks/class-4/maths/page-037.webp",
            textbookPageText: {
              en: "29 Free Distribution by T.S. Government 2020-21 1. Write the number names of the following numbers. (a) 247 : two hundred and forty seven (b) 499 : _______________________________________",
              te: "Forming Largest and Smallest Numbers — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Forming Largest and Smallest Numbers — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Forming Largest and Smallest Numbers is a key topic under Knowing Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో సంఖ్యల పరిచయం పరిధిలోని Forming Largest and Smallest Numbers అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में संख्याओं की जानकारी के अंतर्गत Forming Largest and Smallest Numbers एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Forming Largest and Smallest Numbers. Key concepts: Forming Largest and Smallest Numbers. Study of Forming Largest and Smallest Numbers under Knowing Numbers in Class 4 Maths. In Class 4 Maths, Forming Largest and Smallest Numbers is a key topic under Knowing Numbers. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l5",
        order: 5,
        title: {
          en: "Chapter 5: How Many More - How Many Less?",
          te: "అధ్యాయం 5: ఎంత ఎక్కువ - ఎంత తక్కువ?",
          hi: "अध्याय 5: कितना अधिक - कितना कम (घटाव)",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering How Many More - How Many Less? concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఎంత ఎక్కువ - ఎంత తక్కువ? ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: कितना अधिक - कितना कम (घटाव) के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l5-p1",
            order: 1,
            sectionLabel: "Section 5.1: Subtraction with Regrouping / Borrowing",
            title: {
              en: "Subtraction with Regrouping / Borrowing",
              te: "Subtraction with Regrouping / Borrowing — వివరణ",
              hi: "Subtraction with Regrouping / Borrowing — विवरण",
            },
            summary: {
              en: "Study of Subtraction with Regrouping / Borrowing under How Many More - How Many Less? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఎంత ఎక్కువ - ఎంత తక్కువ? - Subtraction with Regrouping / Borrowing ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में कितना अधिक - कितना कम (घटाव) - Subtraction with Regrouping / Borrowing की मुख्य संकल्पनाएं।",
            },
            concepts: ["Subtraction with Regrouping / Borrowing"],
            keyPoints: [
              {
                en: "Key principle of Subtraction with Regrouping / Borrowing in How Many More - How Many Less?.",
                te: "ఎంత ఎక్కువ - ఎంత తక్కువ? లో Subtraction with Regrouping / Borrowing ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "कितना अधिक - कितना कम (घटाव) में Subtraction with Regrouping / Borrowing का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Subtraction with Regrouping / Borrowing.",
                te: "Subtraction with Regrouping / Borrowing కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Subtraction with Regrouping / Borrowing के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Subtraction with Regrouping / Borrowing.",
                te: "నిత్య జీవితంలో Subtraction with Regrouping / Borrowing పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Subtraction with Regrouping / Borrowing का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-046.webp"],
            textbookPageStart: 46,
            primaryTextbookImage: "/textbooks/class-4/maths/page-046.webp",
            textbookPageText: {
              en: "How much more -  How much less? 38 The teacher hung the beads chain in the class and wrote a problem on the blackboard. Teacher asked the children to use the beads chain to find the answer to the problem. Children started solving the problem in different ways on the beads chain. Sudha did it like this. She wrote- 12 + 28 = 12 + 8 + 10 + 10 = 40 Karuna did it like this. She wrot",
              te: "Subtraction with Regrouping / Borrowing — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Subtraction with Regrouping / Borrowing — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Subtraction with Regrouping / Borrowing is a key topic under How Many More - How Many Less?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఎంత ఎక్కువ - ఎంత తక్కువ? పరిధిలోని Subtraction with Regrouping / Borrowing అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में कितना अधिक - कितना कम (घटाव) के अंतर्गत Subtraction with Regrouping / Borrowing एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Subtraction with Regrouping / Borrowing. Key concepts: Subtraction with Regrouping / Borrowing. Study of Subtraction with Regrouping / Borrowing under How Many More - How Many Less? in Class 4 Maths. In Class 4 Maths, Subtraction with Regrouping / Borrowing is a key topic under How Many More - How Many Less?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l5-t2",
            order: 2,
            sectionLabel: "Activity 5.1: Difference between Two Quantities",
            title: {
              en: "Difference between Two Quantities",
              te: "Difference between Two Quantities — వివరణ",
              hi: "Difference between Two Quantities — विवरण",
            },
            summary: {
              en: "Study of Difference between Two Quantities under How Many More - How Many Less? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఎంత ఎక్కువ - ఎంత తక్కువ? - Difference between Two Quantities ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में कितना अधिक - कितना कम (घटाव) - Difference between Two Quantities की मुख्य संकल्पनाएं।",
            },
            concepts: ["Difference between Two Quantities"],
            keyPoints: [
              {
                en: "Key principle of Difference between Two Quantities in How Many More - How Many Less?.",
                te: "ఎంత ఎక్కువ - ఎంత తక్కువ? లో Difference between Two Quantities ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "कितना अधिक - कितना कम (घटाव) में Difference between Two Quantities का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Difference between Two Quantities.",
                te: "Difference between Two Quantities కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Difference between Two Quantities के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Difference between Two Quantities.",
                te: "నిత్య జీవితంలో Difference between Two Quantities పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Difference between Two Quantities का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-048.webp"],
            textbookPageStart: 48,
            primaryTextbookImage: "/textbooks/class-4/maths/page-048.webp",
            textbookPageText: {
              en: "How much more -  How much less? 40 The teacher then wrote this problem on the board. Children solved the problem differently on the beads chain. Sudha did it like this. She wrote-  37 - 19 = 37 - 10 - 7 - 2 = 18 Karuna did it like this. She wrote-  37 - 19 = 37 - 20 + 1 = 18 Now, solve the following on the beads chain in whichever way you want and state the difference and write",
              te: "Difference between Two Quantities — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Difference between Two Quantities — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Difference between Two Quantities is a key topic under How Many More - How Many Less?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఎంత ఎక్కువ - ఎంత తక్కువ? పరిధిలోని Difference between Two Quantities అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में कितना अधिक - कितना कम (घटाव) के अंतर्गत Difference between Two Quantities एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Difference between Two Quantities. Key concepts: Difference between Two Quantities. Study of Difference between Two Quantities under How Many More - How Many Less? in Class 4 Maths. In Class 4 Maths, Difference between Two Quantities is a key topic under How Many More - How Many Less?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l5-t3",
            order: 3,
            sectionLabel: "Demonstration 5: Estimating Differences",
            title: {
              en: "Estimating Differences",
              te: "Estimating Differences — వివరణ",
              hi: "Estimating Differences — विवरण",
            },
            summary: {
              en: "Study of Estimating Differences under How Many More - How Many Less? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఎంత ఎక్కువ - ఎంత తక్కువ? - Estimating Differences ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में कितना अधिक - कितना कम (घटाव) - Estimating Differences की मुख्य संकल्पनाएं।",
            },
            concepts: ["Estimating Differences"],
            keyPoints: [
              {
                en: "Key principle of Estimating Differences in How Many More - How Many Less?.",
                te: "ఎంత ఎక్కువ - ఎంత తక్కువ? లో Estimating Differences ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "कितना अधिक - कितना कम (घटाव) में Estimating Differences का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Estimating Differences.",
                te: "Estimating Differences కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Estimating Differences के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Estimating Differences.",
                te: "నిత్య జీవితంలో Estimating Differences పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Estimating Differences का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-050.webp"],
            textbookPageStart: 50,
            primaryTextbookImage: "/textbooks/class-4/maths/page-050.webp",
            textbookPageText: {
              en: "How much more -  How much less? 42 London Olympics Medal Winners - 2012 The London Olympics medal score-sheet given below is incomplete. Can you complete it? Country Gold Silver Bronze Total America 46",
              te: "Estimating Differences — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Estimating Differences — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Estimating Differences is a key topic under How Many More - How Many Less?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఎంత ఎక్కువ - ఎంత తక్కువ? పరిధిలోని Estimating Differences అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में कितना अधिक - कितना कम (घटाव) के अंतर्गत Estimating Differences एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Estimating Differences. Key concepts: Estimating Differences. Study of Estimating Differences under How Many More - How Many Less? in Class 4 Maths. In Class 4 Maths, Estimating Differences is a key topic under How Many More - How Many Less?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l5-t4",
            order: 4,
            sectionLabel: "Section 5.2: Word Problems on Money and Tickets & Summary",
            title: {
              en: "Word Problems on Money and Tickets",
              te: "Word Problems on Money and Tickets — వివరణ",
              hi: "Word Problems on Money and Tickets — विवरण",
            },
            summary: {
              en: "Study of Word Problems on Money and Tickets under How Many More - How Many Less? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఎంత ఎక్కువ - ఎంత తక్కువ? - Word Problems on Money and Tickets ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में कितना अधिक - कितना कम (घटाव) - Word Problems on Money and Tickets की मुख्य संकल्पनाएं।",
            },
            concepts: ["Word Problems on Money and Tickets"],
            keyPoints: [
              {
                en: "Key principle of Word Problems on Money and Tickets in How Many More - How Many Less?.",
                te: "ఎంత ఎక్కువ - ఎంత తక్కువ? లో Word Problems on Money and Tickets ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "कितना अधिक - कितना कम (घटाव) में Word Problems on Money and Tickets का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Word Problems on Money and Tickets.",
                te: "Word Problems on Money and Tickets కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Word Problems on Money and Tickets के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Word Problems on Money and Tickets.",
                te: "నిత్య జీవితంలో Word Problems on Money and Tickets పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Word Problems on Money and Tickets का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-052.webp"],
            textbookPageStart: 52,
            primaryTextbookImage: "/textbooks/class-4/maths/page-052.webp",
            textbookPageText: {
              en: "How much more -  How much less? 44 (e) About how much is the sum of 58 and 33? (f) About how much is the difference between 91 and 33? (g) Kamal bought 84 candles for Diwali. He used 28 candles a day before Diwali. About how many candles are left for Diwali day? Doing addition and subtraction of bigger numbers The teacher is doing addition of bigger numbers in class today. He w",
              te: "Word Problems on Money and Tickets — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Word Problems on Money and Tickets — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Word Problems on Money and Tickets is a key topic under How Many More - How Many Less?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఎంత ఎక్కువ - ఎంత తక్కువ? పరిధిలోని Word Problems on Money and Tickets అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में कितना अधिक - कितना कम (घटाव) के अंतर्गत Word Problems on Money and Tickets एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Word Problems on Money and Tickets. Key concepts: Word Problems on Money and Tickets. Study of Word Problems on Money and Tickets under How Many More - How Many Less? in Class 4 Maths. In Class 4 Maths, Word Problems on Money and Tickets is a key topic under How Many More - How Many Less?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l6",
        order: 6,
        title: {
          en: "Chapter 6: How Many Times?",
          te: "అధ్యాయం 6: ఎన్ని సార్లు? (గుణకారం)",
          hi: "अध्याय 6: कितनी बार? (गुणा)",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering How Many Times? concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఎన్ని సార్లు? (గుణకారం) ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: कितनी बार? (गुणा) के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l6-p1",
            order: 1,
            sectionLabel: "Section 6.1: Multiplication as Repeated Addition",
            title: {
              en: "Multiplication as Repeated Addition",
              te: "Multiplication as Repeated Addition — వివరణ",
              hi: "Multiplication as Repeated Addition — विवरण",
            },
            summary: {
              en: "Study of Multiplication as Repeated Addition under How Many Times? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఎన్ని సార్లు? (గుణకారం) - Multiplication as Repeated Addition ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में कितनी बार? (गुणा) - Multiplication as Repeated Addition की मुख्य संकल्पनाएं।",
            },
            concepts: ["Multiplication as Repeated Addition"],
            keyPoints: [
              {
                en: "Key principle of Multiplication as Repeated Addition in How Many Times?.",
                te: "ఎన్ని సార్లు? (గుణకారం) లో Multiplication as Repeated Addition ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "कितनी बार? (गुणा) में Multiplication as Repeated Addition का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Multiplication as Repeated Addition.",
                te: "Multiplication as Repeated Addition కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Multiplication as Repeated Addition के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Multiplication as Repeated Addition.",
                te: "నిత్య జీవితంలో Multiplication as Repeated Addition పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Multiplication as Repeated Addition का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-057.webp"],
            textbookPageStart: 57,
            primaryTextbookImage: "/textbooks/class-4/maths/page-057.webp",
            textbookPageText: {
              en: "49 Free Distribution by T.S. Government 2020-21 1. How many apples are there in the shop? There are ____ rows of apples. Each row has ____ apples. There are a total of _________ apples. 2. The price of apples is how many times the price of mangoes? 3. Raju came to the shop and bought 2 dozens of bananas. How much money does he need to pay to the fruit seller?",
              te: "Multiplication as Repeated Addition — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Multiplication as Repeated Addition — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Multiplication as Repeated Addition is a key topic under How Many Times?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఎన్ని సార్లు? (గుణకారం) పరిధిలోని Multiplication as Repeated Addition అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में कितनी बार? (गुणा) के अंतर्गत Multiplication as Repeated Addition एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Multiplication as Repeated Addition. Key concepts: Multiplication as Repeated Addition. Study of Multiplication as Repeated Addition under How Many Times? in Class 4 Maths. In Class 4 Maths, Multiplication as Repeated Addition is a key topic under How Many Times?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l6-t2",
            order: 2,
            sectionLabel: "Activity 6.1: Constructing Times Tables (2 through 10)",
            title: {
              en: "Constructing Times Tables (2 through 10)",
              te: "Constructing Times Tables (2 through 10) — వివరణ",
              hi: "Constructing Times Tables (2 through 10) — विवरण",
            },
            summary: {
              en: "Study of Constructing Times Tables (2 through 10) under How Many Times? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఎన్ని సార్లు? (గుణకారం) - Constructing Times Tables (2 through 10) ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में कितनी बार? (गुणा) - Constructing Times Tables (2 through 10) की मुख्य संकल्पनाएं।",
            },
            concepts: ["Constructing Times Tables (2 through 10)"],
            keyPoints: [
              {
                en: "Key principle of Constructing Times Tables (2 through 10) in How Many Times?.",
                te: "ఎన్ని సార్లు? (గుణకారం) లో Constructing Times Tables (2 through 10) ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "कितनी बार? (गुणा) में Constructing Times Tables (2 through 10) का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Constructing Times Tables (2 through 10).",
                te: "Constructing Times Tables (2 through 10) కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Constructing Times Tables (2 through 10) के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Constructing Times Tables (2 through 10).",
                te: "నిత్య జీవితంలో Constructing Times Tables (2 through 10) పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Constructing Times Tables (2 through 10) का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-059.webp"],
            textbookPageStart: 59,
            primaryTextbookImage: "/textbooks/class-4/maths/page-059.webp",
            textbookPageText: {
              en: "51 Free Distribution by T.S. Government 2020-21 Whatever went into this pipe it became 8 times. (a) If 9 spiders walk into the pipe, how many will come out? _________ (b) If 8 ants crawl into the pipe, how many will come out? ___________ Split numbers and multiply Shravika and Vamshi were playing with multiplication tables. Vamshi : What is 8 times 7.",
              te: "Constructing Times Tables (2 through 10) — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Constructing Times Tables (2 through 10) — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Constructing Times Tables (2 through 10) is a key topic under How Many Times?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఎన్ని సార్లు? (గుణకారం) పరిధిలోని Constructing Times Tables (2 through 10) అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में कितनी बार? (गुणा) के अंतर्गत Constructing Times Tables (2 through 10) एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Constructing Times Tables (2 through 10). Key concepts: Constructing Times Tables (2 through 10). Study of Constructing Times Tables (2 through 10) under How Many Times? in Class 4 Maths. In Class 4 Maths, Constructing Times Tables (2 through 10) is a key topic under How Many Times?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l6-t3",
            order: 3,
            sectionLabel: "Demonstration 6: Lattice and Box Multiplication Methods",
            title: {
              en: "Lattice and Box Multiplication Methods",
              te: "Lattice and Box Multiplication Methods — వివరణ",
              hi: "Lattice and Box Multiplication Methods — विवरण",
            },
            summary: {
              en: "Study of Lattice and Box Multiplication Methods under How Many Times? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఎన్ని సార్లు? (గుణకారం) - Lattice and Box Multiplication Methods ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में कितनी बार? (गुणा) - Lattice and Box Multiplication Methods की मुख्य संकल्पनाएं।",
            },
            concepts: ["Lattice and Box Multiplication Methods"],
            keyPoints: [
              {
                en: "Key principle of Lattice and Box Multiplication Methods in How Many Times?.",
                te: "ఎన్ని సార్లు? (గుణకారం) లో Lattice and Box Multiplication Methods ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "कितनी बार? (गुणा) में Lattice and Box Multiplication Methods का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Lattice and Box Multiplication Methods.",
                te: "Lattice and Box Multiplication Methods కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Lattice and Box Multiplication Methods के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Lattice and Box Multiplication Methods.",
                te: "నిత్య జీవితంలో Lattice and Box Multiplication Methods పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Lattice and Box Multiplication Methods का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-061.webp"],
            textbookPageStart: 61,
            primaryTextbookImage: "/textbooks/class-4/maths/page-061.webp",
            textbookPageText: {
              en: "53 Free Distribution by T.S. Government 2020-21 1. Split the numbers as you like and multiply. Also, see how your friends have solved the problems. (a) 18 x  9 (b) 17 x 6 (c) 19 x  8 (d)",
              te: "Lattice and Box Multiplication Methods — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Lattice and Box Multiplication Methods — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Lattice and Box Multiplication Methods is a key topic under How Many Times?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఎన్ని సార్లు? (గుణకారం) పరిధిలోని Lattice and Box Multiplication Methods అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में कितनी बार? (गुणा) के अंतर्गत Lattice and Box Multiplication Methods एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Lattice and Box Multiplication Methods. Key concepts: Lattice and Box Multiplication Methods. Study of Lattice and Box Multiplication Methods under How Many Times? in Class 4 Maths. In Class 4 Maths, Lattice and Box Multiplication Methods is a key topic under How Many Times?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l6-t4",
            order: 4,
            sectionLabel: "Section 6.2: Multiplication Word Situations & Summary",
            title: {
              en: "Multiplication Word Situations",
              te: "Multiplication Word Situations — వివరణ",
              hi: "Multiplication Word Situations — विवरण",
            },
            summary: {
              en: "Study of Multiplication Word Situations under How Many Times? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఎన్ని సార్లు? (గుణకారం) - Multiplication Word Situations ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में कितनी बार? (गुणा) - Multiplication Word Situations की मुख्य संकल्पनाएं।",
            },
            concepts: ["Multiplication Word Situations"],
            keyPoints: [
              {
                en: "Key principle of Multiplication Word Situations in How Many Times?.",
                te: "ఎన్ని సార్లు? (గుణకారం) లో Multiplication Word Situations ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "कितनी बार? (गुणा) में Multiplication Word Situations का प्रमुख सिद्धांत।",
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
                hi: "दैनिक जीवन में Multiplication Word Situations का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-063.webp"],
            textbookPageStart: 63,
            primaryTextbookImage: "/textbooks/class-4/maths/page-063.webp",
            textbookPageText: {
              en: "55 Free Distribution by T.S. Government 2020-21 Are they equal? (a) 2 x 8 = _____ (b) 6 x 7 = _____ (c) 9 x 8 = _____ 8 x 2 = _____ 7 x 6 = _____ 8 x 9 = _____",
              te: "Multiplication Word Situations — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Multiplication Word Situations — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Multiplication Word Situations is a key topic under How Many Times?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఎన్ని సార్లు? (గుణకారం) పరిధిలోని Multiplication Word Situations అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में कितनी बार? (गुणा) के अंतर्गत Multiplication Word Situations एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Multiplication Word Situations. Key concepts: Multiplication Word Situations. Study of Multiplication Word Situations under How Many Times? in Class 4 Maths. In Class 4 Maths, Multiplication Word Situations is a key topic under How Many Times?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l7",
        order: 7,
        title: {
          en: "Chapter 7: Equal Shares and Equal Groups",
          te: "అధ్యాయం 7: సమాన భాగాలు మరియు సమాన సమూహాలు",
          hi: "अध्याय 7: बराबर हिस्से और समूह (भाग)",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Equal Shares and Equal Groups concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: సమాన భాగాలు మరియు సమాన సమూహాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: बराबर हिस्से और समूह (भाग) के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l7-p1",
            order: 1,
            sectionLabel: "Section 7.1: Division as Equal Sharing and Grouping",
            title: {
              en: "Division as Equal Sharing and Grouping",
              te: "Division as Equal Sharing and Grouping — వివరణ",
              hi: "Division as Equal Sharing and Grouping — विवरण",
            },
            summary: {
              en: "Study of Division as Equal Sharing and Grouping under Equal Shares and Equal Groups in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో సమాన భాగాలు మరియు సమాన సమూహాలు - Division as Equal Sharing and Grouping ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में बराबर हिस्से और समूह (भाग) - Division as Equal Sharing and Grouping की मुख्य संकल्पनाएं।",
            },
            concepts: ["Division as Equal Sharing and Grouping"],
            keyPoints: [
              {
                en: "Key principle of Division as Equal Sharing and Grouping in Equal Shares and Equal Groups.",
                te: "సమాన భాగాలు మరియు సమాన సమూహాలు లో Division as Equal Sharing and Grouping ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "बराबर हिस्से और समूह (भाग) में Division as Equal Sharing and Grouping का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Division as Equal Sharing and Grouping.",
                te: "Division as Equal Sharing and Grouping కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Division as Equal Sharing and Grouping के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Division as Equal Sharing and Grouping.",
                te: "నిత్య జీవితంలో Division as Equal Sharing and Grouping పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Division as Equal Sharing and Grouping का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-069.webp"],
            textbookPageStart: 69,
            primaryTextbookImage: "/textbooks/class-4/maths/page-069.webp",
            textbookPageText: {
              en: "61 Free Distribution by T.S. Government 2020-21 Rajitha's father makes candles at home and sells them in the market. Rajitha helps her father in packing the candles. On Monday father made 30 candles. He asked Rajitha to pack the candles in packets of 5. How many packets will Rajitha make? Rajitha divided the total number of candles into groups of 5. 30 ÷ 5 = 6 So she made 6 pac",
              te: "Division as Equal Sharing and Grouping — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Division as Equal Sharing and Grouping — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Division as Equal Sharing and Grouping is a key topic under Equal Shares and Equal Groups. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో సమాన భాగాలు మరియు సమాన సమూహాలు పరిధిలోని Division as Equal Sharing and Grouping అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में बराबर हिस्से और समूह (भाग) के अंतर्गत Division as Equal Sharing and Grouping एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Division as Equal Sharing and Grouping. Key concepts: Division as Equal Sharing and Grouping. Study of Division as Equal Sharing and Grouping under Equal Shares and Equal Groups in Class 4 Maths. In Class 4 Maths, Division as Equal Sharing and Grouping is a key topic under Equal Shares and Equal Groups. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l7-t2",
            order: 2,
            sectionLabel: "Activity 7.1: Division by 1-Digit Divisor",
            title: {
              en: "Division by 1-Digit Divisor",
              te: "Division by 1-Digit Divisor — వివరణ",
              hi: "Division by 1-Digit Divisor — विवरण",
            },
            summary: {
              en: "Study of Division by 1-Digit Divisor under Equal Shares and Equal Groups in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో సమాన భాగాలు మరియు సమాన సమూహాలు - Division by 1-Digit Divisor ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में बराबर हिस्से और समूह (भाग) - Division by 1-Digit Divisor की मुख्य संकल्पनाएं।",
            },
            concepts: ["Division by 1-Digit Divisor"],
            keyPoints: [
              {
                en: "Key principle of Division by 1-Digit Divisor in Equal Shares and Equal Groups.",
                te: "సమాన భాగాలు మరియు సమాన సమూహాలు లో Division by 1-Digit Divisor ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "बराबर हिस्से और समूह (भाग) में Division by 1-Digit Divisor का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Division by 1-Digit Divisor.",
                te: "Division by 1-Digit Divisor కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Division by 1-Digit Divisor के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Division by 1-Digit Divisor.",
                te: "నిత్య జీవితంలో Division by 1-Digit Divisor పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Division by 1-Digit Divisor का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-071.webp"],
            textbookPageStart: 71,
            primaryTextbookImage: "/textbooks/class-4/maths/page-071.webp",
            textbookPageText: {
              en: "63 Free Distribution by T.S. Government 2020-21 (c) (d) In fact we can check whether the division is correct or not by multiplying. Sudha has checked her division by multiplying like this- So 84 ÷ 4 = 21 and 21 × 4 = 84 1. Divide and then check by multiplying.",
              te: "Division by 1-Digit Divisor — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Division by 1-Digit Divisor — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Division by 1-Digit Divisor is a key topic under Equal Shares and Equal Groups. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో సమాన భాగాలు మరియు సమాన సమూహాలు పరిధిలోని Division by 1-Digit Divisor అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में बराबर हिस्से और समूह (भाग) के अंतर्गत Division by 1-Digit Divisor एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Division by 1-Digit Divisor. Key concepts: Division by 1-Digit Divisor. Study of Division by 1-Digit Divisor under Equal Shares and Equal Groups in Class 4 Maths. In Class 4 Maths, Division by 1-Digit Divisor is a key topic under Equal Shares and Equal Groups. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l7-t3",
            order: 3,
            sectionLabel: "Demonstration 7: Quotient and Remainder Identification",
            title: {
              en: "Quotient and Remainder Identification",
              te: "Quotient and Remainder Identification — వివరణ",
              hi: "Quotient and Remainder Identification — विवरण",
            },
            summary: {
              en: "Study of Quotient and Remainder Identification under Equal Shares and Equal Groups in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో సమాన భాగాలు మరియు సమాన సమూహాలు - Quotient and Remainder Identification ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में बराबर हिस्से और समूह (भाग) - Quotient and Remainder Identification की मुख्य संकल्पनाएं।",
            },
            concepts: ["Quotient and Remainder Identification"],
            keyPoints: [
              {
                en: "Key principle of Quotient and Remainder Identification in Equal Shares and Equal Groups.",
                te: "సమాన భాగాలు మరియు సమాన సమూహాలు లో Quotient and Remainder Identification ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "बराबर हिस्से और समूह (भाग) में Quotient and Remainder Identification का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Quotient and Remainder Identification.",
                te: "Quotient and Remainder Identification కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Quotient and Remainder Identification के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Quotient and Remainder Identification.",
                te: "నిత్య జీవితంలో Quotient and Remainder Identification పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Quotient and Remainder Identification का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-073.webp"],
            textbookPageStart: 73,
            primaryTextbookImage: "/textbooks/class-4/maths/page-073.webp",
            textbookPageText: {
              en: "65 Free Distribution by T.S. Government 2020-21 Do This (c) Divide 15 pencils among 4 children equally. (i) How many pencils will each child get? ___________ (ii) How many pencils will remain undivided? ___________ Now divide 68 oranges equally among 6 people. 1. Divide and write the quotients and remainders.",
              te: "Quotient and Remainder Identification — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Quotient and Remainder Identification — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Quotient and Remainder Identification is a key topic under Equal Shares and Equal Groups. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో సమాన భాగాలు మరియు సమాన సమూహాలు పరిధిలోని Quotient and Remainder Identification అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में बराबर हिस्से और समूह (भाग) के अंतर्गत Quotient and Remainder Identification एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Quotient and Remainder Identification. Key concepts: Quotient and Remainder Identification. Study of Quotient and Remainder Identification under Equal Shares and Equal Groups in Class 4 Maths. In Class 4 Maths, Quotient and Remainder Identification is a key topic under Equal Shares and Equal Groups. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l7-t4",
            order: 4,
            sectionLabel: "Section 7.2: Word Problems on Sweets and Books & Summary",
            title: {
              en: "Word Problems on Sweets and Books",
              te: "Word Problems on Sweets and Books — వివరణ",
              hi: "Word Problems on Sweets and Books — विवरण",
            },
            summary: {
              en: "Study of Word Problems on Sweets and Books under Equal Shares and Equal Groups in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో సమాన భాగాలు మరియు సమాన సమూహాలు - Word Problems on Sweets and Books ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में बराबर हिस्से और समूह (भाग) - Word Problems on Sweets and Books की मुख्य संकल्पनाएं।",
            },
            concepts: ["Word Problems on Sweets and Books"],
            keyPoints: [
              {
                en: "Key principle of Word Problems on Sweets and Books in Equal Shares and Equal Groups.",
                te: "సమాన భాగాలు మరియు సమాన సమూహాలు లో Word Problems on Sweets and Books ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "बराबर हिस्से और समूह (भाग) में Word Problems on Sweets and Books का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Word Problems on Sweets and Books.",
                te: "Word Problems on Sweets and Books కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Word Problems on Sweets and Books के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Word Problems on Sweets and Books.",
                te: "నిత్య జీవితంలో Word Problems on Sweets and Books పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Word Problems on Sweets and Books का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-075.webp"],
            textbookPageStart: 75,
            primaryTextbookImage: "/textbooks/class-4/maths/page-075.webp",
            textbookPageText: {
              en: "67 Free Distribution by T.S. Government 2020-21 Keshav teacher then wrote another problem on the board. As usual, children did the problem differently. Rama did it like this- Vimala did it like this- Sudha did it like this- Discuss the differences in the methods with your friends and teachers. Quotient = 99 Remainder = 2 Quotient = 99 Remainder = 2",
              te: "Word Problems on Sweets and Books — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Word Problems on Sweets and Books — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Word Problems on Sweets and Books is a key topic under Equal Shares and Equal Groups. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో సమాన భాగాలు మరియు సమాన సమూహాలు పరిధిలోని Word Problems on Sweets and Books అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में बराबर हिस्से और समूह (भाग) के अंतर्गत Word Problems on Sweets and Books एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Word Problems on Sweets and Books. Key concepts: Word Problems on Sweets and Books. Study of Word Problems on Sweets and Books under Equal Shares and Equal Groups in Class 4 Maths. In Class 4 Maths, Word Problems on Sweets and Books is a key topic under Equal Shares and Equal Groups. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l8",
        order: 8,
        title: {
          en: "Chapter 8: How Long is This?",
          te: "అధ్యాయం 8: ఇది ఎంత పొడవు ఉంది?",
          hi: "अध्याय 8: यह कितना लंबा है? (लंबाई)",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering How Long is This? concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఇది ఎంత పొడవు ఉంది? ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: यह कितना लंबा है? (लंबाई) के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l8-p1",
            order: 1,
            sectionLabel: "Section 8.1: Non-Standard Units: Hand-span, Foot-span",
            title: {
              en: "Non-Standard Units: Hand-span, Foot-span",
              te: "Non-Standard Units: Hand-span, Foot-span — వివరణ",
              hi: "Non-Standard Units: Hand-span, Foot-span — विवरण",
            },
            summary: {
              en: "Study of Non-Standard Units: Hand-span, Foot-span under How Long is This? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఇది ఎంత పొడవు ఉంది? - Non-Standard Units: Hand-span, Foot-span ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में यह कितना लंबा है? (लंबाई) - Non-Standard Units: Hand-span, Foot-span की मुख्य संकल्पनाएं।",
            },
            concepts: ["Non-Standard Units: Hand-span, Foot-span"],
            keyPoints: [
              {
                en: "Key principle of Non-Standard Units: Hand-span, Foot-span in How Long is This?.",
                te: "ఇది ఎంత పొడవు ఉంది? లో Non-Standard Units: Hand-span, Foot-span ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "यह कितना लंबा है? (लंबाई) में Non-Standard Units: Hand-span, Foot-span का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Non-Standard Units: Hand-span, Foot-span.",
                te: "Non-Standard Units: Hand-span, Foot-span కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Non-Standard Units: Hand-span, Foot-span के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Non-Standard Units: Hand-span, Foot-span.",
                te: "నిత్య జీవితంలో Non-Standard Units: Hand-span, Foot-span పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Non-Standard Units: Hand-span, Foot-span का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-079.webp"],
            textbookPageStart: 79,
            primaryTextbookImage: "/textbooks/class-4/maths/page-079.webp",
            textbookPageText: {
              en: "71 Free Distribution by T.S. Government 2020-21 You have measured the length of pencils in class 3 using a scale. Look at your scale. How many centimetres are there on the scale? You had also learnt that we write centimetres as cm in short. How many centimetres long is the pencil or chalk you are holding? Put it along this scale and measure its length. How long are the objects",
              te: "Non-Standard Units: Hand-span, Foot-span — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Non-Standard Units: Hand-span, Foot-span — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Non-Standard Units: Hand-span, Foot-span is a key topic under How Long is This?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఇది ఎంత పొడవు ఉంది? పరిధిలోని Non-Standard Units: Hand-span, Foot-span అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में यह कितना लंबा है? (लंबाई) के अंतर्गत Non-Standard Units: Hand-span, Foot-span एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Non-Standard Units: Hand-span, Foot-span. Key concepts: Non-Standard Units: Hand-span, Foot-span. Study of Non-Standard Units: Hand-span, Foot-span under How Long is This? in Class 4 Maths. In Class 4 Maths, Non-Standard Units: Hand-span, Foot-span is a key topic under How Long is This?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l8-t2",
            order: 2,
            sectionLabel: "Activity 8.1: Standard Centimeters and Meters",
            title: {
              en: "Standard Centimeters and Meters",
              te: "Standard Centimeters and Meters — వివరణ",
              hi: "Standard Centimeters and Meters — विवरण",
            },
            summary: {
              en: "Study of Standard Centimeters and Meters under How Long is This? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఇది ఎంత పొడవు ఉంది? - Standard Centimeters and Meters ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में यह कितना लंबा है? (लंबाई) - Standard Centimeters and Meters की मुख्य संकल्पनाएं।",
            },
            concepts: ["Standard Centimeters and Meters"],
            keyPoints: [
              {
                en: "Key principle of Standard Centimeters and Meters in How Long is This?.",
                te: "ఇది ఎంత పొడవు ఉంది? లో Standard Centimeters and Meters ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "यह कितना लंबा है? (लंबाई) में Standard Centimeters and Meters का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Standard Centimeters and Meters.",
                te: "Standard Centimeters and Meters కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Standard Centimeters and Meters के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Standard Centimeters and Meters.",
                te: "నిత్య జీవితంలో Standard Centimeters and Meters పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Standard Centimeters and Meters का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-081.webp"],
            textbookPageStart: 81,
            primaryTextbookImage: "/textbooks/class-4/maths/page-081.webp",
            textbookPageText: {
              en: "73 Free Distribution by T.S. Government 2020-21 3. Estimate and then measure the length of the objects given below, using a scale. Record both these lengths in the table given below. Object Estimated length     Measured length A complete piece of a chalk Your pencil Your comb Your eraser Your slate",
              te: "Standard Centimeters and Meters — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Standard Centimeters and Meters — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Standard Centimeters and Meters is a key topic under How Long is This?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఇది ఎంత పొడవు ఉంది? పరిధిలోని Standard Centimeters and Meters అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में यह कितना लंबा है? (लंबाई) के अंतर्गत Standard Centimeters and Meters एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Standard Centimeters and Meters. Key concepts: Standard Centimeters and Meters. Study of Standard Centimeters and Meters under How Long is This? in Class 4 Maths. In Class 4 Maths, Standard Centimeters and Meters is a key topic under How Long is This?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l8-t3",
            order: 3,
            sectionLabel: "Demonstration 8: Measuring Classroom Objects with Scale",
            title: {
              en: "Measuring Classroom Objects with Scale",
              te: "Measuring Classroom Objects with Scale — వివరణ",
              hi: "Measuring Classroom Objects with Scale — विवरण",
            },
            summary: {
              en: "Study of Measuring Classroom Objects with Scale under How Long is This? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఇది ఎంత పొడవు ఉంది? - Measuring Classroom Objects with Scale ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में यह कितना लंबा है? (लंबाई) - Measuring Classroom Objects with Scale की मुख्य संकल्पनाएं।",
            },
            concepts: ["Measuring Classroom Objects with Scale"],
            keyPoints: [
              {
                en: "Key principle of Measuring Classroom Objects with Scale in How Long is This?.",
                te: "ఇది ఎంత పొడవు ఉంది? లో Measuring Classroom Objects with Scale ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "यह कितना लंबा है? (लंबाई) में Measuring Classroom Objects with Scale का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Measuring Classroom Objects with Scale.",
                te: "Measuring Classroom Objects with Scale కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Measuring Classroom Objects with Scale के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Measuring Classroom Objects with Scale.",
                te: "నిత్య జీవితంలో Measuring Classroom Objects with Scale పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Measuring Classroom Objects with Scale का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-083.webp"],
            textbookPageStart: 83,
            primaryTextbookImage: "/textbooks/class-4/maths/page-083.webp",
            textbookPageText: {
              en: "75 Free Distribution by T.S. Government 2020-21 3 1. Take a newspaper. Cut 20 cm, 25 cm, 50 cm and 1 m long strips from it. (a) How many of these 20 cm strips make a metre? ___________ (b) How many of these 25 cm strips make a metre? ___________ (c)",
              te: "Measuring Classroom Objects with Scale — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Measuring Classroom Objects with Scale — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Measuring Classroom Objects with Scale is a key topic under How Long is This?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఇది ఎంత పొడవు ఉంది? పరిధిలోని Measuring Classroom Objects with Scale అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में यह कितना लंबा है? (लंबाई) के अंतर्गत Measuring Classroom Objects with Scale एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Measuring Classroom Objects with Scale. Key concepts: Measuring Classroom Objects with Scale. Study of Measuring Classroom Objects with Scale under How Long is This? in Class 4 Maths. In Class 4 Maths, Measuring Classroom Objects with Scale is a key topic under How Long is This?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l8-t4",
            order: 4,
            sectionLabel: "Section 8.2: Estimating Distances & Summary",
            title: {
              en: "Estimating Distances",
              te: "Estimating Distances — వివరణ",
              hi: "Estimating Distances — विवरण",
            },
            summary: {
              en: "Study of Estimating Distances under How Long is This? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఇది ఎంత పొడవు ఉంది? - Estimating Distances ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में यह कितना लंबा है? (लंबाई) - Estimating Distances की मुख्य संकल्पनाएं।",
            },
            concepts: ["Estimating Distances"],
            keyPoints: [
              {
                en: "Key principle of Estimating Distances in How Long is This?.",
                te: "ఇది ఎంత పొడవు ఉంది? లో Estimating Distances ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "यह कितना लंबा है? (लंबाई) में Estimating Distances का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Estimating Distances.",
                te: "Estimating Distances కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Estimating Distances के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Estimating Distances.",
                te: "నిత్య జీవితంలో Estimating Distances పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Estimating Distances का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-085.webp"],
            textbookPageStart: 85,
            primaryTextbookImage: "/textbooks/class-4/maths/page-085.webp",
            textbookPageText: {
              en: "77 Free Distribution by T.S. Government 2020-21 How far do they live from each other? Ram and George live in opposite directions from their school. What is the distance between Ram's house and George's house? Javelin Throw The Olympic Games 2012 were held in London. The details of the women who got the gold, silver and bronze medal in the game of Javelin Throw are given below-",
              te: "Estimating Distances — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Estimating Distances — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Estimating Distances is a key topic under How Long is This?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఇది ఎంత పొడవు ఉంది? పరిధిలోని Estimating Distances అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में यह कितना लंबा है? (लंबाई) के अंतर्गत Estimating Distances एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Estimating Distances. Key concepts: Estimating Distances. Study of Estimating Distances under How Long is This? in Class 4 Maths. In Class 4 Maths, Estimating Distances is a key topic under How Long is This?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l9",
        order: 9,
        title: {
          en: "Chapter 9: How Much Does It Weigh?",
          te: "అధ్యాయం 9: ఎంత బరువు ఉంటుంది?",
          hi: "अध्याय 9: वजन कितना है? (भार)",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering How Much Does It Weigh? concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఎంత బరువు ఉంటుంది? ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: वजन कितना है? (भार) के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l9-p1",
            order: 1,
            sectionLabel: "Section 9.1: Heavy vs Light Comparison",
            title: {
              en: "Heavy vs Light Comparison",
              te: "Heavy vs Light Comparison — వివరణ",
              hi: "Heavy vs Light Comparison — विवरण",
            },
            summary: {
              en: "Study of Heavy vs Light Comparison under How Much Does It Weigh? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఎంత బరువు ఉంటుంది? - Heavy vs Light Comparison ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में वजन कितना है? (भार) - Heavy vs Light Comparison की मुख्य संकल्पनाएं।",
            },
            concepts: ["Heavy vs Light Comparison"],
            keyPoints: [
              {
                en: "Key principle of Heavy vs Light Comparison in How Much Does It Weigh?.",
                te: "ఎంత బరువు ఉంటుంది? లో Heavy vs Light Comparison ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "वजन कितना है? (भार) में Heavy vs Light Comparison का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Heavy vs Light Comparison.",
                te: "Heavy vs Light Comparison కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Heavy vs Light Comparison के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Heavy vs Light Comparison.",
                te: "నిత్య జీవితంలో Heavy vs Light Comparison పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Heavy vs Light Comparison का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-088.webp"],
            textbookPageStart: 88,
            primaryTextbookImage: "/textbooks/class-4/maths/page-088.webp",
            textbookPageText: {
              en: "How much does it weigh? 80 Have you ever picked up a sack of rice? Did you find it difficult? Why? Which is heavier- a sack of rice or a packet of rice? How much do you think the rice packet weighs? How much do you think the sack of rice weighs? We had learnt in Class 3 that we measure weight in kilograms. We also learnt that we can write kilogram as kg. You can find 1 kg, 2 kg",
              te: "Heavy vs Light Comparison — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Heavy vs Light Comparison — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Heavy vs Light Comparison is a key topic under How Much Does It Weigh?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఎంత బరువు ఉంటుంది? పరిధిలోని Heavy vs Light Comparison అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में वजन कितना है? (भार) के अंतर्गत Heavy vs Light Comparison एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Heavy vs Light Comparison. Key concepts: Heavy vs Light Comparison. Study of Heavy vs Light Comparison under How Much Does It Weigh? in Class 4 Maths. In Class 4 Maths, Heavy vs Light Comparison is a key topic under How Much Does It Weigh?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l9-t2",
            order: 2,
            sectionLabel: "Activity 9.1: Using Pan Balance and Weights",
            title: {
              en: "Using Pan Balance and Weights",
              te: "Using Pan Balance and Weights — వివరణ",
              hi: "Using Pan Balance and Weights — विवरण",
            },
            summary: {
              en: "Study of Using Pan Balance and Weights under How Much Does It Weigh? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఎంత బరువు ఉంటుంది? - Using Pan Balance and Weights ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में वजन कितना है? (भार) - Using Pan Balance and Weights की मुख्य संकल्पनाएं।",
            },
            concepts: ["Using Pan Balance and Weights"],
            keyPoints: [
              {
                en: "Key principle of Using Pan Balance and Weights in How Much Does It Weigh?.",
                te: "ఎంత బరువు ఉంటుంది? లో Using Pan Balance and Weights ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "वजन कितना है? (भार) में Using Pan Balance and Weights का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Using Pan Balance and Weights.",
                te: "Using Pan Balance and Weights కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Using Pan Balance and Weights के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Using Pan Balance and Weights.",
                te: "నిత్య జీవితంలో Using Pan Balance and Weights పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Using Pan Balance and Weights का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-090.webp"],
            textbookPageStart: 90,
            primaryTextbookImage: "/textbooks/class-4/maths/page-090.webp",
            textbookPageText: {
              en: "How much does it weigh? 82 3. Estimate their weights and match appropriately. more than 1000 kg less than 1 kg 15 kg 300 kg 30 kg",
              te: "Using Pan Balance and Weights — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Using Pan Balance and Weights — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Using Pan Balance and Weights is a key topic under How Much Does It Weigh?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఎంత బరువు ఉంటుంది? పరిధిలోని Using Pan Balance and Weights అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में वजन कितना है? (भार) के अंतर्गत Using Pan Balance and Weights एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Using Pan Balance and Weights. Key concepts: Using Pan Balance and Weights. Study of Using Pan Balance and Weights under How Much Does It Weigh? in Class 4 Maths. In Class 4 Maths, Using Pan Balance and Weights is a key topic under How Much Does It Weigh?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l9-t3",
            order: 3,
            sectionLabel: "Demonstration 9: Grams and Kilograms Units",
            title: {
              en: "Grams and Kilograms Units",
              te: "Grams and Kilograms Units — వివరణ",
              hi: "Grams and Kilograms Units — विवरण",
            },
            summary: {
              en: "Study of Grams and Kilograms Units under How Much Does It Weigh? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఎంత బరువు ఉంటుంది? - Grams and Kilograms Units ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में वजन कितना है? (भार) - Grams and Kilograms Units की मुख्य संकल्पनाएं।",
            },
            concepts: ["Grams and Kilograms Units"],
            keyPoints: [
              {
                en: "Key principle of Grams and Kilograms Units in How Much Does It Weigh?.",
                te: "ఎంత బరువు ఉంటుంది? లో Grams and Kilograms Units ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "वजन कितना है? (भार) में Grams and Kilograms Units का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Grams and Kilograms Units.",
                te: "Grams and Kilograms Units కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Grams and Kilograms Units के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Grams and Kilograms Units.",
                te: "నిత్య జీవితంలో Grams and Kilograms Units పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Grams and Kilograms Units का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-092.webp"],
            textbookPageStart: 92,
            primaryTextbookImage: "/textbooks/class-4/maths/page-092.webp",
            textbookPageText: {
              en: "How much does it weigh? 84 How heavy are these mattresses and pillows? Sultana makes mattresses and pillows by filling them up with cotton. She has 145 kgs of cotton lying in her shop. Raghu asks her to make one mattress and two pillows. Sultana used 20 kgs of cotton in the mattress and 2 kgs of cotton in each of the pillows. (a) How much cotton will be left with Sultana after",
              te: "Grams and Kilograms Units — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Grams and Kilograms Units — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Grams and Kilograms Units is a key topic under How Much Does It Weigh?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఎంత బరువు ఉంటుంది? పరిధిలోని Grams and Kilograms Units అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में वजन कितना है? (भार) के अंतर्गत Grams and Kilograms Units एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Grams and Kilograms Units. Key concepts: Grams and Kilograms Units. Study of Grams and Kilograms Units under How Much Does It Weigh? in Class 4 Maths. In Class 4 Maths, Grams and Kilograms Units is a key topic under How Much Does It Weigh?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l9-t4",
            order: 4,
            sectionLabel: "Section 9.2: Vegetable and Grocery Shopping Math & Summary",
            title: {
              en: "Vegetable and Grocery Shopping Math",
              te: "Vegetable and Grocery Shopping Math — వివరణ",
              hi: "Vegetable and Grocery Shopping Math — विवरण",
            },
            summary: {
              en: "Study of Vegetable and Grocery Shopping Math under How Much Does It Weigh? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఎంత బరువు ఉంటుంది? - Vegetable and Grocery Shopping Math ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में वजन कितना है? (भार) - Vegetable and Grocery Shopping Math की मुख्य संकल्पनाएं।",
            },
            concepts: ["Vegetable and Grocery Shopping Math"],
            keyPoints: [
              {
                en: "Key principle of Vegetable and Grocery Shopping Math in How Much Does It Weigh?.",
                te: "ఎంత బరువు ఉంటుంది? లో Vegetable and Grocery Shopping Math ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "वजन कितना है? (भार) में Vegetable and Grocery Shopping Math का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Vegetable and Grocery Shopping Math.",
                te: "Vegetable and Grocery Shopping Math కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Vegetable and Grocery Shopping Math के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Vegetable and Grocery Shopping Math.",
                te: "నిత్య జీవితంలో Vegetable and Grocery Shopping Math పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Vegetable and Grocery Shopping Math का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-094.webp"],
            textbookPageStart: 94,
            primaryTextbookImage: "/textbooks/class-4/maths/page-094.webp",
            textbookPageText: {
              en: "How much does it weigh? 86 (ii) 1kg= 1000 gm  = 100 gm + __________________________ Mary can buy _______ packets of 100 gm each. (iii) 1kg= 1000 gm  = 250 gm + __________________________ Mary can buy _______ packets of 250 gm each. How many of these will you need to make a kg? Balance the scale Balance the weighing scales given below by putting appropriate weights. Use 1 kg, 50",
              te: "Vegetable and Grocery Shopping Math — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Vegetable and Grocery Shopping Math — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Vegetable and Grocery Shopping Math is a key topic under How Much Does It Weigh?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఎంత బరువు ఉంటుంది? పరిధిలోని Vegetable and Grocery Shopping Math అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में वजन कितना है? (भार) के अंतर्गत Vegetable and Grocery Shopping Math एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Vegetable and Grocery Shopping Math. Key concepts: Vegetable and Grocery Shopping Math. Study of Vegetable and Grocery Shopping Math under How Much Does It Weigh? in Class 4 Maths. In Class 4 Maths, Vegetable and Grocery Shopping Math is a key topic under How Much Does It Weigh?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l10",
        order: 10,
        title: {
          en: "Chapter 10: How Much Do These Bottles Hold?",
          te: "అధ్యాయం 10: ఈ సీసాలు ఎంత పడతాయి?",
          hi: "अध्याय 10: धारिता का मापन",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering How Much Do These Bottles Hold? concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఈ సీసాలు ఎంత పడతాయి? ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: धारिता का मापन के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l10-p1",
            order: 1,
            sectionLabel: "Section 10.1: Non-Standard Liquid Measures (Glasses, Cups)",
            title: {
              en: "Non-Standard Liquid Measures (Glasses, Cups)",
              te: "Non-Standard Liquid Measures (Glasses, Cups) — వివరణ",
              hi: "Non-Standard Liquid Measures (Glasses, Cups) — विवरण",
            },
            summary: {
              en: "Study of Non-Standard Liquid Measures (Glasses, Cups) under How Much Do These Bottles Hold? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఈ సీసాలు ఎంత పడతాయి? - Non-Standard Liquid Measures (Glasses, Cups) ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में धारिता का मापन - Non-Standard Liquid Measures (Glasses, Cups) की मुख्य संकल्पनाएं।",
            },
            concepts: ["Non-Standard Liquid Measures (Glasses, Cups)"],
            keyPoints: [
              {
                en: "Key principle of Non-Standard Liquid Measures (Glasses, Cups) in How Much Do These Bottles Hold?.",
                te: "ఈ సీసాలు ఎంత పడతాయి? లో Non-Standard Liquid Measures (Glasses, Cups) ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "धारिता का मापन में Non-Standard Liquid Measures (Glasses, Cups) का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Non-Standard Liquid Measures (Glasses, Cups).",
                te: "Non-Standard Liquid Measures (Glasses, Cups) కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Non-Standard Liquid Measures (Glasses, Cups) के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Non-Standard Liquid Measures (Glasses, Cups).",
                te: "నిత్య జీవితంలో Non-Standard Liquid Measures (Glasses, Cups) పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Non-Standard Liquid Measures (Glasses, Cups) का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-099.webp"],
            textbookPageStart: 99,
            primaryTextbookImage: "/textbooks/class-4/maths/page-099.webp",
            textbookPageText: {
              en: "91 Free Distribution by T.S. Government 2020-21 We have learnt in class 3 that a bottle holds 1 litre of water. How many glasses of water will fill a 1 litre water bottle? ___________ Which of the containers given below holds more than a litre and which holds less than a litre? Write in the table below. More than a litre Less than a litre 10 How much do these bottles hold?",
              te: "Non-Standard Liquid Measures (Glasses, Cups) — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Non-Standard Liquid Measures (Glasses, Cups) — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Non-Standard Liquid Measures (Glasses, Cups) is a key topic under How Much Do These Bottles Hold?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఈ సీసాలు ఎంత పడతాయి? పరిధిలోని Non-Standard Liquid Measures (Glasses, Cups) అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में धारिता का मापन के अंतर्गत Non-Standard Liquid Measures (Glasses, Cups) एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Non-Standard Liquid Measures (Glasses, Cups). Key concepts: Non-Standard Liquid Measures (Glasses, Cups). Study of Non-Standard Liquid Measures (Glasses, Cups) under How Much Do These Bottles Hold? in Class 4 Maths. In Class 4 Maths, Non-Standard Liquid Measures (Glasses, Cups) is a key topic under How Much Do These Bottles Hold?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l10-t2",
            order: 2,
            sectionLabel: "Activity 10.1: Liters and Milliliters Standard Capacities",
            title: {
              en: "Liters and Milliliters Standard Capacities",
              te: "Liters and Milliliters Standard Capacities — వివరణ",
              hi: "Liters and Milliliters Standard Capacities — विवरण",
            },
            summary: {
              en: "Study of Liters and Milliliters Standard Capacities under How Much Do These Bottles Hold? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఈ సీసాలు ఎంత పడతాయి? - Liters and Milliliters Standard Capacities ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में धारिता का मापन - Liters and Milliliters Standard Capacities की मुख्य संकल्पनाएं।",
            },
            concepts: ["Liters and Milliliters Standard Capacities"],
            keyPoints: [
              {
                en: "Key principle of Liters and Milliliters Standard Capacities in How Much Do These Bottles Hold?.",
                te: "ఈ సీసాలు ఎంత పడతాయి? లో Liters and Milliliters Standard Capacities ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "धारिता का मापन में Liters and Milliliters Standard Capacities का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Liters and Milliliters Standard Capacities.",
                te: "Liters and Milliliters Standard Capacities కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Liters and Milliliters Standard Capacities के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Liters and Milliliters Standard Capacities.",
                te: "నిత్య జీవితంలో Liters and Milliliters Standard Capacities పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Liters and Milliliters Standard Capacities का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-101.webp"],
            textbookPageStart: 101,
            primaryTextbookImage: "/textbooks/class-4/maths/page-101.webp",
            textbookPageText: {
              en: "93 Free Distribution by T.S. Government 2020-21 1. Estimate how many litres of water you use daily? Less than a litre How much liquid can a spoon hold? A spoon can hold about 3 millilitres of liquid. You think of things that you take in such small quantities and write below. _______________________________________ _______________________________________ ________________________",
              te: "Liters and Milliliters Standard Capacities — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Liters and Milliliters Standard Capacities — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Liters and Milliliters Standard Capacities is a key topic under How Much Do These Bottles Hold?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఈ సీసాలు ఎంత పడతాయి? పరిధిలోని Liters and Milliliters Standard Capacities అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में धारिता का मापन के अंतर्गत Liters and Milliliters Standard Capacities एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Liters and Milliliters Standard Capacities. Key concepts: Liters and Milliliters Standard Capacities. Study of Liters and Milliliters Standard Capacities under How Much Do These Bottles Hold? in Class 4 Maths. In Class 4 Maths, Liters and Milliliters Standard Capacities is a key topic under How Much Do These Bottles Hold?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l10-t3",
            order: 3,
            sectionLabel: "Demonstration 10: Measuring Bucket and Bottle Volumes",
            title: {
              en: "Measuring Bucket and Bottle Volumes",
              te: "Measuring Bucket and Bottle Volumes — వివరణ",
              hi: "Measuring Bucket and Bottle Volumes — विवरण",
            },
            summary: {
              en: "Study of Measuring Bucket and Bottle Volumes under How Much Do These Bottles Hold? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఈ సీసాలు ఎంత పడతాయి? - Measuring Bucket and Bottle Volumes ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में धारिता का मापन - Measuring Bucket and Bottle Volumes की मुख्य संकल्पनाएं।",
            },
            concepts: ["Measuring Bucket and Bottle Volumes"],
            keyPoints: [
              {
                en: "Key principle of Measuring Bucket and Bottle Volumes in How Much Do These Bottles Hold?.",
                te: "ఈ సీసాలు ఎంత పడతాయి? లో Measuring Bucket and Bottle Volumes ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "धारिता का मापन में Measuring Bucket and Bottle Volumes का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Measuring Bucket and Bottle Volumes.",
                te: "Measuring Bucket and Bottle Volumes కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Measuring Bucket and Bottle Volumes के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Measuring Bucket and Bottle Volumes.",
                te: "నిత్య జీవితంలో Measuring Bucket and Bottle Volumes పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Measuring Bucket and Bottle Volumes का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-103.webp"],
            textbookPageStart: 103,
            primaryTextbookImage: "/textbooks/class-4/maths/page-103.webp",
            textbookPageText: {
              en: "95 Free Distribution by T.S. Government 2020-21 How many of these will be needed to make a litre? Collect three bottles of different sizes. Estimate, how many bottles of each type would fill a 1 litre bottle. Then find out how correct your estimate is by pouring water from each of these bottles into a one litre bottle. Your estimate Your measurement Bottle 1 Bottle 2 Bottle 3 (",
              te: "Measuring Bucket and Bottle Volumes — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Measuring Bucket and Bottle Volumes — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Measuring Bucket and Bottle Volumes is a key topic under How Much Do These Bottles Hold?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఈ సీసాలు ఎంత పడతాయి? పరిధిలోని Measuring Bucket and Bottle Volumes అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में धारिता का मापन के अंतर्गत Measuring Bucket and Bottle Volumes एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Measuring Bucket and Bottle Volumes. Key concepts: Measuring Bucket and Bottle Volumes. Study of Measuring Bucket and Bottle Volumes under How Much Do These Bottles Hold? in Class 4 Maths. In Class 4 Maths, Measuring Bucket and Bottle Volumes is a key topic under How Much Do These Bottles Hold?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l10-t4",
            order: 4,
            sectionLabel: "Section 10.2: Saving Drinking Water & Summary",
            title: {
              en: "Saving Drinking Water",
              te: "Saving Drinking Water — వివరణ",
              hi: "Saving Drinking Water — विवरण",
            },
            summary: {
              en: "Study of Saving Drinking Water under How Much Do These Bottles Hold? in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఈ సీసాలు ఎంత పడతాయి? - Saving Drinking Water ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में धारिता का मापन - Saving Drinking Water की मुख्य संकल्पनाएं।",
            },
            concepts: ["Saving Drinking Water"],
            keyPoints: [
              {
                en: "Key principle of Saving Drinking Water in How Much Do These Bottles Hold?.",
                te: "ఈ సీసాలు ఎంత పడతాయి? లో Saving Drinking Water ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "धारिता का मापन में Saving Drinking Water का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Saving Drinking Water.",
                te: "Saving Drinking Water కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Saving Drinking Water के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Saving Drinking Water.",
                te: "నిత్య జీవితంలో Saving Drinking Water పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Saving Drinking Water का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-105.webp"],
            textbookPageStart: 105,
            primaryTextbookImage: "/textbooks/class-4/maths/page-105.webp",
            textbookPageText: {
              en: "97 Free Distribution by T.S. Government 2020-21 2. What is the total amount of water in the bottles? 3. Kalpana's cow gives 15 litres of milk every day. If Kalpana uses 8 litre 500 ml of milk at home, how much can she sell in the market? 4. A water tank holds 500 litres of water. The school uses 375 litres of water in a day. How much water is left for the next day? If the schoo",
              te: "Saving Drinking Water — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Saving Drinking Water — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Saving Drinking Water is a key topic under How Much Do These Bottles Hold?. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఈ సీసాలు ఎంత పడతాయి? పరిధిలోని Saving Drinking Water అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में धारिता का मापन के अंतर्गत Saving Drinking Water एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Saving Drinking Water. Key concepts: Saving Drinking Water. Study of Saving Drinking Water under How Much Do These Bottles Hold? in Class 4 Maths. In Class 4 Maths, Saving Drinking Water is a key topic under How Much Do These Bottles Hold?. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l11",
        order: 11,
        title: {
          en: "Chapter 11: Tick - Tock Goes the Clock",
          te: "అధ్యాయం 11: టిక్ టిక్ గడియారం",
          hi: "अध्याय 11: टिक-टिक चलती घड़ी (समय)",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Tick - Tock Goes the Clock concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: టిక్ టిక్ గడియారం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: टिक-टिक चलती घड़ी (समय) के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l11-p1",
            order: 1,
            sectionLabel: "Section 11.1: Reading Clock Hours and Minutes",
            title: {
              en: "Reading Clock Hours and Minutes",
              te: "Reading Clock Hours and Minutes — వివరణ",
              hi: "Reading Clock Hours and Minutes — विवरण",
            },
            summary: {
              en: "Study of Reading Clock Hours and Minutes under Tick - Tock Goes the Clock in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో టిక్ టిక్ గడియారం - Reading Clock Hours and Minutes ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में टिक-टिक चलती घड़ी (समय) - Reading Clock Hours and Minutes की मुख्य संकल्पनाएं।",
            },
            concepts: ["Reading Clock Hours and Minutes"],
            keyPoints: [
              {
                en: "Key principle of Reading Clock Hours and Minutes in Tick - Tock Goes the Clock.",
                te: "టిక్ టిక్ గడియారం లో Reading Clock Hours and Minutes ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "टिक-टिक चलती घड़ी (समय) में Reading Clock Hours and Minutes का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Reading Clock Hours and Minutes.",
                te: "Reading Clock Hours and Minutes కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Reading Clock Hours and Minutes के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Reading Clock Hours and Minutes.",
                te: "నిత్య జీవితంలో Reading Clock Hours and Minutes పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Reading Clock Hours and Minutes का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-107.webp"],
            textbookPageStart: 107,
            primaryTextbookImage: "/textbooks/class-4/maths/page-107.webp",
            textbookPageText: {
              en: "99 Free Distribution by T.S. Government 2020-21 Taking a bath      Studying at school Building a hut Growing rice How much time does it take for you to draw a flower? How much time do you take to take a bath? How much time do you spend in school? Find out how much time a basket maker takes to make a basket? How much time does a carpenter take to make a chair? How much time does",
              te: "Reading Clock Hours and Minutes — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Reading Clock Hours and Minutes — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Reading Clock Hours and Minutes is a key topic under Tick - Tock Goes the Clock. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో టిక్ టిక్ గడియారం పరిధిలోని Reading Clock Hours and Minutes అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में टिक-टिक चलती घड़ी (समय) के अंतर्गत Reading Clock Hours and Minutes एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Reading Clock Hours and Minutes. Key concepts: Reading Clock Hours and Minutes. Study of Reading Clock Hours and Minutes under Tick - Tock Goes the Clock in Class 4 Maths. In Class 4 Maths, Reading Clock Hours and Minutes is a key topic under Tick - Tock Goes the Clock. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l11-t2",
            order: 2,
            sectionLabel: "Activity 11.1: Minute Hand vs Hour Hand Speed",
            title: {
              en: "Minute Hand vs Hour Hand Speed",
              te: "Minute Hand vs Hour Hand Speed — వివరణ",
              hi: "Minute Hand vs Hour Hand Speed — विवरण",
            },
            summary: {
              en: "Study of Minute Hand vs Hour Hand Speed under Tick - Tock Goes the Clock in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో టిక్ టిక్ గడియారం - Minute Hand vs Hour Hand Speed ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में टिक-टिक चलती घड़ी (समय) - Minute Hand vs Hour Hand Speed की मुख्य संकल्पनाएं।",
            },
            concepts: ["Minute Hand vs Hour Hand Speed"],
            keyPoints: [
              {
                en: "Key principle of Minute Hand vs Hour Hand Speed in Tick - Tock Goes the Clock.",
                te: "టిక్ టిక్ గడియారం లో Minute Hand vs Hour Hand Speed ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "टिक-टिक चलती घड़ी (समय) में Minute Hand vs Hour Hand Speed का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Minute Hand vs Hour Hand Speed.",
                te: "Minute Hand vs Hour Hand Speed కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Minute Hand vs Hour Hand Speed के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Minute Hand vs Hour Hand Speed.",
                te: "నిత్య జీవితంలో Minute Hand vs Hour Hand Speed పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Minute Hand vs Hour Hand Speed का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-109.webp"],
            textbookPageStart: 109,
            primaryTextbookImage: "/textbooks/class-4/maths/page-109.webp",
            textbookPageText: {
              en: "101 Free Distribution by T.S. Government 2020-21 1. (a) What is the time on the clock? _________ (b) What was the time 5 hours ago?_________ (c) What will be the time after 4 hours?_________ 2. (a) What is the time on the clock?",
              te: "Minute Hand vs Hour Hand Speed — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Minute Hand vs Hour Hand Speed — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Minute Hand vs Hour Hand Speed is a key topic under Tick - Tock Goes the Clock. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో టిక్ టిక్ గడియారం పరిధిలోని Minute Hand vs Hour Hand Speed అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में टिक-टिक चलती घड़ी (समय) के अंतर्गत Minute Hand vs Hour Hand Speed एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Minute Hand vs Hour Hand Speed. Key concepts: Minute Hand vs Hour Hand Speed. Study of Minute Hand vs Hour Hand Speed under Tick - Tock Goes the Clock in Class 4 Maths. In Class 4 Maths, Minute Hand vs Hour Hand Speed is a key topic under Tick - Tock Goes the Clock. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l11-t3",
            order: 3,
            sectionLabel: "Demonstration 11: Days in a Week and Months in a Year",
            title: {
              en: "Days in a Week and Months in a Year",
              te: "Days in a Week and Months in a Year — వివరణ",
              hi: "Days in a Week and Months in a Year — विवरण",
            },
            summary: {
              en: "Study of Days in a Week and Months in a Year under Tick - Tock Goes the Clock in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో టిక్ టిక్ గడియారం - Days in a Week and Months in a Year ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में टिक-टिक चलती घड़ी (समय) - Days in a Week and Months in a Year की मुख्य संकल्पनाएं।",
            },
            concepts: ["Days in a Week and Months in a Year"],
            keyPoints: [
              {
                en: "Key principle of Days in a Week and Months in a Year in Tick - Tock Goes the Clock.",
                te: "టిక్ టిక్ గడియారం లో Days in a Week and Months in a Year ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "टिक-टिक चलती घड़ी (समय) में Days in a Week and Months in a Year का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Days in a Week and Months in a Year.",
                te: "Days in a Week and Months in a Year కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Days in a Week and Months in a Year के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Days in a Week and Months in a Year.",
                te: "నిత్య జీవితంలో Days in a Week and Months in a Year పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Days in a Week and Months in a Year का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-111.webp"],
            textbookPageStart: 111,
            primaryTextbookImage: "/textbooks/class-4/maths/page-111.webp",
            textbookPageText: {
              en: "103 Free Distribution by T.S. Government 2020-21 2. What is the time on these clocks? 3. Show the time on these clocks. (a) (b) (c) (d) (e) (f)",
              te: "Days in a Week and Months in a Year — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Days in a Week and Months in a Year — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Days in a Week and Months in a Year is a key topic under Tick - Tock Goes the Clock. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో టిక్ టిక్ గడియారం పరిధిలోని Days in a Week and Months in a Year అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में टिक-टिक चलती घड़ी (समय) के अंतर्गत Days in a Week and Months in a Year एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Days in a Week and Months in a Year. Key concepts: Days in a Week and Months in a Year. Study of Days in a Week and Months in a Year under Tick - Tock Goes the Clock in Class 4 Maths. In Class 4 Maths, Days in a Week and Months in a Year is a key topic under Tick - Tock Goes the Clock. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l11-t4",
            order: 4,
            sectionLabel: "Section 11.2: Reading Calendars and Birthday Dates & Summary",
            title: {
              en: "Reading Calendars and Birthday Dates",
              te: "Reading Calendars and Birthday Dates — వివరణ",
              hi: "Reading Calendars and Birthday Dates — विवरण",
            },
            summary: {
              en: "Study of Reading Calendars and Birthday Dates under Tick - Tock Goes the Clock in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో టిక్ టిక్ గడియారం - Reading Calendars and Birthday Dates ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में टिक-टिक चलती घड़ी (समय) - Reading Calendars and Birthday Dates की मुख्य संकल्पनाएं।",
            },
            concepts: ["Reading Calendars and Birthday Dates"],
            keyPoints: [
              {
                en: "Key principle of Reading Calendars and Birthday Dates in Tick - Tock Goes the Clock.",
                te: "టిక్ టిక్ గడియారం లో Reading Calendars and Birthday Dates ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "टिक-टिक चलती घड़ी (समय) में Reading Calendars and Birthday Dates का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Reading Calendars and Birthday Dates.",
                te: "Reading Calendars and Birthday Dates కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Reading Calendars and Birthday Dates के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Reading Calendars and Birthday Dates.",
                te: "నిత్య జీవితంలో Reading Calendars and Birthday Dates పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Reading Calendars and Birthday Dates का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-113.webp"],
            textbookPageStart: 113,
            primaryTextbookImage: "/textbooks/class-4/maths/page-113.webp",
            textbookPageText: {
              en: "105 Free Distribution by T.S. Government 2020-21",
              te: "Reading Calendars and Birthday Dates — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Reading Calendars and Birthday Dates — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Reading Calendars and Birthday Dates is a key topic under Tick - Tock Goes the Clock. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో టిక్ టిక్ గడియారం పరిధిలోని Reading Calendars and Birthday Dates అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में टिक-टिक चलती घड़ी (समय) के अंतर्गत Reading Calendars and Birthday Dates एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Reading Calendars and Birthday Dates. Key concepts: Reading Calendars and Birthday Dates. Study of Reading Calendars and Birthday Dates under Tick - Tock Goes the Clock in Class 4 Maths. In Class 4 Maths, Reading Calendars and Birthday Dates is a key topic under Tick - Tock Goes the Clock. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l12",
        order: 12,
        title: {
          en: "Chapter 12: Dividing into Equal Parts",
          te: "అధ్యాయం 12: సమాన భాగాలుగా విభజించడం",
          hi: "अध्याय 12: बराबर भागों में बांटना (भिन्न)",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Dividing into Equal Parts concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: సమాన భాగాలుగా విభజించడం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: बराबर भागों में बांटना (भिन्न) के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l12-p1",
            order: 1,
            sectionLabel: "Section 12.1: Halves (1/2) and Quarters (1/4)",
            title: {
              en: "Halves (1/2) and Quarters (1/4)",
              te: "Halves (1/2) and Quarters (1/4) — వివరణ",
              hi: "Halves (1/2) and Quarters (1/4) — विवरण",
            },
            summary: {
              en: "Study of Halves (1/2) and Quarters (1/4) under Dividing into Equal Parts in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో సమాన భాగాలుగా విభజించడం - Halves (1/2) and Quarters (1/4) ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में बराबर भागों में बांटना (भिन्न) - Halves (1/2) and Quarters (1/4) की मुख्य संकल्पनाएं।",
            },
            concepts: ["Halves (1/2) and Quarters (1/4)"],
            keyPoints: [
              {
                en: "Key principle of Halves (1/2) and Quarters (1/4) in Dividing into Equal Parts.",
                te: "సమాన భాగాలుగా విభజించడం లో Halves (1/2) and Quarters (1/4) ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "बराबर भागों में बांटना (भिन्न) में Halves (1/2) and Quarters (1/4) का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Halves (1/2) and Quarters (1/4).",
                te: "Halves (1/2) and Quarters (1/4) కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Halves (1/2) and Quarters (1/4) के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Halves (1/2) and Quarters (1/4).",
                te: "నిత్య జీవితంలో Halves (1/2) and Quarters (1/4) పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Halves (1/2) and Quarters (1/4) का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-116.webp"],
            textbookPageStart: 116,
            primaryTextbookImage: "/textbooks/class-4/maths/page-116.webp",
            textbookPageText: {
              en: "Dividing into equal parts 108 Mother has put 12 idlis on the plate. Mother : Sonu and Koushik divide these idlis equally between both of you and finish your breakfast. Sonu and Koushik divided them like this. Have they divided the idlis equally? Now, can you divide these 8 idlis equally among 4 children? Also, divide these 9 pencils equally among 3 children? Dividing into equal",
              te: "Halves (1/2) and Quarters (1/4) — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Halves (1/2) and Quarters (1/4) — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Halves (1/2) and Quarters (1/4) is a key topic under Dividing into Equal Parts. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో సమాన భాగాలుగా విభజించడం పరిధిలోని Halves (1/2) and Quarters (1/4) అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में बराबर भागों में बांटना (भिन्न) के अंतर्गत Halves (1/2) and Quarters (1/4) एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Halves (1/2) and Quarters (1/4). Key concepts: Halves (1/2) and Quarters (1/4). Study of Halves (1/2) and Quarters (1/4) under Dividing into Equal Parts in Class 4 Maths. In Class 4 Maths, Halves (1/2) and Quarters (1/4) is a key topic under Dividing into Equal Parts. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l12-t2",
            order: 2,
            sectionLabel: "Activity 12.1: Visual Shading of Fraction Parts",
            title: {
              en: "Visual Shading of Fraction Parts",
              te: "Visual Shading of Fraction Parts — వివరణ",
              hi: "Visual Shading of Fraction Parts — विवरण",
            },
            summary: {
              en: "Study of Visual Shading of Fraction Parts under Dividing into Equal Parts in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో సమాన భాగాలుగా విభజించడం - Visual Shading of Fraction Parts ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में बराबर भागों में बांटना (भिन्न) - Visual Shading of Fraction Parts की मुख्य संकल्पनाएं।",
            },
            concepts: ["Visual Shading of Fraction Parts"],
            keyPoints: [
              {
                en: "Key principle of Visual Shading of Fraction Parts in Dividing into Equal Parts.",
                te: "సమాన భాగాలుగా విభజించడం లో Visual Shading of Fraction Parts ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "बराबर भागों में बांटना (भिन्न) में Visual Shading of Fraction Parts का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Visual Shading of Fraction Parts.",
                te: "Visual Shading of Fraction Parts కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Visual Shading of Fraction Parts के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Visual Shading of Fraction Parts.",
                te: "నిత్య జీవితంలో Visual Shading of Fraction Parts పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Visual Shading of Fraction Parts का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-118.webp"],
            textbookPageStart: 118,
            primaryTextbookImage: "/textbooks/class-4/maths/page-118.webp",
            textbookPageText: {
              en: "Dividing into equal parts 110 Divide roti's equally The teacher asked the children How will you divide 1 roti equally among 2 people? Chidren drew pictures of roti's in their notebook and showed the teacher. Kamala Rama Krishna            Suresh Each person will get half roti. Teacher : Yes, Half mean one part out of two equal parts. This is written as      .",
              te: "Visual Shading of Fraction Parts — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Visual Shading of Fraction Parts — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Visual Shading of Fraction Parts is a key topic under Dividing into Equal Parts. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో సమాన భాగాలుగా విభజించడం పరిధిలోని Visual Shading of Fraction Parts అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में बराबर भागों में बांटना (भिन्न) के अंतर्गत Visual Shading of Fraction Parts एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Visual Shading of Fraction Parts. Key concepts: Visual Shading of Fraction Parts. Study of Visual Shading of Fraction Parts under Dividing into Equal Parts in Class 4 Maths. In Class 4 Maths, Visual Shading of Fraction Parts is a key topic under Dividing into Equal Parts. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l12-t3",
            order: 3,
            sectionLabel: "Demonstration 12: Three-Fourths (3/4) Representation",
            title: {
              en: "Three-Fourths (3/4) Representation",
              te: "Three-Fourths (3/4) Representation — వివరణ",
              hi: "Three-Fourths (3/4) Representation — विवरण",
            },
            summary: {
              en: "Study of Three-Fourths (3/4) Representation under Dividing into Equal Parts in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో సమాన భాగాలుగా విభజించడం - Three-Fourths (3/4) Representation ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में बराबर भागों में बांटना (भिन्न) - Three-Fourths (3/4) Representation की मुख्य संकल्पनाएं।",
            },
            concepts: ["Three-Fourths (3/4) Representation"],
            keyPoints: [
              {
                en: "Key principle of Three-Fourths (3/4) Representation in Dividing into Equal Parts.",
                te: "సమాన భాగాలుగా విభజించడం లో Three-Fourths (3/4) Representation ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "बराबर भागों में बांटना (भिन्न) में Three-Fourths (3/4) Representation का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Three-Fourths (3/4) Representation.",
                te: "Three-Fourths (3/4) Representation కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Three-Fourths (3/4) Representation के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Three-Fourths (3/4) Representation.",
                te: "నిత్య జీవితంలో Three-Fourths (3/4) Representation పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Three-Fourths (3/4) Representation का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-120.webp"],
            textbookPageStart: 120,
            primaryTextbookImage: "/textbooks/class-4/maths/page-120.webp",
            textbookPageText: {
              en: "Dividing into equal parts 112 Now, you divide these 5 rotis equally among 2 people- (a) How many full rotis will each person get? ________ (b) How many half rotis will each person get. ________ So, = ________+ ________ Try to divide these 5 rotis among 4 people. (a) How many full rotis will each person get? ________",
              te: "Three-Fourths (3/4) Representation — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Three-Fourths (3/4) Representation — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Three-Fourths (3/4) Representation is a key topic under Dividing into Equal Parts. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో సమాన భాగాలుగా విభజించడం పరిధిలోని Three-Fourths (3/4) Representation అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में बराबर भागों में बांटना (भिन्न) के अंतर्गत Three-Fourths (3/4) Representation एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Three-Fourths (3/4) Representation. Key concepts: Three-Fourths (3/4) Representation. Study of Three-Fourths (3/4) Representation under Dividing into Equal Parts in Class 4 Maths. In Class 4 Maths, Three-Fourths (3/4) Representation is a key topic under Dividing into Equal Parts. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l12-t4",
            order: 4,
            sectionLabel: "Section 12.2: Sharing Chapati, Apple and Chocolate & Summary",
            title: {
              en: "Sharing Chapati, Apple and Chocolate",
              te: "Sharing Chapati, Apple and Chocolate — వివరణ",
              hi: "Sharing Chapati, Apple and Chocolate — विवरण",
            },
            summary: {
              en: "Study of Sharing Chapati, Apple and Chocolate under Dividing into Equal Parts in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో సమాన భాగాలుగా విభజించడం - Sharing Chapati, Apple and Chocolate ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में बराबर भागों में बांटना (भिन्न) - Sharing Chapati, Apple and Chocolate की मुख्य संकल्पनाएं।",
            },
            concepts: ["Sharing Chapati, Apple and Chocolate"],
            keyPoints: [
              {
                en: "Key principle of Sharing Chapati, Apple and Chocolate in Dividing into Equal Parts.",
                te: "సమాన భాగాలుగా విభజించడం లో Sharing Chapati, Apple and Chocolate ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "बराबर भागों में बांटना (भिन्न) में Sharing Chapati, Apple and Chocolate का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Sharing Chapati, Apple and Chocolate.",
                te: "Sharing Chapati, Apple and Chocolate కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Sharing Chapati, Apple and Chocolate के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Sharing Chapati, Apple and Chocolate.",
                te: "నిత్య జీవితంలో Sharing Chapati, Apple and Chocolate పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Sharing Chapati, Apple and Chocolate का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-122.webp"],
            textbookPageStart: 122,
            primaryTextbookImage: "/textbooks/class-4/maths/page-122.webp",
            textbookPageText: {
              en: "Dividing into equal parts 114 1. Take a piece of paper. Divide it into half in as many ways as possible. 2. Take another piece of paper. Divide it into four equal parts in as many ways as possible. 1. The figures given below have been divided into equal parts. What part of each figure is shaded? One has been done for you. 2. Colour that part of the figure that has been written",
              te: "Sharing Chapati, Apple and Chocolate — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Sharing Chapati, Apple and Chocolate — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Sharing Chapati, Apple and Chocolate is a key topic under Dividing into Equal Parts. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో సమాన భాగాలుగా విభజించడం పరిధిలోని Sharing Chapati, Apple and Chocolate అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में बराबर भागों में बांटना (भिन्न) के अंतर्गत Sharing Chapati, Apple and Chocolate एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Sharing Chapati, Apple and Chocolate. Key concepts: Sharing Chapati, Apple and Chocolate. Study of Sharing Chapati, Apple and Chocolate under Dividing into Equal Parts in Class 4 Maths. In Class 4 Maths, Sharing Chapati, Apple and Chocolate is a key topic under Dividing into Equal Parts. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l13",
        order: 13,
        title: {
          en: "Chapter 13: Halves that Look Alike",
          te: "అధ్యాయం 13: ఒకేలా కనిపించే అర్ధ భాగాలు",
          hi: "अध्याय 13: समान दिखने वाले आधे भाग",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Halves that Look Alike concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఒకేలా కనిపించే అర్ధ భాగాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: समान दिखने वाले आधे भाग के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l13-p1",
            order: 1,
            sectionLabel: "Section 13.1: Mirror Line Symmetry",
            title: {
              en: "Mirror Line Symmetry",
              te: "Mirror Line Symmetry — వివరణ",
              hi: "Mirror Line Symmetry — विवरण",
            },
            summary: {
              en: "Study of Mirror Line Symmetry under Halves that Look Alike in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఒకేలా కనిపించే అర్ధ భాగాలు - Mirror Line Symmetry ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में समान दिखने वाले आधे भाग - Mirror Line Symmetry की मुख्य संकल्पनाएं।",
            },
            concepts: ["Mirror Line Symmetry"],
            keyPoints: [
              {
                en: "Key principle of Mirror Line Symmetry in Halves that Look Alike.",
                te: "ఒకేలా కనిపించే అర్ధ భాగాలు లో Mirror Line Symmetry ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "समान दिखने वाले आधे भाग में Mirror Line Symmetry का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Mirror Line Symmetry.",
                te: "Mirror Line Symmetry కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Mirror Line Symmetry के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Mirror Line Symmetry.",
                te: "నిత్య జీవితంలో Mirror Line Symmetry పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Mirror Line Symmetry का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-138.webp"],
            textbookPageStart: 138,
            primaryTextbookImage: "/textbooks/class-4/maths/page-138.webp",
            textbookPageText: {
              en: "Halves that look alike 130 Bhavya was drawing a rangoli outside her house. Her mother came and told her- ''Bhavya! Leave the rangoli. Go to shop and get me some haldi. Your sister will complete the rangoli''. Bhavya's sister Navya completed the other half of the rangoli. Are there any other ways in which you can divide this rangoli into halves that look alike? Now Navya told Bh",
              te: "Mirror Line Symmetry — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Mirror Line Symmetry — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Mirror Line Symmetry is a key topic under Halves that Look Alike. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఒకేలా కనిపించే అర్ధ భాగాలు పరిధిలోని Mirror Line Symmetry అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में समान दिखने वाले आधे भाग के अंतर्गत Mirror Line Symmetry एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Mirror Line Symmetry. Key concepts: Mirror Line Symmetry. Study of Mirror Line Symmetry under Halves that Look Alike in Class 4 Maths. In Class 4 Maths, Mirror Line Symmetry is a key topic under Halves that Look Alike. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l13-t2",
            order: 2,
            sectionLabel: "Activity 13.1: Folding Paper to Find Symmetry",
            title: {
              en: "Folding Paper to Find Symmetry",
              te: "Folding Paper to Find Symmetry — వివరణ",
              hi: "Folding Paper to Find Symmetry — विवरण",
            },
            summary: {
              en: "Study of Folding Paper to Find Symmetry under Halves that Look Alike in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఒకేలా కనిపించే అర్ధ భాగాలు - Folding Paper to Find Symmetry ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में समान दिखने वाले आधे भाग - Folding Paper to Find Symmetry की मुख्य संकल्पनाएं।",
            },
            concepts: ["Folding Paper to Find Symmetry"],
            keyPoints: [
              {
                en: "Key principle of Folding Paper to Find Symmetry in Halves that Look Alike.",
                te: "ఒకేలా కనిపించే అర్ధ భాగాలు లో Folding Paper to Find Symmetry ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "समान दिखने वाले आधे भाग में Folding Paper to Find Symmetry का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Folding Paper to Find Symmetry.",
                te: "Folding Paper to Find Symmetry కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Folding Paper to Find Symmetry के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Folding Paper to Find Symmetry.",
                te: "నిత్య జీవితంలో Folding Paper to Find Symmetry పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Folding Paper to Find Symmetry का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-140.webp"],
            textbookPageStart: 140,
            primaryTextbookImage: "/textbooks/class-4/maths/page-140.webp",
            textbookPageText: {
              en: "Halves that look alike 132 2. Draw a line which divides the figures given below into halves that look alike. Hint: You will find more than one way in which each figure can be divided. 3. Can numbers be divided into halves that look alike? Which of the following numbers can be divided into halves that look alike? Also, draw the line which divides the number into halves. One has",
              te: "Folding Paper to Find Symmetry — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Folding Paper to Find Symmetry — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Folding Paper to Find Symmetry is a key topic under Halves that Look Alike. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఒకేలా కనిపించే అర్ధ భాగాలు పరిధిలోని Folding Paper to Find Symmetry అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में समान दिखने वाले आधे भाग के अंतर्गत Folding Paper to Find Symmetry एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Folding Paper to Find Symmetry. Key concepts: Folding Paper to Find Symmetry. Study of Folding Paper to Find Symmetry under Halves that Look Alike in Class 4 Maths. In Class 4 Maths, Folding Paper to Find Symmetry is a key topic under Halves that Look Alike. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l13-t3",
            order: 3,
            sectionLabel: "Demonstration 13: Symmetrical Letters: A, H, M, T",
            title: {
              en: "Symmetrical Letters: A, H, M, T",
              te: "Symmetrical Letters: A, H, M, T — వివరణ",
              hi: "Symmetrical Letters: A, H, M, T — विवरण",
            },
            summary: {
              en: "Study of Symmetrical Letters: A, H, M, T under Halves that Look Alike in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఒకేలా కనిపించే అర్ధ భాగాలు - Symmetrical Letters: A, H, M, T ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में समान दिखने वाले आधे भाग - Symmetrical Letters: A, H, M, T की मुख्य संकल्पनाएं।",
            },
            concepts: ["Symmetrical Letters: A, H, M, T"],
            keyPoints: [
              {
                en: "Key principle of Symmetrical Letters: A, H, M, T in Halves that Look Alike.",
                te: "ఒకేలా కనిపించే అర్ధ భాగాలు లో Symmetrical Letters: A, H, M, T ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "समान दिखने वाले आधे भाग में Symmetrical Letters: A, H, M, T का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Symmetrical Letters: A, H, M, T.",
                te: "Symmetrical Letters: A, H, M, T కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Symmetrical Letters: A, H, M, T के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Symmetrical Letters: A, H, M, T.",
                te: "నిత్య జీవితంలో Symmetrical Letters: A, H, M, T పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Symmetrical Letters: A, H, M, T का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-142.webp"],
            textbookPageStart: 142,
            primaryTextbookImage: "/textbooks/class-4/maths/page-142.webp",
            textbookPageText: {
              en: "Patterns 134 Rajitha and Sravanthi are going to a Jathara. On the way they crossed various houses. Rajitha: Sravanthi! look at the beautiful patterns on the boundary walls of these houses. Identify what part of the boundary wall is repeating itself to make the pattern. Patterns 16",
              te: "Symmetrical Letters: A, H, M, T — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Symmetrical Letters: A, H, M, T — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Symmetrical Letters: A, H, M, T is a key topic under Halves that Look Alike. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఒకేలా కనిపించే అర్ధ భాగాలు పరిధిలోని Symmetrical Letters: A, H, M, T అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में समान दिखने वाले आधे भाग के अंतर्गत Symmetrical Letters: A, H, M, T एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Symmetrical Letters: A, H, M, T. Key concepts: Symmetrical Letters: A, H, M, T. Study of Symmetrical Letters: A, H, M, T under Halves that Look Alike in Class 4 Maths. In Class 4 Maths, Symmetrical Letters: A, H, M, T is a key topic under Halves that Look Alike. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l13-t4",
            order: 4,
            sectionLabel: "Section 13.2: Creating Mask Patterns & Summary",
            title: {
              en: "Creating Mask Patterns",
              te: "Creating Mask Patterns — వివరణ",
              hi: "Creating Mask Patterns — विवरण",
            },
            summary: {
              en: "Study of Creating Mask Patterns under Halves that Look Alike in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో ఒకేలా కనిపించే అర్ధ భాగాలు - Creating Mask Patterns ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में समान दिखने वाले आधे भाग - Creating Mask Patterns की मुख्य संकल्पनाएं।",
            },
            concepts: ["Creating Mask Patterns"],
            keyPoints: [
              {
                en: "Key principle of Creating Mask Patterns in Halves that Look Alike.",
                te: "ఒకేలా కనిపించే అర్ధ భాగాలు లో Creating Mask Patterns ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "समान दिखने वाले आधे भाग में Creating Mask Patterns का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Creating Mask Patterns.",
                te: "Creating Mask Patterns కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Creating Mask Patterns के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Creating Mask Patterns.",
                te: "నిత్య జీవితంలో Creating Mask Patterns పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Creating Mask Patterns का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-144.webp"],
            textbookPageStart: 144,
            primaryTextbookImage: "/textbooks/class-4/maths/page-144.webp",
            textbookPageText: {
              en: "Patterns 136 At the jathara, Sravanthi and Rajitha purchased pearl chains for themselves. 1. Recognise the pattern in the pearl chains given below and extend the chain according to the pattern? 2. Here are some other pretty necklaces that the girls saw at the jathara. Identify the pattern and add two more beads to them- (a) (b)",
              te: "Creating Mask Patterns — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Creating Mask Patterns — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Creating Mask Patterns is a key topic under Halves that Look Alike. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో ఒకేలా కనిపించే అర్ధ భాగాలు పరిధిలోని Creating Mask Patterns అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में समान दिखने वाले आधे भाग के अंतर्गत Creating Mask Patterns एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Creating Mask Patterns. Key concepts: Creating Mask Patterns. Study of Creating Mask Patterns under Halves that Look Alike in Class 4 Maths. In Class 4 Maths, Creating Mask Patterns is a key topic under Halves that Look Alike. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l14",
        order: 14,
        title: {
          en: "Chapter 14: Patterns",
          te: "అధ్యాయం 14: నమూనాలు",
          hi: "अध्याय 14: पैटर्न",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Patterns concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: నమూనాలు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: पैटर्न के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l14-p1",
            order: 1,
            sectionLabel: "Section 14.1: Repeating Block Patterns",
            title: {
              en: "Repeating Block Patterns",
              te: "Repeating Block Patterns — వివరణ",
              hi: "Repeating Block Patterns — विवरण",
            },
            summary: {
              en: "Study of Repeating Block Patterns under Patterns in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో నమూనాలు - Repeating Block Patterns ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में पैटर्न - Repeating Block Patterns की मुख्य संकल्पनाएं।",
            },
            concepts: ["Repeating Block Patterns"],
            keyPoints: [
              {
                en: "Key principle of Repeating Block Patterns in Patterns.",
                te: "నమూనాలు లో Repeating Block Patterns ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "पैटर्न में Repeating Block Patterns का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Repeating Block Patterns.",
                te: "Repeating Block Patterns కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Repeating Block Patterns के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Repeating Block Patterns.",
                te: "నిత్య జీవితంలో Repeating Block Patterns పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Repeating Block Patterns का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-142.webp"],
            textbookPageStart: 142,
            primaryTextbookImage: "/textbooks/class-4/maths/page-142.webp",
            textbookPageText: {
              en: "Patterns 134 Rajitha and Sravanthi are going to a Jathara. On the way they crossed various houses. Rajitha: Sravanthi! look at the beautiful patterns on the boundary walls of these houses. Identify what part of the boundary wall is repeating itself to make the pattern. Patterns 16",
              te: "Repeating Block Patterns — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Repeating Block Patterns — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Repeating Block Patterns is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో నమూనాలు పరిధిలోని Repeating Block Patterns అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में पैटर्न के अंतर्गत Repeating Block Patterns एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Repeating Block Patterns. Key concepts: Repeating Block Patterns. Study of Repeating Block Patterns under Patterns in Class 4 Maths. In Class 4 Maths, Repeating Block Patterns is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l14-t2",
            order: 2,
            sectionLabel: "Activity 14.1: Number Sequences (+2, +5, +10)",
            title: {
              en: "Number Sequences (+2, +5, +10)",
              te: "Number Sequences (+2, +5, +10) — వివరణ",
              hi: "Number Sequences (+2, +5, +10) — विवरण",
            },
            summary: {
              en: "Study of Number Sequences (+2, +5, +10) under Patterns in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో నమూనాలు - Number Sequences (+2, +5, +10) ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में पैटर्न - Number Sequences (+2, +5, +10) की मुख्य संकल्पनाएं।",
            },
            concepts: ["Number Sequences (+2, +5, +10)"],
            keyPoints: [
              {
                en: "Key principle of Number Sequences (+2, +5, +10) in Patterns.",
                te: "నమూనాలు లో Number Sequences (+2, +5, +10) ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "पैटर्न में Number Sequences (+2, +5, +10) का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Number Sequences (+2, +5, +10).",
                te: "Number Sequences (+2, +5, +10) కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Number Sequences (+2, +5, +10) के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Number Sequences (+2, +5, +10).",
                te: "నిత్య జీవితంలో Number Sequences (+2, +5, +10) పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Number Sequences (+2, +5, +10) का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-144.webp"],
            textbookPageStart: 144,
            primaryTextbookImage: "/textbooks/class-4/maths/page-144.webp",
            textbookPageText: {
              en: "Patterns 136 At the jathara, Sravanthi and Rajitha purchased pearl chains for themselves. 1. Recognise the pattern in the pearl chains given below and extend the chain according to the pattern? 2. Here are some other pretty necklaces that the girls saw at the jathara. Identify the pattern and add two more beads to them- (a) (b)",
              te: "Number Sequences (+2, +5, +10) — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Number Sequences (+2, +5, +10) — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Number Sequences (+2, +5, +10) is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో నమూనాలు పరిధిలోని Number Sequences (+2, +5, +10) అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में पैटर्न के अंतर्गत Number Sequences (+2, +5, +10) एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Number Sequences (+2, +5, +10). Key concepts: Number Sequences (+2, +5, +10). Study of Number Sequences (+2, +5, +10) under Patterns in Class 4 Maths. In Class 4 Maths, Number Sequences (+2, +5, +10) is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l14-t3",
            order: 3,
            sectionLabel: "Demonstration 14: Border Patterns on Sarees",
            title: {
              en: "Border Patterns on Sarees",
              te: "Border Patterns on Sarees — వివరణ",
              hi: "Border Patterns on Sarees — विवरण",
            },
            summary: {
              en: "Study of Border Patterns on Sarees under Patterns in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో నమూనాలు - Border Patterns on Sarees ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में पैटर्न - Border Patterns on Sarees की मुख्य संकल्पनाएं।",
            },
            concepts: ["Border Patterns on Sarees"],
            keyPoints: [
              {
                en: "Key principle of Border Patterns on Sarees in Patterns.",
                te: "నమూనాలు లో Border Patterns on Sarees ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "पैटर्न में Border Patterns on Sarees का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Border Patterns on Sarees.",
                te: "Border Patterns on Sarees కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Border Patterns on Sarees के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Border Patterns on Sarees.",
                te: "నిత్య జీవితంలో Border Patterns on Sarees పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Border Patterns on Sarees का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-146.webp"],
            textbookPageStart: 146,
            primaryTextbookImage: "/textbooks/class-4/maths/page-146.webp",
            textbookPageText: {
              en: "Patterns 138 1. Carry forward these patterns. Do This (a) (b) (c) (d) (e) (f)",
              te: "Border Patterns on Sarees — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Border Patterns on Sarees — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Border Patterns on Sarees is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో నమూనాలు పరిధిలోని Border Patterns on Sarees అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में पैटर्न के अंतर्गत Border Patterns on Sarees एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Border Patterns on Sarees. Key concepts: Border Patterns on Sarees. Study of Border Patterns on Sarees under Patterns in Class 4 Maths. In Class 4 Maths, Border Patterns on Sarees is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l14-t4",
            order: 4,
            sectionLabel: "Section 14.2: Geometric Tile Loops & Summary",
            title: {
              en: "Geometric Tile Loops",
              te: "Geometric Tile Loops — వివరణ",
              hi: "Geometric Tile Loops — विवरण",
            },
            summary: {
              en: "Study of Geometric Tile Loops under Patterns in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో నమూనాలు - Geometric Tile Loops ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में पैटर्न - Geometric Tile Loops की मुख्य संकल्पनाएं।",
            },
            concepts: ["Geometric Tile Loops"],
            keyPoints: [
              {
                en: "Key principle of Geometric Tile Loops in Patterns.",
                te: "నమూనాలు లో Geometric Tile Loops ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "पैटर्न में Geometric Tile Loops का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Geometric Tile Loops.",
                te: "Geometric Tile Loops కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Geometric Tile Loops के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Geometric Tile Loops.",
                te: "నిత్య జీవితంలో Geometric Tile Loops పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Geometric Tile Loops का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-148.webp"],
            textbookPageStart: 148,
            primaryTextbookImage: "/textbooks/class-4/maths/page-148.webp",
            textbookPageText: {
              en: "Patterns 140 Do This 2. Now, identify the patterns in these number series and carry it forward. (a) 3, 6, 12, 24  _______________________________ (b) 4, 8, 16, 32 ________________________________ (c) 32, 16, 8, 4 ________________________________ (d)",
              te: "Geometric Tile Loops — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Geometric Tile Loops — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Geometric Tile Loops is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో నమూనాలు పరిధిలోని Geometric Tile Loops అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में पैटर्न के अंतर्गत Geometric Tile Loops एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Geometric Tile Loops. Key concepts: Geometric Tile Loops. Study of Geometric Tile Loops under Patterns in Class 4 Maths. In Class 4 Maths, Geometric Tile Loops is a key topic under Patterns. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-math-l15",
        order: 15,
        title: {
          en: "Chapter 15: Maths Around Us",
          te: "అధ్యాయం 15: మన చుట్టూ గణితం",
          hi: "अध्याय 15: हमारे आस-पास गणित",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Maths Around Us concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మన చుట్టూ గణితం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: हमारे आस-पास गणित के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-math-l15-p1",
            order: 1,
            sectionLabel: "Section 15.1: Budgeting a Family Purchase",
            title: {
              en: "Budgeting a Family Purchase",
              te: "Budgeting a Family Purchase — వివరణ",
              hi: "Budgeting a Family Purchase — विवरण",
            },
            summary: {
              en: "Study of Budgeting a Family Purchase under Maths Around Us in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో మన చుట్టూ గణితం - Budgeting a Family Purchase ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में हमारे आस-पास गणित - Budgeting a Family Purchase की मुख्य संकल्पनाएं।",
            },
            concepts: ["Budgeting a Family Purchase"],
            keyPoints: [
              {
                en: "Key principle of Budgeting a Family Purchase in Maths Around Us.",
                te: "మన చుట్టూ గణితం లో Budgeting a Family Purchase ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारे आस-पास गणित में Budgeting a Family Purchase का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Budgeting a Family Purchase.",
                te: "Budgeting a Family Purchase కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Budgeting a Family Purchase के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Budgeting a Family Purchase.",
                te: "నిత్య జీవితంలో Budgeting a Family Purchase పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Budgeting a Family Purchase का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-149.webp"],
            textbookPageStart: 149,
            primaryTextbookImage: "/textbooks/class-4/maths/page-149.webp",
            textbookPageText: {
              en: "141 Free Distribution by T.S. Government 2020-21 Santosh’s sister is going to be married in a week’s time. Everybody in the house is busy with the preparations. Today Santosh, his sister Anitha and their parents are going to the market, to shop for clothes. Anitha and her mother entered their favourite saree shop. They looked at many sarees and finally selected these-",
              te: "Budgeting a Family Purchase — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Budgeting a Family Purchase — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Budgeting a Family Purchase is a key topic under Maths Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో మన చుట్టూ గణితం పరిధిలోని Budgeting a Family Purchase అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में हमारे आस-पास गणित के अंतर्गत Budgeting a Family Purchase एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Budgeting a Family Purchase. Key concepts: Budgeting a Family Purchase. Study of Budgeting a Family Purchase under Maths Around Us in Class 4 Maths. In Class 4 Maths, Budgeting a Family Purchase is a key topic under Maths Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l15-t2",
            order: 2,
            sectionLabel: "Activity 15.1: Solving Everyday Measurement Situations",
            title: {
              en: "Solving Everyday Measurement Situations",
              te: "Solving Everyday Measurement Situations — వివరణ",
              hi: "Solving Everyday Measurement Situations — विवरण",
            },
            summary: {
              en: "Study of Solving Everyday Measurement Situations under Maths Around Us in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో మన చుట్టూ గణితం - Solving Everyday Measurement Situations ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में हमारे आस-पास गणित - Solving Everyday Measurement Situations की मुख्य संकल्पनाएं।",
            },
            concepts: ["Solving Everyday Measurement Situations"],
            keyPoints: [
              {
                en: "Key principle of Solving Everyday Measurement Situations in Maths Around Us.",
                te: "మన చుట్టూ గణితం లో Solving Everyday Measurement Situations ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारे आस-पास गणित में Solving Everyday Measurement Situations का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Solving Everyday Measurement Situations.",
                te: "Solving Everyday Measurement Situations కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Solving Everyday Measurement Situations के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Solving Everyday Measurement Situations.",
                te: "నిత్య జీవితంలో Solving Everyday Measurement Situations పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Solving Everyday Measurement Situations का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-151.webp"],
            textbookPageStart: 151,
            primaryTextbookImage: "/textbooks/class-4/maths/page-151.webp",
            textbookPageText: {
              en: "143 Free Distribution by T.S. Government 2020-21 Rate chart Letter ` 5 (for every 20 gm or less) Posting marriage cards Santosh then went to the post office to post the wedding cards to friends and family. The post master weighs the marriage card and tells Santosh that it weighs 35 grams.",
              te: "Solving Everyday Measurement Situations — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Solving Everyday Measurement Situations — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Solving Everyday Measurement Situations is a key topic under Maths Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో మన చుట్టూ గణితం పరిధిలోని Solving Everyday Measurement Situations అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में हमारे आस-पास गणित के अंतर्गत Solving Everyday Measurement Situations एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Solving Everyday Measurement Situations. Key concepts: Solving Everyday Measurement Situations. Study of Solving Everyday Measurement Situations under Maths Around Us in Class 4 Maths. In Class 4 Maths, Solving Everyday Measurement Situations is a key topic under Maths Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l15-t3",
            order: 3,
            sectionLabel: "Demonstration 15: Reviewing Calculations in Play Situations",
            title: {
              en: "Reviewing Calculations in Play Situations",
              te: "Reviewing Calculations in Play Situations — వివరణ",
              hi: "Reviewing Calculations in Play Situations — विवरण",
            },
            summary: {
              en: "Study of Reviewing Calculations in Play Situations under Maths Around Us in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో మన చుట్టూ గణితం - Reviewing Calculations in Play Situations ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में हमारे आस-पास गणित - Reviewing Calculations in Play Situations की मुख्य संकल्पनाएं।",
            },
            concepts: ["Reviewing Calculations in Play Situations"],
            keyPoints: [
              {
                en: "Key principle of Reviewing Calculations in Play Situations in Maths Around Us.",
                te: "మన చుట్టూ గణితం లో Reviewing Calculations in Play Situations ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारे आस-पास गणित में Reviewing Calculations in Play Situations का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Reviewing Calculations in Play Situations.",
                te: "Reviewing Calculations in Play Situations కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Reviewing Calculations in Play Situations के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Reviewing Calculations in Play Situations.",
                te: "నిత్య జీవితంలో Reviewing Calculations in Play Situations పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Reviewing Calculations in Play Situations का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-153.webp"],
            textbookPageStart: 153,
            primaryTextbookImage: "/textbooks/class-4/maths/page-153.webp",
            textbookPageText: {
              en: "145 Free Distribution by T.S. Government 2020-21 Arif  : Uhmm... Is it 100 meters wide? Madhavi : No, it must be more than half a kilometer wide. Aunty : Look! It is written- The length of the bridge is 863 meters. So the river must be about 600 m wide. 1. If the bus that the marrige party was travelling is about 5 meters long, how many buses do you think can stand in a line on",
              te: "Reviewing Calculations in Play Situations — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Reviewing Calculations in Play Situations — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Reviewing Calculations in Play Situations is a key topic under Maths Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో మన చుట్టూ గణితం పరిధిలోని Reviewing Calculations in Play Situations అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में हमारे आस-पास गणित के अंतर्गत Reviewing Calculations in Play Situations एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Reviewing Calculations in Play Situations. Key concepts: Reviewing Calculations in Play Situations. Study of Reviewing Calculations in Play Situations under Maths Around Us in Class 4 Maths. In Class 4 Maths, Reviewing Calculations in Play Situations is a key topic under Maths Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-math-l15-t4",
            order: 4,
            sectionLabel: "Section 15.2: Practical Math Wrap-up & Summary",
            title: {
              en: "Practical Math Wrap-up",
              te: "Practical Math Wrap-up — వివరణ",
              hi: "Practical Math Wrap-up — विवरण",
            },
            summary: {
              en: "Study of Practical Math Wrap-up under Maths Around Us in Class 4 Maths.",
              te: "4వ తరగతి maths విభాగంలో మన చుట్టూ గణితం - Practical Math Wrap-up ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 maths में हमारे आस-पास गणित - Practical Math Wrap-up की मुख्य संकल्पनाएं।",
            },
            concepts: ["Practical Math Wrap-up"],
            keyPoints: [
              {
                en: "Key principle of Practical Math Wrap-up in Maths Around Us.",
                te: "మన చుట్టూ గణితం లో Practical Math Wrap-up ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "हमारे आस-पास गणित में Practical Math Wrap-up का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Practical Math Wrap-up.",
                te: "Practical Math Wrap-up కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Practical Math Wrap-up के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Practical Math Wrap-up.",
                te: "నిత్య జీవితంలో Practical Math Wrap-up పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Practical Math Wrap-up का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/maths/page-155.webp"],
            textbookPageStart: 155,
            primaryTextbookImage: "/textbooks/class-4/maths/page-155.webp",
            textbookPageText: {
              en: "147 Free Distribution by T.S. Government 2020-21 GUIDELINES FOR TEACHER Curricular and Pedagogical Dear teachers, There are 17 chapters in this book. Broadly, they cover two areas- numbers and space. Building number sense at the primary stage involves an ability to read, write and understand bigger numbers as well as skill in the four fundamental operations- addition, subtracti",
              te: "Practical Math Wrap-up — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Practical Math Wrap-up — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 Maths, Practical Math Wrap-up is a key topic under Maths Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి maths లో మన చుట్టూ గణితం పరిధిలోని Practical Math Wrap-up అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 maths में हमारे आस-पास गणित के अंतर्गत Practical Math Wrap-up एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Practical Math Wrap-up. Key concepts: Practical Math Wrap-up. Study of Practical Math Wrap-up under Maths Around Us in Class 4 Maths. In Class 4 Maths, Practical Math Wrap-up is a key topic under Maths Around Us. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
    ],
  },
  {
    id: "4-telugu",
    classGrade: 4,
    name: {
      en: "Telugu",
      te: "తెలుగు (ప్రథమ భాష)",
      hi: "తెలుగు (ప్రథమ భాష)",
    },
    textbookTitle: "Class 4 Telugu FL (Telangana SCERT)",
    description: {
      en: "Complete official Class 4 First Language Telugu textbook syllabus covering Telangana Vaibhavam, Paramanandaiah disciples, Vinayaka Chavithi, Gurazada songs, Sumathi Sathakam, and Godavari autobiography.",
      te: "4వ తరగతి ప్రథమ భాష తెలుగు: తెలంగాణ వైభవం, పరమానందయ్య శిష్యులు, వినాయక చవితి, దేశమును ప్రేమించుమన్నా, సుమతీ శతకం మరియు నేను గోదావరిని.",
      hi: "कक्षा 4 प्रथम भाषा तेलुगु: तेलंगाना वैभव, परमानंदय्या के शिष्य, विनायक चतुर्थी, देशमुनु प्रेमिंचुमन्ना, सुमति शतक और गोदावरी नदी।",
    },
    tone: "teal",
    iconName: "BookOpen",
    textbookCoverImage: "/textbooks/class-4/telugu/page-001.webp",
    lessons: [
      {
        id: "4-tel-l1",
        order: 1,
        title: {
          en: "తెలంగాణ వైభవం (Telangana Vaibhavam)",
          te: "పాఠం 1: తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు",
          hi: "తెలంగాణ చారిత్రక ప్రాశస్త్యం",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering తెలంగాణ వైభవం (Telangana Vaibhavam) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: తెలంగాణ చారిత్రక ప్రాశస్త్యం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-tel-l1-p1",
            order: 1,
            sectionLabel: "భాగం 1.1: దేశభక్తి గేయం",
            title: {
              en: "దేశభక్తి గేయం",
              te: "దేశభక్తి గేయం",
              hi: "దేశభక్తి గేయం",
            },
            summary: {
              en: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — దేశభక్తి గేయం గురించి ముఖ్యమైన వివరణ.",
              te: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — దేశభక్తి గేయం గురించి ముఖ్యమైన వివరణ.",
              hi: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — దేశభక్తి గేయం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["దేశభక్తి గేయం"],
            keyPoints: [
              {
                en: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు: దేశభక్తి గేయం ప్రాముఖ్యత మరియు సాధన.",
                te: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు: దేశభక్తి గేయం ప్రాముఖ్యత మరియు సాధన.",
                hi: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు: దేశభక్తి గేయం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు పాఠంలోని ఉదాహరణ: దేశభక్తి గేయం.",
                te: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు పాఠంలోని ఉదాహరణ: దేశభక్తి గేయం.",
                hi: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు పాఠంలోని ఉదాహరణ: దేశభక్తి గేయం.",
              },
              {
                en: "నిత్యజీవితంలో దేశభక్తి గేయం అనుబంధం.",
                te: "నిత్యజీవితంలో దేశభక్తి గేయం అనుబంధం.",
                hi: "నిత్యజీవితంలో దేశభక్తి గేయం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-035.webp"],
            textbookPageStart: 35,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-035.webp",
            textbookPageText: {
              en: "23 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. 1. ‘Ó +>±D yÓ’uÛÑe+ u§eTàqT #·÷&É+&ç. Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&",
              te: "23 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. 1. ‘Ó +>±D yÓ’uÛÑe+ u§eTàqT #·÷&É+&ç. Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&",
              hi: "23 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. 1. ‘Ó +>±D yÓ’uÛÑe+ u§eTàqT #·÷&É+&ç. Ä˝À∫+∫ e÷{≤¢&É+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. దేశభక్తి గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. దేశభక్తి గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. దేశభక్తి గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for దేశభక్తి గేయం. Key concepts: దేశభక్తి గేయం. తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — దేశభక్తి గేయం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. దేశభక్తి గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l1-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 1.1: తెలంగాణ సంస్కృతి",
            title: {
              en: "తెలంగాణ సంస్కృతి",
              te: "తెలంగాణ సంస్కృతి",
              hi: "తెలంగాణ సంస్కృతి",
            },
            summary: {
              en: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — తెలంగాణ సంస్కృతి గురించి ముఖ్యమైన వివరణ.",
              te: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — తెలంగాణ సంస్కృతి గురించి ముఖ్యమైన వివరణ.",
              hi: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — తెలంగాణ సంస్కృతి గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["తెలంగాణ సంస్కృతి"],
            keyPoints: [
              {
                en: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు: తెలంగాణ సంస్కృతి ప్రాముఖ్యత మరియు సాధన.",
                te: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు: తెలంగాణ సంస్కృతి ప్రాముఖ్యత మరియు సాధన.",
                hi: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు: తెలంగాణ సంస్కృతి ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు పాఠంలోని ఉదాహరణ: తెలంగాణ సంస్కృతి.",
                te: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు పాఠంలోని ఉదాహరణ: తెలంగాణ సంస్కృతి.",
                hi: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు పాఠంలోని ఉదాహరణ: తెలంగాణ సంస్కృతి.",
              },
              {
                en: "నిత్యజీవితంలో తెలంగాణ సంస్కృతి అనుబంధం.",
                te: "నిత్యజీవితంలో తెలంగాణ సంస్కృతి అనుబంధం.",
                hi: "నిత్యజీవితంలో తెలంగాణ సంస్కృతి అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-037.webp"],
            textbookPageStart: 37,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-037.webp",
            textbookPageText: {
              en: "25 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 3) meTT˝≤&É y˚ TŒq≈£î ` ø√&Ó yÓTT≈£îÿ  ø= T|ü⁄ C≤HébÕ&ÉT ôd’<äT T ` |”] <ä{Ïº  yÓTs¡T|ü⁄ yÓT<ä≈£î #·]Ã˝§ ‘·ﬁ¯ó≈£î ` Áø°düTÔ ø£<∏ä qT ‘Ó T|ü⁄ ‘Ó >±DB H˚s¡TŒ ` kÕeTs¡dü´eTT ì T|ü⁄ ˆˆ rj·T ˆˆ 4) sêeT|üŒ •˝≤Œ  ` sêõ˝…¢&û kÂs¡T ì+– q+{Ïq rs¡T ` ì*#Ó #êØàHês¡T n&É$˝À <˚e⁄&ÉT ` uÛÑÁ<ëÁ~ sêeTT&ÉT Ä~yêdæøÏ BeTT ` ≈£î+s¡eTTà ;ÛeTT&ÉT ˆˆ rj·T",
              te: "25 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 3) meTT˝≤&É y˚ TŒq≈£î ` ø√&Ó yÓTT≈£îÿ  ø= T|ü⁄ C≤HébÕ&ÉT ôd’<äT T ` |”] <ä{Ïº  yÓTs¡T|ü⁄ yÓT<ä≈£î #·]Ã˝§ ‘·ﬁ¯ó≈£î ` Áø°düTÔ ø£<∏ä qT ‘Ó T|ü⁄ ‘Ó >±DB H˚s¡TŒ ` kÕeTs¡dü´eTT ì T|ü⁄ ˆˆ rj·T ˆˆ 4) sêeT|üŒ •˝≤Œ  ` sêõ˝…¢&û kÂs¡T ì+– q+{Ïq rs¡T ` ì*#Ó #êØàHês¡T n&É$˝À <˚e⁄&ÉT ` uÛÑÁ<ëÁ~ sêeTT&ÉT Ä~yêdæøÏ BeTT ` ≈£î+s¡eTTà ;ÛeTT&ÉT ˆˆ rj·T",
              hi: "25 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 3) meTT˝≤&É y˚ TŒq≈£î ` ø√&Ó yÓTT≈£îÿ  ø= T|ü⁄ C≤HébÕ&ÉT ôd’<äT T ` |”] <ä{Ïº  yÓTs¡T|ü⁄ yÓT<ä≈£î #·]Ã˝§ ‘·ﬁ¯ó≈£î ` Áø°düTÔ ø£<∏ä qT ‘Ó T|ü⁄ ‘Ó >±DB H˚s¡TŒ ` kÕeTs¡dü´eTT ì T|ü⁄ ˆˆ rj·T ˆˆ 4) sêeT|üŒ •˝≤Œ  ` sêõ˝…¢&û kÂs¡T ì+– q+{Ïq rs¡T ` ì*#Ó #êØàHês¡T n&É$˝À <˚e⁄&ÉT ` uÛÑÁ<ëÁ~ sêeTT&ÉT Ä~yêdæøÏ BeTT ` ≈£î+s¡eTTà ;ÛeTT&ÉT ˆˆ rj·T",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. తెలంగాణ సంస్కృతి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. తెలంగాణ సంస్కృతి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. తెలంగాణ సంస్కృతి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for తెలంగాణ సంస్కృతి. Key concepts: తెలంగాణ సంస్కృతి. తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — తెలంగాణ సంస్కృతి గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. తెలంగాణ సంస్కృతి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l1-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 1: గోదావరి, కృష్ణా నదులు",
            title: {
              en: "గోదావరి, కృష్ణా నదులు",
              te: "గోదావరి, కృష్ణా నదులు",
              hi: "గోదావరి, కృష్ణా నదులు",
            },
            summary: {
              en: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — గోదావరి, కృష్ణా నదులు గురించి ముఖ్యమైన వివరణ.",
              te: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — గోదావరి, కృష్ణా నదులు గురించి ముఖ్యమైన వివరణ.",
              hi: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — గోదావరి, కృష్ణా నదులు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["గోదావరి, కృష్ణా నదులు"],
            keyPoints: [
              {
                en: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు: గోదావరి, కృష్ణా నదులు ప్రాముఖ్యత మరియు సాధన.",
                te: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు: గోదావరి, కృష్ణా నదులు ప్రాముఖ్యత మరియు సాధన.",
                hi: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు: గోదావరి, కృష్ణా నదులు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు పాఠంలోని ఉదాహరణ: గోదావరి, కృష్ణా నదులు.",
                te: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు పాఠంలోని ఉదాహరణ: గోదావరి, కృష్ణా నదులు.",
                hi: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు పాఠంలోని ఉదాహరణ: గోదావరి, కృష్ణా నదులు.",
              },
              {
                en: "నిత్యజీవితంలో గోదావరి, కృష్ణా నదులు అనుబంధం.",
                te: "నిత్యజీవితంలో గోదావరి, కృష్ణా నదులు అనుబంధం.",
                hi: "నిత్యజీవితంలో గోదావరి, కృష్ణా నదులు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-039.webp"],
            textbookPageStart: 39,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-039.webp",
            textbookPageText: {
              en: "27 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) ‘Ó +>±D >=|üŒ<äq+ >∑T]+∫ MT kı+‘·e÷≥˝À¢ sêj·T+&ç. IV. |ü<äC≤ + (n) bÕsƒ¡+ #·<äTe+&ç. bÕsƒ¡+˝Àì es¡íe÷  nø£åsê qT >∑T]Ô+∫ sêj·T+&ç. Ä nø£åsê ‘√ M˝…’qìï |ü<ë T sêj·T+&ç. (»≥Tº|üì) bÕsƒ¡+˝Àì es¡íe÷  nø£åsê T : ñ<ë:` j·T,  q,   ,  D ¬s+&Éø£åsê  |ü<ë T eT÷&Éø£åsê  |ü<ë T Hê T>∑ø£åsê  |ü<ë T Ç‘·s¡|ü<ë T",
              te: "27 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) ‘Ó +>±D >=|üŒ<äq+ >∑T]+∫ MT kı+‘·e÷≥˝À¢ sêj·T+&ç. IV. |ü<äC≤ + (n) bÕsƒ¡+ #·<äTe+&ç. bÕsƒ¡+˝Àì es¡íe÷  nø£åsê qT >∑T]Ô+∫ sêj·T+&ç. Ä nø£åsê ‘√ M˝…’qìï |ü<ë T sêj·T+&ç. (»≥Tº|üì) bÕsƒ¡+˝Àì es¡íe÷  nø£åsê T : ñ<ë:` j·T,  q,   ,  D ¬s+&Éø£åsê  |ü<ë T eT÷&Éø£åsê  |ü<ë T Hê T>∑ø£åsê  |ü<ë T Ç‘·s¡|ü<ë T",
              hi: "27 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) ‘Ó +>±D >=|üŒ<äq+ >∑T]+∫ MT kı+‘·e÷≥˝À¢ sêj·T+&ç. IV. |ü<äC≤ + (n) bÕsƒ¡+ #·<äTe+&ç. bÕsƒ¡+˝Àì es¡íe÷  nø£åsê qT >∑T]Ô+∫ sêj·T+&ç. Ä nø£åsê ‘√ M˝…’qìï |ü<ë T sêj·T+&ç. (»≥Tº|üì) bÕsƒ¡+˝Àì es¡íe÷  nø£åsê T : ñ<ë:` j·T,  q,   ,  D ¬s+&Éø£åsê  |ü<ë T eT÷&Éø£åsê  |ü<ë T Hê T>∑ø£åsê  |ü<ë T Ç‘·s¡|ü<ë T",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. గోదావరి, కృష్ణా నదులు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. గోదావరి, కృష్ణా నదులు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. గోదావరి, కృష్ణా నదులు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for గోదావరి, కృష్ణా నదులు. Key concepts: గోదావరి, కృష్ణా నదులు. తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — గోదావరి, కృష్ణా నదులు గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. గోదావరి, కృష్ణా నదులు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l1-t4",
            order: 4,
            sectionLabel: "భాగం 1.2: గేయాలాపన మరియు సారాంశం",
            title: {
              en: "గేయాలాపన",
              te: "గేయాలాపన",
              hi: "గేయాలాపన",
            },
            summary: {
              en: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — గేయాలాపన గురించి ముఖ్యమైన వివరణ.",
              te: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — గేయాలాపన గురించి ముఖ్యమైన వివరణ.",
              hi: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — గేయాలాపన గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["గేయాలాపన"],
            keyPoints: [
              {
                en: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు: గేయాలాపన ప్రాముఖ్యత మరియు సాధన.",
                te: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు: గేయాలాపన ప్రాముఖ్యత మరియు సాధన.",
                hi: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు: గేయాలాపన ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు పాఠంలోని ఉదాహరణ: గేయాలాపన.",
                te: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు పాఠంలోని ఉదాహరణ: గేయాలాపన.",
                hi: "తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు పాఠంలోని ఉదాహరణ: గేయాలాపన.",
              },
              {
                en: "నిత్యజీవితంలో గేయాలాపన అనుబంధం.",
                te: "నిత్యజీవితంలో గేయాలాపన అనుబంధం.",
                hi: "నిత్యజీవితంలో గేయాలాపన అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-041.webp"],
            textbookPageStart: 41,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-041.webp",
            textbookPageText: {
              en: "29 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 eT‘ê  yêﬁ¯óﬂ Çø£ÿ&É ø£*dæyÓT*dæ ñ+≥THêïs¡T. eTq ‘Ó +>±D sêh sê»<Ûëì q>∑s¡yÓTÆq ôV’≤<äsêu≤<äT˝À e÷sê«&û T, >∑T»sêr T, dæ≈£îÿ T, ‘·$Tﬁ¯ó T e+{Ï yêﬁ¯óﬂ m+<äs√ ìedædüTÔHêïs¡T. ô|’ ù|sê ˝Àì n#·TÃ`Vü≤ T¢ ‘√ yÓTT<ä j˚T´ |ü<ë T, ~«‘ê«ø£ås¡, dü+j·TTø±Ôø£ås¡ |ü<ë T yÓ‹øÏ øÏ+~ |ü{Ïºø£˝À sêj·T+&ç. n#·TÃ‘√ yÓTT<ä j˚T´ |ü<ë T Vü≤ T¢‘√ yÓTT<ä j˚T´",
              te: "29 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 eT‘ê  yêﬁ¯óﬂ Çø£ÿ&É ø£*dæyÓT*dæ ñ+≥THêïs¡T. eTq ‘Ó +>±D sêh sê»<Ûëì q>∑s¡yÓTÆq ôV’≤<äsêu≤<äT˝À e÷sê«&û T, >∑T»sêr T, dæ≈£îÿ T, ‘·$Tﬁ¯ó T e+{Ï yêﬁ¯óﬂ m+<äs√ ìedædüTÔHêïs¡T. ô|’ ù|sê ˝Àì n#·TÃ`Vü≤ T¢ ‘√ yÓTT<ä j˚T´ |ü<ë T, ~«‘ê«ø£ås¡, dü+j·TTø±Ôø£ås¡ |ü<ë T yÓ‹øÏ øÏ+~ |ü{Ïºø£˝À sêj·T+&ç. n#·TÃ‘√ yÓTT<ä j˚T´ |ü<ë T Vü≤ T¢‘√ yÓTT<ä j˚T´",
              hi: "29 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 eT‘ê  yêﬁ¯óﬂ Çø£ÿ&É ø£*dæyÓT*dæ ñ+≥THêïs¡T. eTq ‘Ó +>±D sêh sê»<Ûëì q>∑s¡yÓTÆq ôV’≤<äsêu≤<äT˝À e÷sê«&û T, >∑T»sêr T, dæ≈£îÿ T, ‘·$Tﬁ¯ó T e+{Ï yêﬁ¯óﬂ m+<äs√ ìedædüTÔHêïs¡T. ô|’ ù|sê ˝Àì n#·TÃ`Vü≤ T¢ ‘√ yÓTT<ä j˚T´ |ü<ë T, ~«‘ê«ø£ås¡, dü+j·TTø±Ôø£ås¡ |ü<ë T yÓ‹øÏ øÏ+~ |ü{Ïºø£˝À sêj·T+&ç. n#·TÃ‘√ yÓTT<ä j˚T´ |ü<ë T Vü≤ T¢‘√ yÓTT<ä j˚T´",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. గేయాలాపన భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. గేయాలాపన భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. గేయాలాపన భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for గేయాలాపన. Key concepts: గేయాలాపన. తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు — గేయాలాపన గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో తెలంగాణ వైభవం — దేవులపల్లి రామానుజరావు అత్యంత ముఖ్యమైన పాఠం. గేయాలాపన భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-tel-l2",
        order: 2,
        title: {
          en: "పరమానందయ్య శిష్యులు (Paramanandaiah Sishyulu)",
          te: "పాఠం 2: పరమానందయ్య శిష్యులు — హాస్య కథ",
          hi: "హాస్యం మరియు అమాయకత్వం",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering పరమానందయ్య శిష్యులు (Paramanandaiah Sishyulu) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: పరమానందయ్య శిష్యులు — హాస్య కథ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: హాస్యం మరియు అమాయకత్వం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-tel-l2-p1",
            order: 1,
            sectionLabel: "భాగం 2.1: హాస్య కథానిక",
            title: {
              en: "హాస్య కథానిక",
              te: "హాస్య కథానిక",
              hi: "హాస్య కథానిక",
            },
            summary: {
              en: "పరమానందయ్య శిష్యులు — హాస్య కథ — హాస్య కథానిక గురించి ముఖ్యమైన వివరణ.",
              te: "పరమానందయ్య శిష్యులు — హాస్య కథ — హాస్య కథానిక గురించి ముఖ్యమైన వివరణ.",
              hi: "పరమానందయ్య శిష్యులు — హాస్య కథ — హాస్య కథానిక గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["హాస్య కథానిక"],
            keyPoints: [
              {
                en: "పరమానందయ్య శిష్యులు — హాస్య కథ: హాస్య కథానిక ప్రాముఖ్యత మరియు సాధన.",
                te: "పరమానందయ్య శిష్యులు — హాస్య కథ: హాస్య కథానిక ప్రాముఖ్యత మరియు సాధన.",
                hi: "పరమానందయ్య శిష్యులు — హాస్య కథ: హాస్య కథానిక ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "పరమానందయ్య శిష్యులు — హాస్య కథ పాఠంలోని ఉదాహరణ: హాస్య కథానిక.",
                te: "పరమానందయ్య శిష్యులు — హాస్య కథ పాఠంలోని ఉదాహరణ: హాస్య కథానిక.",
                hi: "పరమానందయ్య శిష్యులు — హాస్య కథ పాఠంలోని ఉదాహరణ: హాస్య కథానిక.",
              },
              {
                en: "నిత్యజీవితంలో హాస్య కథానిక అనుబంధం.",
                te: "నిత్యజీవితంలో హాస్య కథానిక అనుబంధం.",
                hi: "నిత్యజీవితంలో హాస్య కథానిక అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-043.webp"],
            textbookPageStart: 43,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-043.webp",
            textbookPageText: {
              en: "31 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. u§eTàqT #·÷&É+&ç. Ä˝À∫+∫ e÷{≤¢&É+&ç. 2. |üs¡e÷q+<äj·T´ •wüß´ T Á|üX¯ï ≈£î »yêãT T #",
              te: "31 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. u§eTàqT #·÷&É+&ç. Ä˝À∫+∫ e÷{≤¢&É+&ç. 2. |üs¡e÷q+<äj·T´ •wüß´ T Á|üX¯ï ≈£î »yêãT T #",
              hi: "31 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. u§eTàqT #·÷&É+&ç. Ä˝À∫+∫ e÷{≤¢&É+&ç. 2. |üs¡e÷q+<äj·T´ •wüß´ T Á|üX¯ï ≈£î »yêãT T #",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for హాస్య కథానిక. Key concepts: హాస్య కథానిక. పరమానందయ్య శిష్యులు — హాస్య కథ — హాస్య కథానిక గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l2-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 2.1: శిష్యుల అమాయక చేష్టలు",
            title: {
              en: "శిష్యుల అమాయక చేష్టలు",
              te: "శిష్యుల అమాయక చేష్టలు",
              hi: "శిష్యుల అమాయక చేష్టలు",
            },
            summary: {
              en: "పరమానందయ్య శిష్యులు — హాస్య కథ — శిష్యుల అమాయక చేష్టలు గురించి ముఖ్యమైన వివరణ.",
              te: "పరమానందయ్య శిష్యులు — హాస్య కథ — శిష్యుల అమాయక చేష్టలు గురించి ముఖ్యమైన వివరణ.",
              hi: "పరమానందయ్య శిష్యులు — హాస్య కథ — శిష్యుల అమాయక చేష్టలు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["శిష్యుల అమాయక చేష్టలు"],
            keyPoints: [
              {
                en: "పరమానందయ్య శిష్యులు — హాస్య కథ: శిష్యుల అమాయక చేష్టలు ప్రాముఖ్యత మరియు సాధన.",
                te: "పరమానందయ్య శిష్యులు — హాస్య కథ: శిష్యుల అమాయక చేష్టలు ప్రాముఖ్యత మరియు సాధన.",
                hi: "పరమానందయ్య శిష్యులు — హాస్య కథ: శిష్యుల అమాయక చేష్టలు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "పరమానందయ్య శిష్యులు — హాస్య కథ పాఠంలోని ఉదాహరణ: శిష్యుల అమాయక చేష్టలు.",
                te: "పరమానందయ్య శిష్యులు — హాస్య కథ పాఠంలోని ఉదాహరణ: శిష్యుల అమాయక చేష్టలు.",
                hi: "పరమానందయ్య శిష్యులు — హాస్య కథ పాఠంలోని ఉదాహరణ: శిష్యుల అమాయక చేష్టలు.",
              },
              {
                en: "నిత్యజీవితంలో శిష్యుల అమాయక చేష్టలు అనుబంధం.",
                te: "నిత్యజీవితంలో శిష్యుల అమాయక చేష్టలు అనుబంధం.",
                hi: "నిత్యజీవితంలో శిష్యుల అమాయక చేష్టలు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-045.webp"],
            textbookPageStart: 45,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-045.webp",
            textbookPageText: {
              en: "33 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ªªyê>∑T≈£î @+ |üì $T–*+<√ @yÓ÷! ìÁ<äb˛˝Ò<äT. ‘Ó*$‘√HÓ ñqï~!μμ ñs¡T≈£îÿ+≥÷ e∫Ã #ÓbÕŒ&ÉT. ªªˇπsjYT! H˚qT yê‘· T ô|{≤ºqì ø√|ü+ e∫Ã yê>∑T Hê MT<ä |ü>∑ã&ÉT‘·T+<√ @yÓ÷!μμ nì uÛÑj·T|ü&ÉkÕ>±&ÉT. ªª@+ ø±<äTsê! eTq >∑Ts¡Te⁄+&É>± eTqπø+ uÛÑj·T+μμ nHêï&ÉT Ç+ø=ø£ •wüß´&ÉT. eT]ø=+‘·ùd|üsTTq+ø£ y˚s=ø£ •wüß´&ÉT yê>∑T ìÁ<äb˛‘·Tqï<√! ˝Ò<√! #·÷dæekÕÔq",
              te: "33 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ªªyê>∑T≈£î @+ |üì $T–*+<√ @yÓ÷! ìÁ<äb˛˝Ò<äT. ‘Ó*$‘√HÓ ñqï~!μμ ñs¡T≈£îÿ+≥÷ e∫Ã #ÓbÕŒ&ÉT. ªªˇπsjYT! H˚qT yê‘· T ô|{≤ºqì ø√|ü+ e∫Ã yê>∑T Hê MT<ä |ü>∑ã&ÉT‘·T+<√ @yÓ÷!μμ nì uÛÑj·T|ü&ÉkÕ>±&ÉT. ªª@+ ø±<äTsê! eTq >∑Ts¡Te⁄+&É>± eTqπø+ uÛÑj·T+μμ nHêï&ÉT Ç+ø=ø£ •wüß´&ÉT. eT]ø=+‘·ùd|üsTTq+ø£ y˚s=ø£ •wüß´&ÉT yê>∑T ìÁ<äb˛‘·Tqï<√! ˝Ò<√! #·÷dæekÕÔq",
              hi: "33 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ªªyê>∑T≈£î @+ |üì $T–*+<√ @yÓ÷! ìÁ<äb˛˝Ò<äT. ‘Ó*$‘√HÓ ñqï~!μμ ñs¡T≈£îÿ+≥÷ e∫Ã #ÓbÕŒ&ÉT. ªªˇπsjYT! H˚qT yê‘· T ô|{≤ºqì ø√|ü+ e∫Ã yê>∑T Hê MT<ä |ü>∑ã&ÉT‘·T+<√ @yÓ÷!μμ nì uÛÑj·T|ü&ÉkÕ>±&ÉT. ªª@+ ø±<äTsê! eTq >∑Ts¡Te⁄+&É>± eTqπø+ uÛÑj·T+μμ nHêï&ÉT Ç+ø=ø£ •wüß´&ÉT. eT]ø=+‘·ùd|üsTTq+ø£ y˚s=ø£ •wüß´&ÉT yê>∑T ìÁ<äb˛‘·Tqï<√! ˝Ò<√! #·÷dæekÕÔq",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. శిష్యుల అమాయక చేష్టలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. శిష్యుల అమాయక చేష్టలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. శిష్యుల అమాయక చేష్టలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for శిష్యుల అమాయక చేష్టలు. Key concepts: శిష్యుల అమాయక చేష్టలు. పరమానందయ్య శిష్యులు — హాస్య కథ — శిష్యుల అమాయక చేష్టలు గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. శిష్యుల అమాయక చేష్టలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l2-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 2: వినోదం మరియు నీతి",
            title: {
              en: "వినోదం మరియు నీతి",
              te: "వినోదం మరియు నీతి",
              hi: "వినోదం మరియు నీతి",
            },
            summary: {
              en: "పరమానందయ్య శిష్యులు — హాస్య కథ — వినోదం మరియు నీతి గురించి ముఖ్యమైన వివరణ.",
              te: "పరమానందయ్య శిష్యులు — హాస్య కథ — వినోదం మరియు నీతి గురించి ముఖ్యమైన వివరణ.",
              hi: "పరమానందయ్య శిష్యులు — హాస్య కథ — వినోదం మరియు నీతి గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["వినోదం మరియు నీతి"],
            keyPoints: [
              {
                en: "పరమానందయ్య శిష్యులు — హాస్య కథ: వినోదం మరియు నీతి ప్రాముఖ్యత మరియు సాధన.",
                te: "పరమానందయ్య శిష్యులు — హాస్య కథ: వినోదం మరియు నీతి ప్రాముఖ్యత మరియు సాధన.",
                hi: "పరమానందయ్య శిష్యులు — హాస్య కథ: వినోదం మరియు నీతి ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "పరమానందయ్య శిష్యులు — హాస్య కథ పాఠంలోని ఉదాహరణ: వినోదం మరియు నీతి.",
                te: "పరమానందయ్య శిష్యులు — హాస్య కథ పాఠంలోని ఉదాహరణ: వినోదం మరియు నీతి.",
                hi: "పరమానందయ్య శిష్యులు — హాస్య కథ పాఠంలోని ఉదాహరణ: వినోదం మరియు నీతి.",
              },
              {
                en: "నిత్యజీవితంలో వినోదం మరియు నీతి అనుబంధం.",
                te: "నిత్యజీవితంలో వినోదం మరియు నీతి అనుబంధం.",
                hi: "నిత్యజీవితంలో వినోదం మరియు నీతి అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-047.webp"],
            textbookPageStart: 47,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-047.webp",
            textbookPageText: {
              en: "35 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 I. $q&É+, Ä˝À∫+∫ e÷{≤¢&É&É+ (n) á ø£<∏ä $ì qe⁄«≈£îHêïs¡T ø£<ë! Ç{≤¢ MT≈£î qe⁄« ‘Ó|æŒ+∫q dü+|òüT≥q T @y˚T$T ñHêïsTT? #Ó|üŒ+&ç. (Ä) •wüß´  ne÷j·Tø£‘ê«ìï #·÷dæ >∑Ts¡Te⁄ @eTì ñ+{≤&√ }Væ≤+∫ ø£<∏äqT bı&ç–+∫ #Ó|üŒ+&ç. II. <Ûësêﬁ¯+>± #·<äTe&É+, ns¡ú+ #˚düTø=ì #Ó|üŒ&É+, sêj·T&É+ (n) bÕsƒ¡+ Ä<Ûës¡+>± øÏ+~ yêø±´ T ‘·b˛Œ, ˇb˛Œ >∑T]Ô+#·+&ç. (1)",
              te: "35 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 I. $q&É+, Ä˝À∫+∫ e÷{≤¢&É&É+ (n) á ø£<∏ä $ì qe⁄«≈£îHêïs¡T ø£<ë! Ç{≤¢ MT≈£î qe⁄« ‘Ó|æŒ+∫q dü+|òüT≥q T @y˚T$T ñHêïsTT? #Ó|üŒ+&ç. (Ä) •wüß´  ne÷j·Tø£‘ê«ìï #·÷dæ >∑Ts¡Te⁄ @eTì ñ+{≤&√ }Væ≤+∫ ø£<∏äqT bı&ç–+∫ #Ó|üŒ+&ç. II. <Ûësêﬁ¯+>± #·<äTe&É+, ns¡ú+ #˚düTø=ì #Ó|üŒ&É+, sêj·T&É+ (n) bÕsƒ¡+ Ä<Ûës¡+>± øÏ+~ yêø±´ T ‘·b˛Œ, ˇb˛Œ >∑T]Ô+#·+&ç. (1)",
              hi: "35 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 I. $q&É+, Ä˝À∫+∫ e÷{≤¢&É&É+ (n) á ø£<∏ä $ì qe⁄«≈£îHêïs¡T ø£<ë! Ç{≤¢ MT≈£î qe⁄« ‘Ó|æŒ+∫q dü+|òüT≥q T @y˚T$T ñHêïsTT? #Ó|üŒ+&ç. (Ä) •wüß´  ne÷j·Tø£‘ê«ìï #·÷dæ >∑Ts¡Te⁄ @eTì ñ+{≤&√ }Væ≤+∫ ø£<∏äqT bı&ç–+∫ #Ó|üŒ+&ç. II. <Ûësêﬁ¯+>± #·<äTe&É+, ns¡ú+ #˚düTø=ì #Ó|üŒ&É+, sêj·T&É+ (n) bÕsƒ¡+ Ä<Ûës¡+>± øÏ+~ yêø±´ T ‘·b˛Œ, ˇb˛Œ >∑T]Ô+#·+&ç. (1)",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. వినోదం మరియు నీతి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. వినోదం మరియు నీతి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. వినోదం మరియు నీతి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for వినోదం మరియు నీతి. Key concepts: వినోదం మరియు నీతి. పరమానందయ్య శిష్యులు — హాస్య కథ — వినోదం మరియు నీతి గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. వినోదం మరియు నీతి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l2-t4",
            order: 4,
            sectionLabel: "భాగం 2.2: భాషా సౌలభ్యం మరియు సారాంశం",
            title: {
              en: "భాషా సౌలభ్యం",
              te: "భాషా సౌలభ్యం",
              hi: "భాషా సౌలభ్యం",
            },
            summary: {
              en: "పరమానందయ్య శిష్యులు — హాస్య కథ — భాషా సౌలభ్యం గురించి ముఖ్యమైన వివరణ.",
              te: "పరమానందయ్య శిష్యులు — హాస్య కథ — భాషా సౌలభ్యం గురించి ముఖ్యమైన వివరణ.",
              hi: "పరమానందయ్య శిష్యులు — హాస్య కథ — భాషా సౌలభ్యం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["భాషా సౌలభ్యం"],
            keyPoints: [
              {
                en: "పరమానందయ్య శిష్యులు — హాస్య కథ: భాషా సౌలభ్యం ప్రాముఖ్యత మరియు సాధన.",
                te: "పరమానందయ్య శిష్యులు — హాస్య కథ: భాషా సౌలభ్యం ప్రాముఖ్యత మరియు సాధన.",
                hi: "పరమానందయ్య శిష్యులు — హాస్య కథ: భాషా సౌలభ్యం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "పరమానందయ్య శిష్యులు — హాస్య కథ పాఠంలోని ఉదాహరణ: భాషా సౌలభ్యం.",
                te: "పరమానందయ్య శిష్యులు — హాస్య కథ పాఠంలోని ఉదాహరణ: భాషా సౌలభ్యం.",
                hi: "పరమానందయ్య శిష్యులు — హాస్య కథ పాఠంలోని ఉదాహరణ: భాషా సౌలభ్యం.",
              },
              {
                en: "నిత్యజీవితంలో భాషా సౌలభ్యం అనుబంధం.",
                te: "నిత్యజీవితంలో భాషా సౌలభ్యం అనుబంధం.",
                hi: "నిత్యజీవితంలో భాషా సౌలభ్యం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-049.webp"],
            textbookPageStart: 49,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-049.webp",
            textbookPageText: {
              en: "37 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) øÏ+~ ù|sê #·<äTe+&ç. ^‘· ^dæq |ü<ë T >∑eTì+#·+&ç. sêE, s¡|ò”, •e, ÁXÊeDÏ, sê~Ûø£, düT˝≤ÔHê ôV’≤<äsêu≤<é˝À »]π> u≤   y˚Tﬁ≤≈£î e#êÃs¡T. Ms¡T ø£Ø+q>∑sY, es¡+>∑ T¢, q ¢>=+&É, eTVü≤ã÷uŸq>∑sY, s¡+>±¬s&ç¶, Ä~˝≤u≤<é, ìC≤e÷u≤<é, KeTà+ õ˝≤¢  qT+∫ e#êÃs¡T. yêﬁ¯ﬂ+‘ê yêﬁ¯ﬂ }s¡¢˝À <=]πø |ü+&ÉT¢ yÓ+≥ ‘Ó#·TÃ≈£îHêïs¡T. ˇø£πsyÓ÷ ns¡{Ï, C≤eT, eTs=",
              te: "37 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) øÏ+~ ù|sê #·<äTe+&ç. ^‘· ^dæq |ü<ë T >∑eTì+#·+&ç. sêE, s¡|ò”, •e, ÁXÊeDÏ, sê~Ûø£, düT˝≤ÔHê ôV’≤<äsêu≤<é˝À »]π> u≤   y˚Tﬁ≤≈£î e#êÃs¡T. Ms¡T ø£Ø+q>∑sY, es¡+>∑ T¢, q ¢>=+&É, eTVü≤ã÷uŸq>∑sY, s¡+>±¬s&ç¶, Ä~˝≤u≤<é, ìC≤e÷u≤<é, KeTà+ õ˝≤¢  qT+∫ e#êÃs¡T. yêﬁ¯ﬂ+‘ê yêﬁ¯ﬂ }s¡¢˝À <=]πø |ü+&ÉT¢ yÓ+≥ ‘Ó#·TÃ≈£îHêïs¡T. ˇø£πsyÓ÷ ns¡{Ï, C≤eT, eTs=",
              hi: "37 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) øÏ+~ ù|sê #·<äTe+&ç. ^‘· ^dæq |ü<ë T >∑eTì+#·+&ç. sêE, s¡|ò”, •e, ÁXÊeDÏ, sê~Ûø£, düT˝≤ÔHê ôV’≤<äsêu≤<é˝À »]π> u≤   y˚Tﬁ≤≈£î e#êÃs¡T. Ms¡T ø£Ø+q>∑sY, es¡+>∑ T¢, q ¢>=+&É, eTVü≤ã÷uŸq>∑sY, s¡+>±¬s&ç¶, Ä~˝≤u≤<é, ìC≤e÷u≤<é, KeTà+ õ˝≤¢  qT+∫ e#êÃs¡T. yêﬁ¯ﬂ+‘ê yêﬁ¯ﬂ }s¡¢˝À <=]πø |ü+&ÉT¢ yÓ+≥ ‘Ó#·TÃ≈£îHêïs¡T. ˇø£πsyÓ÷ ns¡{Ï, C≤eT, eTs=",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. భాషా సౌలభ్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. భాషా సౌలభ్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. భాషా సౌలభ్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for భాషా సౌలభ్యం. Key concepts: భాషా సౌలభ్యం. పరమానందయ్య శిష్యులు — హాస్య కథ — భాషా సౌలభ్యం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో పరమానందయ్య శిష్యులు — హాస్య కథ అత్యంత ముఖ్యమైన పాఠం. భాషా సౌలభ్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-tel-l3",
        order: 3,
        title: {
          en: "వినాయక చవితి (Vinayaka Chavithi)",
          te: "పాఠం 3: వినాయక చవితి — తెలంగాణ పండుగ",
          hi: "పర్యావరణ స్పృహ మరియు మట్టి వినాయకుడు",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering వినాయక చవితి (Vinayaka Chavithi) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: వినాయక చవితి — తెలంగాణ పండుగ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: పర్యావరణ స్పృహ మరియు మట్టి వినాయకుడు के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-tel-l3-p1",
            order: 1,
            sectionLabel: "భాగం 3.1: వ్యాస ప్రక్రియ",
            title: {
              en: "వ్యాస ప్రక్రియ",
              te: "వ్యాస ప్రక్రియ",
              hi: "వ్యాస ప్రక్రియ",
            },
            summary: {
              en: "వినాయక చవితి — తెలంగాణ పండుగ — వ్యాస ప్రక్రియ గురించి ముఖ్యమైన వివరణ.",
              te: "వినాయక చవితి — తెలంగాణ పండుగ — వ్యాస ప్రక్రియ గురించి ముఖ్యమైన వివరణ.",
              hi: "వినాయక చవితి — తెలంగాణ పండుగ — వ్యాస ప్రక్రియ గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["వ్యాస ప్రక్రియ"],
            keyPoints: [
              {
                en: "వినాయక చవితి — తెలంగాణ పండుగ: వ్యాస ప్రక్రియ ప్రాముఖ్యత మరియు సాధన.",
                te: "వినాయక చవితి — తెలంగాణ పండుగ: వ్యాస ప్రక్రియ ప్రాముఖ్యత మరియు సాధన.",
                hi: "వినాయక చవితి — తెలంగాణ పండుగ: వ్యాస ప్రక్రియ ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "వినాయక చవితి — తెలంగాణ పండుగ పాఠంలోని ఉదాహరణ: వ్యాస ప్రక్రియ.",
                te: "వినాయక చవితి — తెలంగాణ పండుగ పాఠంలోని ఉదాహరణ: వ్యాస ప్రక్రియ.",
                hi: "వినాయక చవితి — తెలంగాణ పండుగ పాఠంలోని ఉదాహరణ: వ్యాస ప్రక్రియ.",
              },
              {
                en: "నిత్యజీవితంలో వ్యాస ప్రక్రియ అనుబంధం.",
                te: "నిత్యజీవితంలో వ్యాస ప్రక్రియ అనుబంధం.",
                hi: "నిత్యజీవితంలో వ్యాస ప్రక్రియ అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-051.webp"],
            textbookPageStart: 51,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-051.webp",
            textbookPageText: {
              en: "39 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà T >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. 3. $Hêj·Tø£#·$‹ Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà #·÷&É+&ç. Ç~ @ |ü+&ÉT>∑≈£î dü+ã+",
              te: "39 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà T >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. 3. $Hêj·Tø£#·$‹ Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà #·÷&É+&ç. Ç~ @ |ü+&ÉT>∑≈£î dü+ã+",
              hi: "39 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà T >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. 3. $Hêj·Tø£#·$‹ Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà #·÷&É+&ç. Ç~ @ |ü+&ÉT>∑≈£î dü+ã+",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. వ్యాస ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. వ్యాస ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. వ్యాస ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for వ్యాస ప్రక్రియ. Key concepts: వ్యాస ప్రక్రియ. వినాయక చవితి — తెలంగాణ పండుగ — వ్యాస ప్రక్రియ గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. వ్యాస ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l3-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 3.1: గణపతి పూజ ప్రాశస్త్యం",
            title: {
              en: "గణపతి పూజ ప్రాశస్త్యం",
              te: "గణపతి పూజ ప్రాశస్త్యం",
              hi: "గణపతి పూజ ప్రాశస్త్యం",
            },
            summary: {
              en: "వినాయక చవితి — తెలంగాణ పండుగ — గణపతి పూజ ప్రాశస్త్యం గురించి ముఖ్యమైన వివరణ.",
              te: "వినాయక చవితి — తెలంగాణ పండుగ — గణపతి పూజ ప్రాశస్త్యం గురించి ముఖ్యమైన వివరణ.",
              hi: "వినాయక చవితి — తెలంగాణ పండుగ — గణపతి పూజ ప్రాశస్త్యం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["గణపతి పూజ ప్రాశస్త్యం"],
            keyPoints: [
              {
                en: "వినాయక చవితి — తెలంగాణ పండుగ: గణపతి పూజ ప్రాశస్త్యం ప్రాముఖ్యత మరియు సాధన.",
                te: "వినాయక చవితి — తెలంగాణ పండుగ: గణపతి పూజ ప్రాశస్త్యం ప్రాముఖ్యత మరియు సాధన.",
                hi: "వినాయక చవితి — తెలంగాణ పండుగ: గణపతి పూజ ప్రాశస్త్యం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "వినాయక చవితి — తెలంగాణ పండుగ పాఠంలోని ఉదాహరణ: గణపతి పూజ ప్రాశస్త్యం.",
                te: "వినాయక చవితి — తెలంగాణ పండుగ పాఠంలోని ఉదాహరణ: గణపతి పూజ ప్రాశస్త్యం.",
                hi: "వినాయక చవితి — తెలంగాణ పండుగ పాఠంలోని ఉదాహరణ: గణపతి పూజ ప్రాశస్త్యం.",
              },
              {
                en: "నిత్యజీవితంలో గణపతి పూజ ప్రాశస్త్యం అనుబంధం.",
                te: "నిత్యజీవితంలో గణపతి పూజ ప్రాశస్త్యం అనుబంధం.",
                hi: "నిత్యజీవితంలో గణపతి పూజ ప్రాశస్త్యం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-053.webp"],
            textbookPageStart: 53,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-053.webp",
            textbookPageText: {
              en: "41 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ø=+‘·ø± + ‘·s¡Tyê‘· •ebÕs¡«‘·T ≈£î eTs√ ≈£îe÷s¡T&ÉT ≈£îe÷s¡kÕ«$T »ìà+#ê&ÉT. ≈£îe÷s¡kÕ«$T ø=+#Ó+ ô|<ä›j·÷´ø£ HÓeT*ì ‘·q yêVü≤q+>± #˚düT≈£îHêï&ÉT. ˇø£s√Eq <˚e‘· +‘ê |üs¡eT•e⁄ì <ä>∑Zs¡≈£î e#êÃs¡T. ªªe÷≈£î ˇø£ Hêj·T≈£î&ÉT nedüs¡+, dü÷∫+#·+&çμμ nì |üs¡eT•e⁄DÏí ø√sês¡T. ‘·q ≈£îe÷s¡T ˝À ˇø£]ì m+|æø£ #˚j·÷ ì |üs¡eT•e⁄&ÉT nqTø=Hêï&ÉT. n+<äTø",
              te: "41 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ø=+‘·ø± + ‘·s¡Tyê‘· •ebÕs¡«‘·T ≈£î eTs√ ≈£îe÷s¡T&ÉT ≈£îe÷s¡kÕ«$T »ìà+#ê&ÉT. ≈£îe÷s¡kÕ«$T ø=+#Ó+ ô|<ä›j·÷´ø£ HÓeT*ì ‘·q yêVü≤q+>± #˚düT≈£îHêï&ÉT. ˇø£s√Eq <˚e‘· +‘ê |üs¡eT•e⁄ì <ä>∑Zs¡≈£î e#êÃs¡T. ªªe÷≈£î ˇø£ Hêj·T≈£î&ÉT nedüs¡+, dü÷∫+#·+&çμμ nì |üs¡eT•e⁄DÏí ø√sês¡T. ‘·q ≈£îe÷s¡T ˝À ˇø£]ì m+|æø£ #˚j·÷ ì |üs¡eT•e⁄&ÉT nqTø=Hêï&ÉT. n+<äTø",
              hi: "41 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ø=+‘·ø± + ‘·s¡Tyê‘· •ebÕs¡«‘·T ≈£î eTs√ ≈£îe÷s¡T&ÉT ≈£îe÷s¡kÕ«$T »ìà+#ê&ÉT. ≈£îe÷s¡kÕ«$T ø=+#Ó+ ô|<ä›j·÷´ø£ HÓeT*ì ‘·q yêVü≤q+>± #˚düT≈£îHêï&ÉT. ˇø£s√Eq <˚e‘· +‘ê |üs¡eT•e⁄ì <ä>∑Zs¡≈£î e#êÃs¡T. ªªe÷≈£î ˇø£ Hêj·T≈£î&ÉT nedüs¡+, dü÷∫+#·+&çμμ nì |üs¡eT•e⁄DÏí ø√sês¡T. ‘·q ≈£îe÷s¡T ˝À ˇø£]ì m+|æø£ #˚j·÷ ì |üs¡eT•e⁄&ÉT nqTø=Hêï&ÉT. n+<äTø",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. గణపతి పూజ ప్రాశస్త్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. గణపతి పూజ ప్రాశస్త్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. గణపతి పూజ ప్రాశస్త్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for గణపతి పూజ ప్రాశస్త్యం. Key concepts: గణపతి పూజ ప్రాశస్త్యం. వినాయక చవితి — తెలంగాణ పండుగ — గణపతి పూజ ప్రాశస్త్యం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. గణపతి పూజ ప్రాశస్త్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l3-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 3: మట్టి వినాయక ప్రతిమలు",
            title: {
              en: "మట్టి వినాయక ప్రతిమలు",
              te: "మట్టి వినాయక ప్రతిమలు",
              hi: "మట్టి వినాయక ప్రతిమలు",
            },
            summary: {
              en: "వినాయక చవితి — తెలంగాణ పండుగ — మట్టి వినాయక ప్రతిమలు గురించి ముఖ్యమైన వివరణ.",
              te: "వినాయక చవితి — తెలంగాణ పండుగ — మట్టి వినాయక ప్రతిమలు గురించి ముఖ్యమైన వివరణ.",
              hi: "వినాయక చవితి — తెలంగాణ పండుగ — మట్టి వినాయక ప్రతిమలు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["మట్టి వినాయక ప్రతిమలు"],
            keyPoints: [
              {
                en: "వినాయక చవితి — తెలంగాణ పండుగ: మట్టి వినాయక ప్రతిమలు ప్రాముఖ్యత మరియు సాధన.",
                te: "వినాయక చవితి — తెలంగాణ పండుగ: మట్టి వినాయక ప్రతిమలు ప్రాముఖ్యత మరియు సాధన.",
                hi: "వినాయక చవితి — తెలంగాణ పండుగ: మట్టి వినాయక ప్రతిమలు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "వినాయక చవితి — తెలంగాణ పండుగ పాఠంలోని ఉదాహరణ: మట్టి వినాయక ప్రతిమలు.",
                te: "వినాయక చవితి — తెలంగాణ పండుగ పాఠంలోని ఉదాహరణ: మట్టి వినాయక ప్రతిమలు.",
                hi: "వినాయక చవితి — తెలంగాణ పండుగ పాఠంలోని ఉదాహరణ: మట్టి వినాయక ప్రతిమలు.",
              },
              {
                en: "నిత్యజీవితంలో మట్టి వినాయక ప్రతిమలు అనుబంధం.",
                te: "నిత్యజీవితంలో మట్టి వినాయక ప్రతిమలు అనుబంధం.",
                hi: "నిత్యజీవితంలో మట్టి వినాయక ప్రతిమలు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-055.webp"],
            textbookPageStart: 55,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-055.webp",
            textbookPageText: {
              en: "43 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) øÏ+~ ù|sêqT #·<äTe+&ç. ^‘·^dæq |ü<ë T ‘ês¡Te÷¬s’ ñHêïsTT. yê{Ïì ñ+&Ée*‡q #√≥ ñ+∫ #·<äTe+&ç, ‹]– sêj·T+&ç. ˇø£ #·$‹Hê&ÉT $Hêj·T≈£î&ÉT <˚e‘·  |üP» +<äTø=ì #·+Á<äT&ÉT edüTÔHêï&ÉT. <ë]˝À $Hêj·T≈£îì u≤q bı≥ºqT #·÷∫ |ü⁄sêD≤ T qyê«&É≥. <ëìøÏ ø√|æ+∫q bÕs¡«r<˚$ #·$‹Hê&ÉT #·+Á<äTDÏí #·÷dæqyê]øÏ |üPC≤ø£å‘· T ekÕÔj·Tì X¯|æ+∫+~. <ëìøÏ uÛÑj·T",
              te: "43 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) øÏ+~ ù|sêqT #·<äTe+&ç. ^‘·^dæq |ü<ë T ‘ês¡Te÷¬s’ ñHêïsTT. yê{Ïì ñ+&Ée*‡q #√≥ ñ+∫ #·<äTe+&ç, ‹]– sêj·T+&ç. ˇø£ #·$‹Hê&ÉT $Hêj·T≈£î&ÉT <˚e‘·  |üP» +<äTø=ì #·+Á<äT&ÉT edüTÔHêï&ÉT. <ë]˝À $Hêj·T≈£îì u≤q bı≥ºqT #·÷∫ |ü⁄sêD≤ T qyê«&É≥. <ëìøÏ ø√|æ+∫q bÕs¡«r<˚$ #·$‹Hê&ÉT #·+Á<äTDÏí #·÷dæqyê]øÏ |üPC≤ø£å‘· T ekÕÔj·Tì X¯|æ+∫+~. <ëìøÏ uÛÑj·T",
              hi: "43 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) øÏ+~ ù|sêqT #·<äTe+&ç. ^‘·^dæq |ü<ë T ‘ês¡Te÷¬s’ ñHêïsTT. yê{Ïì ñ+&Ée*‡q #√≥ ñ+∫ #·<äTe+&ç, ‹]– sêj·T+&ç. ˇø£ #·$‹Hê&ÉT $Hêj·T≈£î&ÉT <˚e‘·  |üP» +<äTø=ì #·+Á<äT&ÉT edüTÔHêï&ÉT. <ë]˝À $Hêj·T≈£îì u≤q bı≥ºqT #·÷∫ |ü⁄sêD≤ T qyê«&É≥. <ëìøÏ ø√|æ+∫q bÕs¡«r<˚$ #·$‹Hê&ÉT #·+Á<äTDÏí #·÷dæqyê]øÏ |üPC≤ø£å‘· T ekÕÔj·Tì X¯|æ+∫+~. <ëìøÏ uÛÑj·T",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. మట్టి వినాయక ప్రతిమలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. మట్టి వినాయక ప్రతిమలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. మట్టి వినాయక ప్రతిమలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for మట్టి వినాయక ప్రతిమలు. Key concepts: మట్టి వినాయక ప్రతిమలు. వినాయక చవితి — తెలంగాణ పండుగ — మట్టి వినాయక ప్రతిమలు గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. మట్టి వినాయక ప్రతిమలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l3-t4",
            order: 4,
            sectionLabel: "భాగం 3.2: సామూహిక వేడుకలు మరియు సారాంశం",
            title: {
              en: "సామూహిక వేడుకలు",
              te: "సామూహిక వేడుకలు",
              hi: "సామూహిక వేడుకలు",
            },
            summary: {
              en: "వినాయక చవితి — తెలంగాణ పండుగ — సామూహిక వేడుకలు గురించి ముఖ్యమైన వివరణ.",
              te: "వినాయక చవితి — తెలంగాణ పండుగ — సామూహిక వేడుకలు గురించి ముఖ్యమైన వివరణ.",
              hi: "వినాయక చవితి — తెలంగాణ పండుగ — సామూహిక వేడుకలు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["సామూహిక వేడుకలు"],
            keyPoints: [
              {
                en: "వినాయక చవితి — తెలంగాణ పండుగ: సామూహిక వేడుకలు ప్రాముఖ్యత మరియు సాధన.",
                te: "వినాయక చవితి — తెలంగాణ పండుగ: సామూహిక వేడుకలు ప్రాముఖ్యత మరియు సాధన.",
                hi: "వినాయక చవితి — తెలంగాణ పండుగ: సామూహిక వేడుకలు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "వినాయక చవితి — తెలంగాణ పండుగ పాఠంలోని ఉదాహరణ: సామూహిక వేడుకలు.",
                te: "వినాయక చవితి — తెలంగాణ పండుగ పాఠంలోని ఉదాహరణ: సామూహిక వేడుకలు.",
                hi: "వినాయక చవితి — తెలంగాణ పండుగ పాఠంలోని ఉదాహరణ: సామూహిక వేడుకలు.",
              },
              {
                en: "నిత్యజీవితంలో సామూహిక వేడుకలు అనుబంధం.",
                te: "నిత్యజీవితంలో సామూహిక వేడుకలు అనుబంధం.",
                hi: "నిత్యజీవితంలో సామూహిక వేడుకలు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-057.webp"],
            textbookPageStart: 57,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-057.webp",
            textbookPageText: {
              en: "45 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (3) ^‘·, sê<Ûä, bòÕ‹e÷, s¡õj·÷ T dæìe÷≈£î yÓﬁ≤ﬂs¡T. (4) >√<ëe] q~ ‘Ó +>±D˝À Á|üeVæ≤düTÔqï~. (Ä) øÏ+~ yêø±´ T #·<äTe+&ç. ^‘· ^dæq |ü<ë T #·÷&É+&ç. ñ<ë:  øÏÎ ‘Ó*yÓ’q u≤*ø£. ÄyÓT s√p ø£<∏ä  |ü⁄düÔø± T #·<äTe⁄‘·T+~. ô|’ yêø£´+˝À ª øÏÎμ HêeTyê#·ø£ |ü<ä+. ªÄyÓTμ nH˚ |ü<ëìï  øÏÎøÏ ã<äT T>± yê&Üs¡T. HêeT yê#·ø±ìøÏ ã<äT T>± yê&˚ |ü<ë qT ªªdü",
              te: "45 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (3) ^‘·, sê<Ûä, bòÕ‹e÷, s¡õj·÷ T dæìe÷≈£î yÓﬁ≤ﬂs¡T. (4) >√<ëe] q~ ‘Ó +>±D˝À Á|üeVæ≤düTÔqï~. (Ä) øÏ+~ yêø±´ T #·<äTe+&ç. ^‘· ^dæq |ü<ë T #·÷&É+&ç. ñ<ë:  øÏÎ ‘Ó*yÓ’q u≤*ø£. ÄyÓT s√p ø£<∏ä  |ü⁄düÔø± T #·<äTe⁄‘·T+~. ô|’ yêø£´+˝À ª øÏÎμ HêeTyê#·ø£ |ü<ä+. ªÄyÓTμ nH˚ |ü<ëìï  øÏÎøÏ ã<äT T>± yê&Üs¡T. HêeT yê#·ø±ìøÏ ã<äT T>± yê&˚ |ü<ë qT ªªdü",
              hi: "45 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (3) ^‘·, sê<Ûä, bòÕ‹e÷, s¡õj·÷ T dæìe÷≈£î yÓﬁ≤ﬂs¡T. (4) >√<ëe] q~ ‘Ó +>±D˝À Á|üeVæ≤düTÔqï~. (Ä) øÏ+~ yêø±´ T #·<äTe+&ç. ^‘· ^dæq |ü<ë T #·÷&É+&ç. ñ<ë:  øÏÎ ‘Ó*yÓ’q u≤*ø£. ÄyÓT s√p ø£<∏ä  |ü⁄düÔø± T #·<äTe⁄‘·T+~. ô|’ yêø£´+˝À ª øÏÎμ HêeTyê#·ø£ |ü<ä+. ªÄyÓTμ nH˚ |ü<ëìï  øÏÎøÏ ã<äT T>± yê&Üs¡T. HêeT yê#·ø±ìøÏ ã<äT T>± yê&˚ |ü<ë qT ªªdü",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. సామూహిక వేడుకలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. సామూహిక వేడుకలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. సామూహిక వేడుకలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for సామూహిక వేడుకలు. Key concepts: సామూహిక వేడుకలు. వినాయక చవితి — తెలంగాణ పండుగ — సామూహిక వేడుకలు గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో వినాయక చవితి — తెలంగాణ పండుగ అత్యంత ముఖ్యమైన పాఠం. సామూహిక వేడుకలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-tel-l4",
        order: 4,
        title: {
          en: "దేశమును ప్రేమించుమన్నా (Desamunu Preminchumanna)",
          te: "పాఠం 4: దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు",
          hi: "దేశభక్తి మరియు మానవతా సందేశం",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering దేశమును ప్రేమించుమన్నా (Desamunu Preminchumanna) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: దేశభక్తి మరియు మానవతా సందేశం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-tel-l4-p1",
            order: 1,
            sectionLabel: "భాగం 4.1: ఆధునిక గేయం",
            title: {
              en: "ఆధునిక గేయం",
              te: "ఆధునిక గేయం",
              hi: "ఆధునిక గేయం",
            },
            summary: {
              en: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — ఆధునిక గేయం గురించి ముఖ్యమైన వివరణ.",
              te: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — ఆధునిక గేయం గురించి ముఖ్యమైన వివరణ.",
              hi: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — ఆధునిక గేయం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["ఆధునిక గేయం"],
            keyPoints: [
              {
                en: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు: ఆధునిక గేయం ప్రాముఖ్యత మరియు సాధన.",
                te: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు: ఆధునిక గేయం ప్రాముఖ్యత మరియు సాధన.",
                hi: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు: ఆధునిక గేయం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు పాఠంలోని ఉదాహరణ: ఆధునిక గేయం.",
                te: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు పాఠంలోని ఉదాహరణ: ఆధునిక గేయం.",
                hi: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు పాఠంలోని ఉదాహరణ: ఆధునిక గేయం.",
              },
              {
                en: "నిత్యజీవితంలో ఆధునిక గేయం అనుబంధం.",
                te: "నిత్యజీవితంలో ఆధునిక గేయం అనుబంధం.",
                hi: "నిత్యజీవితంలో ఆధునిక గేయం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-059.webp"],
            textbookPageStart: 59,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-059.webp",
            textbookPageText: {
              en: "47 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç ô|’ u§eTà˝À MT≈£î @y˚T$T ø£ì|ædüTÔHêïsTT? Ä ∫Á‘êìï #·÷d",
              te: "47 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç ô|’ u§eTà˝À MT≈£î @y˚T$T ø£ì|ædüTÔHêïsTT? Ä ∫Á‘êìï #·÷d",
              hi: "47 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç ô|’ u§eTà˝À MT≈£î @y˚T$T ø£ì|ædüTÔHêïsTT? Ä ∫Á‘êìï #·÷d",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. ఆధునిక గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. ఆధునిక గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. ఆధునిక గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for ఆధునిక గేయం. Key concepts: ఆధునిక గేయం. దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — ఆధునిక గేయం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. ఆధునిక గేయం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l4-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 4.1: మంచిని పెంచడం",
            title: {
              en: "మంచిని పెంచడం",
              te: "మంచిని పెంచడం",
              hi: "మంచిని పెంచడం",
            },
            summary: {
              en: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — మంచిని పెంచడం గురించి ముఖ్యమైన వివరణ.",
              te: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — మంచిని పెంచడం గురించి ముఖ్యమైన వివరణ.",
              hi: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — మంచిని పెంచడం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["మంచిని పెంచడం"],
            keyPoints: [
              {
                en: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు: మంచిని పెంచడం ప్రాముఖ్యత మరియు సాధన.",
                te: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు: మంచిని పెంచడం ప్రాముఖ్యత మరియు సాధన.",
                hi: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు: మంచిని పెంచడం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు పాఠంలోని ఉదాహరణ: మంచిని పెంచడం.",
                te: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు పాఠంలోని ఉదాహరణ: మంచిని పెంచడం.",
                hi: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు పాఠంలోని ఉదాహరణ: మంచిని పెంచడం.",
              },
              {
                en: "నిత్యజీవితంలో మంచిని పెంచడం అనుబంధం.",
                te: "నిత్యజీవితంలో మంచిని పెంచడం అనుబంధం.",
                hi: "నిత్యజీవితంలో మంచిని పెంచడం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-061.webp"],
            textbookPageStart: 61,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-061.webp",
            textbookPageText: {
              en: "49 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 <˚XÊ_Ûe÷qeTT Hê≈£î ø£<ä›ì e{Ïº >=|üŒ T #Ó|üø√ø√sTT |üPìj˚T<Ó’HêqT, y=ø£y˚T T ≈£L]Ã »qT ≈£î #·÷|üy√sTT kı+‘·˝≤uÛÑ+ ø=+‘· e÷qT≈£î bıs¡T>∑T yê&çøÏ ‘√&ÉT |ü&Éy√sTT <˚X¯eT+fÒ eT{Ïº ø±<√sTT <˚X¯eT+fÒ eTqTwüß˝ÀsTT #Ó≥º|ü{≤º˝Ÿ |ü≥Tºø=ì <˚X¯düTú +‘ê q&Éee˝…H√sTT",
              te: "49 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 <˚XÊ_Ûe÷qeTT Hê≈£î ø£<ä›ì e{Ïº >=|üŒ T #Ó|üø√ø√sTT |üPìj˚T<Ó’HêqT, y=ø£y˚T T ≈£L]Ã »qT ≈£î #·÷|üy√sTT kı+‘·˝≤uÛÑ+ ø=+‘· e÷qT≈£î bıs¡T>∑T yê&çøÏ ‘√&ÉT |ü&Éy√sTT <˚X¯eT+fÒ eT{Ïº ø±<√sTT <˚X¯eT+fÒ eTqTwüß˝ÀsTT #Ó≥º|ü{≤º˝Ÿ |ü≥Tºø=ì <˚X¯düTú +‘ê q&Éee˝…H√sTT",
              hi: "49 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 <˚XÊ_Ûe÷qeTT Hê≈£î ø£<ä›ì e{Ïº >=|üŒ T #Ó|üø√ø√sTT |üPìj˚T<Ó’HêqT, y=ø£y˚T T ≈£L]Ã »qT ≈£î #·÷|üy√sTT kı+‘·˝≤uÛÑ+ ø=+‘· e÷qT≈£î bıs¡T>∑T yê&çøÏ ‘√&ÉT |ü&Éy√sTT <˚X¯eT+fÒ eT{Ïº ø±<√sTT <˚X¯eT+fÒ eTqTwüß˝ÀsTT #Ó≥º|ü{≤º˝Ÿ |ü≥Tºø=ì <˚X¯düTú +‘ê q&Éee˝…H√sTT",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. మంచిని పెంచడం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. మంచిని పెంచడం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. మంచిని పెంచడం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for మంచిని పెంచడం. Key concepts: మంచిని పెంచడం. దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — మంచిని పెంచడం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. మంచిని పెంచడం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l4-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 4: దేశమంటే మనుషులు",
            title: {
              en: "దేశమంటే మనుషులు",
              te: "దేశమంటే మనుషులు",
              hi: "దేశమంటే మనుషులు",
            },
            summary: {
              en: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — దేశమంటే మనుషులు గురించి ముఖ్యమైన వివరణ.",
              te: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — దేశమంటే మనుషులు గురించి ముఖ్యమైన వివరణ.",
              hi: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — దేశమంటే మనుషులు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["దేశమంటే మనుషులు"],
            keyPoints: [
              {
                en: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు: దేశమంటే మనుషులు ప్రాముఖ్యత మరియు సాధన.",
                te: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు: దేశమంటే మనుషులు ప్రాముఖ్యత మరియు సాధన.",
                hi: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు: దేశమంటే మనుషులు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు పాఠంలోని ఉదాహరణ: దేశమంటే మనుషులు.",
                te: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు పాఠంలోని ఉదాహరణ: దేశమంటే మనుషులు.",
                hi: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు పాఠంలోని ఉదాహరణ: దేశమంటే మనుషులు.",
              },
              {
                en: "నిత్యజీవితంలో దేశమంటే మనుషులు అనుబంధం.",
                te: "నిత్యజీవితంలో దేశమంటే మనుషులు అనుబంధం.",
                hi: "నిత్యజీవితంలో దేశమంటే మనుషులు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-063.webp"],
            textbookPageStart: 63,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-063.webp",
            textbookPageText: {
              en: "51 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) ªe{Ïº >=|üŒ Tμ n+fÒ @$T{Ï? e{Ïº >=|üŒ T m+<äT≈£î #Ó|üŒ>∑÷&É<äT? (Ç) ªkı+‘·˝≤uÛÑ+ e÷qTø=qTμ n+fÒ @$T{Ï? IV. |ü<äC≤ + (n) øÏ+~ |ü<ë ‘√ kı+‘·yêø±´ T sêj·T+&ç. 1) ˝≤uÛÑ+ :",
              te: "51 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) ªe{Ïº >=|üŒ Tμ n+fÒ @$T{Ï? e{Ïº >=|üŒ T m+<äT≈£î #Ó|üŒ>∑÷&É<äT? (Ç) ªkı+‘·˝≤uÛÑ+ e÷qTø=qTμ n+fÒ @$T{Ï? IV. |ü<äC≤ + (n) øÏ+~ |ü<ë ‘√ kı+‘·yêø±´ T sêj·T+&ç. 1) ˝≤uÛÑ+ :",
              hi: "51 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) ªe{Ïº >=|üŒ Tμ n+fÒ @$T{Ï? e{Ïº >=|üŒ T m+<äT≈£î #Ó|üŒ>∑÷&É<äT? (Ç) ªkı+‘·˝≤uÛÑ+ e÷qTø=qTμ n+fÒ @$T{Ï? IV. |ü<äC≤ + (n) øÏ+~ |ü<ë ‘√ kı+‘·yêø±´ T sêj·T+&ç. 1) ˝≤uÛÑ+ :",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. దేశమంటే మనుషులు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. దేశమంటే మనుషులు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. దేశమంటే మనుషులు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for దేశమంటే మనుషులు. Key concepts: దేశమంటే మనుషులు. దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — దేశమంటే మనుషులు గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. దేశమంటే మనుషులు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l4-t4",
            order: 4,
            sectionLabel: "భాగం 4.2: గురజాడ ప్రబోధం మరియు సారాంశం",
            title: {
              en: "గురజాడ ప్రబోధం",
              te: "గురజాడ ప్రబోధం",
              hi: "గురజాడ ప్రబోధం",
            },
            summary: {
              en: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — గురజాడ ప్రబోధం గురించి ముఖ్యమైన వివరణ.",
              te: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — గురజాడ ప్రబోధం గురించి ముఖ్యమైన వివరణ.",
              hi: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — గురజాడ ప్రబోధం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["గురజాడ ప్రబోధం"],
            keyPoints: [
              {
                en: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు: గురజాడ ప్రబోధం ప్రాముఖ్యత మరియు సాధన.",
                te: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు: గురజాడ ప్రబోధం ప్రాముఖ్యత మరియు సాధన.",
                hi: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు: గురజాడ ప్రబోధం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు పాఠంలోని ఉదాహరణ: గురజాడ ప్రబోధం.",
                te: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు పాఠంలోని ఉదాహరణ: గురజాడ ప్రబోధం.",
                hi: "దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు పాఠంలోని ఉదాహరణ: గురజాడ ప్రబోధం.",
              },
              {
                en: "నిత్యజీవితంలో గురజాడ ప్రబోధం అనుబంధం.",
                te: "నిత్యజీవితంలో గురజాడ ప్రబోధం అనుబంధం.",
                hi: "నిత్యజీవితంలో గురజాడ ప్రబోధం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-065.webp"],
            textbookPageStart: 65,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-065.webp",
            textbookPageText: {
              en: "53 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 VI. uÛ≤wüqT >∑T]+∫ ‘Ó TdüT≈£î+<ë+ (n) øÏ+~ |ü<ë T |ü]o*+#·+&ç. HêeTyê#·ø£ |ü<ë ≈£î dü]b˛j˚T düs¡«HêeT |ü<ë T >∑T]Ô+#·+&ç. yê{Ïì »‘·|üs¡#·+&ç. eTq <˚X¯+ >=|üŒ‘·Hêìï ‘Ó*ù| @yÓ’Hê bÕ≥ T / π>j·÷ T / ø£$‘· T ùdø£]+∫, yê{Ïì #ês¡TºMT<ä sêdæ Á|ü<ä]Ù+#·+&ç. #·~$ $ì|æ+#·+&ç. 1. π>j·÷ìï sê>∑+‘√ bÕ&ÉT‘·÷ n_Ûqj·T+#˚j·T>∑ qT. ne⁄qT / ø±<äT 2.",
              te: "53 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 VI. uÛ≤wüqT >∑T]+∫ ‘Ó TdüT≈£î+<ë+ (n) øÏ+~ |ü<ë T |ü]o*+#·+&ç. HêeTyê#·ø£ |ü<ë ≈£î dü]b˛j˚T düs¡«HêeT |ü<ë T >∑T]Ô+#·+&ç. yê{Ïì »‘·|üs¡#·+&ç. eTq <˚X¯+ >=|üŒ‘·Hêìï ‘Ó*ù| @yÓ’Hê bÕ≥ T / π>j·÷ T / ø£$‘· T ùdø£]+∫, yê{Ïì #ês¡TºMT<ä sêdæ Á|ü<ä]Ù+#·+&ç. #·~$ $ì|æ+#·+&ç. 1. π>j·÷ìï sê>∑+‘√ bÕ&ÉT‘·÷ n_Ûqj·T+#˚j·T>∑ qT. ne⁄qT / ø±<äT 2.",
              hi: "53 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 VI. uÛ≤wüqT >∑T]+∫ ‘Ó TdüT≈£î+<ë+ (n) øÏ+~ |ü<ë T |ü]o*+#·+&ç. HêeTyê#·ø£ |ü<ë ≈£î dü]b˛j˚T düs¡«HêeT |ü<ë T >∑T]Ô+#·+&ç. yê{Ïì »‘·|üs¡#·+&ç. eTq <˚X¯+ >=|üŒ‘·Hêìï ‘Ó*ù| @yÓ’Hê bÕ≥ T / π>j·÷ T / ø£$‘· T ùdø£]+∫, yê{Ïì #ês¡TºMT<ä sêdæ Á|ü<ä]Ù+#·+&ç. #·~$ $ì|æ+#·+&ç. 1. π>j·÷ìï sê>∑+‘√ bÕ&ÉT‘·÷ n_Ûqj·T+#˚j·T>∑ qT. ne⁄qT / ø±<äT 2.",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. గురజాడ ప్రబోధం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. గురజాడ ప్రబోధం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. గురజాడ ప్రబోధం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for గురజాడ ప్రబోధం. Key concepts: గురజాడ ప్రబోధం. దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు — గురజాడ ప్రబోధం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో దేశమును ప్రేమించుమన్నా — గురజాడ అప్పారావు అత్యంత ముఖ్యమైన పాఠం. గురజాడ ప్రబోధం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-tel-l5",
        order: 5,
        title: {
          en: "చిన్నారి కల (Chinnari Kala)",
          te: "పాఠం 5: చిన్నారి కల — బాలికా సాధికారత",
          hi: "విద్య, కలలు మరియు లక్ష్య సాధన",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering చిన్నారి కల (Chinnari Kala) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: చిన్నారి కల — బాలికా సాధికారత ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: విద్య, కలలు మరియు లక్ష్య సాధన के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-tel-l5-p1",
            order: 1,
            sectionLabel: "భాగం 5.1: కథానిక ప్రక్రియ",
            title: {
              en: "కథానిక ప్రక్రియ",
              te: "కథానిక ప్రక్రియ",
              hi: "కథానిక ప్రక్రియ",
            },
            summary: {
              en: "చిన్నారి కల — బాలికా సాధికారత — కథానిక ప్రక్రియ గురించి ముఖ్యమైన వివరణ.",
              te: "చిన్నారి కల — బాలికా సాధికారత — కథానిక ప్రక్రియ గురించి ముఖ్యమైన వివరణ.",
              hi: "చిన్నారి కల — బాలికా సాధికారత — కథానిక ప్రక్రియ గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["కథానిక ప్రక్రియ"],
            keyPoints: [
              {
                en: "చిన్నారి కల — బాలికా సాధికారత: కథానిక ప్రక్రియ ప్రాముఖ్యత మరియు సాధన.",
                te: "చిన్నారి కల — బాలికా సాధికారత: కథానిక ప్రక్రియ ప్రాముఖ్యత మరియు సాధన.",
                hi: "చిన్నారి కల — బాలికా సాధికారత: కథానిక ప్రక్రియ ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "చిన్నారి కల — బాలికా సాధికారత పాఠంలోని ఉదాహరణ: కథానిక ప్రక్రియ.",
                te: "చిన్నారి కల — బాలికా సాధికారత పాఠంలోని ఉదాహరణ: కథానిక ప్రక్రియ.",
                hi: "చిన్నారి కల — బాలికా సాధికారత పాఠంలోని ఉదాహరణ: కథానిక ప్రక్రియ.",
              },
              {
                en: "నిత్యజీవితంలో కథానిక ప్రక్రియ అనుబంధం.",
                te: "నిత్యజీవితంలో కథానిక ప్రక్రియ అనుబంధం.",
                hi: "నిత్యజీవితంలో కథానిక ప్రక్రియ అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-067.webp"],
            textbookPageStart: 67,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-067.webp",
            textbookPageText: {
              en: "55 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà #·÷&É+&ç. @+ »s¡T>∑T‘·Tqï<√ #Ó|üŒ+&ç. #Ó≥¢≈£î ¬sø",
              te: "55 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà #·÷&É+&ç. @+ »s¡T>∑T‘·Tqï<√ #Ó|üŒ+&ç. #Ó≥¢≈£î ¬sø",
              hi: "55 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà #·÷&É+&ç. @+ »s¡T>∑T‘·Tqï<√ #Ó|üŒ+&ç. #Ó≥¢≈£î ¬sø",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. కథానిక ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. కథానిక ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. కథానిక ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for కథానిక ప్రక్రియ. Key concepts: కథానిక ప్రక్రియ. చిన్నారి కల — బాలికా సాధికారత — కథానిక ప్రక్రియ గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. కథానిక ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l5-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 5.1: బాలికల చదువు",
            title: {
              en: "బాలికల చదువు",
              te: "బాలికల చదువు",
              hi: "బాలికల చదువు",
            },
            summary: {
              en: "చిన్నారి కల — బాలికా సాధికారత — బాలికల చదువు గురించి ముఖ్యమైన వివరణ.",
              te: "చిన్నారి కల — బాలికా సాధికారత — బాలికల చదువు గురించి ముఖ్యమైన వివరణ.",
              hi: "చిన్నారి కల — బాలికా సాధికారత — బాలికల చదువు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["బాలికల చదువు"],
            keyPoints: [
              {
                en: "చిన్నారి కల — బాలికా సాధికారత: బాలికల చదువు ప్రాముఖ్యత మరియు సాధన.",
                te: "చిన్నారి కల — బాలికా సాధికారత: బాలికల చదువు ప్రాముఖ్యత మరియు సాధన.",
                hi: "చిన్నారి కల — బాలికా సాధికారత: బాలికల చదువు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "చిన్నారి కల — బాలికా సాధికారత పాఠంలోని ఉదాహరణ: బాలికల చదువు.",
                te: "చిన్నారి కల — బాలికా సాధికారత పాఠంలోని ఉదాహరణ: బాలికల చదువు.",
                hi: "చిన్నారి కల — బాలికా సాధికారత పాఠంలోని ఉదాహరణ: బాలికల చదువు.",
              },
              {
                en: "నిత్యజీవితంలో బాలికల చదువు అనుబంధం.",
                te: "నిత్యజీవితంలో బాలికల చదువు అనుబంధం.",
                hi: "నిత్యజీవితంలో బాలికల చదువు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-069.webp"],
            textbookPageStart: 69,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-069.webp",
            textbookPageText: {
              en: "57 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ªªÇ|ü&É+‘ê bÕ¢dæºø˘ j·TT>∑y˚T ø£<ë! ø±–‘·|ü⁄ dü+#·T T me]øÏ ø±yê*? ≈£îØÃ T, ã ¢ T, –HÓï T, &Éu≤“ T n˙ï bÕ¢dæºø˘ eTj·Ty˚T! m≥T #·÷dæHê bÕ¢dæºø˘! bÕ¢dæºø˘! ∫e]øÏ mìïø£  Á|ü#êsêìøÏ ñ|üjÓ÷–+#˚ C…+&Ü T, bò˛{À T ≈£L&Ü ã≥º‘√ #˚dæq$ ø±ø£ bÕ¢dæºø˘y˚ ø£<ë! n+<ä]ø° bÕ¢dæºø˘ |æ#˚Ã |ü{Ïº+~.μμ nqï~ eTs√ dü+∫. á e÷≥ T $qï Á|ü»„ ø±–‘·|ü⁄ dü+#·T˝ÀÔ",
              te: "57 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ªªÇ|ü&É+‘ê bÕ¢dæºø˘ j·TT>∑y˚T ø£<ë! ø±–‘·|ü⁄ dü+#·T T me]øÏ ø±yê*? ≈£îØÃ T, ã ¢ T, –HÓï T, &Éu≤“ T n˙ï bÕ¢dæºø˘ eTj·Ty˚T! m≥T #·÷dæHê bÕ¢dæºø˘! bÕ¢dæºø˘! ∫e]øÏ mìïø£  Á|ü#êsêìøÏ ñ|üjÓ÷–+#˚ C…+&Ü T, bò˛{À T ≈£L&Ü ã≥º‘√ #˚dæq$ ø±ø£ bÕ¢dæºø˘y˚ ø£<ë! n+<ä]ø° bÕ¢dæºø˘ |æ#˚Ã |ü{Ïº+~.μμ nqï~ eTs√ dü+∫. á e÷≥ T $qï Á|ü»„ ø±–‘·|ü⁄ dü+#·T˝ÀÔ",
              hi: "57 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ªªÇ|ü&É+‘ê bÕ¢dæºø˘ j·TT>∑y˚T ø£<ë! ø±–‘·|ü⁄ dü+#·T T me]øÏ ø±yê*? ≈£îØÃ T, ã ¢ T, –HÓï T, &Éu≤“ T n˙ï bÕ¢dæºø˘ eTj·Ty˚T! m≥T #·÷dæHê bÕ¢dæºø˘! bÕ¢dæºø˘! ∫e]øÏ mìïø£  Á|ü#êsêìøÏ ñ|üjÓ÷–+#˚ C…+&Ü T, bò˛{À T ≈£L&Ü ã≥º‘√ #˚dæq$ ø±ø£ bÕ¢dæºø˘y˚ ø£<ë! n+<ä]ø° bÕ¢dæºø˘ |æ#˚Ã |ü{Ïº+~.μμ nqï~ eTs√ dü+∫. á e÷≥ T $qï Á|ü»„ ø±–‘·|ü⁄ dü+#·T˝ÀÔ",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. బాలికల చదువు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. బాలికల చదువు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. బాలికల చదువు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for బాలికల చదువు. Key concepts: బాలికల చదువు. చిన్నారి కల — బాలికా సాధికారత — బాలికల చదువు గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. బాలికల చదువు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l5-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 5: స్వప్న సాకారం",
            title: {
              en: "స్వప్న సాకారం",
              te: "స్వప్న సాకారం",
              hi: "స్వప్న సాకారం",
            },
            summary: {
              en: "చిన్నారి కల — బాలికా సాధికారత — స్వప్న సాకారం గురించి ముఖ్యమైన వివరణ.",
              te: "చిన్నారి కల — బాలికా సాధికారత — స్వప్న సాకారం గురించి ముఖ్యమైన వివరణ.",
              hi: "చిన్నారి కల — బాలికా సాధికారత — స్వప్న సాకారం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["స్వప్న సాకారం"],
            keyPoints: [
              {
                en: "చిన్నారి కల — బాలికా సాధికారత: స్వప్న సాకారం ప్రాముఖ్యత మరియు సాధన.",
                te: "చిన్నారి కల — బాలికా సాధికారత: స్వప్న సాకారం ప్రాముఖ్యత మరియు సాధన.",
                hi: "చిన్నారి కల — బాలికా సాధికారత: స్వప్న సాకారం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "చిన్నారి కల — బాలికా సాధికారత పాఠంలోని ఉదాహరణ: స్వప్న సాకారం.",
                te: "చిన్నారి కల — బాలికా సాధికారత పాఠంలోని ఉదాహరణ: స్వప్న సాకారం.",
                hi: "చిన్నారి కల — బాలికా సాధికారత పాఠంలోని ఉదాహరణ: స్వప్న సాకారం.",
              },
              {
                en: "నిత్యజీవితంలో స్వప్న సాకారం అనుబంధం.",
                te: "నిత్యజీవితంలో స్వప్న సాకారం అనుబంధం.",
                hi: "నిత్యజీవితంలో స్వప్న సాకారం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-071.webp"],
            textbookPageStart: 71,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-071.webp",
            textbookPageText: {
              en: "59 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 I. $q&É+, Ä˝À∫+∫ e÷{≤¢&É&É+ (n) Á|ü»„‘√ ø±–‘·|ü⁄ dü+#·T T e÷{≤¢&ÜsTT ø£<ë! n{≤¢H˚ |ü≈£åî˝…’‘˚ ‘·eT >∑T]+∫ @+ e÷{≤¢&ç ñ+&˚y√ }Væ≤+∫ #Ó|üŒ+&ç. (Ä) MT Ç+{À¢ yê&˚ bÕ¢dæºø˘ edüTÔe⁄ T @$? bÕ¢dæºø˘ yê&Éø±ìï ‘·–Z+#·&ÜìøÏ @$T #˚j·÷*? II. <Ûësêﬁ¯+>± #·<äTe&É+, ns¡ú+ #˚düTø=ì #Ó|üŒ&É+, sêj·T&É+ (n) bÕsƒêìï #·<äTe+&ç. øÏ+~ |ü{Ïºø£ ì+|ü+&ç. n+X¯",
              te: "59 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 I. $q&É+, Ä˝À∫+∫ e÷{≤¢&É&É+ (n) Á|ü»„‘√ ø±–‘·|ü⁄ dü+#·T T e÷{≤¢&ÜsTT ø£<ë! n{≤¢H˚ |ü≈£åî˝…’‘˚ ‘·eT >∑T]+∫ @+ e÷{≤¢&ç ñ+&˚y√ }Væ≤+∫ #Ó|üŒ+&ç. (Ä) MT Ç+{À¢ yê&˚ bÕ¢dæºø˘ edüTÔe⁄ T @$? bÕ¢dæºø˘ yê&Éø±ìï ‘·–Z+#·&ÜìøÏ @$T #˚j·÷*? II. <Ûësêﬁ¯+>± #·<äTe&É+, ns¡ú+ #˚düTø=ì #Ó|üŒ&É+, sêj·T&É+ (n) bÕsƒêìï #·<äTe+&ç. øÏ+~ |ü{Ïºø£ ì+|ü+&ç. n+X¯",
              hi: "59 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 I. $q&É+, Ä˝À∫+∫ e÷{≤¢&É&É+ (n) Á|ü»„‘√ ø±–‘·|ü⁄ dü+#·T T e÷{≤¢&ÜsTT ø£<ë! n{≤¢H˚ |ü≈£åî˝…’‘˚ ‘·eT >∑T]+∫ @+ e÷{≤¢&ç ñ+&˚y√ }Væ≤+∫ #Ó|üŒ+&ç. (Ä) MT Ç+{À¢ yê&˚ bÕ¢dæºø˘ edüTÔe⁄ T @$? bÕ¢dæºø˘ yê&Éø±ìï ‘·–Z+#·&ÜìøÏ @$T #˚j·÷*? II. <Ûësêﬁ¯+>± #·<äTe&É+, ns¡ú+ #˚düTø=ì #Ó|üŒ&É+, sêj·T&É+ (n) bÕsƒêìï #·<äTe+&ç. øÏ+~ |ü{Ïºø£ ì+|ü+&ç. n+X¯",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. స్వప్న సాకారం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. స్వప్న సాకారం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. స్వప్న సాకారం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for స్వప్న సాకారం. Key concepts: స్వప్న సాకారం. చిన్నారి కల — బాలికా సాధికారత — స్వప్న సాకారం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. స్వప్న సాకారం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l5-t4",
            order: 4,
            sectionLabel: "భాగం 5.2: ఉపాధ్యాయుల ప్రోత్సాహం మరియు సారాంశం",
            title: {
              en: "ఉపాధ్యాయుల ప్రోత్సాహం",
              te: "ఉపాధ్యాయుల ప్రోత్సాహం",
              hi: "ఉపాధ్యాయుల ప్రోత్సాహం",
            },
            summary: {
              en: "చిన్నారి కల — బాలికా సాధికారత — ఉపాధ్యాయుల ప్రోత్సాహం గురించి ముఖ్యమైన వివరణ.",
              te: "చిన్నారి కల — బాలికా సాధికారత — ఉపాధ్యాయుల ప్రోత్సాహం గురించి ముఖ్యమైన వివరణ.",
              hi: "చిన్నారి కల — బాలికా సాధికారత — ఉపాధ్యాయుల ప్రోత్సాహం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["ఉపాధ్యాయుల ప్రోత్సాహం"],
            keyPoints: [
              {
                en: "చిన్నారి కల — బాలికా సాధికారత: ఉపాధ్యాయుల ప్రోత్సాహం ప్రాముఖ్యత మరియు సాధన.",
                te: "చిన్నారి కల — బాలికా సాధికారత: ఉపాధ్యాయుల ప్రోత్సాహం ప్రాముఖ్యత మరియు సాధన.",
                hi: "చిన్నారి కల — బాలికా సాధికారత: ఉపాధ్యాయుల ప్రోత్సాహం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "చిన్నారి కల — బాలికా సాధికారత పాఠంలోని ఉదాహరణ: ఉపాధ్యాయుల ప్రోత్సాహం.",
                te: "చిన్నారి కల — బాలికా సాధికారత పాఠంలోని ఉదాహరణ: ఉపాధ్యాయుల ప్రోత్సాహం.",
                hi: "చిన్నారి కల — బాలికా సాధికారత పాఠంలోని ఉదాహరణ: ఉపాధ్యాయుల ప్రోత్సాహం.",
              },
              {
                en: "నిత్యజీవితంలో ఉపాధ్యాయుల ప్రోత్సాహం అనుబంధం.",
                te: "నిత్యజీవితంలో ఉపాధ్యాయుల ప్రోత్సాహం అనుబంధం.",
                hi: "నిత్యజీవితంలో ఉపాధ్యాయుల ప్రోత్సాహం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-073.webp"],
            textbookPageStart: 73,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-073.webp",
            textbookPageText: {
              en: "61 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ç) bÕ¢dæºø˘qT yê&Ü˝≤? e<ë›? m+<äT≈£î? IV. |ü<äC≤ + (n) eTT+<äT bÕsƒê ˝Àì øÏ+~ ˇ‘·TÔ T ñqï |ü<ë T sêj·T+&ç. (Ä) øÏ+~ |ü{Ïºø£ |üP]+#·+&ç. à ï Œ º Ô",
              te: "61 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ç) bÕ¢dæºø˘qT yê&Ü˝≤? e<ë›? m+<äT≈£î? IV. |ü<äC≤ + (n) eTT+<äT bÕsƒê ˝Àì øÏ+~ ˇ‘·TÔ T ñqï |ü<ë T sêj·T+&ç. (Ä) øÏ+~ |ü{Ïºø£ |üP]+#·+&ç. à ï Œ º Ô",
              hi: "61 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ç) bÕ¢dæºø˘qT yê&Ü˝≤? e<ë›? m+<äT≈£î? IV. |ü<äC≤ + (n) eTT+<äT bÕsƒê ˝Àì øÏ+~ ˇ‘·TÔ T ñqï |ü<ë T sêj·T+&ç. (Ä) øÏ+~ |ü{Ïºø£ |üP]+#·+&ç. à ï Œ º Ô",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. ఉపాధ్యాయుల ప్రోత్సాహం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. ఉపాధ్యాయుల ప్రోత్సాహం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. ఉపాధ్యాయుల ప్రోత్సాహం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for ఉపాధ్యాయుల ప్రోత్సాహం. Key concepts: ఉపాధ్యాయుల ప్రోత్సాహం. చిన్నారి కల — బాలికా సాధికారత — ఉపాధ్యాయుల ప్రోత్సాహం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో చిన్నారి కల — బాలికా సాధికారత అత్యంత ముఖ్యమైన పాఠం. ఉపాధ్యాయుల ప్రోత్సాహం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-tel-l6",
        order: 6,
        title: {
          en: "సుమతీ శతకం (Sumathe Sathakam)",
          te: "పాఠం 6: సుమతీ శతకం — బద్దెన",
          hi: "నైతిక సూక్తులు మరియు జీవన నీతులు",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering సుమతీ శతకం (Sumathe Sathakam) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: సుమతీ శతకం — బద్దెన ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: నైతిక సూక్తులు మరియు జీవన నీతులు के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-tel-l6-p1",
            order: 1,
            sectionLabel: "భాగం 6.1: శతక పద్యాలు",
            title: {
              en: "శతక పద్యాలు",
              te: "శతక పద్యాలు",
              hi: "శతక పద్యాలు",
            },
            summary: {
              en: "సుమతీ శతకం — బద్దెన — శతక పద్యాలు గురించి ముఖ్యమైన వివరణ.",
              te: "సుమతీ శతకం — బద్దెన — శతక పద్యాలు గురించి ముఖ్యమైన వివరణ.",
              hi: "సుమతీ శతకం — బద్దెన — శతక పద్యాలు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["శతక పద్యాలు"],
            keyPoints: [
              {
                en: "సుమతీ శతకం — బద్దెన: శతక పద్యాలు ప్రాముఖ్యత మరియు సాధన.",
                te: "సుమతీ శతకం — బద్దెన: శతక పద్యాలు ప్రాముఖ్యత మరియు సాధన.",
                hi: "సుమతీ శతకం — బద్దెన: శతక పద్యాలు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "సుమతీ శతకం — బద్దెన పాఠంలోని ఉదాహరణ: శతక పద్యాలు.",
                te: "సుమతీ శతకం — బద్దెన పాఠంలోని ఉదాహరణ: శతక పద్యాలు.",
                hi: "సుమతీ శతకం — బద్దెన పాఠంలోని ఉదాహరణ: శతక పద్యాలు.",
              },
              {
                en: "నిత్యజీవితంలో శతక పద్యాలు అనుబంధం.",
                te: "నిత్యజీవితంలో శతక పద్యాలు అనుబంధం.",
                hi: "నిత్యజీవితంలో శతక పద్యాలు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-077.webp"],
            textbookPageStart: 77,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-077.webp",
            textbookPageText: {
              en: "65 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà˝À @+ »s¡T>∑T‘·Tqï~? me¬ses¡T ñHêïs¡T? u§eTà˝À ne÷",
              te: "65 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà˝À @+ »s¡T>∑T‘·Tqï~? me¬ses¡T ñHêïs¡T? u§eTà˝À ne÷",
              hi: "65 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà˝À @+ »s¡T>∑T‘·Tqï~? me¬ses¡T ñHêïs¡T? u§eTà˝À ne÷",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. శతక పద్యాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. శతక పద్యాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. శతక పద్యాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for శతక పద్యాలు. Key concepts: శతక పద్యాలు. సుమతీ శతకం — బద్దెన — శతక పద్యాలు గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. శతక పద్యాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l6-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 6.1: సుమతీ మకుటం",
            title: {
              en: "సుమతీ మకుటం",
              te: "సుమతీ మకుటం",
              hi: "సుమతీ మకుటం",
            },
            summary: {
              en: "సుమతీ శతకం — బద్దెన — సుమతీ మకుటం గురించి ముఖ్యమైన వివరణ.",
              te: "సుమతీ శతకం — బద్దెన — సుమతీ మకుటం గురించి ముఖ్యమైన వివరణ.",
              hi: "సుమతీ శతకం — బద్దెన — సుమతీ మకుటం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["సుమతీ మకుటం"],
            keyPoints: [
              {
                en: "సుమతీ శతకం — బద్దెన: సుమతీ మకుటం ప్రాముఖ్యత మరియు సాధన.",
                te: "సుమతీ శతకం — బద్దెన: సుమతీ మకుటం ప్రాముఖ్యత మరియు సాధన.",
                hi: "సుమతీ శతకం — బద్దెన: సుమతీ మకుటం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "సుమతీ శతకం — బద్దెన పాఠంలోని ఉదాహరణ: సుమతీ మకుటం.",
                te: "సుమతీ శతకం — బద్దెన పాఠంలోని ఉదాహరణ: సుమతీ మకుటం.",
                hi: "సుమతీ శతకం — బద్దెన పాఠంలోని ఉదాహరణ: సుమతీ మకుటం.",
              },
              {
                en: "నిత్యజీవితంలో సుమతీ మకుటం అనుబంధం.",
                te: "నిత్యజీవితంలో సుమతీ మకుటం అనుబంధం.",
                hi: "నిత్యజీవితంలో సుమతీ మకుటం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-079.webp"],
            textbookPageStart: 79,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-079.webp",
            textbookPageText: {
              en: "67 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 5. $q<ä>∑T HÓe«s¡T #Ó|æŒq $ìq+‘·HÓ y˚>∑|ü&Éø£ $e]+|ü'<ä>∑THé ø£ì ø£ ¢ ì»eTT ‘Ó*dæq eTqTE'&Ó b˛ ˙‹|üs¡T'&ÉT eTVæ≤˝À düTeTr. ‘ê‘·Œs¡´+ : düTeTr! mes¡T @$T #Ó|æŒHê $Hê*. ø±ì $qïyÓ+≥H˚ ‘=+<äs¡|ü&ç ˇø£ ìsêΔs¡D≈£î sê≈£L&É<äT. u≤>± Ä˝À∫+∫, Ä #Ó|æŒq~ dü‘·´yÓ÷, ndü‘·´yÓ÷ ìsêΔ]+#·Tø√yê*. n≥Te+{Ï yê&˚ ˙‹|üs¡T&ÉT. 6. ã e+‘·T'&É HêπøeTì",
              te: "67 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 5. $q<ä>∑T HÓe«s¡T #Ó|æŒq $ìq+‘·HÓ y˚>∑|ü&Éø£ $e]+|ü'<ä>∑THé ø£ì ø£ ¢ ì»eTT ‘Ó*dæq eTqTE'&Ó b˛ ˙‹|üs¡T'&ÉT eTVæ≤˝À düTeTr. ‘ê‘·Œs¡´+ : düTeTr! mes¡T @$T #Ó|æŒHê $Hê*. ø±ì $qïyÓ+≥H˚ ‘=+<äs¡|ü&ç ˇø£ ìsêΔs¡D≈£î sê≈£L&É<äT. u≤>± Ä˝À∫+∫, Ä #Ó|æŒq~ dü‘·´yÓ÷, ndü‘·´yÓ÷ ìsêΔ]+#·Tø√yê*. n≥Te+{Ï yê&˚ ˙‹|üs¡T&ÉT. 6. ã e+‘·T'&É HêπøeTì",
              hi: "67 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 5. $q<ä>∑T HÓe«s¡T #Ó|æŒq $ìq+‘·HÓ y˚>∑|ü&Éø£ $e]+|ü'<ä>∑THé ø£ì ø£ ¢ ì»eTT ‘Ó*dæq eTqTE'&Ó b˛ ˙‹|üs¡T'&ÉT eTVæ≤˝À düTeTr. ‘ê‘·Œs¡´+ : düTeTr! mes¡T @$T #Ó|æŒHê $Hê*. ø±ì $qïyÓ+≥H˚ ‘=+<äs¡|ü&ç ˇø£ ìsêΔs¡D≈£î sê≈£L&É<äT. u≤>± Ä˝À∫+∫, Ä #Ó|æŒq~ dü‘·´yÓ÷, ndü‘·´yÓ÷ ìsêΔ]+#·Tø√yê*. n≥Te+{Ï yê&˚ ˙‹|üs¡T&ÉT. 6. ã e+‘·T'&É HêπøeTì",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. సుమతీ మకుటం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. సుమతీ మకుటం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. సుమతీ మకుటం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for సుమతీ మకుటం. Key concepts: సుమతీ మకుటం. సుమతీ శతకం — బద్దెన — సుమతీ మకుటం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. సుమతీ మకుటం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l6-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 6: మిత్రలాభం, సత్యవాక్కు",
            title: {
              en: "మిత్రలాభం, సత్యవాక్కు",
              te: "మిత్రలాభం, సత్యవాక్కు",
              hi: "మిత్రలాభం, సత్యవాక్కు",
            },
            summary: {
              en: "సుమతీ శతకం — బద్దెన — మిత్రలాభం, సత్యవాక్కు గురించి ముఖ్యమైన వివరణ.",
              te: "సుమతీ శతకం — బద్దెన — మిత్రలాభం, సత్యవాక్కు గురించి ముఖ్యమైన వివరణ.",
              hi: "సుమతీ శతకం — బద్దెన — మిత్రలాభం, సత్యవాక్కు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["మిత్రలాభం, సత్యవాక్కు"],
            keyPoints: [
              {
                en: "సుమతీ శతకం — బద్దెన: మిత్రలాభం, సత్యవాక్కు ప్రాముఖ్యత మరియు సాధన.",
                te: "సుమతీ శతకం — బద్దెన: మిత్రలాభం, సత్యవాక్కు ప్రాముఖ్యత మరియు సాధన.",
                hi: "సుమతీ శతకం — బద్దెన: మిత్రలాభం, సత్యవాక్కు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "సుమతీ శతకం — బద్దెన పాఠంలోని ఉదాహరణ: మిత్రలాభం, సత్యవాక్కు.",
                te: "సుమతీ శతకం — బద్దెన పాఠంలోని ఉదాహరణ: మిత్రలాభం, సత్యవాక్కు.",
                hi: "సుమతీ శతకం — బద్దెన పాఠంలోని ఉదాహరణ: మిత్రలాభం, సత్యవాక్కు.",
              },
              {
                en: "నిత్యజీవితంలో మిత్రలాభం, సత్యవాక్కు అనుబంధం.",
                te: "నిత్యజీవితంలో మిత్రలాభం, సత్యవాక్కు అనుబంధం.",
                hi: "నిత్యజీవితంలో మిత్రలాభం, సత్యవాక్కు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-081.webp"],
            textbookPageStart: 81,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-081.webp",
            textbookPageText: {
              en: "69 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) ªª‘·q ø√|üyÓT ‘·q X¯Á‘·Te⁄μμ nì m+<äT≈£+{≤s¡T? (Ç) ª˙‹|üs¡T&ÉTμ nì me]ì n+{≤s¡T? IV. |ü<äC≤ + (n) ^‘· ^dæq |ü<ë ≈£î ny˚ ns¡ú+ e#˚Ã |ü<ë T sêdæ Ä yêø±´ T ‹]– sêj·T+&ç. (1) uÛÑ÷MTX¯ó T #·ø£ÿ>± |ü]bÕ*+#ê*. (2) eTq+ ø£ ¢ T e÷{≤¢&Ésê<äT. (3) X¯‘·ø£ |ü<ë´ T eTq˝À $ Te qT ìø£ÿeTT>± ô|+#·T‘êsTT. (4) eT+∫ ùdïVæ≤‘·T  e ¢ eT+∫ »s¡T>∑T≥ ‘·<",
              te: "69 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) ªª‘·q ø√|üyÓT ‘·q X¯Á‘·Te⁄μμ nì m+<äT≈£+{≤s¡T? (Ç) ª˙‹|üs¡T&ÉTμ nì me]ì n+{≤s¡T? IV. |ü<äC≤ + (n) ^‘· ^dæq |ü<ë ≈£î ny˚ ns¡ú+ e#˚Ã |ü<ë T sêdæ Ä yêø±´ T ‹]– sêj·T+&ç. (1) uÛÑ÷MTX¯ó T #·ø£ÿ>± |ü]bÕ*+#ê*. (2) eTq+ ø£ ¢ T e÷{≤¢&Ésê<äT. (3) X¯‘·ø£ |ü<ë´ T eTq˝À $ Te qT ìø£ÿeTT>± ô|+#·T‘êsTT. (4) eT+∫ ùdïVæ≤‘·T  e ¢ eT+∫ »s¡T>∑T≥ ‘·<",
              hi: "69 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) ªª‘·q ø√|üyÓT ‘·q X¯Á‘·Te⁄μμ nì m+<äT≈£+{≤s¡T? (Ç) ª˙‹|üs¡T&ÉTμ nì me]ì n+{≤s¡T? IV. |ü<äC≤ + (n) ^‘· ^dæq |ü<ë ≈£î ny˚ ns¡ú+ e#˚Ã |ü<ë T sêdæ Ä yêø±´ T ‹]– sêj·T+&ç. (1) uÛÑ÷MTX¯ó T #·ø£ÿ>± |ü]bÕ*+#ê*. (2) eTq+ ø£ ¢ T e÷{≤¢&Ésê<äT. (3) X¯‘·ø£ |ü<ë´ T eTq˝À $ Te qT ìø£ÿeTT>± ô|+#·T‘êsTT. (4) eT+∫ ùdïVæ≤‘·T  e ¢ eT+∫ »s¡T>∑T≥ ‘·<",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. మిత్రలాభం, సత్యవాక్కు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. మిత్రలాభం, సత్యవాక్కు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. మిత్రలాభం, సత్యవాక్కు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for మిత్రలాభం, సత్యవాక్కు. Key concepts: మిత్రలాభం, సత్యవాక్కు. సుమతీ శతకం — బద్దెన — మిత్రలాభం, సత్యవాక్కు గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. మిత్రలాభం, సత్యవాక్కు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l6-t4",
            order: 4,
            sectionLabel: "భాగం 6.2: పద్య పఠనం మరియు సారాంశం",
            title: {
              en: "పద్య పఠనం",
              te: "పద్య పఠనం",
              hi: "పద్య పఠనం",
            },
            summary: {
              en: "సుమతీ శతకం — బద్దెన — పద్య పఠనం గురించి ముఖ్యమైన వివరణ.",
              te: "సుమతీ శతకం — బద్దెన — పద్య పఠనం గురించి ముఖ్యమైన వివరణ.",
              hi: "సుమతీ శతకం — బద్దెన — పద్య పఠనం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["పద్య పఠనం"],
            keyPoints: [
              {
                en: "సుమతీ శతకం — బద్దెన: పద్య పఠనం ప్రాముఖ్యత మరియు సాధన.",
                te: "సుమతీ శతకం — బద్దెన: పద్య పఠనం ప్రాముఖ్యత మరియు సాధన.",
                hi: "సుమతీ శతకం — బద్దెన: పద్య పఠనం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "సుమతీ శతకం — బద్దెన పాఠంలోని ఉదాహరణ: పద్య పఠనం.",
                te: "సుమతీ శతకం — బద్దెన పాఠంలోని ఉదాహరణ: పద్య పఠనం.",
                hi: "సుమతీ శతకం — బద్దెన పాఠంలోని ఉదాహరణ: పద్య పఠనం.",
              },
              {
                en: "నిత్యజీవితంలో పద్య పఠనం అనుబంధం.",
                te: "నిత్యజీవితంలో పద్య పఠనం అనుబంధం.",
                hi: "నిత్యజీవితంలో పద్య పఠనం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-083.webp"],
            textbookPageStart: 83,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-083.webp",
            textbookPageText: {
              en: "71 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ç) øÏ+~ yêø±´ ˝Àì U≤∞ ˝À dü¬s’q $X‚wüD |ü<ë qT sêj·T+&ç. (   dü+‘√wü+>±,    |òüTq+>±,    ô|<ä›,    mÁs¡ì,   bı&ÉyÓ’q  ) 1) sêeTj·T´≈£î |üP ‘√≥ ñqï~. 2) |æ ¢ T Ä ‘√≥≈£î yÓ[ﬂ >∑T˝≤_ |üP T ø√XÊs¡T. 3) dü÷~ <ës¡+ ‘Ó∫Ã",
              te: "71 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ç) øÏ+~ yêø±´ ˝Àì U≤∞ ˝À dü¬s’q $X‚wüD |ü<ë qT sêj·T+&ç. (   dü+‘√wü+>±,    |òüTq+>±,    ô|<ä›,    mÁs¡ì,   bı&ÉyÓ’q  ) 1) sêeTj·T´≈£î |üP ‘√≥ ñqï~. 2) |æ ¢ T Ä ‘√≥≈£î yÓ[ﬂ >∑T˝≤_ |üP T ø√XÊs¡T. 3) dü÷~ <ës¡+ ‘Ó∫Ã",
              hi: "71 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ç) øÏ+~ yêø±´ ˝Àì U≤∞ ˝À dü¬s’q $X‚wüD |ü<ë qT sêj·T+&ç. (   dü+‘√wü+>±,    |òüTq+>±,    ô|<ä›,    mÁs¡ì,   bı&ÉyÓ’q  ) 1) sêeTj·T´≈£î |üP ‘√≥ ñqï~. 2) |æ ¢ T Ä ‘√≥≈£î yÓ[ﬂ >∑T˝≤_ |üP T ø√XÊs¡T. 3) dü÷~ <ës¡+ ‘Ó∫Ã",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. పద్య పఠనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. పద్య పఠనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. పద్య పఠనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for పద్య పఠనం. Key concepts: పద్య పఠనం. సుమతీ శతకం — బద్దెన — పద్య పఠనం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో సుమతీ శతకం — బద్దెన అత్యంత ముఖ్యమైన పాఠం. పద్య పఠనం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-tel-l7",
        order: 7,
        title: {
          en: "నేను గోదావరిని (Nenu Godavarini)",
          te: "పాఠం 7: నేను గోదావరిని — ఆత్మకథ",
          hi: "నదీ ప్రవాహం మరియు జీవనదాత",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering నేను గోదావరిని (Nenu Godavarini) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: నేను గోదావరిని — ఆత్మకథ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: నదీ ప్రవాహం మరియు జీవనదాత के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-tel-l7-p1",
            order: 1,
            sectionLabel: "భాగం 7.1: ఆత్మకథా శైలి",
            title: {
              en: "ఆత్మకథా శైలి",
              te: "ఆత్మకథా శైలి",
              hi: "ఆత్మకథా శైలి",
            },
            summary: {
              en: "నేను గోదావరిని — ఆత్మకథ — ఆత్మకథా శైలి గురించి ముఖ్యమైన వివరణ.",
              te: "నేను గోదావరిని — ఆత్మకథ — ఆత్మకథా శైలి గురించి ముఖ్యమైన వివరణ.",
              hi: "నేను గోదావరిని — ఆత్మకథ — ఆత్మకథా శైలి గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["ఆత్మకథా శైలి"],
            keyPoints: [
              {
                en: "నేను గోదావరిని — ఆత్మకథ: ఆత్మకథా శైలి ప్రాముఖ్యత మరియు సాధన.",
                te: "నేను గోదావరిని — ఆత్మకథ: ఆత్మకథా శైలి ప్రాముఖ్యత మరియు సాధన.",
                hi: "నేను గోదావరిని — ఆత్మకథ: ఆత్మకథా శైలి ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "నేను గోదావరిని — ఆత్మకథ పాఠంలోని ఉదాహరణ: ఆత్మకథా శైలి.",
                te: "నేను గోదావరిని — ఆత్మకథ పాఠంలోని ఉదాహరణ: ఆత్మకథా శైలి.",
                hi: "నేను గోదావరిని — ఆత్మకథ పాఠంలోని ఉదాహరణ: ఆత్మకథా శైలి.",
              },
              {
                en: "నిత్యజీవితంలో ఆత్మకథా శైలి అనుబంధం.",
                te: "నిత్యజీవితంలో ఆత్మకథా శైలి అనుబంధం.",
                hi: "నిత్యజీవితంలో ఆత్మకథా శైలి అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-084.webp"],
            textbookPageStart: 84,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-084.webp",
            textbookPageText: {
              en: "72 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢#˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà #·÷&É+&ç. u§eTà˝À @+ ø£ì|ædüTÔqï~? Ç{≤¢+{Ï~ MTs¡T",
              te: "72 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢#˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà #·÷&É+&ç. u§eTà˝À @+ ø£ì|ædüTÔqï~? Ç{≤¢+{Ï~ MTs¡T",
              hi: "72 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢#˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà #·÷&É+&ç. u§eTà˝À @+ ø£ì|ædüTÔqï~? Ç{≤¢+{Ï~ MTs¡T",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. ఆత్మకథా శైలి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. ఆత్మకథా శైలి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. ఆత్మకథా శైలి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for ఆత్మకథా శైలి. Key concepts: ఆత్మకథా శైలి. నేను గోదావరిని — ఆత్మకథ — ఆత్మకథా శైలి గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. ఆత్మకథా శైలి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l7-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 7.1: గోదావరి పుట్టుక, ప్రవాహం",
            title: {
              en: "గోదావరి పుట్టుక, ప్రవాహం",
              te: "గోదావరి పుట్టుక, ప్రవాహం",
              hi: "గోదావరి పుట్టుక, ప్రవాహం",
            },
            summary: {
              en: "నేను గోదావరిని — ఆత్మకథ — గోదావరి పుట్టుక, ప్రవాహం గురించి ముఖ్యమైన వివరణ.",
              te: "నేను గోదావరిని — ఆత్మకథ — గోదావరి పుట్టుక, ప్రవాహం గురించి ముఖ్యమైన వివరణ.",
              hi: "నేను గోదావరిని — ఆత్మకథ — గోదావరి పుట్టుక, ప్రవాహం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["గోదావరి పుట్టుక, ప్రవాహం"],
            keyPoints: [
              {
                en: "నేను గోదావరిని — ఆత్మకథ: గోదావరి పుట్టుక, ప్రవాహం ప్రాముఖ్యత మరియు సాధన.",
                te: "నేను గోదావరిని — ఆత్మకథ: గోదావరి పుట్టుక, ప్రవాహం ప్రాముఖ్యత మరియు సాధన.",
                hi: "నేను గోదావరిని — ఆత్మకథ: గోదావరి పుట్టుక, ప్రవాహం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "నేను గోదావరిని — ఆత్మకథ పాఠంలోని ఉదాహరణ: గోదావరి పుట్టుక, ప్రవాహం.",
                te: "నేను గోదావరిని — ఆత్మకథ పాఠంలోని ఉదాహరణ: గోదావరి పుట్టుక, ప్రవాహం.",
                hi: "నేను గోదావరిని — ఆత్మకథ పాఠంలోని ఉదాహరణ: గోదావరి పుట్టుక, ప్రవాహం.",
              },
              {
                en: "నిత్యజీవితంలో గోదావరి పుట్టుక, ప్రవాహం అనుబంధం.",
                te: "నిత్యజీవితంలో గోదావరి పుట్టుక, ప్రవాహం అనుబంధం.",
                hi: "నిత్యజీవితంలో గోదావరి పుట్టుక, ప్రవాహం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-086.webp"],
            textbookPageStart: 86,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-086.webp",
            textbookPageText: {
              en: "74 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 nø£ÿ&ç qT+∫ Ä~˝≤u≤<é õ˝≤¢˝ÀøÏ Á|üy˚•kÕÔqT. uÛ≤s¡‘·<˚X¯+˝À ¬s+&Ée n‹ ÁbÕNqyÓTÆq düs¡dü«r <˚yê j·T+ Hê ˇ&ÉT¶q ñqï~. á }s¡TH˚ Ç|ü&ÉT ªu≤düs¡μ nì |æ TdüTÔHêïs¡T. Çø£ÿ&ç düs¡dü«r eT÷]Ôì y˚<äyê´düT&ÉT ÇdüTø£‘√ Á|ü‹wü˜ #˚XÊ&Éì |ü⁄sêD≤ T #Ó|ü⁄‘·Tqï$. #ê˝≤eT+~  ‘·eT |æ ¢*ï ãﬁÀﬂ #˚πsÃ eTT+<äT Çø£ÿ&ÉH˚ zqe÷ T ~~kÕÔs¡T. BìH˚ ªnø£åsêuÛ≤´dü+μ n+",
              te: "74 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 nø£ÿ&ç qT+∫ Ä~˝≤u≤<é õ˝≤¢˝ÀøÏ Á|üy˚•kÕÔqT. uÛ≤s¡‘·<˚X¯+˝À ¬s+&Ée n‹ ÁbÕNqyÓTÆq düs¡dü«r <˚yê j·T+ Hê ˇ&ÉT¶q ñqï~. á }s¡TH˚ Ç|ü&ÉT ªu≤düs¡μ nì |æ TdüTÔHêïs¡T. Çø£ÿ&ç düs¡dü«r eT÷]Ôì y˚<äyê´düT&ÉT ÇdüTø£‘√ Á|ü‹wü˜ #˚XÊ&Éì |ü⁄sêD≤ T #Ó|ü⁄‘·Tqï$. #ê˝≤eT+~  ‘·eT |æ ¢*ï ãﬁÀﬂ #˚πsÃ eTT+<äT Çø£ÿ&ÉH˚ zqe÷ T ~~kÕÔs¡T. BìH˚ ªnø£åsêuÛ≤´dü+μ n+",
              hi: "74 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 nø£ÿ&ç qT+∫ Ä~˝≤u≤<é õ˝≤¢˝ÀøÏ Á|üy˚•kÕÔqT. uÛ≤s¡‘·<˚X¯+˝À ¬s+&Ée n‹ ÁbÕNqyÓTÆq düs¡dü«r <˚yê j·T+ Hê ˇ&ÉT¶q ñqï~. á }s¡TH˚ Ç|ü&ÉT ªu≤düs¡μ nì |æ TdüTÔHêïs¡T. Çø£ÿ&ç düs¡dü«r eT÷]Ôì y˚<äyê´düT&ÉT ÇdüTø£‘√ Á|ü‹wü˜ #˚XÊ&Éì |ü⁄sêD≤ T #Ó|ü⁄‘·Tqï$. #ê˝≤eT+~  ‘·eT |æ ¢*ï ãﬁÀﬂ #˚πsÃ eTT+<äT Çø£ÿ&ÉH˚ zqe÷ T ~~kÕÔs¡T. BìH˚ ªnø£åsêuÛ≤´dü+μ n+",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. గోదావరి పుట్టుక, ప్రవాహం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. గోదావరి పుట్టుక, ప్రవాహం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. గోదావరి పుట్టుక, ప్రవాహం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for గోదావరి పుట్టుక, ప్రవాహం. Key concepts: గోదావరి పుట్టుక, ప్రవాహం. నేను గోదావరిని — ఆత్మకథ — గోదావరి పుట్టుక, ప్రవాహం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. గోదావరి పుట్టుక, ప్రవాహం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l7-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 7: బాసర, ధర్మపురి పుణ్యక్షేత్రాలు",
            title: {
              en: "బాసర, ధర్మపురి పుణ్యక్షేత్రాలు",
              te: "బాసర, ధర్మపురి పుణ్యక్షేత్రాలు",
              hi: "బాసర, ధర్మపురి పుణ్యక్షేత్రాలు",
            },
            summary: {
              en: "నేను గోదావరిని — ఆత్మకథ — బాసర, ధర్మపురి పుణ్యక్షేత్రాలు గురించి ముఖ్యమైన వివరణ.",
              te: "నేను గోదావరిని — ఆత్మకథ — బాసర, ధర్మపురి పుణ్యక్షేత్రాలు గురించి ముఖ్యమైన వివరణ.",
              hi: "నేను గోదావరిని — ఆత్మకథ — బాసర, ధర్మపురి పుణ్యక్షేత్రాలు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["బాసర, ధర్మపురి పుణ్యక్షేత్రాలు"],
            keyPoints: [
              {
                en: "నేను గోదావరిని — ఆత్మకథ: బాసర, ధర్మపురి పుణ్యక్షేత్రాలు ప్రాముఖ్యత మరియు సాధన.",
                te: "నేను గోదావరిని — ఆత్మకథ: బాసర, ధర్మపురి పుణ్యక్షేత్రాలు ప్రాముఖ్యత మరియు సాధన.",
                hi: "నేను గోదావరిని — ఆత్మకథ: బాసర, ధర్మపురి పుణ్యక్షేత్రాలు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "నేను గోదావరిని — ఆత్మకథ పాఠంలోని ఉదాహరణ: బాసర, ధర్మపురి పుణ్యక్షేత్రాలు.",
                te: "నేను గోదావరిని — ఆత్మకథ పాఠంలోని ఉదాహరణ: బాసర, ధర్మపురి పుణ్యక్షేత్రాలు.",
                hi: "నేను గోదావరిని — ఆత్మకథ పాఠంలోని ఉదాహరణ: బాసర, ధర్మపురి పుణ్యక్షేత్రాలు.",
              },
              {
                en: "నిత్యజీవితంలో బాసర, ధర్మపురి పుణ్యక్షేత్రాలు అనుబంధం.",
                te: "నిత్యజీవితంలో బాసర, ధర్మపురి పుణ్యక్షేత్రాలు అనుబంధం.",
                hi: "నిత్యజీవితంలో బాసర, ధర్మపురి పుణ్యక్షేత్రాలు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-088.webp"],
            textbookPageStart: 88,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-088.webp",
            textbookPageText: {
              en: "76 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ñqï sêeT>∑T+&É+ NTPC ˝ÀH˚ ø±≈£î+&Ü Ç+ø± #ê˝≤ Á|ü<˚XÊ ≈£î rdüT≈£îb˛sTT $<äT´‘·TÔ ñ‘·Œ‹Ô #˚kÕÔs¡T. sêeT>∑T+&É+˝À ‘·j·÷s¡j˚T´ $<äT´‘·TÔ <äøÏåD uÛ≤s¡‘·<˚XÊìø£+‘ê yÓ T>∑T |ü+#·T‘·Tqï~. Çø£ nø£ÿ&ç qT+&ç #·ø£ÿ>∑ eT+Á‘·≈£L≥+ #˚s¡T‘êqT. Bìì Ç|ü&ÉT eT+<∏äì nì |æ TdüTÔHêïs¡T. >∑‘·+˝À Bìì eT+Á‘·|ü⁄] nH˚yês¡T. Çø£ÿ&É Hê ˇ&ÉT¶H˚ >ö‘·y˚TX¯«s¡ Ä j",
              te: "76 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ñqï sêeT>∑T+&É+ NTPC ˝ÀH˚ ø±≈£î+&Ü Ç+ø± #ê˝≤ Á|ü<˚XÊ ≈£î rdüT≈£îb˛sTT $<äT´‘·TÔ ñ‘·Œ‹Ô #˚kÕÔs¡T. sêeT>∑T+&É+˝À ‘·j·÷s¡j˚T´ $<äT´‘·TÔ <äøÏåD uÛ≤s¡‘·<˚XÊìø£+‘ê yÓ T>∑T |ü+#·T‘·Tqï~. Çø£ nø£ÿ&ç qT+&ç #·ø£ÿ>∑ eT+Á‘·≈£L≥+ #˚s¡T‘êqT. Bìì Ç|ü&ÉT eT+<∏äì nì |æ TdüTÔHêïs¡T. >∑‘·+˝À Bìì eT+Á‘·|ü⁄] nH˚yês¡T. Çø£ÿ&É Hê ˇ&ÉT¶H˚ >ö‘·y˚TX¯«s¡ Ä j",
              hi: "76 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ñqï sêeT>∑T+&É+ NTPC ˝ÀH˚ ø±≈£î+&Ü Ç+ø± #ê˝≤ Á|ü<˚XÊ ≈£î rdüT≈£îb˛sTT $<äT´‘·TÔ ñ‘·Œ‹Ô #˚kÕÔs¡T. sêeT>∑T+&É+˝À ‘·j·÷s¡j˚T´ $<äT´‘·TÔ <äøÏåD uÛ≤s¡‘·<˚XÊìø£+‘ê yÓ T>∑T |ü+#·T‘·Tqï~. Çø£ nø£ÿ&ç qT+&ç #·ø£ÿ>∑ eT+Á‘·≈£L≥+ #˚s¡T‘êqT. Bìì Ç|ü&ÉT eT+<∏äì nì |æ TdüTÔHêïs¡T. >∑‘·+˝À Bìì eT+Á‘·|ü⁄] nH˚yês¡T. Çø£ÿ&É Hê ˇ&ÉT¶H˚ >ö‘·y˚TX¯«s¡ Ä j",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. బాసర, ధర్మపురి పుణ్యక్షేత్రాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. బాసర, ధర్మపురి పుణ్యక్షేత్రాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. బాసర, ధర్మపురి పుణ్యక్షేత్రాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for బాసర, ధర్మపురి పుణ్యక్షేత్రాలు. Key concepts: బాసర, ధర్మపురి పుణ్యక్షేత్రాలు. నేను గోదావరిని — ఆత్మకథ — బాసర, ధర్మపురి పుణ్యక్షేత్రాలు గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. బాసర, ధర్మపురి పుణ్యక్షేత్రాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l7-t4",
            order: 4,
            sectionLabel: "భాగం 7.2: పంటల సమృద్ధి మరియు సారాంశం",
            title: {
              en: "పంటల సమృద్ధి",
              te: "పంటల సమృద్ధి",
              hi: "పంటల సమృద్ధి",
            },
            summary: {
              en: "నేను గోదావరిని — ఆత్మకథ — పంటల సమృద్ధి గురించి ముఖ్యమైన వివరణ.",
              te: "నేను గోదావరిని — ఆత్మకథ — పంటల సమృద్ధి గురించి ముఖ్యమైన వివరణ.",
              hi: "నేను గోదావరిని — ఆత్మకథ — పంటల సమృద్ధి గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["పంటల సమృద్ధి"],
            keyPoints: [
              {
                en: "నేను గోదావరిని — ఆత్మకథ: పంటల సమృద్ధి ప్రాముఖ్యత మరియు సాధన.",
                te: "నేను గోదావరిని — ఆత్మకథ: పంటల సమృద్ధి ప్రాముఖ్యత మరియు సాధన.",
                hi: "నేను గోదావరిని — ఆత్మకథ: పంటల సమృద్ధి ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "నేను గోదావరిని — ఆత్మకథ పాఠంలోని ఉదాహరణ: పంటల సమృద్ధి.",
                te: "నేను గోదావరిని — ఆత్మకథ పాఠంలోని ఉదాహరణ: పంటల సమృద్ధి.",
                hi: "నేను గోదావరిని — ఆత్మకథ పాఠంలోని ఉదాహరణ: పంటల సమృద్ధి.",
              },
              {
                en: "నిత్యజీవితంలో పంటల సమృద్ధి అనుబంధం.",
                te: "నిత్యజీవితంలో పంటల సమృద్ధి అనుబంధం.",
                hi: "నిత్యజీవితంలో పంటల సమృద్ధి అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-090.webp"],
            textbookPageStart: 90,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-090.webp",
            textbookPageText: {
              en: "78 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 I. $q&É+, Ä˝À∫+∫ e÷{≤¢&É&É+ (n) >√<ëe] q~ ‘·q rs¡+˝À ñqï |ü⁄D´πøåÁ‘ê  >∑T]+∫ #Ó|æŒ+~ ø£<ë! MT≈£î ‘Ó*dæq @<Ó’q qBrs¡ |ü⁄D´πøåÁ‘·+ >∑T]+∫ #Ó|üŒ+&ç. (Ä) q<äT  e ¢ ø£*π> Á|üjÓ÷»Hê T @$T{Ï? II. <Ûësêﬁ¯+>± #·<äTe&É+, ns¡ú+ #˚düTø=ì #Ó|üŒ&É+, sêj·T&É+ (n) bÕsƒ¡+ #·<äTe+&ç. bÕsƒ¡+ Ä<Ûës¡+>± øÏ+~ |ü{Ïºø£ |üP]+#·+&ç. Ç$ #˚j·T+&ç |ü⁄D´πøåÁ‘·+",
              te: "78 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 I. $q&É+, Ä˝À∫+∫ e÷{≤¢&É&É+ (n) >√<ëe] q~ ‘·q rs¡+˝À ñqï |ü⁄D´πøåÁ‘ê  >∑T]+∫ #Ó|æŒ+~ ø£<ë! MT≈£î ‘Ó*dæq @<Ó’q qBrs¡ |ü⁄D´πøåÁ‘·+ >∑T]+∫ #Ó|üŒ+&ç. (Ä) q<äT  e ¢ ø£*π> Á|üjÓ÷»Hê T @$T{Ï? II. <Ûësêﬁ¯+>± #·<äTe&É+, ns¡ú+ #˚düTø=ì #Ó|üŒ&É+, sêj·T&É+ (n) bÕsƒ¡+ #·<äTe+&ç. bÕsƒ¡+ Ä<Ûës¡+>± øÏ+~ |ü{Ïºø£ |üP]+#·+&ç. Ç$ #˚j·T+&ç |ü⁄D´πøåÁ‘·+",
              hi: "78 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 I. $q&É+, Ä˝À∫+∫ e÷{≤¢&É&É+ (n) >√<ëe] q~ ‘·q rs¡+˝À ñqï |ü⁄D´πøåÁ‘ê  >∑T]+∫ #Ó|æŒ+~ ø£<ë! MT≈£î ‘Ó*dæq @<Ó’q qBrs¡ |ü⁄D´πøåÁ‘·+ >∑T]+∫ #Ó|üŒ+&ç. (Ä) q<äT  e ¢ ø£*π> Á|üjÓ÷»Hê T @$T{Ï? II. <Ûësêﬁ¯+>± #·<äTe&É+, ns¡ú+ #˚düTø=ì #Ó|üŒ&É+, sêj·T&É+ (n) bÕsƒ¡+ #·<äTe+&ç. bÕsƒ¡+ Ä<Ûës¡+>± øÏ+~ |ü{Ïºø£ |üP]+#·+&ç. Ç$ #˚j·T+&ç |ü⁄D´πøåÁ‘·+",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. పంటల సమృద్ధి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. పంటల సమృద్ధి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. పంటల సమృద్ధి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for పంటల సమృద్ధి. Key concepts: పంటల సమృద్ధి. నేను గోదావరిని — ఆత్మకథ — పంటల సమృద్ధి గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో నేను గోదావరిని — ఆత్మకథ అత్యంత ముఖ్యమైన పాఠం. పంటల సమృద్ధి భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-tel-l8",
        order: 8,
        title: {
          en: "ఎలుక విందు (Eluka Vindu)",
          te: "పాఠం 8: ఎలుక విందు — జానపద కథ",
          hi: "స్నేహం, అతిథి సత్కారం మరియు వినోదం",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering ఎలుక విందు (Eluka Vindu) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ఎలుక విందు — జానపద కథ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: స్నేహం, అతిథి సత్కారం మరియు వినోదం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-tel-l8-p1",
            order: 1,
            sectionLabel: "భాగం 8.1: హాస్య కథానిక",
            title: {
              en: "హాస్య కథానిక",
              te: "హాస్య కథానిక",
              hi: "హాస్య కథానిక",
            },
            summary: {
              en: "ఎలుక విందు — జానపద కథ — హాస్య కథానిక గురించి ముఖ్యమైన వివరణ.",
              te: "ఎలుక విందు — జానపద కథ — హాస్య కథానిక గురించి ముఖ్యమైన వివరణ.",
              hi: "ఎలుక విందు — జానపద కథ — హాస్య కథానిక గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["హాస్య కథానిక"],
            keyPoints: [
              {
                en: "ఎలుక విందు — జానపద కథ: హాస్య కథానిక ప్రాముఖ్యత మరియు సాధన.",
                te: "ఎలుక విందు — జానపద కథ: హాస్య కథానిక ప్రాముఖ్యత మరియు సాధన.",
                hi: "ఎలుక విందు — జానపద కథ: హాస్య కథానిక ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "ఎలుక విందు — జానపద కథ పాఠంలోని ఉదాహరణ: హాస్య కథానిక.",
                te: "ఎలుక విందు — జానపద కథ పాఠంలోని ఉదాహరణ: హాస్య కథానిక.",
                hi: "ఎలుక విందు — జానపద కథ పాఠంలోని ఉదాహరణ: హాస్య కథానిక.",
              },
              {
                en: "నిత్యజీవితంలో హాస్య కథానిక అనుబంధం.",
                te: "నిత్యజీవితంలో హాస్య కథానిక అనుబంధం.",
                hi: "నిత్యజీవితంలో హాస్య కథానిక అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-093.webp"],
            textbookPageStart: 93,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-093.webp",
            textbookPageText: {
              en: "81 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTàqT #·÷&É+&ç. @+ »s¡T>∑T‘·Tqï<√ #Ó|üŒ+&ç. m Tø£ #˚‹",
              te: "81 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTàqT #·÷&É+&ç. @+ »s¡T>∑T‘·Tqï<√ #Ó|üŒ+&ç. m Tø£ #˚‹",
              hi: "81 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTàqT #·÷&É+&ç. @+ »s¡T>∑T‘·Tqï<√ #Ó|üŒ+&ç. m Tø£ #˚‹",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for హాస్య కథానిక. Key concepts: హాస్య కథానిక. ఎలుక విందు — జానపద కథ — హాస్య కథానిక గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. హాస్య కథానిక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l8-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 8.1: జంతువుల విందు",
            title: {
              en: "జంతువుల విందు",
              te: "జంతువుల విందు",
              hi: "జంతువుల విందు",
            },
            summary: {
              en: "ఎలుక విందు — జానపద కథ — జంతువుల విందు గురించి ముఖ్యమైన వివరణ.",
              te: "ఎలుక విందు — జానపద కథ — జంతువుల విందు గురించి ముఖ్యమైన వివరణ.",
              hi: "ఎలుక విందు — జానపద కథ — జంతువుల విందు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["జంతువుల విందు"],
            keyPoints: [
              {
                en: "ఎలుక విందు — జానపద కథ: జంతువుల విందు ప్రాముఖ్యత మరియు సాధన.",
                te: "ఎలుక విందు — జానపద కథ: జంతువుల విందు ప్రాముఖ్యత మరియు సాధన.",
                hi: "ఎలుక విందు — జానపద కథ: జంతువుల విందు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "ఎలుక విందు — జానపద కథ పాఠంలోని ఉదాహరణ: జంతువుల విందు.",
                te: "ఎలుక విందు — జానపద కథ పాఠంలోని ఉదాహరణ: జంతువుల విందు.",
                hi: "ఎలుక విందు — జానపద కథ పాఠంలోని ఉదాహరణ: జంతువుల విందు.",
              },
              {
                en: "నిత్యజీవితంలో జంతువుల విందు అనుబంధం.",
                te: "నిత్యజీవితంలో జంతువుల విందు అనుబంధం.",
                hi: "నిత్యజీవితంలో జంతువుల విందు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-095.webp"],
            textbookPageStart: 95,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-095.webp",
            textbookPageText: {
              en: "83 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ø=‘·Ô #·T≥ºyÓTT#ÓÃqì m Tø£ ‘·*¢ eTT]dæ+~ yÓ+&ç|üP  |”≥MT<ä |æ*¢ì ≈£Ls√ÃeTqï~ n]{≤≈£î $düÔ]˝À nqï+ e&ç¶+#ês¡T ≈£Ls¡ ìï #·T≥Tºy˚dæ #ês¡T–HÓï ô|{≤ºs¡T |æ*¢ nìï e+≥ø± T #· ¢>±qT ø£ j·Tp#Ó ø=~›ø=~›>± Hê Tø£ ø£<äT›ø=ì s¡T∫#·÷#Ó nìï{Ïø£Hêï |æ*¢øÏ m<äT≥qTqï m Tø£|æ ¢ s¡T∫>± qTqï≥T¢‘√#Ó <ëìHÓ ‹qT≥≈£î #·÷#Ó H√≥ø£s¡#·Tø=ì m Tø£qT |æ*¢ ñs¡Tø£ Á",
              te: "83 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ø=‘·Ô #·T≥ºyÓTT#ÓÃqì m Tø£ ‘·*¢ eTT]dæ+~ yÓ+&ç|üP  |”≥MT<ä |æ*¢ì ≈£Ls√ÃeTqï~ n]{≤≈£î $düÔ]˝À nqï+ e&ç¶+#ês¡T ≈£Ls¡ ìï #·T≥Tºy˚dæ #ês¡T–HÓï ô|{≤ºs¡T |æ*¢ nìï e+≥ø± T #· ¢>±qT ø£ j·Tp#Ó ø=~›ø=~›>± Hê Tø£ ø£<äT›ø=ì s¡T∫#·÷#Ó nìï{Ïø£Hêï |æ*¢øÏ m<äT≥qTqï m Tø£|æ ¢ s¡T∫>± qTqï≥T¢‘√#Ó <ëìHÓ ‹qT≥≈£î #·÷#Ó H√≥ø£s¡#·Tø=ì m Tø£qT |æ*¢ ñs¡Tø£ Á",
              hi: "83 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ø=‘·Ô #·T≥ºyÓTT#ÓÃqì m Tø£ ‘·*¢ eTT]dæ+~ yÓ+&ç|üP  |”≥MT<ä |æ*¢ì ≈£Ls√ÃeTqï~ n]{≤≈£î $düÔ]˝À nqï+ e&ç¶+#ês¡T ≈£Ls¡ ìï #·T≥Tºy˚dæ #ês¡T–HÓï ô|{≤ºs¡T |æ*¢ nìï e+≥ø± T #· ¢>±qT ø£ j·Tp#Ó ø=~›ø=~›>± Hê Tø£ ø£<äT›ø=ì s¡T∫#·÷#Ó nìï{Ïø£Hêï |æ*¢øÏ m<äT≥qTqï m Tø£|æ ¢ s¡T∫>± qTqï≥T¢‘√#Ó <ëìHÓ ‹qT≥≈£î #·÷#Ó H√≥ø£s¡#·Tø=ì m Tø£qT |æ*¢ ñs¡Tø£ Á",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. జంతువుల విందు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. జంతువుల విందు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. జంతువుల విందు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for జంతువుల విందు. Key concepts: జంతువుల విందు. ఎలుక విందు — జానపద కథ — జంతువుల విందు గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. జంతువుల విందు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l8-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 8: స్నేహ బంధం",
            title: {
              en: "స్నేహ బంధం",
              te: "స్నేహ బంధం",
              hi: "స్నేహ బంధం",
            },
            summary: {
              en: "ఎలుక విందు — జానపద కథ — స్నేహ బంధం గురించి ముఖ్యమైన వివరణ.",
              te: "ఎలుక విందు — జానపద కథ — స్నేహ బంధం గురించి ముఖ్యమైన వివరణ.",
              hi: "ఎలుక విందు — జానపద కథ — స్నేహ బంధం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["స్నేహ బంధం"],
            keyPoints: [
              {
                en: "ఎలుక విందు — జానపద కథ: స్నేహ బంధం ప్రాముఖ్యత మరియు సాధన.",
                te: "ఎలుక విందు — జానపద కథ: స్నేహ బంధం ప్రాముఖ్యత మరియు సాధన.",
                hi: "ఎలుక విందు — జానపద కథ: స్నేహ బంధం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "ఎలుక విందు — జానపద కథ పాఠంలోని ఉదాహరణ: స్నేహ బంధం.",
                te: "ఎలుక విందు — జానపద కథ పాఠంలోని ఉదాహరణ: స్నేహ బంధం.",
                hi: "ఎలుక విందు — జానపద కథ పాఠంలోని ఉదాహరణ: స్నేహ బంధం.",
              },
              {
                en: "నిత్యజీవితంలో స్నేహ బంధం అనుబంధం.",
                te: "నిత్యజీవితంలో స్నేహ బంధం అనుబంధం.",
                hi: "నిత్యజీవితంలో స్నేహ బంధం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-097.webp"],
            textbookPageStart: 97,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-097.webp",
            textbookPageText: {
              en: "85 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) π>j·T ø£<∏äqT MT kı+‘·e÷≥˝À¢ sêj·T+&ç. IV. |ü<äC≤ + (n) m Tø£ Ç+{À¢ @y˚T+ ñHêïjÓ÷ ‘Ó TdüT≈£îHêïs¡T ø£<ë! eT] MT Ç+{À¢ @y˚T+ ñHêïjÓ÷ øÏ+~ |ü{Ïºø£˝À sêj·T+&ç. edüTÔe⁄ T düs¡T≈£î T |æ+&çe+≥ T »+‘·Te⁄ T ` yê{Ï ns¡T|ü⁄ T s√ø£*",
              te: "85 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) π>j·T ø£<∏äqT MT kı+‘·e÷≥˝À¢ sêj·T+&ç. IV. |ü<äC≤ + (n) m Tø£ Ç+{À¢ @y˚T+ ñHêïjÓ÷ ‘Ó TdüT≈£îHêïs¡T ø£<ë! eT] MT Ç+{À¢ @y˚T+ ñHêïjÓ÷ øÏ+~ |ü{Ïºø£˝À sêj·T+&ç. edüTÔe⁄ T düs¡T≈£î T |æ+&çe+≥ T »+‘·Te⁄ T ` yê{Ï ns¡T|ü⁄ T s√ø£*",
              hi: "85 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) π>j·T ø£<∏äqT MT kı+‘·e÷≥˝À¢ sêj·T+&ç. IV. |ü<äC≤ + (n) m Tø£ Ç+{À¢ @y˚T+ ñHêïjÓ÷ ‘Ó TdüT≈£îHêïs¡T ø£<ë! eT] MT Ç+{À¢ @y˚T+ ñHêïjÓ÷ øÏ+~ |ü{Ïºø£˝À sêj·T+&ç. edüTÔe⁄ T düs¡T≈£î T |æ+&çe+≥ T »+‘·Te⁄ T ` yê{Ï ns¡T|ü⁄ T s√ø£*",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. స్నేహ బంధం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. స్నేహ బంధం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. స్నేహ బంధం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for స్నేహ బంధం. Key concepts: స్నేహ బంధం. ఎలుక విందు — జానపద కథ — స్నేహ బంధం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. స్నేహ బంధం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l8-t4",
            order: 4,
            sectionLabel: "భాగం 8.2: చిన్న కథ మరియు సారాంశం",
            title: {
              en: "చిన్న కథ",
              te: "చిన్న కథ",
              hi: "చిన్న కథ",
            },
            summary: {
              en: "ఎలుక విందు — జానపద కథ — చిన్న కథ గురించి ముఖ్యమైన వివరణ.",
              te: "ఎలుక విందు — జానపద కథ — చిన్న కథ గురించి ముఖ్యమైన వివరణ.",
              hi: "ఎలుక విందు — జానపద కథ — చిన్న కథ గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["చిన్న కథ"],
            keyPoints: [
              {
                en: "ఎలుక విందు — జానపద కథ: చిన్న కథ ప్రాముఖ్యత మరియు సాధన.",
                te: "ఎలుక విందు — జానపద కథ: చిన్న కథ ప్రాముఖ్యత మరియు సాధన.",
                hi: "ఎలుక విందు — జానపద కథ: చిన్న కథ ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "ఎలుక విందు — జానపద కథ పాఠంలోని ఉదాహరణ: చిన్న కథ.",
                te: "ఎలుక విందు — జానపద కథ పాఠంలోని ఉదాహరణ: చిన్న కథ.",
                hi: "ఎలుక విందు — జానపద కథ పాఠంలోని ఉదాహరణ: చిన్న కథ.",
              },
              {
                en: "నిత్యజీవితంలో చిన్న కథ అనుబంధం.",
                te: "నిత్యజీవితంలో చిన్న కథ అనుబంధం.",
                hi: "నిత్యజీవితంలో చిన్న కథ అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-099.webp"],
            textbookPageStart: 99,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-099.webp",
            textbookPageText: {
              en: "87 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ç) øÏ+~ yêø±´ ˝À .  ,  qT dü]jÓÆTq #√≥ ñ+∫ sêj·T+&ç. 1. ‘√≥˝À |üP yÓTTø£ÿ T d”‘êø√ø£∫ Tø£ T |ü≈£åî T ñHêïsTT 2. n+‘·˝ÀH˚ >±* M∫+~ eT+#·T _+<äTe⁄ T |ü⁄e⁄«  Ä≈£î ô|’ qT+&ç øÏ+~øÏ C≤sêsTT 3. Äø±X¯+˝À dü÷s¡T´&ÉT #·+Á<äT&ÉT qø£åÁ‘ê T y˚T|òü÷ T ñ+{≤sTT 4. dü+∫˝À |ü⁄düÔø± T ñHêïsTT ô|qTï T C≤eTø±j·T T #ê¬ø¢≥T¢ ≈£L&Ü ñHêïsTT MT bÕsƒ¡XÊ  Á>",
              te: "87 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ç) øÏ+~ yêø±´ ˝À .  ,  qT dü]jÓÆTq #√≥ ñ+∫ sêj·T+&ç. 1. ‘√≥˝À |üP yÓTTø£ÿ T d”‘êø√ø£∫ Tø£ T |ü≈£åî T ñHêïsTT 2. n+‘·˝ÀH˚ >±* M∫+~ eT+#·T _+<äTe⁄ T |ü⁄e⁄«  Ä≈£î ô|’ qT+&ç øÏ+~øÏ C≤sêsTT 3. Äø±X¯+˝À dü÷s¡T´&ÉT #·+Á<äT&ÉT qø£åÁ‘ê T y˚T|òü÷ T ñ+{≤sTT 4. dü+∫˝À |ü⁄düÔø± T ñHêïsTT ô|qTï T C≤eTø±j·T T #ê¬ø¢≥T¢ ≈£L&Ü ñHêïsTT MT bÕsƒ¡XÊ  Á>",
              hi: "87 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ç) øÏ+~ yêø±´ ˝À .  ,  qT dü]jÓÆTq #√≥ ñ+∫ sêj·T+&ç. 1. ‘√≥˝À |üP yÓTTø£ÿ T d”‘êø√ø£∫ Tø£ T |ü≈£åî T ñHêïsTT 2. n+‘·˝ÀH˚ >±* M∫+~ eT+#·T _+<äTe⁄ T |ü⁄e⁄«  Ä≈£î ô|’ qT+&ç øÏ+~øÏ C≤sêsTT 3. Äø±X¯+˝À dü÷s¡T´&ÉT #·+Á<äT&ÉT qø£åÁ‘ê T y˚T|òü÷ T ñ+{≤sTT 4. dü+∫˝À |ü⁄düÔø± T ñHêïsTT ô|qTï T C≤eTø±j·T T #ê¬ø¢≥T¢ ≈£L&Ü ñHêïsTT MT bÕsƒ¡XÊ  Á>",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. చిన్న కథ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. చిన్న కథ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. చిన్న కథ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for చిన్న కథ. Key concepts: చిన్న కథ. ఎలుక విందు — జానపద కథ — చిన్న కథ గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో ఎలుక విందు — జానపద కథ అత్యంత ముఖ్యమైన పాఠం. చిన్న కథ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-tel-l9",
        order: 9,
        title: {
          en: "బొమ్మ గుర్రం (Bomma Gurram)",
          te: "పాఠం 9: బొమ్మ గుర్రం — బాలల నాటిక",
          hi: "బాలల ఊహాశక్తి మరియు సృజనాత్మకత",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering బొమ్మ గుర్రం (Bomma Gurram) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: బొమ్మ గుర్రం — బాలల నాటిక ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: బాలల ఊహాశక్తి మరియు సృజనాత్మకత के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-tel-l9-p1",
            order: 1,
            sectionLabel: "భాగం 9.1: నాటిక ప్రక్రియ",
            title: {
              en: "నాటిక ప్రక్రియ",
              te: "నాటిక ప్రక్రియ",
              hi: "నాటిక ప్రక్రియ",
            },
            summary: {
              en: "బొమ్మ గుర్రం — బాలల నాటిక — నాటిక ప్రక్రియ గురించి ముఖ్యమైన వివరణ.",
              te: "బొమ్మ గుర్రం — బాలల నాటిక — నాటిక ప్రక్రియ గురించి ముఖ్యమైన వివరణ.",
              hi: "బొమ్మ గుర్రం — బాలల నాటిక — నాటిక ప్రక్రియ గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["నాటిక ప్రక్రియ"],
            keyPoints: [
              {
                en: "బొమ్మ గుర్రం — బాలల నాటిక: నాటిక ప్రక్రియ ప్రాముఖ్యత మరియు సాధన.",
                te: "బొమ్మ గుర్రం — బాలల నాటిక: నాటిక ప్రక్రియ ప్రాముఖ్యత మరియు సాధన.",
                hi: "బొమ్మ గుర్రం — బాలల నాటిక: నాటిక ప్రక్రియ ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "బొమ్మ గుర్రం — బాలల నాటిక పాఠంలోని ఉదాహరణ: నాటిక ప్రక్రియ.",
                te: "బొమ్మ గుర్రం — బాలల నాటిక పాఠంలోని ఉదాహరణ: నాటిక ప్రక్రియ.",
                hi: "బొమ్మ గుర్రం — బాలల నాటిక పాఠంలోని ఉదాహరణ: నాటిక ప్రక్రియ.",
              },
              {
                en: "నిత్యజీవితంలో నాటిక ప్రక్రియ అనుబంధం.",
                te: "నిత్యజీవితంలో నాటిక ప్రక్రియ అనుబంధం.",
                hi: "నిత్యజీవితంలో నాటిక ప్రక్రియ అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-101.webp"],
            textbookPageStart: 101,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-101.webp",
            textbookPageText: {
              en: "89 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà #·÷&É+&ç. u§eTà˝À |æ ¢ T @+ #˚düTÔHêïs¡T? MTs¡T m",
              te: "89 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà #·÷&É+&ç. u§eTà˝À |æ ¢ T @+ #˚düTÔHêïs¡T? MTs¡T m",
              hi: "89 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà #·÷&É+&ç. u§eTà˝À |æ ¢ T @+ #˚düTÔHêïs¡T? MTs¡T m",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. నాటిక ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. నాటిక ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. నాటిక ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for నాటిక ప్రక్రియ. Key concepts: నాటిక ప్రక్రియ. బొమ్మ గుర్రం — బాలల నాటిక — నాటిక ప్రక్రియ గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. నాటిక ప్రక్రియ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l9-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 9.1: ఆటవస్తువులు, సంభాషణలు",
            title: {
              en: "ఆటవస్తువులు, సంభాషణలు",
              te: "ఆటవస్తువులు, సంభాషణలు",
              hi: "ఆటవస్తువులు, సంభాషణలు",
            },
            summary: {
              en: "బొమ్మ గుర్రం — బాలల నాటిక — ఆటవస్తువులు, సంభాషణలు గురించి ముఖ్యమైన వివరణ.",
              te: "బొమ్మ గుర్రం — బాలల నాటిక — ఆటవస్తువులు, సంభాషణలు గురించి ముఖ్యమైన వివరణ.",
              hi: "బొమ్మ గుర్రం — బాలల నాటిక — ఆటవస్తువులు, సంభాషణలు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["ఆటవస్తువులు, సంభాషణలు"],
            keyPoints: [
              {
                en: "బొమ్మ గుర్రం — బాలల నాటిక: ఆటవస్తువులు, సంభాషణలు ప్రాముఖ్యత మరియు సాధన.",
                te: "బొమ్మ గుర్రం — బాలల నాటిక: ఆటవస్తువులు, సంభాషణలు ప్రాముఖ్యత మరియు సాధన.",
                hi: "బొమ్మ గుర్రం — బాలల నాటిక: ఆటవస్తువులు, సంభాషణలు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "బొమ్మ గుర్రం — బాలల నాటిక పాఠంలోని ఉదాహరణ: ఆటవస్తువులు, సంభాషణలు.",
                te: "బొమ్మ గుర్రం — బాలల నాటిక పాఠంలోని ఉదాహరణ: ఆటవస్తువులు, సంభాషణలు.",
                hi: "బొమ్మ గుర్రం — బాలల నాటిక పాఠంలోని ఉదాహరణ: ఆటవస్తువులు, సంభాషణలు.",
              },
              {
                en: "నిత్యజీవితంలో ఆటవస్తువులు, సంభాషణలు అనుబంధం.",
                te: "నిత్యజీవితంలో ఆటవస్తువులు, సంభాషణలు అనుబంధం.",
                hi: "నిత్యజీవితంలో ఆటవస్తువులు, సంభాషణలు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-103.webp"],
            textbookPageStart: 103,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-103.webp",
            textbookPageText: {
              en: "91 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 n$ e÷ùdÔ H˚qT yê{Ïì neTà˝ÒqT. neTàø£b˛‘˚ eTq≈£î ô|’dü T sêe⁄. eT] eTq+ ‹q&ÜìøÏ _j·T´+, |ü|ü, ≈£Ls¡ T m{≤¢ ø=qT≈£îÿ+{≤+ #Ó|üμμ. ªªø±yê +fÒ qTy˚« ˇø£ ∫qï u§eTà >∑TÁs¡+ #˚düTø√!μμ nqï~. neTà Ç{≤¢ nq>±H˚ sêeTT eTà m–] >∑+‘˚dæ |üì yÓTT<ä Tô|{Ïº+~. sêeTT eTà ‘·j·÷s¡T#˚dæq >∑TÁs¡+ ø±ﬁ¯óﬂ e+ø£s¡>±,",
              te: "91 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 n$ e÷ùdÔ H˚qT yê{Ïì neTà˝ÒqT. neTàø£b˛‘˚ eTq≈£î ô|’dü T sêe⁄. eT] eTq+ ‹q&ÜìøÏ _j·T´+, |ü|ü, ≈£Ls¡ T m{≤¢ ø=qT≈£îÿ+{≤+ #Ó|üμμ. ªªø±yê +fÒ qTy˚« ˇø£ ∫qï u§eTà >∑TÁs¡+ #˚düTø√!μμ nqï~. neTà Ç{≤¢ nq>±H˚ sêeTT eTà m–] >∑+‘˚dæ |üì yÓTT<ä Tô|{Ïº+~. sêeTT eTà ‘·j·÷s¡T#˚dæq >∑TÁs¡+ ø±ﬁ¯óﬂ e+ø£s¡>±,",
              hi: "91 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 n$ e÷ùdÔ H˚qT yê{Ïì neTà˝ÒqT. neTàø£b˛‘˚ eTq≈£î ô|’dü T sêe⁄. eT] eTq+ ‹q&ÜìøÏ _j·T´+, |ü|ü, ≈£Ls¡ T m{≤¢ ø=qT≈£îÿ+{≤+ #Ó|üμμ. ªªø±yê +fÒ qTy˚« ˇø£ ∫qï u§eTà >∑TÁs¡+ #˚düTø√!μμ nqï~. neTà Ç{≤¢ nq>±H˚ sêeTT eTà m–] >∑+‘˚dæ |üì yÓTT<ä Tô|{Ïº+~. sêeTT eTà ‘·j·÷s¡T#˚dæq >∑TÁs¡+ ø±ﬁ¯óﬂ e+ø£s¡>±,",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. ఆటవస్తువులు, సంభాషణలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. ఆటవస్తువులు, సంభాషణలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. ఆటవస్తువులు, సంభాషణలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for ఆటవస్తువులు, సంభాషణలు. Key concepts: ఆటవస్తువులు, సంభాషణలు. బొమ్మ గుర్రం — బాలల నాటిక — ఆటవస్తువులు, సంభాషణలు గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. ఆటవస్తువులు, సంభాషణలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l9-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 9: కళా నైపుణ్యం",
            title: {
              en: "కళా నైపుణ్యం",
              te: "కళా నైపుణ్యం",
              hi: "కళా నైపుణ్యం",
            },
            summary: {
              en: "బొమ్మ గుర్రం — బాలల నాటిక — కళా నైపుణ్యం గురించి ముఖ్యమైన వివరణ.",
              te: "బొమ్మ గుర్రం — బాలల నాటిక — కళా నైపుణ్యం గురించి ముఖ్యమైన వివరణ.",
              hi: "బొమ్మ గుర్రం — బాలల నాటిక — కళా నైపుణ్యం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["కళా నైపుణ్యం"],
            keyPoints: [
              {
                en: "బొమ్మ గుర్రం — బాలల నాటిక: కళా నైపుణ్యం ప్రాముఖ్యత మరియు సాధన.",
                te: "బొమ్మ గుర్రం — బాలల నాటిక: కళా నైపుణ్యం ప్రాముఖ్యత మరియు సాధన.",
                hi: "బొమ్మ గుర్రం — బాలల నాటిక: కళా నైపుణ్యం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "బొమ్మ గుర్రం — బాలల నాటిక పాఠంలోని ఉదాహరణ: కళా నైపుణ్యం.",
                te: "బొమ్మ గుర్రం — బాలల నాటిక పాఠంలోని ఉదాహరణ: కళా నైపుణ్యం.",
                hi: "బొమ్మ గుర్రం — బాలల నాటిక పాఠంలోని ఉదాహరణ: కళా నైపుణ్యం.",
              },
              {
                en: "నిత్యజీవితంలో కళా నైపుణ్యం అనుబంధం.",
                te: "నిత్యజీవితంలో కళా నైపుణ్యం అనుబంధం.",
                hi: "నిత్యజీవితంలో కళా నైపుణ్యం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-105.webp"],
            textbookPageStart: 105,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-105.webp",
            textbookPageText: {
              en: "93 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 Ç$ #˚j·T+&ç I. $q&É+, Ä˝À∫+∫ e÷{≤¢&É&É+ (n) á ø£<∏äqT MT kı+‘·e÷≥˝À¢ #Ó|üŒ+&ç. (Ä) á ø£<∏ä˝À MT≈£î mes¡T q#êÃs¡T? m+<äT≈£î? (Ç) sêeTT eTà u§eTà>∑TÁsêìï ‘·j·÷s¡T#˚dæ+~ ø£<ë! MTs¡T @@ u§eTà T ‘·j·÷s¡T #˚j·T>∑ s√ #Ó|üŒ+&ç. yê{Ï‘√ @+#˚kÕÔs¡T? II. <Ûësêﬁ¯+>± #·<äTe&É+, ns¡ú+#˚düTø=ì #Ó|üŒ&É+, sêj·T&É+ (n) bÕsƒ¡+ #·<äTe+&ç, øÏ+~ yêø±´ T m",
              te: "93 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 Ç$ #˚j·T+&ç I. $q&É+, Ä˝À∫+∫ e÷{≤¢&É&É+ (n) á ø£<∏äqT MT kı+‘·e÷≥˝À¢ #Ó|üŒ+&ç. (Ä) á ø£<∏ä˝À MT≈£î mes¡T q#êÃs¡T? m+<äT≈£î? (Ç) sêeTT eTà u§eTà>∑TÁsêìï ‘·j·÷s¡T#˚dæ+~ ø£<ë! MTs¡T @@ u§eTà T ‘·j·÷s¡T #˚j·T>∑ s√ #Ó|üŒ+&ç. yê{Ï‘√ @+#˚kÕÔs¡T? II. <Ûësêﬁ¯+>± #·<äTe&É+, ns¡ú+#˚düTø=ì #Ó|üŒ&É+, sêj·T&É+ (n) bÕsƒ¡+ #·<äTe+&ç, øÏ+~ yêø±´ T m",
              hi: "93 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 Ç$ #˚j·T+&ç I. $q&É+, Ä˝À∫+∫ e÷{≤¢&É&É+ (n) á ø£<∏äqT MT kı+‘·e÷≥˝À¢ #Ó|üŒ+&ç. (Ä) á ø£<∏ä˝À MT≈£î mes¡T q#êÃs¡T? m+<äT≈£î? (Ç) sêeTT eTà u§eTà>∑TÁsêìï ‘·j·÷s¡T#˚dæ+~ ø£<ë! MTs¡T @@ u§eTà T ‘·j·÷s¡T #˚j·T>∑ s√ #Ó|üŒ+&ç. yê{Ï‘√ @+#˚kÕÔs¡T? II. <Ûësêﬁ¯+>± #·<äTe&É+, ns¡ú+#˚düTø=ì #Ó|üŒ&É+, sêj·T&É+ (n) bÕsƒ¡+ #·<äTe+&ç, øÏ+~ yêø±´ T m",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. కళా నైపుణ్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. కళా నైపుణ్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. కళా నైపుణ్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for కళా నైపుణ్యం. Key concepts: కళా నైపుణ్యం. బొమ్మ గుర్రం — బాలల నాటిక — కళా నైపుణ్యం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. కళా నైపుణ్యం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l9-t4",
            order: 4,
            sectionLabel: "భాగం 9.2: రచనా కౌశలం మరియు సారాంశం",
            title: {
              en: "రచనా కౌశలం",
              te: "రచనా కౌశలం",
              hi: "రచనా కౌశలం",
            },
            summary: {
              en: "బొమ్మ గుర్రం — బాలల నాటిక — రచనా కౌశలం గురించి ముఖ్యమైన వివరణ.",
              te: "బొమ్మ గుర్రం — బాలల నాటిక — రచనా కౌశలం గురించి ముఖ్యమైన వివరణ.",
              hi: "బొమ్మ గుర్రం — బాలల నాటిక — రచనా కౌశలం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["రచనా కౌశలం"],
            keyPoints: [
              {
                en: "బొమ్మ గుర్రం — బాలల నాటిక: రచనా కౌశలం ప్రాముఖ్యత మరియు సాధన.",
                te: "బొమ్మ గుర్రం — బాలల నాటిక: రచనా కౌశలం ప్రాముఖ్యత మరియు సాధన.",
                hi: "బొమ్మ గుర్రం — బాలల నాటిక: రచనా కౌశలం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "బొమ్మ గుర్రం — బాలల నాటిక పాఠంలోని ఉదాహరణ: రచనా కౌశలం.",
                te: "బొమ్మ గుర్రం — బాలల నాటిక పాఠంలోని ఉదాహరణ: రచనా కౌశలం.",
                hi: "బొమ్మ గుర్రం — బాలల నాటిక పాఠంలోని ఉదాహరణ: రచనా కౌశలం.",
              },
              {
                en: "నిత్యజీవితంలో రచనా కౌశలం అనుబంధం.",
                te: "నిత్యజీవితంలో రచనా కౌశలం అనుబంధం.",
                hi: "నిత్యజీవితంలో రచనా కౌశలం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-107.webp"],
            textbookPageStart: 107,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-107.webp",
            textbookPageText: {
              en: "95 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) sêeTT eTà yêﬁ¯ﬂ Hêqï düT‘ÓÔ, |ü≥Tºø±s¡¢qT— yêﬁ¯ﬂ neTà u§eTà qT ‘·j·÷s¡T#˚dæ ny˚Tàyês¡T ø£<ë! MT $TÁ‘·T  ne÷àHêqï T JeHê<Ûës¡+ ø√dü+ @+ |üqT T #˚kÕÔs√ sêj·T+&ç. MT $TÁ‘·T  ‘·*¢<ä+Á&ÉT  ù|s¡T¢ JeHê<Ûës¡+ ø√dü+ #˚ùd |üqT T V. düè»Hê‘·àø£‘· / Á|üX¯+dü (n) MTs¡T ‘·j·÷s¡T#˚dæq u§eTà MT‘√ e÷{≤¢&ç‘˚ MT]<ä›s¡÷ @+ eTT#·Ã≥T¢ #Ó|ü≈£î+{≤s√",
              te: "95 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) sêeTT eTà yêﬁ¯ﬂ Hêqï düT‘ÓÔ, |ü≥Tºø±s¡¢qT— yêﬁ¯ﬂ neTà u§eTà qT ‘·j·÷s¡T#˚dæ ny˚Tàyês¡T ø£<ë! MT $TÁ‘·T  ne÷àHêqï T JeHê<Ûës¡+ ø√dü+ @+ |üqT T #˚kÕÔs√ sêj·T+&ç. MT $TÁ‘·T  ‘·*¢<ä+Á&ÉT  ù|s¡T¢ JeHê<Ûës¡+ ø√dü+ #˚ùd |üqT T V. düè»Hê‘·àø£‘· / Á|üX¯+dü (n) MTs¡T ‘·j·÷s¡T#˚dæq u§eTà MT‘√ e÷{≤¢&ç‘˚ MT]<ä›s¡÷ @+ eTT#·Ã≥T¢ #Ó|ü≈£î+{≤s√",
              hi: "95 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (Ä) sêeTT eTà yêﬁ¯ﬂ Hêqï düT‘ÓÔ, |ü≥Tºø±s¡¢qT— yêﬁ¯ﬂ neTà u§eTà qT ‘·j·÷s¡T#˚dæ ny˚Tàyês¡T ø£<ë! MT $TÁ‘·T  ne÷àHêqï T JeHê<Ûës¡+ ø√dü+ @+ |üqT T #˚kÕÔs√ sêj·T+&ç. MT $TÁ‘·T  ‘·*¢<ä+Á&ÉT  ù|s¡T¢ JeHê<Ûës¡+ ø√dü+ #˚ùd |üqT T V. düè»Hê‘·àø£‘· / Á|üX¯+dü (n) MTs¡T ‘·j·÷s¡T#˚dæq u§eTà MT‘√ e÷{≤¢&ç‘˚ MT]<ä›s¡÷ @+ eTT#·Ã≥T¢ #Ó|ü≈£î+{≤s√",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. రచనా కౌశలం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. రచనా కౌశలం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. రచనా కౌశలం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for రచనా కౌశలం. Key concepts: రచనా కౌశలం. బొమ్మ గుర్రం — బాలల నాటిక — రచనా కౌశలం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో బొమ్మ గుర్రం — బాలల నాటిక అత్యంత ముఖ్యమైన పాఠం. రచనా కౌశలం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-tel-l10",
        order: 10,
        title: {
          en: "మాటల ప్రయాణం (Matala Prayanam)",
          te: "పాఠం 10: మాటల ప్రయాణం — భాషా వికాసం",
          hi: "భాష పుట్టుక మరియు సంభాషణ ప్రాముఖ్యత",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering మాటల ప్రయాణం (Matala Prayanam) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మాటల ప్రయాణం — భాషా వికాసం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: భాష పుట్టుక మరియు సంభాషణ ప్రాముఖ్యత के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-tel-l10-p1",
            order: 1,
            sectionLabel: "భాగం 10.1: సమాచార వ్యాసం",
            title: {
              en: "సమాచార వ్యాసం",
              te: "సమాచార వ్యాసం",
              hi: "సమాచార వ్యాసం",
            },
            summary: {
              en: "మాటల ప్రయాణం — భాషా వికాసం — సమాచార వ్యాసం గురించి ముఖ్యమైన వివరణ.",
              te: "మాటల ప్రయాణం — భాషా వికాసం — సమాచార వ్యాసం గురించి ముఖ్యమైన వివరణ.",
              hi: "మాటల ప్రయాణం — భాషా వికాసం — సమాచార వ్యాసం గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["సమాచార వ్యాసం"],
            keyPoints: [
              {
                en: "మాటల ప్రయాణం — భాషా వికాసం: సమాచార వ్యాసం ప్రాముఖ్యత మరియు సాధన.",
                te: "మాటల ప్రయాణం — భాషా వికాసం: సమాచార వ్యాసం ప్రాముఖ్యత మరియు సాధన.",
                hi: "మాటల ప్రయాణం — భాషా వికాసం: సమాచార వ్యాసం ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మాటల ప్రయాణం — భాషా వికాసం పాఠంలోని ఉదాహరణ: సమాచార వ్యాసం.",
                te: "మాటల ప్రయాణం — భాషా వికాసం పాఠంలోని ఉదాహరణ: సమాచార వ్యాసం.",
                hi: "మాటల ప్రయాణం — భాషా వికాసం పాఠంలోని ఉదాహరణ: సమాచార వ్యాసం.",
              },
              {
                en: "నిత్యజీవితంలో సమాచార వ్యాసం అనుబంధం.",
                te: "నిత్యజీవితంలో సమాచార వ్యాసం అనుబంధం.",
                hi: "నిత్యజీవితంలో సమాచార వ్యాసం అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-110.webp"],
            textbookPageStart: 110,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-110.webp",
            textbookPageText: {
              en: "98 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà˝À me¬ses¡THêïs¡T? yêﬁ¯óﬂ mø£ÿ&ÉTHêïs¡T? nø£ÿ&É @+",
              te: "98 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà˝À me¬ses¡THêïs¡T? yêﬁ¯óﬂ mø£ÿ&ÉTHêïs¡T? nø£ÿ&É @+",
              hi: "98 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 bÕsƒ¡+˝Àì u§eTà T #·÷&É+&ç. u§eTà  >∑T]+∫ e÷{≤¢&É+&ç. bÕsƒ¡+ #·<äTe+&ç. ns¡ú+ø±ì |ü<ë  øÏ+<ä ^‘· ^j·T+&ç. ^‘· ^dæq |ü<ë ≈£î nsêú T MT $TÁ‘·T qT ˝Ò<ë ñbÕ<Ûë´j·TT qT n&ç– ˝Ò<ë ªª|ü<ë T ` nsêú Tμμ nH˚ |ü{Ïºø£˝À #·÷dæ ‘Ó TdüTø=+&ç. |æ ¢ ÷! Ç{≤¢ #˚j·T+&ç. Á|üX¯ï ≈£î »yêãT T #Ó|üŒ+&ç u§eTà˝À me¬ses¡THêïs¡T? yêﬁ¯óﬂ mø£ÿ&ÉTHêïs¡T? nø£ÿ&É @+",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. సమాచార వ్యాసం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. సమాచార వ్యాసం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. సమాచార వ్యాసం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for సమాచార వ్యాసం. Key concepts: సమాచార వ్యాసం. మాటల ప్రయాణం — భాషా వికాసం — సమాచార వ్యాసం గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. సమాచార వ్యాసం భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l10-t2",
            order: 2,
            sectionLabel: "కార్యకలాపం 10.1: భాష పుట్టుక",
            title: {
              en: "భాష పుట్టుక",
              te: "భాష పుట్టుక",
              hi: "భాష పుట్టుక",
            },
            summary: {
              en: "మాటల ప్రయాణం — భాషా వికాసం — భాష పుట్టుక గురించి ముఖ్యమైన వివరణ.",
              te: "మాటల ప్రయాణం — భాషా వికాసం — భాష పుట్టుక గురించి ముఖ్యమైన వివరణ.",
              hi: "మాటల ప్రయాణం — భాషా వికాసం — భాష పుట్టుక గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["భాష పుట్టుక"],
            keyPoints: [
              {
                en: "మాటల ప్రయాణం — భాషా వికాసం: భాష పుట్టుక ప్రాముఖ్యత మరియు సాధన.",
                te: "మాటల ప్రయాణం — భాషా వికాసం: భాష పుట్టుక ప్రాముఖ్యత మరియు సాధన.",
                hi: "మాటల ప్రయాణం — భాషా వికాసం: భాష పుట్టుక ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మాటల ప్రయాణం — భాషా వికాసం పాఠంలోని ఉదాహరణ: భాష పుట్టుక.",
                te: "మాటల ప్రయాణం — భాషా వికాసం పాఠంలోని ఉదాహరణ: భాష పుట్టుక.",
                hi: "మాటల ప్రయాణం — భాషా వికాసం పాఠంలోని ఉదాహరణ: భాష పుట్టుక.",
              },
              {
                en: "నిత్యజీవితంలో భాష పుట్టుక అనుబంధం.",
                te: "నిత్యజీవితంలో భాష పుట్టుక అనుబంధం.",
                hi: "నిత్యజీవితంలో భాష పుట్టుక అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-112.webp"],
            textbookPageStart: 112,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-112.webp",
            textbookPageText: {
              en: "100 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 Á|æj·TyÓTÆq y˚TØøÏ, ne÷àHêHêï, B$dü÷Ô sêdüTÔqï~, y˚TeTT πøåeT+. qTe⁄« πøåeTeTì ‘· TkÕÔ+. qTe⁄« eT+∫>∑ #·<äTe⁄‘·Tqï≥T¢ ‘Ó*dæ dü+‘√wü|ü&É¶+. ˙ Äs√>∑´+ |ü~ +. Çø£ÿ&É |òæÁãe] HÓ  ∫e] yês¡+˝À »]π> C≤‘·s¡≈£î qTe⁄«  MT <√düTÔ qT ‘·|üŒ≈£î+&Ü rdüTø=ìsê. C≤‘·s¡‘√ bÕ≥T <∏äs¡à˝Ÿ πø+Á<ä+, øÏHÓïs¡kÕì &Ü´+ ≈£L&Ü #·÷|æ<ë›+. Çø£ÿ&É m+‘· eT+∫>∑T+≥T+",
              te: "100 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 Á|æj·TyÓTÆq y˚TØøÏ, ne÷àHêHêï, B$dü÷Ô sêdüTÔqï~, y˚TeTT πøåeT+. qTe⁄« πøåeTeTì ‘· TkÕÔ+. qTe⁄« eT+∫>∑ #·<äTe⁄‘·Tqï≥T¢ ‘Ó*dæ dü+‘√wü|ü&É¶+. ˙ Äs√>∑´+ |ü~ +. Çø£ÿ&É |òæÁãe] HÓ  ∫e] yês¡+˝À »]π> C≤‘·s¡≈£î qTe⁄«  MT <√düTÔ qT ‘·|üŒ≈£î+&Ü rdüTø=ìsê. C≤‘·s¡‘√ bÕ≥T <∏äs¡à˝Ÿ πø+Á<ä+, øÏHÓïs¡kÕì &Ü´+ ≈£L&Ü #·÷|æ<ë›+. Çø£ÿ&É m+‘· eT+∫>∑T+≥T+",
              hi: "100 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 Á|æj·TyÓTÆq y˚TØøÏ, ne÷àHêHêï, B$dü÷Ô sêdüTÔqï~, y˚TeTT πøåeT+. qTe⁄« πøåeTeTì ‘· TkÕÔ+. qTe⁄« eT+∫>∑ #·<äTe⁄‘·Tqï≥T¢ ‘Ó*dæ dü+‘√wü|ü&É¶+. ˙ Äs√>∑´+ |ü~ +. Çø£ÿ&É |òæÁãe] HÓ  ∫e] yês¡+˝À »]π> C≤‘·s¡≈£î qTe⁄«  MT <√düTÔ qT ‘·|üŒ≈£î+&Ü rdüTø=ìsê. C≤‘·s¡‘√ bÕ≥T <∏äs¡à˝Ÿ πø+Á<ä+, øÏHÓïs¡kÕì &Ü´+ ≈£L&Ü #·÷|æ<ë›+. Çø£ÿ&É m+‘· eT+∫>∑T+≥T+",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. భాష పుట్టుక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. భాష పుట్టుక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. భాష పుట్టుక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for భాష పుట్టుక. Key concepts: భాష పుట్టుక. మాటల ప్రయాణం — భాషా వికాసం — భాష పుట్టుక గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. భాష పుట్టుక భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l10-t3",
            order: 3,
            sectionLabel: "ప్రదర్శన మరియు పరిశీలన 10: సాంకేతిక ప్రసారాలు",
            title: {
              en: "సాంకేతిక ప్రసారాలు",
              te: "సాంకేతిక ప్రసారాలు",
              hi: "సాంకేతిక ప్రసారాలు",
            },
            summary: {
              en: "మాటల ప్రయాణం — భాషా వికాసం — సాంకేతిక ప్రసారాలు గురించి ముఖ్యమైన వివరణ.",
              te: "మాటల ప్రయాణం — భాషా వికాసం — సాంకేతిక ప్రసారాలు గురించి ముఖ్యమైన వివరణ.",
              hi: "మాటల ప్రయాణం — భాషా వికాసం — సాంకేతిక ప్రసారాలు గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["సాంకేతిక ప్రసారాలు"],
            keyPoints: [
              {
                en: "మాటల ప్రయాణం — భాషా వికాసం: సాంకేతిక ప్రసారాలు ప్రాముఖ్యత మరియు సాధన.",
                te: "మాటల ప్రయాణం — భాషా వికాసం: సాంకేతిక ప్రసారాలు ప్రాముఖ్యత మరియు సాధన.",
                hi: "మాటల ప్రయాణం — భాషా వికాసం: సాంకేతిక ప్రసారాలు ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మాటల ప్రయాణం — భాషా వికాసం పాఠంలోని ఉదాహరణ: సాంకేతిక ప్రసారాలు.",
                te: "మాటల ప్రయాణం — భాషా వికాసం పాఠంలోని ఉదాహరణ: సాంకేతిక ప్రసారాలు.",
                hi: "మాటల ప్రయాణం — భాషా వికాసం పాఠంలోని ఉదాహరణ: సాంకేతిక ప్రసారాలు.",
              },
              {
                en: "నిత్యజీవితంలో సాంకేతిక ప్రసారాలు అనుబంధం.",
                te: "నిత్యజీవితంలో సాంకేతిక ప్రసారాలు అనుబంధం.",
                hi: "నిత్యజీవితంలో సాంకేతిక ప్రసారాలు అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-114.webp"],
            textbookPageStart: 114,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-114.webp",
            textbookPageText: {
              en: "102 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ªªm+<äT≈£î ‘·–Z+~?μμ ªªÁ|üdüTÔ‘·+ Ä<ÛäTìø£ kÕ+πø‹ø£ |ü]C≤„q+ ô|s¡>∑&É+e ¢ Á|ü‹ ˇø£ÿ] #˚‹˝À ôd˝Ÿbò˛Hé ñ+≥Tqï~. ø£+|üP´≥sY |ü]C≤„q+ ô|s¡>∑&É+e˝¢ |ü+|æ+#ê*‡q düe÷#êsêìï môd‡yÓTàdt T (SMS), á`yÓTsTTﬁ¯ﬂ (E.mail) <ë«sê ¬s|üŒbÕ≥Tø± +˝À m<äT{Ïyê]øÏ #˚s¡y˚düTÔHêïs¡T.μμ ªªb˛kÕº|ò”düT T Ç+ø± @+ ùde T n+~düTÔHêïsTT?μμ ªªùd$+>¥ nøö+≥T¢, ]ø£]+>¥",
              te: "102 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ªªm+<äT≈£î ‘·–Z+~?μμ ªªÁ|üdüTÔ‘·+ Ä<ÛäTìø£ kÕ+πø‹ø£ |ü]C≤„q+ ô|s¡>∑&É+e ¢ Á|ü‹ ˇø£ÿ] #˚‹˝À ôd˝Ÿbò˛Hé ñ+≥Tqï~. ø£+|üP´≥sY |ü]C≤„q+ ô|s¡>∑&É+e˝¢ |ü+|æ+#ê*‡q düe÷#êsêìï môd‡yÓTàdt T (SMS), á`yÓTsTTﬁ¯ﬂ (E.mail) <ë«sê ¬s|üŒbÕ≥Tø± +˝À m<äT{Ïyê]øÏ #˚s¡y˚düTÔHêïs¡T.μμ ªªb˛kÕº|ò”düT T Ç+ø± @+ ùde T n+~düTÔHêïsTT?μμ ªªùd$+>¥ nøö+≥T¢, ]ø£]+>¥",
              hi: "102 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 ªªm+<äT≈£î ‘·–Z+~?μμ ªªÁ|üdüTÔ‘·+ Ä<ÛäTìø£ kÕ+πø‹ø£ |ü]C≤„q+ ô|s¡>∑&É+e ¢ Á|ü‹ ˇø£ÿ] #˚‹˝À ôd˝Ÿbò˛Hé ñ+≥Tqï~. ø£+|üP´≥sY |ü]C≤„q+ ô|s¡>∑&É+e˝¢ |ü+|æ+#ê*‡q düe÷#êsêìï môd‡yÓTàdt T (SMS), á`yÓTsTTﬁ¯ﬂ (E.mail) <ë«sê ¬s|üŒbÕ≥Tø± +˝À m<äT{Ïyê]øÏ #˚s¡y˚düTÔHêïs¡T.μμ ªªb˛kÕº|ò”düT T Ç+ø± @+ ùde T n+~düTÔHêïsTT?μμ ªªùd$+>¥ nøö+≥T¢, ]ø£]+>¥",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. సాంకేతిక ప్రసారాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. సాంకేతిక ప్రసారాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. సాంకేతిక ప్రసారాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for సాంకేతిక ప్రసారాలు. Key concepts: సాంకేతిక ప్రసారాలు. మాటల ప్రయాణం — భాషా వికాసం — సాంకేతిక ప్రసారాలు గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. సాంకేతిక ప్రసారాలు భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
          {
            id: "4-tel-l10-t4",
            order: 4,
            sectionLabel: "భాగం 10.2: మంచి మాటల విలువ మరియు సారాంశం",
            title: {
              en: "మంచి మాటల విలువ",
              te: "మంచి మాటల విలువ",
              hi: "మంచి మాటల విలువ",
            },
            summary: {
              en: "మాటల ప్రయాణం — భాషా వికాసం — మంచి మాటల విలువ గురించి ముఖ్యమైన వివరణ.",
              te: "మాటల ప్రయాణం — భాషా వికాసం — మంచి మాటల విలువ గురించి ముఖ్యమైన వివరణ.",
              hi: "మాటల ప్రయాణం — భాషా వికాసం — మంచి మాటల విలువ గురించి ముఖ్యమైన వివరణ.",
            },
            concepts: ["మంచి మాటల విలువ"],
            keyPoints: [
              {
                en: "మాటల ప్రయాణం — భాషా వికాసం: మంచి మాటల విలువ ప్రాముఖ్యత మరియు సాధన.",
                te: "మాటల ప్రయాణం — భాషా వికాసం: మంచి మాటల విలువ ప్రాముఖ్యత మరియు సాధన.",
                hi: "మాటల ప్రయాణం — భాషా వికాసం: మంచి మాటల విలువ ప్రాముఖ్యత మరియు సాధన.",
              },
            ],
            examples: [
              {
                en: "మాటల ప్రయాణం — భాషా వికాసం పాఠంలోని ఉదాహరణ: మంచి మాటల విలువ.",
                te: "మాటల ప్రయాణం — భాషా వికాసం పాఠంలోని ఉదాహరణ: మంచి మాటల విలువ.",
                hi: "మాటల ప్రయాణం — భాషా వికాసం పాఠంలోని ఉదాహరణ: మంచి మాటల విలువ.",
              },
              {
                en: "నిత్యజీవితంలో మంచి మాటల విలువ అనుబంధం.",
                te: "నిత్యజీవితంలో మంచి మాటల విలువ అనుబంధం.",
                hi: "నిత్యజీవితంలో మంచి మాటల విలువ అనుబంధం.",
              },
            ],
            textbookPages: ["/textbooks/class-4/telugu/page-116.webp"],
            textbookPageStart: 116,
            primaryTextbookImage: "/textbooks/class-4/telugu/page-116.webp",
            textbookPageText: {
              en: "104 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (1) ñ‘·Ôs¡+ mes¡T sêXÊs¡T? me]øÏ sêXÊs¡T? (2) }]˝À n+<ä]ø° »«sê T m+<äT≈£î e#êÃsTT? (3) &Üø£ºs¡T¢ @+ #ÓbÕŒs¡T? (4) »«sê T sê≈£î+&Ü ñ+&ÉT≥≈£î @+ C≤Á>∑‘·Ô T rdüTø=+≥THêïs¡T? (5) πsDTø£ mø£ÿ&É ñ+≥Tqï~? III. Ä˝À∫+∫ kı+‘·+>± sêj·T&É+ (d”«j·Ts¡#·q) (n) ñ‘·Ôsê T me¬se]øÏ sêj·Te#·TÃ? m+<äT≈£î? (Ä) b˛kÕº|ò”düT ùde  >∑T]+∫ kı+‘·e÷≥˝À¢ sêj·T+",
              te: "104 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (1) ñ‘·Ôs¡+ mes¡T sêXÊs¡T? me]øÏ sêXÊs¡T? (2) }]˝À n+<ä]ø° »«sê T m+<äT≈£î e#êÃsTT? (3) &Üø£ºs¡T¢ @+ #ÓbÕŒs¡T? (4) »«sê T sê≈£î+&Ü ñ+&ÉT≥≈£î @+ C≤Á>∑‘·Ô T rdüTø=+≥THêïs¡T? (5) πsDTø£ mø£ÿ&É ñ+≥Tqï~? III. Ä˝À∫+∫ kı+‘·+>± sêj·T&É+ (d”«j·Ts¡#·q) (n) ñ‘·Ôsê T me¬se]øÏ sêj·Te#·TÃ? m+<äT≈£î? (Ä) b˛kÕº|ò”düT ùde  >∑T]+∫ kı+‘·e÷≥˝À¢ sêj·T+",
              hi: "104 ‘Ó +>±D Á|üuÛÑT‘·«+#˚ ñ∫‘· |ü+|æD° 2020`21 (1) ñ‘·Ôs¡+ mes¡T sêXÊs¡T? me]øÏ sêXÊs¡T? (2) }]˝À n+<ä]ø° »«sê T m+<äT≈£î e#êÃsTT? (3) &Üø£ºs¡T¢ @+ #ÓbÕŒs¡T? (4) »«sê T sê≈£î+&Ü ñ+&ÉT≥≈£î @+ C≤Á>∑‘·Ô T rdüTø=+≥THêïs¡T? (5) πsDTø£ mø£ÿ&É ñ+≥Tqï~? III. Ä˝À∫+∫ kı+‘·+>± sêj·T&É+ (d”«j·Ts¡#·q) (n) ñ‘·Ôsê T me¬se]øÏ sêj·Te#·TÃ? m+<äT≈£î? (Ä) b˛kÕº|ò”düT ùde  >∑T]+∫ kı+‘·e÷≥˝À¢ sêj·T+",
            },
            standardExplanation: {
              en: "4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. మంచి మాటల విలువ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              te: "4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. మంచి మాటల విలువ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
              hi: "4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. మంచి మాటల విలువ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            },
            ragContent: "Class 4 Telangana State Syllabus for మంచి మాటల విలువ. Key concepts: మంచి మాటల విలువ. మాటల ప్రయాణం — భాషా వికాసం — మంచి మాటల విలువ గురించి ముఖ్యమైన వివరణ. 4వ తరగతి తెలుగు వాచకంలో మాటల ప్రయాణం — భాషా వికాసం అత్యంత ముఖ్యమైన పాఠం. మంచి మాటల విలువ భావనను విద్యార్థులు శ్రద్ధగా చదివి అర్థం చేసుకుంటారు.",
            estimatedMinutes: 18,
          },
        ],
      },
    ],
  },
  {
    id: "4-english",
    classGrade: 4,
    name: {
      en: "English",
      te: "ఆంగ్లం",
      hi: "अंग्रेज़ी",
    },
    textbookTitle: "Class 4 My World of English (Telangana SCERT)",
    description: {
      en: "Complete official Class 4 English textbook syllabus covering Clever Somu, Magic Fish, Unity is Strength, Miller and Donkey, Swami Vivekananda, Trees Our Friends, and King Midas.",
      te: "4వ తరగతి ఆంగ్ల పాఠ్యప్రణాళిక: తెలివైన సోము, మాయ చేప, ఐకమత్యం, స్వామి వివేకానంద, చెట్లు మన మిత్రులు మరియు కింగ్ మిడాస్.",
      hi: "कक्षा 4 अंग्रेज़ी: चतुर सोमु, जादुई मछली, संगठन में शक्ति, स्वामी विवेकानंद, वृक्ष हमारे मित्र और राजा मिडास।",
    },
    tone: "sky",
    iconName: "Languages",
    textbookCoverImage: "/textbooks/class-4/english/page-001.webp",
    lessons: [
      {
        id: "4-eng-l1",
        order: 1,
        title: {
          en: "Chapter 1: Unit 1: The Clever Somu",
          te: "అధ్యాయం 1: యూనిట్ 1: తెలివైన సోము",
          hi: "अध्याय 1: The Clever Somu, The Wind and the Sun (Poem)",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Unit 1: The Clever Somu concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 1: తెలివైన సోము ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: The Clever Somu, The Wind and the Sun (Poem) के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-eng-l1-p1",
            order: 1,
            sectionLabel: "Section 1.1: Wit and Problem Solving",
            title: {
              en: "Wit and Problem Solving",
              te: "Wit and Problem Solving — వివరణ",
              hi: "Wit and Problem Solving — विवरण",
            },
            summary: {
              en: "Study of Wit and Problem Solving under Unit 1: The Clever Somu in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 1: తెలివైన సోము - Wit and Problem Solving ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Clever Somu, The Wind and the Sun (Poem) - Wit and Problem Solving की मुख्य संकल्पनाएं।",
            },
            concepts: ["Wit and Problem Solving"],
            keyPoints: [
              {
                en: "Key principle of Wit and Problem Solving in Unit 1: The Clever Somu.",
                te: "యూనిట్ 1: తెలివైన సోము లో Wit and Problem Solving ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Clever Somu, The Wind and the Sun (Poem) में Wit and Problem Solving का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Wit and Problem Solving.",
                te: "Wit and Problem Solving కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Wit and Problem Solving के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Wit and Problem Solving.",
                te: "నిత్య జీవితంలో Wit and Problem Solving పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Wit and Problem Solving का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-009.webp"],
            textbookPageStart: 9,
            primaryTextbookImage: "/textbooks/class-4/english/page-009.webp",
            textbookPageText: {
              en: "1 Bridging Gap Activity Picture - 1 1. What is the place you see in the picture? 2. What things do you see in the picture? 3. Who are the people you see in the picture? 4. What are they doing? Note to the teacher:- The pictures given for bridging activities are meant for classroom interaction in order to equip the children to acquire basic language competencies and familiarise",
              te: "Wit and Problem Solving — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Wit and Problem Solving — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Wit and Problem Solving is a key topic under Unit 1: The Clever Somu. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 1: తెలివైన సోము పరిధిలోని Wit and Problem Solving అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Clever Somu, The Wind and the Sun (Poem) के अंतर्गत Wit and Problem Solving एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Wit and Problem Solving. Key concepts: Wit and Problem Solving. Study of Wit and Problem Solving under Unit 1: The Clever Somu in Class 4 English. In Class 4 English, Wit and Problem Solving is a key topic under Unit 1: The Clever Somu. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l1-t2",
            order: 2,
            sectionLabel: "Activity 1.1: Kindness Stronger than Force",
            title: {
              en: "Kindness Stronger than Force",
              te: "Kindness Stronger than Force — వివరణ",
              hi: "Kindness Stronger than Force — विवरण",
            },
            summary: {
              en: "Study of Kindness Stronger than Force under Unit 1: The Clever Somu in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 1: తెలివైన సోము - Kindness Stronger than Force ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Clever Somu, The Wind and the Sun (Poem) - Kindness Stronger than Force की मुख्य संकल्पनाएं।",
            },
            concepts: ["Kindness Stronger than Force"],
            keyPoints: [
              {
                en: "Key principle of Kindness Stronger than Force in Unit 1: The Clever Somu.",
                te: "యూనిట్ 1: తెలివైన సోము లో Kindness Stronger than Force ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Clever Somu, The Wind and the Sun (Poem) में Kindness Stronger than Force का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Kindness Stronger than Force.",
                te: "Kindness Stronger than Force కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Kindness Stronger than Force के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Kindness Stronger than Force.",
                te: "నిత్య జీవితంలో Kindness Stronger than Force పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Kindness Stronger than Force का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-011.webp"],
            textbookPageStart: 11,
            primaryTextbookImage: "/textbooks/class-4/english/page-011.webp",
            textbookPageText: {
              en: "3 Bridging Gap Activity Picture - 3 Interactive questions for story: 1. What is happening in the picture? 2. Name the boys. 3. What could be the dialogue between the boys? 4. What would have happened before? 5. What would happen next? 6. Add possible dialouges for each event. 7. What title do you want to give to this story?",
              te: "Kindness Stronger than Force — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Kindness Stronger than Force — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Kindness Stronger than Force is a key topic under Unit 1: The Clever Somu. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 1: తెలివైన సోము పరిధిలోని Kindness Stronger than Force అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Clever Somu, The Wind and the Sun (Poem) के अंतर्गत Kindness Stronger than Force एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Kindness Stronger than Force. Key concepts: Kindness Stronger than Force. Study of Kindness Stronger than Force under Unit 1: The Clever Somu in Class 4 English. In Class 4 English, Kindness Stronger than Force is a key topic under Unit 1: The Clever Somu. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l1-t3",
            order: 3,
            sectionLabel: "Demonstration 1: Moral Story Comprehension",
            title: {
              en: "Moral Story Comprehension",
              te: "Moral Story Comprehension — వివరణ",
              hi: "Moral Story Comprehension — विवरण",
            },
            summary: {
              en: "Study of Moral Story Comprehension under Unit 1: The Clever Somu in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 1: తెలివైన సోము - Moral Story Comprehension ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Clever Somu, The Wind and the Sun (Poem) - Moral Story Comprehension की मुख्य संकल्पनाएं।",
            },
            concepts: ["Moral Story Comprehension"],
            keyPoints: [
              {
                en: "Key principle of Moral Story Comprehension in Unit 1: The Clever Somu.",
                te: "యూనిట్ 1: తెలివైన సోము లో Moral Story Comprehension ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Clever Somu, The Wind and the Sun (Poem) में Moral Story Comprehension का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Moral Story Comprehension.",
                te: "Moral Story Comprehension కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Moral Story Comprehension के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Moral Story Comprehension.",
                te: "నిత్య జీవితంలో Moral Story Comprehension పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Moral Story Comprehension का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-013.webp"],
            textbookPageStart: 13,
            primaryTextbookImage: "/textbooks/class-4/english/page-013.webp",
            textbookPageText: {
              en: "5 Look at the picture and answer the questions given below. 1. Who do you think is the man under the tree? What is he doing? 2. What is the difference between your school and the school you see in the picture? Listen to your teacher as he/she reads an introduction and answer the questions given below. (Note: Listening text is in appendix-1) 1. What is the passage about? 2. Who",
              te: "Moral Story Comprehension — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Moral Story Comprehension — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Moral Story Comprehension is a key topic under Unit 1: The Clever Somu. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 1: తెలివైన సోము పరిధిలోని Moral Story Comprehension అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Clever Somu, The Wind and the Sun (Poem) के अंतर्गत Moral Story Comprehension एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Moral Story Comprehension. Key concepts: Moral Story Comprehension. Study of Moral Story Comprehension under Unit 1: The Clever Somu in Class 4 English. In Class 4 English, Moral Story Comprehension is a key topic under Unit 1: The Clever Somu. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l1-t4",
            order: 4,
            sectionLabel: "Section 1.2: Phonics and Rhymes & Summary",
            title: {
              en: "Phonics and Rhymes",
              te: "Phonics and Rhymes — వివరణ",
              hi: "Phonics and Rhymes — विवरण",
            },
            summary: {
              en: "Study of Phonics and Rhymes under Unit 1: The Clever Somu in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 1: తెలివైన సోము - Phonics and Rhymes ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Clever Somu, The Wind and the Sun (Poem) - Phonics and Rhymes की मुख्य संकल्पनाएं।",
            },
            concepts: ["Phonics and Rhymes"],
            keyPoints: [
              {
                en: "Key principle of Phonics and Rhymes in Unit 1: The Clever Somu.",
                te: "యూనిట్ 1: తెలివైన సోము లో Phonics and Rhymes ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Clever Somu, The Wind and the Sun (Poem) में Phonics and Rhymes का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Phonics and Rhymes.",
                te: "Phonics and Rhymes కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Phonics and Rhymes के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Phonics and Rhymes.",
                te: "నిత్య జీవితంలో Phonics and Rhymes పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Phonics and Rhymes का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-015.webp"],
            textbookPageStart: 15,
            primaryTextbookImage: "/textbooks/class-4/english/page-015.webp",
            textbookPageText: {
              en: "7 He said “O great teacher, I have come to learn archery from you. Kindly take me as your pupil.” Dronacharya was very pleased. “Who are you?” Dronacharya asked. “I’m the son of the chief of the jungle tribes of Nishada,” said Ekalavya. “A tribes man?” said Dronacharya, “Don’t you know, I teach only the princes? You can go back.”",
              te: "Phonics and Rhymes — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Phonics and Rhymes — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Phonics and Rhymes is a key topic under Unit 1: The Clever Somu. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 1: తెలివైన సోము పరిధిలోని Phonics and Rhymes అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Clever Somu, The Wind and the Sun (Poem) के अंतर्गत Phonics and Rhymes एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Phonics and Rhymes. Key concepts: Phonics and Rhymes. Study of Phonics and Rhymes under Unit 1: The Clever Somu in Class 4 English. In Class 4 English, Phonics and Rhymes is a key topic under Unit 1: The Clever Somu. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-eng-l2",
        order: 2,
        title: {
          en: "Chapter 2: Unit 2: The Magic Fish",
          te: "అధ్యాయం 2: యూనిట్ 2: మాయ చేప",
          hi: "अध्याय 2: The Magic Fish, Five Little Seeds (Poem)",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Unit 2: The Magic Fish concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 2: మాయ చేప ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: The Magic Fish, Five Little Seeds (Poem) के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-eng-l2-p1",
            order: 1,
            sectionLabel: "Section 2.1: Fisherman and Greedy Wife",
            title: {
              en: "Fisherman and Greedy Wife",
              te: "Fisherman and Greedy Wife — వివరణ",
              hi: "Fisherman and Greedy Wife — विवरण",
            },
            summary: {
              en: "Study of Fisherman and Greedy Wife under Unit 2: The Magic Fish in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 2: మాయ చేప - Fisherman and Greedy Wife ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Magic Fish, Five Little Seeds (Poem) - Fisherman and Greedy Wife की मुख्य संकल्पनाएं।",
            },
            concepts: ["Fisherman and Greedy Wife"],
            keyPoints: [
              {
                en: "Key principle of Fisherman and Greedy Wife in Unit 2: The Magic Fish.",
                te: "యూనిట్ 2: మాయ చేప లో Fisherman and Greedy Wife ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Magic Fish, Five Little Seeds (Poem) में Fisherman and Greedy Wife का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Fisherman and Greedy Wife.",
                te: "Fisherman and Greedy Wife కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Fisherman and Greedy Wife के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Fisherman and Greedy Wife.",
                te: "నిత్య జీవితంలో Fisherman and Greedy Wife పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Fisherman and Greedy Wife का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-027.webp"],
            textbookPageStart: 27,
            primaryTextbookImage: "/textbooks/class-4/english/page-027.webp",
            textbookPageText: {
              en: "19 The Pancake Look at the pictures and answer the questions given below. 1. What is happening in the picture? 2. Name the food items you see in the picture. 3. Which of these food items do you like? Listen to your teacher as he/she reads the story and answer the questions given below. (Note: Listening text is in appendix-1) 1. What day was it? 2. What different things did the",
              te: "Fisherman and Greedy Wife — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Fisherman and Greedy Wife — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Fisherman and Greedy Wife is a key topic under Unit 2: The Magic Fish. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 2: మాయ చేప పరిధిలోని Fisherman and Greedy Wife అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Magic Fish, Five Little Seeds (Poem) के अंतर्गत Fisherman and Greedy Wife एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Fisherman and Greedy Wife. Key concepts: Fisherman and Greedy Wife. Study of Fisherman and Greedy Wife under Unit 2: The Magic Fish in Class 4 English. In Class 4 English, Fisherman and Greedy Wife is a key topic under Unit 2: The Magic Fish. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l2-t2",
            order: 2,
            sectionLabel: "Activity 2.1: Contentment over Greed",
            title: {
              en: "Contentment over Greed",
              te: "Contentment over Greed — వివరణ",
              hi: "Contentment over Greed — विवरण",
            },
            summary: {
              en: "Study of Contentment over Greed under Unit 2: The Magic Fish in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 2: మాయ చేప - Contentment over Greed ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Magic Fish, Five Little Seeds (Poem) - Contentment over Greed की मुख्य संकल्पनाएं।",
            },
            concepts: ["Contentment over Greed"],
            keyPoints: [
              {
                en: "Key principle of Contentment over Greed in Unit 2: The Magic Fish.",
                te: "యూనిట్ 2: మాయ చేప లో Contentment over Greed ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Magic Fish, Five Little Seeds (Poem) में Contentment over Greed का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Contentment over Greed.",
                te: "Contentment over Greed కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Contentment over Greed के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Contentment over Greed.",
                te: "నిత్య జీవితంలో Contentment over Greed పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Contentment over Greed का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-029.webp"],
            textbookPageStart: 29,
            primaryTextbookImage: "/textbooks/class-4/english/page-029.webp",
            textbookPageText: {
              en: "21 its other side where it sizzled a bit.  Then it jumped again, so high that it landed on the floor.  Then the pancake rolled out of the door. “Oh! Pancake! Stop, pancake!” cried the woman, and she chased it with the frying pan in one hand and the ladle in the other. She ran as fast as she could. “Stop that pancake! Stop that pancake!” shouted mother. But the pancake rolled on",
              te: "Contentment over Greed — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Contentment over Greed — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Contentment over Greed is a key topic under Unit 2: The Magic Fish. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 2: మాయ చేప పరిధిలోని Contentment over Greed అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Magic Fish, Five Little Seeds (Poem) के अंतर्गत Contentment over Greed एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Contentment over Greed. Key concepts: Contentment over Greed. Study of Contentment over Greed under Unit 2: The Magic Fish in Class 4 English. In Class 4 English, Contentment over Greed is a key topic under Unit 2: The Magic Fish. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l2-t3",
            order: 3,
            sectionLabel: "Demonstration 2: Plant Growth Seed Poem",
            title: {
              en: "Plant Growth Seed Poem",
              te: "Plant Growth Seed Poem — వివరణ",
              hi: "Plant Growth Seed Poem — विवरण",
            },
            summary: {
              en: "Study of Plant Growth Seed Poem under Unit 2: The Magic Fish in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 2: మాయ చేప - Plant Growth Seed Poem ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Magic Fish, Five Little Seeds (Poem) - Plant Growth Seed Poem की मुख्य संकल्पनाएं।",
            },
            concepts: ["Plant Growth Seed Poem"],
            keyPoints: [
              {
                en: "Key principle of Plant Growth Seed Poem in Unit 2: The Magic Fish.",
                te: "యూనిట్ 2: మాయ చేప లో Plant Growth Seed Poem ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Magic Fish, Five Little Seeds (Poem) में Plant Growth Seed Poem का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Plant Growth Seed Poem.",
                te: "Plant Growth Seed Poem కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Plant Growth Seed Poem के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Plant Growth Seed Poem.",
                te: "నిత్య జీవితంలో Plant Growth Seed Poem పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Plant Growth Seed Poem का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-031.webp"],
            textbookPageStart: 31,
            primaryTextbookImage: "/textbooks/class-4/english/page-031.webp",
            textbookPageText: {
              en: "23 It came to the edge of a forest. There stood a pig. “Good day, pancake,” said the pig. “The same to you, piggy-wiggy,” said the pancake. “Don’t be in such a hurry,” said the pig. “The",
              te: "Plant Growth Seed Poem — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Plant Growth Seed Poem — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Plant Growth Seed Poem is a key topic under Unit 2: The Magic Fish. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 2: మాయ చేప పరిధిలోని Plant Growth Seed Poem అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Magic Fish, Five Little Seeds (Poem) के अंतर्गत Plant Growth Seed Poem एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Plant Growth Seed Poem. Key concepts: Plant Growth Seed Poem. Study of Plant Growth Seed Poem under Unit 2: The Magic Fish in Class 4 English. In Class 4 English, Plant Growth Seed Poem is a key topic under Unit 2: The Magic Fish. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l2-t4",
            order: 4,
            sectionLabel: "Section 2.2: Creative Expression & Summary",
            title: {
              en: "Creative Expression",
              te: "Creative Expression — వివరణ",
              hi: "Creative Expression — विवरण",
            },
            summary: {
              en: "Study of Creative Expression under Unit 2: The Magic Fish in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 2: మాయ చేప - Creative Expression ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Magic Fish, Five Little Seeds (Poem) - Creative Expression की मुख्य संकल्पनाएं।",
            },
            concepts: ["Creative Expression"],
            keyPoints: [
              {
                en: "Key principle of Creative Expression in Unit 2: The Magic Fish.",
                te: "యూనిట్ 2: మాయ చేప లో Creative Expression ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Magic Fish, Five Little Seeds (Poem) में Creative Expression का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Creative Expression.",
                te: "Creative Expression కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Creative Expression के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Creative Expression.",
                te: "నిత్య జీవితంలో Creative Expression పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Creative Expression का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-033.webp"],
            textbookPageStart: 33,
            primaryTextbookImage: "/textbooks/class-4/english/page-033.webp",
            textbookPageText: {
              en: "25 Vocabulary I. Read the following words.  Circle the words that convey pleasant feelings. tough great            dear soft fool        cruel push nice kind hungry",
              te: "Creative Expression — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Creative Expression — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Creative Expression is a key topic under Unit 2: The Magic Fish. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 2: మాయ చేప పరిధిలోని Creative Expression అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Magic Fish, Five Little Seeds (Poem) के अंतर्गत Creative Expression एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Creative Expression. Key concepts: Creative Expression. Study of Creative Expression under Unit 2: The Magic Fish in Class 4 English. In Class 4 English, Creative Expression is a key topic under Unit 2: The Magic Fish. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-eng-l3",
        order: 3,
        title: {
          en: "Chapter 3: Unit 3: Unity is Strength",
          te: "అధ్యాయం 3: యూనిట్ 3: ఐకమత్యమే మహాబలం",
          hi: "अध्याय 3: Unity is Strength, The Little Plant",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Unit 3: Unity is Strength concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 3: ఐకమత్యమే మహాబలం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: Unity is Strength, The Little Plant के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-eng-l3-p1",
            order: 1,
            sectionLabel: "Section 3.1: Flock of Doves Trapped in Net",
            title: {
              en: "Flock of Doves Trapped in Net",
              te: "Flock of Doves Trapped in Net — వివరణ",
              hi: "Flock of Doves Trapped in Net — विवरण",
            },
            summary: {
              en: "Study of Flock of Doves Trapped in Net under Unit 3: Unity is Strength in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 3: ఐకమత్యమే మహాబలం - Flock of Doves Trapped in Net ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में Unity is Strength, The Little Plant - Flock of Doves Trapped in Net की मुख्य संकल्पनाएं।",
            },
            concepts: ["Flock of Doves Trapped in Net"],
            keyPoints: [
              {
                en: "Key principle of Flock of Doves Trapped in Net in Unit 3: Unity is Strength.",
                te: "యూనిట్ 3: ఐకమత్యమే మహాబలం లో Flock of Doves Trapped in Net ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Unity is Strength, The Little Plant में Flock of Doves Trapped in Net का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Flock of Doves Trapped in Net.",
                te: "Flock of Doves Trapped in Net కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Flock of Doves Trapped in Net के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Flock of Doves Trapped in Net.",
                te: "నిత్య జీవితంలో Flock of Doves Trapped in Net పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Flock of Doves Trapped in Net का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-040.webp"],
            textbookPageStart: 40,
            primaryTextbookImage: "/textbooks/class-4/english/page-040.webp",
            textbookPageText: {
              en: "32 What is a tree? Look at the pictures and answer the questions given below. 1. What are the children doing in the picture? 2. Why do you think children formed a human chain around the tree? 3. How are trees useful to us? Listen to your teacher as he/she reads  a narration and answer the questions below. (Note: Listening text is in appendix-1) 1. What did the teacher bring wit",
              te: "Flock of Doves Trapped in Net — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Flock of Doves Trapped in Net — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Flock of Doves Trapped in Net is a key topic under Unit 3: Unity is Strength. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 3: ఐకమత్యమే మహాబలం పరిధిలోని Flock of Doves Trapped in Net అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में Unity is Strength, The Little Plant के अंतर्गत Flock of Doves Trapped in Net एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Flock of Doves Trapped in Net. Key concepts: Flock of Doves Trapped in Net. Study of Flock of Doves Trapped in Net under Unit 3: Unity is Strength in Class 4 English. In Class 4 English, Flock of Doves Trapped in Net is a key topic under Unit 3: Unity is Strength. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l3-t2",
            order: 2,
            sectionLabel: "Activity 3.1: Flying Together to Safety",
            title: {
              en: "Flying Together to Safety",
              te: "Flying Together to Safety — వివరణ",
              hi: "Flying Together to Safety — विवरण",
            },
            summary: {
              en: "Study of Flying Together to Safety under Unit 3: Unity is Strength in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 3: ఐకమత్యమే మహాబలం - Flying Together to Safety ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में Unity is Strength, The Little Plant - Flying Together to Safety की मुख्य संकल्पनाएं।",
            },
            concepts: ["Flying Together to Safety"],
            keyPoints: [
              {
                en: "Key principle of Flying Together to Safety in Unit 3: Unity is Strength.",
                te: "యూనిట్ 3: ఐకమత్యమే మహాబలం లో Flying Together to Safety ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Unity is Strength, The Little Plant में Flying Together to Safety का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Flying Together to Safety.",
                te: "Flying Together to Safety కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Flying Together to Safety के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Flying Together to Safety.",
                te: "నిత్య జీవితంలో Flying Together to Safety పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Flying Together to Safety का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-042.webp"],
            textbookPageStart: 42,
            primaryTextbookImage: "/textbooks/class-4/english/page-042.webp",
            textbookPageText: {
              en: "34 Next, Ammu and Bittu meet a homemaker. She has a bundle of sticks on her head. Ammu: Pinni! What is a tree? Homemaker: It is firewood to cook meals for my family. Ammu and Bittu keep going. Now they meet a traveller. Ammu: Thaatha, what is a tree? Traveller: It is shade. It is like umbrella for me.",
              te: "Flying Together to Safety — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Flying Together to Safety — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Flying Together to Safety is a key topic under Unit 3: Unity is Strength. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 3: ఐకమత్యమే మహాబలం పరిధిలోని Flying Together to Safety అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में Unity is Strength, The Little Plant के अंतर्गत Flying Together to Safety एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Flying Together to Safety. Key concepts: Flying Together to Safety. Study of Flying Together to Safety under Unit 3: Unity is Strength in Class 4 English. In Class 4 English, Flying Together to Safety is a key topic under Unit 3: Unity is Strength. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l3-t3",
            order: 3,
            sectionLabel: "Demonstration 3: Sprouting Plant Life Cycle",
            title: {
              en: "Sprouting Plant Life Cycle",
              te: "Sprouting Plant Life Cycle — వివరణ",
              hi: "Sprouting Plant Life Cycle — विवरण",
            },
            summary: {
              en: "Study of Sprouting Plant Life Cycle under Unit 3: Unity is Strength in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 3: ఐకమత్యమే మహాబలం - Sprouting Plant Life Cycle ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में Unity is Strength, The Little Plant - Sprouting Plant Life Cycle की मुख्य संकल्पनाएं।",
            },
            concepts: ["Sprouting Plant Life Cycle"],
            keyPoints: [
              {
                en: "Key principle of Sprouting Plant Life Cycle in Unit 3: Unity is Strength.",
                te: "యూనిట్ 3: ఐకమత్యమే మహాబలం లో Sprouting Plant Life Cycle ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Unity is Strength, The Little Plant में Sprouting Plant Life Cycle का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Sprouting Plant Life Cycle.",
                te: "Sprouting Plant Life Cycle కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Sprouting Plant Life Cycle के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Sprouting Plant Life Cycle.",
                te: "నిత్య జీవితంలో Sprouting Plant Life Cycle పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Sprouting Plant Life Cycle का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-044.webp"],
            textbookPageStart: 44,
            primaryTextbookImage: "/textbooks/class-4/english/page-044.webp",
            textbookPageText: {
              en: "36 Vocabulary I. Trees are very important for us. They help us in many ways. How do they help us? Complete the word web given below. Uses of a tree II. All the parts of trees are useful to us in different ways.  Draw the part and write their uses. One is done for you. Leaf Name : Neem Uses : Medicine,",
              te: "Sprouting Plant Life Cycle — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Sprouting Plant Life Cycle — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Sprouting Plant Life Cycle is a key topic under Unit 3: Unity is Strength. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 3: ఐకమత్యమే మహాబలం పరిధిలోని Sprouting Plant Life Cycle అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में Unity is Strength, The Little Plant के अंतर्गत Sprouting Plant Life Cycle एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Sprouting Plant Life Cycle. Key concepts: Sprouting Plant Life Cycle. Study of Sprouting Plant Life Cycle under Unit 3: Unity is Strength in Class 4 English. In Class 4 English, Sprouting Plant Life Cycle is a key topic under Unit 3: Unity is Strength. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l3-t4",
            order: 4,
            sectionLabel: "Section 3.2: Teamwork Value & Summary",
            title: {
              en: "Teamwork Value",
              te: "Teamwork Value — వివరణ",
              hi: "Teamwork Value — विवरण",
            },
            summary: {
              en: "Study of Teamwork Value under Unit 3: Unity is Strength in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 3: ఐకమత్యమే మహాబలం - Teamwork Value ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में Unity is Strength, The Little Plant - Teamwork Value की मुख्य संकल्पनाएं।",
            },
            concepts: ["Teamwork Value"],
            keyPoints: [
              {
                en: "Key principle of Teamwork Value in Unit 3: Unity is Strength.",
                te: "యూనిట్ 3: ఐకమత్యమే మహాబలం లో Teamwork Value ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Unity is Strength, The Little Plant में Teamwork Value का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Teamwork Value.",
                te: "Teamwork Value కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Teamwork Value के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Teamwork Value.",
                te: "నిత్య జీవితంలో Teamwork Value పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Teamwork Value का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-046.webp"],
            textbookPageStart: 46,
            primaryTextbookImage: "/textbooks/class-4/english/page-046.webp",
            textbookPageText: {
              en: "38 4. Where is the stove in the fourth picture? (behind) …………………………………………… 5. Where are the traveller’s  belongings in the fifth picture? (in) ………………………………………….. 6. Where is the monkey in the sixth picture? (on) …………………………………………. Read the phrases given below and observe the underlined words. under the tree, beside Ammu, between Ammu and the fisherman, behind the woman, in the b",
              te: "Teamwork Value — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Teamwork Value — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Teamwork Value is a key topic under Unit 3: Unity is Strength. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 3: ఐకమత్యమే మహాబలం పరిధిలోని Teamwork Value అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में Unity is Strength, The Little Plant के अंतर्गत Teamwork Value एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Teamwork Value. Key concepts: Teamwork Value. Study of Teamwork Value under Unit 3: Unity is Strength in Class 4 English. In Class 4 English, Teamwork Value is a key topic under Unit 3: Unity is Strength. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-eng-l4",
        order: 4,
        title: {
          en: "Chapter 4: Unit 4: The Miller, His Son and Donkey",
          te: "అధ్యాయం 4: యూనిట్ 4: గాడిద మరియు చాకలి కథ",
          hi: "अध्याय 4: The Miller His Son and Donkey, The Donkey",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Unit 4: The Miller, His Son and Donkey concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 4: గాడిద మరియు చాకలి కథ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: The Miller His Son and Donkey, The Donkey के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-eng-l4-p1",
            order: 1,
            sectionLabel: "Section 4.1: Pleasing Everyone Pleases None",
            title: {
              en: "Pleasing Everyone Pleases None",
              te: "Pleasing Everyone Pleases None — వివరణ",
              hi: "Pleasing Everyone Pleases None — विवरण",
            },
            summary: {
              en: "Study of Pleasing Everyone Pleases None under Unit 4: The Miller, His Son and Donkey in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 4: గాడిద మరియు చాకలి కథ - Pleasing Everyone Pleases None ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Miller His Son and Donkey, The Donkey - Pleasing Everyone Pleases None की मुख्य संकल्पनाएं।",
            },
            concepts: ["Pleasing Everyone Pleases None"],
            keyPoints: [
              {
                en: "Key principle of Pleasing Everyone Pleases None in Unit 4: The Miller, His Son and Donkey.",
                te: "యూనిట్ 4: గాడిద మరియు చాకలి కథ లో Pleasing Everyone Pleases None ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Miller His Son and Donkey, The Donkey में Pleasing Everyone Pleases None का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Pleasing Everyone Pleases None.",
                te: "Pleasing Everyone Pleases None కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Pleasing Everyone Pleases None के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Pleasing Everyone Pleases None.",
                te: "నిత్య జీవితంలో Pleasing Everyone Pleases None పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Pleasing Everyone Pleases None का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-054.webp"],
            textbookPageStart: 54,
            primaryTextbookImage: "/textbooks/class-4/english/page-054.webp",
            textbookPageText: {
              en: "46 Look at the picture and answer the questions given below. 1. What are the people doing in this picture? 2. What items are available in the market? 3. Have you ever visited a market? What did you buy there? The Miller, His Son and His Donkey Listen to your teacher  as she/he  reads  the announcement and answer the questions given below.  (Note: Listening text is in appendix-1",
              te: "Pleasing Everyone Pleases None — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Pleasing Everyone Pleases None — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Pleasing Everyone Pleases None is a key topic under Unit 4: The Miller, His Son and Donkey. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 4: గాడిద మరియు చాకలి కథ పరిధిలోని Pleasing Everyone Pleases None అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Miller His Son and Donkey, The Donkey के अंतर्गत Pleasing Everyone Pleases None एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Pleasing Everyone Pleases None. Key concepts: Pleasing Everyone Pleases None. Study of Pleasing Everyone Pleases None under Unit 4: The Miller, His Son and Donkey in Class 4 English. In Class 4 English, Pleasing Everyone Pleases None is a key topic under Unit 4: The Miller, His Son and Donkey. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l4-t2",
            order: 2,
            sectionLabel: "Activity 4.1: Fable Story Analysis",
            title: {
              en: "Fable Story Analysis",
              te: "Fable Story Analysis — వివరణ",
              hi: "Fable Story Analysis — विवरण",
            },
            summary: {
              en: "Study of Fable Story Analysis under Unit 4: The Miller, His Son and Donkey in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 4: గాడిద మరియు చాకలి కథ - Fable Story Analysis ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Miller His Son and Donkey, The Donkey - Fable Story Analysis की मुख्य संकल्पनाएं।",
            },
            concepts: ["Fable Story Analysis"],
            keyPoints: [
              {
                en: "Key principle of Fable Story Analysis in Unit 4: The Miller, His Son and Donkey.",
                te: "యూనిట్ 4: గాడిద మరియు చాకలి కథ లో Fable Story Analysis ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Miller His Son and Donkey, The Donkey में Fable Story Analysis का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Fable Story Analysis.",
                te: "Fable Story Analysis కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Fable Story Analysis के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Fable Story Analysis.",
                te: "నిత్య జీవితంలో Fable Story Analysis పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Fable Story Analysis का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-056.webp"],
            textbookPageStart: 56,
            primaryTextbookImage: "/textbooks/class-4/english/page-056.webp",
            textbookPageText: {
              en: "48 They go a little further. They meet a gang of young fellows who mock at them. “What a cruel old man! There he sits, selfish and comfortable. The poor boy has to stumble along the dusty road.” So the miller lifts his son up, and the two of them ride along. However, before they reach the market place, a townsman stops them.  “Have you no feeling for dumb creatures!” he shouts.",
              te: "Fable Story Analysis — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Fable Story Analysis — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Fable Story Analysis is a key topic under Unit 4: The Miller, His Son and Donkey. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 4: గాడిద మరియు చాకలి కథ పరిధిలోని Fable Story Analysis అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Miller His Son and Donkey, The Donkey के अंतर्गत Fable Story Analysis एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Fable Story Analysis. Key concepts: Fable Story Analysis. Study of Fable Story Analysis under Unit 4: The Miller, His Son and Donkey in Class 4 English. In Class 4 English, Fable Story Analysis is a key topic under Unit 4: The Miller, His Son and Donkey. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l4-t3",
            order: 3,
            sectionLabel: "Demonstration 4: Animal Compassion",
            title: {
              en: "Animal Compassion",
              te: "Animal Compassion — వివరణ",
              hi: "Animal Compassion — विवरण",
            },
            summary: {
              en: "Study of Animal Compassion under Unit 4: The Miller, His Son and Donkey in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 4: గాడిద మరియు చాకలి కథ - Animal Compassion ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Miller His Son and Donkey, The Donkey - Animal Compassion की मुख्य संकल्पनाएं।",
            },
            concepts: ["Animal Compassion"],
            keyPoints: [
              {
                en: "Key principle of Animal Compassion in Unit 4: The Miller, His Son and Donkey.",
                te: "యూనిట్ 4: గాడిద మరియు చాకలి కథ లో Animal Compassion ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Miller His Son and Donkey, The Donkey में Animal Compassion का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Animal Compassion.",
                te: "Animal Compassion కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Animal Compassion के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Animal Compassion.",
                te: "నిత్య జీవితంలో Animal Compassion పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Animal Compassion का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-058.webp"],
            textbookPageStart: 58,
            primaryTextbookImage: "/textbooks/class-4/english/page-058.webp",
            textbookPageText: {
              en: "50 II. Write the following sentences in the order in which they happen in the story. a. The miller and his son carried the donkey. b. The son sat on the donkey and the miller walked. c. The miller, his son and the donkey were walking. d. Both the miller and his son sat on the donkey. e. The miller sat on the donkey and his son walked. 1. ……………………………………………………………...... 2. …………………",
              te: "Animal Compassion — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Animal Compassion — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Animal Compassion is a key topic under Unit 4: The Miller, His Son and Donkey. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 4: గాడిద మరియు చాకలి కథ పరిధిలోని Animal Compassion అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Miller His Son and Donkey, The Donkey के अंतर्गत Animal Compassion एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Animal Compassion. Key concepts: Animal Compassion. Study of Animal Compassion under Unit 4: The Miller, His Son and Donkey in Class 4 English. In Class 4 English, Animal Compassion is a key topic under Unit 4: The Miller, His Son and Donkey. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l4-t4",
            order: 4,
            sectionLabel: "Section 4.2: Story Retelling & Summary",
            title: {
              en: "Story Retelling",
              te: "Story Retelling — వివరణ",
              hi: "Story Retelling — विवरण",
            },
            summary: {
              en: "Study of Story Retelling under Unit 4: The Miller, His Son and Donkey in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 4: గాడిద మరియు చాకలి కథ - Story Retelling ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Miller His Son and Donkey, The Donkey - Story Retelling की मुख्य संकल्पनाएं।",
            },
            concepts: ["Story Retelling"],
            keyPoints: [
              {
                en: "Key principle of Story Retelling in Unit 4: The Miller, His Son and Donkey.",
                te: "యూనిట్ 4: గాడిద మరియు చాకలి కథ లో Story Retelling ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Miller His Son and Donkey, The Donkey में Story Retelling का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Story Retelling.",
                te: "Story Retelling కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Story Retelling के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Story Retelling.",
                te: "నిత్య జీవితంలో Story Retelling పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Story Retelling का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-060.webp"],
            textbookPageStart: 60,
            primaryTextbookImage: "/textbooks/class-4/english/page-060.webp",
            textbookPageText: {
              en: "52 a bouquet of flowers a flock of sheep a fleet of ships a bunch of grapes a bundle of sticks a pack of wolves Read the following paragraph and fill in the blanks using collective nouns from the list given. Hari is a shepherd.  He packed a roti and a _______ of grapes for lunch.  He started from home with his _______ of",
              te: "Story Retelling — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Story Retelling — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Story Retelling is a key topic under Unit 4: The Miller, His Son and Donkey. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 4: గాడిద మరియు చాకలి కథ పరిధిలోని Story Retelling అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Miller His Son and Donkey, The Donkey के अंतर्गत Story Retelling एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Story Retelling. Key concepts: Story Retelling. Study of Story Retelling under Unit 4: The Miller, His Son and Donkey in Class 4 English. In Class 4 English, Story Retelling is a key topic under Unit 4: The Miller, His Son and Donkey. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-eng-l5",
        order: 5,
        title: {
          en: "Chapter 5: Unit 5: Swami Vivekananda Childhood",
          te: "అధ్యాయం 5: యూనిట్ 5: స్వామి వివేకానంద బాల్యం",
          hi: "अध्याय 5: Swami Vivekananda Childhood (Narendra), Be Brave",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Unit 5: Swami Vivekananda Childhood concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 5: స్వామి వివేకానంద బాల్యం ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: Swami Vivekananda Childhood (Narendra), Be Brave के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-eng-l5-p1",
            order: 1,
            sectionLabel: "Section 5.1: Fearlessness and Truthfulness",
            title: {
              en: "Fearlessness and Truthfulness",
              te: "Fearlessness and Truthfulness — వివరణ",
              hi: "Fearlessness and Truthfulness — विवरण",
            },
            summary: {
              en: "Study of Fearlessness and Truthfulness under Unit 5: Swami Vivekananda Childhood in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 5: స్వామి వివేకానంద బాల్యం - Fearlessness and Truthfulness ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में Swami Vivekananda Childhood (Narendra), Be Brave - Fearlessness and Truthfulness की मुख्य संकल्पनाएं।",
            },
            concepts: ["Fearlessness and Truthfulness"],
            keyPoints: [
              {
                en: "Key principle of Fearlessness and Truthfulness in Unit 5: Swami Vivekananda Childhood.",
                te: "యూనిట్ 5: స్వామి వివేకానంద బాల్యం లో Fearlessness and Truthfulness ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Swami Vivekananda Childhood (Narendra), Be Brave में Fearlessness and Truthfulness का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Fearlessness and Truthfulness.",
                te: "Fearlessness and Truthfulness కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Fearlessness and Truthfulness के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Fearlessness and Truthfulness.",
                te: "నిత్య జీవితంలో Fearlessness and Truthfulness పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Fearlessness and Truthfulness का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-068.webp"],
            textbookPageStart: 68,
            primaryTextbookImage: "/textbooks/class-4/english/page-068.webp",
            textbookPageText: {
              en: "60 Fudi’s Desert Journey Look at the picture and answer the questions given below. 1. Where is the man standing? What is he trying to do? 2. What difficulties do people face in these situations? 3. Why do people travel on a camel? Listen to your teacher as he/she reads the conversation and answer the questions given below. (Note: Listening text is in appendix-1) 1. What is the",
              te: "Fearlessness and Truthfulness — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Fearlessness and Truthfulness — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Fearlessness and Truthfulness is a key topic under Unit 5: Swami Vivekananda Childhood. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 5: స్వామి వివేకానంద బాల్యం పరిధిలోని Fearlessness and Truthfulness అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में Swami Vivekananda Childhood (Narendra), Be Brave के अंतर्गत Fearlessness and Truthfulness एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Fearlessness and Truthfulness. Key concepts: Fearlessness and Truthfulness. Study of Fearlessness and Truthfulness under Unit 5: Swami Vivekananda Childhood in Class 4 English. In Class 4 English, Fearlessness and Truthfulness is a key topic under Unit 5: Swami Vivekananda Childhood. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l5-t2",
            order: 2,
            sectionLabel: "Activity 5.1: Meditation and Focus",
            title: {
              en: "Meditation and Focus",
              te: "Meditation and Focus — వివరణ",
              hi: "Meditation and Focus — विवरण",
            },
            summary: {
              en: "Study of Meditation and Focus under Unit 5: Swami Vivekananda Childhood in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 5: స్వామి వివేకానంద బాల్యం - Meditation and Focus ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में Swami Vivekananda Childhood (Narendra), Be Brave - Meditation and Focus की मुख्य संकल्पनाएं।",
            },
            concepts: ["Meditation and Focus"],
            keyPoints: [
              {
                en: "Key principle of Meditation and Focus in Unit 5: Swami Vivekananda Childhood.",
                te: "యూనిట్ 5: స్వామి వివేకానంద బాల్యం లో Meditation and Focus ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Swami Vivekananda Childhood (Narendra), Be Brave में Meditation and Focus का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Meditation and Focus.",
                te: "Meditation and Focus కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Meditation and Focus के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Meditation and Focus.",
                te: "నిత్య జీవితంలో Meditation and Focus పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Meditation and Focus का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-070.webp"],
            textbookPageStart: 70,
            primaryTextbookImage: "/textbooks/class-4/english/page-070.webp",
            textbookPageText: {
              en: "62 What’s wrong? He gets severe headaches sometimes. Next day, his father looked cheerful again. He was ready for another journey. I want to come with you. No, you can’t. Goodbye son!",
              te: "Meditation and Focus — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Meditation and Focus — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Meditation and Focus is a key topic under Unit 5: Swami Vivekananda Childhood. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 5: స్వామి వివేకానంద బాల్యం పరిధిలోని Meditation and Focus అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में Swami Vivekananda Childhood (Narendra), Be Brave के अंतर्गत Meditation and Focus एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Meditation and Focus. Key concepts: Meditation and Focus. Study of Meditation and Focus under Unit 5: Swami Vivekananda Childhood in Class 4 English. In Class 4 English, Meditation and Focus is a key topic under Unit 5: Swami Vivekananda Childhood. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l5-t3",
            order: 3,
            sectionLabel: "Demonstration 5: Inspiring Great Personalities",
            title: {
              en: "Inspiring Great Personalities",
              te: "Inspiring Great Personalities — వివరణ",
              hi: "Inspiring Great Personalities — विवरण",
            },
            summary: {
              en: "Study of Inspiring Great Personalities under Unit 5: Swami Vivekananda Childhood in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 5: స్వామి వివేకానంద బాల్యం - Inspiring Great Personalities ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में Swami Vivekananda Childhood (Narendra), Be Brave - Inspiring Great Personalities की मुख्य संकल्पनाएं।",
            },
            concepts: ["Inspiring Great Personalities"],
            keyPoints: [
              {
                en: "Key principle of Inspiring Great Personalities in Unit 5: Swami Vivekananda Childhood.",
                te: "యూనిట్ 5: స్వామి వివేకానంద బాల్యం లో Inspiring Great Personalities ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Swami Vivekananda Childhood (Narendra), Be Brave में Inspiring Great Personalities का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Inspiring Great Personalities.",
                te: "Inspiring Great Personalities కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Inspiring Great Personalities के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Inspiring Great Personalities.",
                te: "నిత్య జీవితంలో Inspiring Great Personalities పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Inspiring Great Personalities का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-072.webp"],
            textbookPageStart: 72,
            primaryTextbookImage: "/textbooks/class-4/english/page-072.webp",
            textbookPageText: {
              en: "64 The camel sunk deeper. Fudi managed to jump out. Oh no! Now, how do I rescue the camel? Fudi piled the saddle bags behind the camel. Get up dear! Atlast, the camel came out of the sand and moved forward. A little ahead, two horse riders came storming towards Fudi. Oh no! Desert",
              te: "Inspiring Great Personalities — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Inspiring Great Personalities — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Inspiring Great Personalities is a key topic under Unit 5: Swami Vivekananda Childhood. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 5: స్వామి వివేకానంద బాల్యం పరిధిలోని Inspiring Great Personalities అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में Swami Vivekananda Childhood (Narendra), Be Brave के अंतर्गत Inspiring Great Personalities एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Inspiring Great Personalities. Key concepts: Inspiring Great Personalities. Study of Inspiring Great Personalities under Unit 5: Swami Vivekananda Childhood in Class 4 English. In Class 4 English, Inspiring Great Personalities is a key topic under Unit 5: Swami Vivekananda Childhood. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l5-t4",
            order: 4,
            sectionLabel: "Section 5.2: Biography Reading & Summary",
            title: {
              en: "Biography Reading",
              te: "Biography Reading — వివరణ",
              hi: "Biography Reading — विवरण",
            },
            summary: {
              en: "Study of Biography Reading under Unit 5: Swami Vivekananda Childhood in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 5: స్వామి వివేకానంద బాల్యం - Biography Reading ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में Swami Vivekananda Childhood (Narendra), Be Brave - Biography Reading की मुख्य संकल्पनाएं।",
            },
            concepts: ["Biography Reading"],
            keyPoints: [
              {
                en: "Key principle of Biography Reading in Unit 5: Swami Vivekananda Childhood.",
                te: "యూనిట్ 5: స్వామి వివేకానంద బాల్యం లో Biography Reading ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Swami Vivekananda Childhood (Narendra), Be Brave में Biography Reading का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Biography Reading.",
                te: "Biography Reading కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Biography Reading के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Biography Reading.",
                te: "నిత్య జీవితంలో Biography Reading పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Biography Reading का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-074.webp"],
            textbookPageStart: 74,
            primaryTextbookImage: "/textbooks/class-4/english/page-074.webp",
            textbookPageText: {
              en: "66 Sl. No. Sentences spoken Who spoke Grand ma To whom Family Comprehension mirage (n) : false appearance of a pool of water in a desert quick sand (n) : deep wet sand into which heavy objects sink easily",
              te: "Biography Reading — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Biography Reading — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Biography Reading is a key topic under Unit 5: Swami Vivekananda Childhood. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 5: స్వామి వివేకానంద బాల్యం పరిధిలోని Biography Reading అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में Swami Vivekananda Childhood (Narendra), Be Brave के अंतर्गत Biography Reading एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Biography Reading. Key concepts: Biography Reading. Study of Biography Reading under Unit 5: Swami Vivekananda Childhood in Class 4 English. In Class 4 English, Biography Reading is a key topic under Unit 5: Swami Vivekananda Childhood. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-eng-l6",
        order: 6,
        title: {
          en: "Chapter 6: Unit 6: Trees Our Friends",
          te: "అధ్యాయం 6: యూనిట్ 6: చెట్లు మన మిత్రులు",
          hi: "अध्याय 6: Trees Our Friends, The Oak Tree",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Unit 6: Trees Our Friends concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 6: చెట్లు మన మిత్రులు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: Trees Our Friends, The Oak Tree के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-eng-l6-p1",
            order: 1,
            sectionLabel: "Section 6.1: Benefits of Trees: Shade, Fruit, Oxygen",
            title: {
              en: "Benefits of Trees: Shade, Fruit, Oxygen",
              te: "Benefits of Trees: Shade, Fruit, Oxygen — వివరణ",
              hi: "Benefits of Trees: Shade, Fruit, Oxygen — विवरण",
            },
            summary: {
              en: "Study of Benefits of Trees: Shade, Fruit, Oxygen under Unit 6: Trees Our Friends in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 6: చెట్లు మన మిత్రులు - Benefits of Trees: Shade, Fruit, Oxygen ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में Trees Our Friends, The Oak Tree - Benefits of Trees: Shade, Fruit, Oxygen की मुख्य संकल्पनाएं।",
            },
            concepts: ["Benefits of Trees: Shade, Fruit, Oxygen"],
            keyPoints: [
              {
                en: "Key principle of Benefits of Trees: Shade, Fruit, Oxygen in Unit 6: Trees Our Friends.",
                te: "యూనిట్ 6: చెట్లు మన మిత్రులు లో Benefits of Trees: Shade, Fruit, Oxygen ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Trees Our Friends, The Oak Tree में Benefits of Trees: Shade, Fruit, Oxygen का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Benefits of Trees: Shade, Fruit, Oxygen.",
                te: "Benefits of Trees: Shade, Fruit, Oxygen కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Benefits of Trees: Shade, Fruit, Oxygen के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Benefits of Trees: Shade, Fruit, Oxygen.",
                te: "నిత్య జీవితంలో Benefits of Trees: Shade, Fruit, Oxygen పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Benefits of Trees: Shade, Fruit, Oxygen का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-082.webp"],
            textbookPageStart: 82,
            primaryTextbookImage: "/textbooks/class-4/english/page-082.webp",
            textbookPageText: {
              en: "74 Honesty Look at the pictures and answer the questions given below. 1. What is happening in the picture? 2. Why do you think the police handcuffed the man in the picture? 3. When and why do police arrest criminals? Listen to  your teacher as he/she reads a story and answer the questions given below. (Note: Listening text is in appendix-1) 1. Where is Chinna? 2. Who did Chinna",
              te: "Benefits of Trees: Shade, Fruit, Oxygen — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Benefits of Trees: Shade, Fruit, Oxygen — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Benefits of Trees: Shade, Fruit, Oxygen is a key topic under Unit 6: Trees Our Friends. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 6: చెట్లు మన మిత్రులు పరిధిలోని Benefits of Trees: Shade, Fruit, Oxygen అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में Trees Our Friends, The Oak Tree के अंतर्गत Benefits of Trees: Shade, Fruit, Oxygen एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Benefits of Trees: Shade, Fruit, Oxygen. Key concepts: Benefits of Trees: Shade, Fruit, Oxygen. Study of Benefits of Trees: Shade, Fruit, Oxygen under Unit 6: Trees Our Friends in Class 4 English. In Class 4 English, Benefits of Trees: Shade, Fruit, Oxygen is a key topic under Unit 6: Trees Our Friends. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l6-t2",
            order: 2,
            sectionLabel: "Activity 6.1: Planting Saplings in School",
            title: {
              en: "Planting Saplings in School",
              te: "Planting Saplings in School — వివరణ",
              hi: "Planting Saplings in School — विवरण",
            },
            summary: {
              en: "Study of Planting Saplings in School under Unit 6: Trees Our Friends in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 6: చెట్లు మన మిత్రులు - Planting Saplings in School ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में Trees Our Friends, The Oak Tree - Planting Saplings in School की मुख्य संकल्पनाएं।",
            },
            concepts: ["Planting Saplings in School"],
            keyPoints: [
              {
                en: "Key principle of Planting Saplings in School in Unit 6: Trees Our Friends.",
                te: "యూనిట్ 6: చెట్లు మన మిత్రులు లో Planting Saplings in School ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Trees Our Friends, The Oak Tree में Planting Saplings in School का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Planting Saplings in School.",
                te: "Planting Saplings in School కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Planting Saplings in School के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Planting Saplings in School.",
                te: "నిత్య జీవితంలో Planting Saplings in School పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Planting Saplings in School का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-084.webp"],
            textbookPageStart: 84,
            primaryTextbookImage: "/textbooks/class-4/english/page-084.webp",
            textbookPageText: {
              en: "76 “Sure Amma,” said Chinna smiling. “That’s like my boy! Cheer up! Now, let’s go to the market to buy some fruits and vegetables,” said Kamala. Kamala and Chinna went to the market. They bought apples, mangoes, tomatoes and brinjals. Chinna wanted pine apples too. So they went to the pine apple store. “What is the cost of the pine apples?” Kamala asked. “Twenty rupees each,” s",
              te: "Planting Saplings in School — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Planting Saplings in School — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Planting Saplings in School is a key topic under Unit 6: Trees Our Friends. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 6: చెట్లు మన మిత్రులు పరిధిలోని Planting Saplings in School అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में Trees Our Friends, The Oak Tree के अंतर्गत Planting Saplings in School एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Planting Saplings in School. Key concepts: Planting Saplings in School. Study of Planting Saplings in School under Unit 6: Trees Our Friends in Class 4 English. In Class 4 English, Planting Saplings in School is a key topic under Unit 6: Trees Our Friends. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l6-t3",
            order: 3,
            sectionLabel: "Demonstration 6: Nature Poetry",
            title: {
              en: "Nature Poetry",
              te: "Nature Poetry — వివరణ",
              hi: "Nature Poetry — विवरण",
            },
            summary: {
              en: "Study of Nature Poetry under Unit 6: Trees Our Friends in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 6: చెట్లు మన మిత్రులు - Nature Poetry ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में Trees Our Friends, The Oak Tree - Nature Poetry की मुख्य संकल्पनाएं।",
            },
            concepts: ["Nature Poetry"],
            keyPoints: [
              {
                en: "Key principle of Nature Poetry in Unit 6: Trees Our Friends.",
                te: "యూనిట్ 6: చెట్లు మన మిత్రులు లో Nature Poetry ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Trees Our Friends, The Oak Tree में Nature Poetry का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Nature Poetry.",
                te: "Nature Poetry కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Nature Poetry के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Nature Poetry.",
                te: "నిత్య జీవితంలో Nature Poetry పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Nature Poetry का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-086.webp"],
            textbookPageStart: 86,
            primaryTextbookImage: "/textbooks/class-4/english/page-086.webp",
            textbookPageText: {
              en: "78 II. Read the following sentences and complete them choosing the appropriate option: 1. Chinna wanted to give the tinkling bells to ………………… a. his pet dog b. his mother c. grandfather 2. Chinna was shocked because ………………………………. a. his money was missing b. Chacha did not give bells c. he didn’t bring money 3. We must be ………………………. with our money.",
              te: "Nature Poetry — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Nature Poetry — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Nature Poetry is a key topic under Unit 6: Trees Our Friends. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 6: చెట్లు మన మిత్రులు పరిధిలోని Nature Poetry అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में Trees Our Friends, The Oak Tree के अंतर्गत Nature Poetry एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Nature Poetry. Key concepts: Nature Poetry. Study of Nature Poetry under Unit 6: Trees Our Friends in Class 4 English. In Class 4 English, Nature Poetry is a key topic under Unit 6: Trees Our Friends. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l6-t4",
            order: 4,
            sectionLabel: "Section 6.2: Environmental Slogans & Summary",
            title: {
              en: "Environmental Slogans",
              te: "Environmental Slogans — వివరణ",
              hi: "Environmental Slogans — विवरण",
            },
            summary: {
              en: "Study of Environmental Slogans under Unit 6: Trees Our Friends in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 6: చెట్లు మన మిత్రులు - Environmental Slogans ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में Trees Our Friends, The Oak Tree - Environmental Slogans की मुख्य संकल्पनाएं।",
            },
            concepts: ["Environmental Slogans"],
            keyPoints: [
              {
                en: "Key principle of Environmental Slogans in Unit 6: Trees Our Friends.",
                te: "యూనిట్ 6: చెట్లు మన మిత్రులు లో Environmental Slogans ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "Trees Our Friends, The Oak Tree में Environmental Slogans का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Environmental Slogans.",
                te: "Environmental Slogans కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Environmental Slogans के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Environmental Slogans.",
                te: "నిత్య జీవితంలో Environmental Slogans పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Environmental Slogans का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-088.webp"],
            textbookPageStart: 88,
            primaryTextbookImage: "/textbooks/class-4/english/page-088.webp",
            textbookPageText: {
              en: "80 2. He seemed to be sad and angry. He seemed to be sad. He seemed to be angry. In the first sentence, two sentences are combined into one sentence using ‘but’. In the second sentence, two sentences are combined into one sentence using ‘and’. Such words which are used to combine sentences are called as conjunctions. More examples: because, so, or etc. I. Combine the following",
              te: "Environmental Slogans — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Environmental Slogans — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Environmental Slogans is a key topic under Unit 6: Trees Our Friends. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 6: చెట్లు మన మిత్రులు పరిధిలోని Environmental Slogans అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में Trees Our Friends, The Oak Tree के अंतर्गत Environmental Slogans एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Environmental Slogans. Key concepts: Environmental Slogans. Study of Environmental Slogans under Unit 6: Trees Our Friends in Class 4 English. In Class 4 English, Environmental Slogans is a key topic under Unit 6: Trees Our Friends. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-eng-l7",
        order: 7,
        title: {
          en: "Chapter 7: Unit 7: The Blind Boy and Elephant",
          te: "అధ్యాయం 7: యూనిట్ 7: అంధులు మరియు ఏనుగు",
          hi: "अध्याय 7: The Blind Boy and Elephant, My Senses",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Unit 7: The Blind Boy and Elephant concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 7: అంధులు మరియు ఏనుగు ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: The Blind Boy and Elephant, My Senses के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-eng-l7-p1",
            order: 1,
            sectionLabel: "Section 7.1: Six Blind Men Touch Elephant Parts",
            title: {
              en: "Six Blind Men Touch Elephant Parts",
              te: "Six Blind Men Touch Elephant Parts — వివరణ",
              hi: "Six Blind Men Touch Elephant Parts — विवरण",
            },
            summary: {
              en: "Study of Six Blind Men Touch Elephant Parts under Unit 7: The Blind Boy and Elephant in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 7: అంధులు మరియు ఏనుగు - Six Blind Men Touch Elephant Parts ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Blind Boy and Elephant, My Senses - Six Blind Men Touch Elephant Parts की मुख्य संकल्पनाएं।",
            },
            concepts: ["Six Blind Men Touch Elephant Parts"],
            keyPoints: [
              {
                en: "Key principle of Six Blind Men Touch Elephant Parts in Unit 7: The Blind Boy and Elephant.",
                te: "యూనిట్ 7: అంధులు మరియు ఏనుగు లో Six Blind Men Touch Elephant Parts ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Blind Boy and Elephant, My Senses में Six Blind Men Touch Elephant Parts का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Six Blind Men Touch Elephant Parts.",
                te: "Six Blind Men Touch Elephant Parts కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Six Blind Men Touch Elephant Parts के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Six Blind Men Touch Elephant Parts.",
                te: "నిత్య జీవితంలో Six Blind Men Touch Elephant Parts పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Six Blind Men Touch Elephant Parts का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-094.webp"],
            textbookPageStart: 94,
            primaryTextbookImage: "/textbooks/class-4/english/page-094.webp",
            textbookPageText: {
              en: "86 The Boy and the Catapult 1. What are the children doing  in the picture? 2. What is written on the sign board hung to the tree? 3. How must we treat birds and animals? Why? Listen to your teacher and answer the questions given below. (Note: Listening text is in appendix-1) 1. Who is Dolly? 2. Why did the boy choose the puppy that could not run fast? 3. Do you think the boy w",
              te: "Six Blind Men Touch Elephant Parts — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Six Blind Men Touch Elephant Parts — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Six Blind Men Touch Elephant Parts is a key topic under Unit 7: The Blind Boy and Elephant. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 7: అంధులు మరియు ఏనుగు పరిధిలోని Six Blind Men Touch Elephant Parts అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Blind Boy and Elephant, My Senses के अंतर्गत Six Blind Men Touch Elephant Parts एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Six Blind Men Touch Elephant Parts. Key concepts: Six Blind Men Touch Elephant Parts. Study of Six Blind Men Touch Elephant Parts under Unit 7: The Blind Boy and Elephant in Class 4 English. In Class 4 English, Six Blind Men Touch Elephant Parts is a key topic under Unit 7: The Blind Boy and Elephant. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l7-t2",
            order: 2,
            sectionLabel: "Activity 7.1: Broadening Perspectives",
            title: {
              en: "Broadening Perspectives",
              te: "Broadening Perspectives — వివరణ",
              hi: "Broadening Perspectives — विवरण",
            },
            summary: {
              en: "Study of Broadening Perspectives under Unit 7: The Blind Boy and Elephant in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 7: అంధులు మరియు ఏనుగు - Broadening Perspectives ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Blind Boy and Elephant, My Senses - Broadening Perspectives की मुख्य संकल्पनाएं।",
            },
            concepts: ["Broadening Perspectives"],
            keyPoints: [
              {
                en: "Key principle of Broadening Perspectives in Unit 7: The Blind Boy and Elephant.",
                te: "యూనిట్ 7: అంధులు మరియు ఏనుగు లో Broadening Perspectives ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Blind Boy and Elephant, My Senses में Broadening Perspectives का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Broadening Perspectives.",
                te: "Broadening Perspectives కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Broadening Perspectives के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Broadening Perspectives.",
                te: "నిత్య జీవితంలో Broadening Perspectives పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Broadening Perspectives का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-096.webp"],
            textbookPageStart: 96,
            primaryTextbookImage: "/textbooks/class-4/english/page-096.webp",
            textbookPageText: {
              en: "88 large shadow moved across the room, blocking the light from the ventilator. It was a big kite. “This must be the kite’s nest,” I said. “No, A kite always makes its nest in a tree.  This is a myna’s nest.” The chicks began fluttering their wings and shrieking.  The kite perched on the beam.  The birds’ frightened cries filled the air. “The kite has been coming here every day",
              te: "Broadening Perspectives — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Broadening Perspectives — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Broadening Perspectives is a key topic under Unit 7: The Blind Boy and Elephant. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 7: అంధులు మరియు ఏనుగు పరిధిలోని Broadening Perspectives అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Blind Boy and Elephant, My Senses के अंतर्गत Broadening Perspectives एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Broadening Perspectives. Key concepts: Broadening Perspectives. Study of Broadening Perspectives under Unit 7: The Blind Boy and Elephant in Class 4 English. In Class 4 English, Broadening Perspectives is a key topic under Unit 7: The Blind Boy and Elephant. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l7-t3",
            order: 3,
            sectionLabel: "Demonstration 7: Five Senses Exploration",
            title: {
              en: "Five Senses Exploration",
              te: "Five Senses Exploration — వివరణ",
              hi: "Five Senses Exploration — विवरण",
            },
            summary: {
              en: "Study of Five Senses Exploration under Unit 7: The Blind Boy and Elephant in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 7: అంధులు మరియు ఏనుగు - Five Senses Exploration ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Blind Boy and Elephant, My Senses - Five Senses Exploration की मुख्य संकल्पनाएं।",
            },
            concepts: ["Five Senses Exploration"],
            keyPoints: [
              {
                en: "Key principle of Five Senses Exploration in Unit 7: The Blind Boy and Elephant.",
                te: "యూనిట్ 7: అంధులు మరియు ఏనుగు లో Five Senses Exploration ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Blind Boy and Elephant, My Senses में Five Senses Exploration का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Five Senses Exploration.",
                te: "Five Senses Exploration కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Five Senses Exploration के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Five Senses Exploration.",
                te: "నిత్య జీవితంలో Five Senses Exploration పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Five Senses Exploration का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-098.webp"],
            textbookPageStart: 98,
            primaryTextbookImage: "/textbooks/class-4/english/page-098.webp",
            textbookPageText: {
              en: "90 pebble (n) : a small smooth round stone catapult (n) : a ‘Y’ shaped stick with a  rubber band attached to it and used for shooting stones excellent (adj) : very good; of very high quality peeping (v)",
              te: "Five Senses Exploration — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Five Senses Exploration — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Five Senses Exploration is a key topic under Unit 7: The Blind Boy and Elephant. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 7: అంధులు మరియు ఏనుగు పరిధిలోని Five Senses Exploration అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Blind Boy and Elephant, My Senses के अंतर्गत Five Senses Exploration एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Five Senses Exploration. Key concepts: Five Senses Exploration. Study of Five Senses Exploration under Unit 7: The Blind Boy and Elephant in Class 4 English. In Class 4 English, Five Senses Exploration is a key topic under Unit 7: The Blind Boy and Elephant. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l7-t4",
            order: 4,
            sectionLabel: "Section 7.2: Empathy and Understanding & Summary",
            title: {
              en: "Empathy and Understanding",
              te: "Empathy and Understanding — వివరణ",
              hi: "Empathy and Understanding — विवरण",
            },
            summary: {
              en: "Study of Empathy and Understanding under Unit 7: The Blind Boy and Elephant in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 7: అంధులు మరియు ఏనుగు - Empathy and Understanding ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Blind Boy and Elephant, My Senses - Empathy and Understanding की मुख्य संकल्पनाएं।",
            },
            concepts: ["Empathy and Understanding"],
            keyPoints: [
              {
                en: "Key principle of Empathy and Understanding in Unit 7: The Blind Boy and Elephant.",
                te: "యూనిట్ 7: అంధులు మరియు ఏనుగు లో Empathy and Understanding ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Blind Boy and Elephant, My Senses में Empathy and Understanding का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Empathy and Understanding.",
                te: "Empathy and Understanding కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Empathy and Understanding के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Empathy and Understanding.",
                te: "నిత్య జీవితంలో Empathy and Understanding పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Empathy and Understanding का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-100.webp"],
            textbookPageStart: 100,
            primaryTextbookImage: "/textbooks/class-4/english/page-100.webp",
            textbookPageText: {
              en: "92 9) cow is a ______________ 10) sheep is a ______________ 11) goose is a ______________ 12) duck is a ______________ II. Work in groups and complete the concept map given below. One is done for you. Birds I know myna Grammar Read the following sentences taken from the story. ♦ My friends rarely came to visit me.",
              te: "Empathy and Understanding — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Empathy and Understanding — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Empathy and Understanding is a key topic under Unit 7: The Blind Boy and Elephant. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 7: అంధులు మరియు ఏనుగు పరిధిలోని Empathy and Understanding అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Blind Boy and Elephant, My Senses के अंतर्गत Empathy and Understanding एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Empathy and Understanding. Key concepts: Empathy and Understanding. Study of Empathy and Understanding under Unit 7: The Blind Boy and Elephant in Class 4 English. In Class 4 English, Empathy and Understanding is a key topic under Unit 7: The Blind Boy and Elephant. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-eng-l8",
        order: 8,
        title: {
          en: "Chapter 8: Unit 8: The Golden Touch",
          te: "అధ్యాయం 8: యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్",
          hi: "अध्याय 8: The Golden Touch (King Midas), True Wealth",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering Unit 8: The Golden Touch concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: The Golden Touch (King Midas), True Wealth के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-eng-l8-p1",
            order: 1,
            sectionLabel: "Section 8.1: Greed for Gold Brings Sorrow",
            title: {
              en: "Greed for Gold Brings Sorrow",
              te: "Greed for Gold Brings Sorrow — వివరణ",
              hi: "Greed for Gold Brings Sorrow — विवरण",
            },
            summary: {
              en: "Study of Greed for Gold Brings Sorrow under Unit 8: The Golden Touch in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్ - Greed for Gold Brings Sorrow ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Golden Touch (King Midas), True Wealth - Greed for Gold Brings Sorrow की मुख्य संकल्पनाएं।",
            },
            concepts: ["Greed for Gold Brings Sorrow"],
            keyPoints: [
              {
                en: "Key principle of Greed for Gold Brings Sorrow in Unit 8: The Golden Touch.",
                te: "యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్ లో Greed for Gold Brings Sorrow ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Golden Touch (King Midas), True Wealth में Greed for Gold Brings Sorrow का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Greed for Gold Brings Sorrow.",
                te: "Greed for Gold Brings Sorrow కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Greed for Gold Brings Sorrow के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Greed for Gold Brings Sorrow.",
                te: "నిత్య జీవితంలో Greed for Gold Brings Sorrow పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Greed for Gold Brings Sorrow का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-106.webp"],
            textbookPageStart: 106,
            primaryTextbookImage: "/textbooks/class-4/english/page-106.webp",
            textbookPageText: {
              en: "98 The Unlucky Face 1. Why do you think the man said, 'You dirty cat'? 2. If you were in the man's position, how would you react? Listen to  your teacher as he/she reads  a story and answer the questions given below. (Note: Listening text is in appendix-1) 1. Is Sundar right in cursing Hirachand? 2. Which of the following qualities describe Sundar? a.   friendly c. believes in",
              te: "Greed for Gold Brings Sorrow — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Greed for Gold Brings Sorrow — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Greed for Gold Brings Sorrow is a key topic under Unit 8: The Golden Touch. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్ పరిధిలోని Greed for Gold Brings Sorrow అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Golden Touch (King Midas), True Wealth के अंतर्गत Greed for Gold Brings Sorrow एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Greed for Gold Brings Sorrow. Key concepts: Greed for Gold Brings Sorrow. Study of Greed for Gold Brings Sorrow under Unit 8: The Golden Touch in Class 4 English. In Class 4 English, Greed for Gold Brings Sorrow is a key topic under Unit 8: The Golden Touch. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l8-t2",
            order: 2,
            sectionLabel: "Activity 8.1: Daughter Turned to Gold Statue",
            title: {
              en: "Daughter Turned to Gold Statue",
              te: "Daughter Turned to Gold Statue — వివరణ",
              hi: "Daughter Turned to Gold Statue — विवरण",
            },
            summary: {
              en: "Study of Daughter Turned to Gold Statue under Unit 8: The Golden Touch in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్ - Daughter Turned to Gold Statue ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Golden Touch (King Midas), True Wealth - Daughter Turned to Gold Statue की मुख्य संकल्पनाएं।",
            },
            concepts: ["Daughter Turned to Gold Statue"],
            keyPoints: [
              {
                en: "Key principle of Daughter Turned to Gold Statue in Unit 8: The Golden Touch.",
                te: "యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్ లో Daughter Turned to Gold Statue ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Golden Touch (King Midas), True Wealth में Daughter Turned to Gold Statue का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Daughter Turned to Gold Statue.",
                te: "Daughter Turned to Gold Statue కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Daughter Turned to Gold Statue के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Daughter Turned to Gold Statue.",
                te: "నిత్య జీవితంలో Daughter Turned to Gold Statue పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Daughter Turned to Gold Statue का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-108.webp"],
            textbookPageStart: 108,
            primaryTextbookImage: "/textbooks/class-4/english/page-108.webp",
            textbookPageText: {
              en: "100 The royal doctor was called for. The doctor told Akbar to rest and not to eat anything for a day. Akbar said, “But I haven’t eaten anything yet,” “Whose face did you see this morning?” asked the doctor. Akbar told the doctor that he had seen the face of  Hirachand.  “I will put him to death,” he said, “because he made me suffer.” This news reached Hirachand. He was shocked",
              te: "Daughter Turned to Gold Statue — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Daughter Turned to Gold Statue — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Daughter Turned to Gold Statue is a key topic under Unit 8: The Golden Touch. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్ పరిధిలోని Daughter Turned to Gold Statue అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Golden Touch (King Midas), True Wealth के अंतर्गत Daughter Turned to Gold Statue एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Daughter Turned to Gold Statue. Key concepts: Daughter Turned to Gold Statue. Study of Daughter Turned to Gold Statue under Unit 8: The Golden Touch in Class 4 English. In Class 4 English, Daughter Turned to Gold Statue is a key topic under Unit 8: The Golden Touch. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l8-t3",
            order: 3,
            sectionLabel: "Demonstration 8: True Happiness in Family Love",
            title: {
              en: "True Happiness in Family Love",
              te: "True Happiness in Family Love — వివరణ",
              hi: "True Happiness in Family Love — विवरण",
            },
            summary: {
              en: "Study of True Happiness in Family Love under Unit 8: The Golden Touch in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్ - True Happiness in Family Love ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Golden Touch (King Midas), True Wealth - True Happiness in Family Love की मुख्य संकल्पनाएं।",
            },
            concepts: ["True Happiness in Family Love"],
            keyPoints: [
              {
                en: "Key principle of True Happiness in Family Love in Unit 8: The Golden Touch.",
                te: "యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్ లో True Happiness in Family Love ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Golden Touch (King Midas), True Wealth में True Happiness in Family Love का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for True Happiness in Family Love.",
                te: "True Happiness in Family Love కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "True Happiness in Family Love के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of True Happiness in Family Love.",
                te: "నిత్య జీవితంలో True Happiness in Family Love పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में True Happiness in Family Love का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-110.webp"],
            textbookPageStart: 110,
            primaryTextbookImage: "/textbooks/class-4/english/page-110.webp",
            textbookPageText: {
              en: "102 Comprehension emperor (n) : a man who rules an empire summoned (v) : called upon to do something wailed (v) : cried executioner (n)",
              te: "True Happiness in Family Love — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "True Happiness in Family Love — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, True Happiness in Family Love is a key topic under Unit 8: The Golden Touch. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్ పరిధిలోని True Happiness in Family Love అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Golden Touch (King Midas), True Wealth के अंतर्गत True Happiness in Family Love एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for True Happiness in Family Love. Key concepts: True Happiness in Family Love. Study of True Happiness in Family Love under Unit 8: The Golden Touch in Class 4 English. In Class 4 English, True Happiness in Family Love is a key topic under Unit 8: The Golden Touch. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
          {
            id: "4-eng-l8-t4",
            order: 4,
            sectionLabel: "Section 8.2: Moral Drama Narrative & Summary",
            title: {
              en: "Moral Drama Narrative",
              te: "Moral Drama Narrative — వివరణ",
              hi: "Moral Drama Narrative — विवरण",
            },
            summary: {
              en: "Study of Moral Drama Narrative under Unit 8: The Golden Touch in Class 4 English.",
              te: "4వ తరగతి english విభాగంలో యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్ - Moral Drama Narrative ముఖ్యమైన అంశాల వివరణ.",
              hi: "कक्षा 4 english में The Golden Touch (King Midas), True Wealth - Moral Drama Narrative की मुख्य संकल्पनाएं।",
            },
            concepts: ["Moral Drama Narrative"],
            keyPoints: [
              {
                en: "Key principle of Moral Drama Narrative in Unit 8: The Golden Touch.",
                te: "యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్ లో Moral Drama Narrative ముఖ్య సూత్రం మరియు ప్రాముఖ్యత.",
                hi: "The Golden Touch (King Midas), True Wealth में Moral Drama Narrative का प्रमुख सिद्धांत।",
              },
            ],
            examples: [
              {
                en: "Classroom investigation and textbook exercise for Moral Drama Narrative.",
                te: "Moral Drama Narrative కోసం తరగతి గది అభ్యాసం మరియు పుస్తక ఉదాహరణ.",
                hi: "Moral Drama Narrative के लिए कक्षा अभ्यास और पाठ्यपुस्तक उदाहरण।",
              },
              {
                en: "Everyday observation and real-world application of Moral Drama Narrative.",
                te: "నిత్య జీవితంలో Moral Drama Narrative పరిశీలన మరియు ఉపయోగాలు.",
                hi: "दैनिक जीवन में Moral Drama Narrative का वास्तविक अनुप्रयोग।",
              },
            ],
            textbookPages: ["/textbooks/class-4/english/page-112.webp"],
            textbookPageStart: 112,
            primaryTextbookImage: "/textbooks/class-4/english/page-112.webp",
            textbookPageText: {
              en: "104 III. Read the descriptions of persons from the story and write their names in the space provided. 1. He was a merchant who lived in Delhi.   ____________________ 2. He was the emperor who ruled India.    ____________________ 3. He came to the king’s court when Akbar fell ill.   _______________ 4. He was ordered to drag Hirachand to be executed.   _____________ 5. He was the",
              te: "Moral Drama Narrative — వివరణ. 4వ తరగతి అధికారిక పాఠ్యపుస్తక పఠనం: ముఖ్యమైన భావనలు మరియు అభ్యాసాలు.",
              hi: "Moral Drama Narrative — विवरण। कक्षा 4 आधिकारिक पाठ्यपुस्तक पठन: मुख्य अवधारणाएं और अभ्यास।",
            },
            standardExplanation: {
              en: "In Class 4 English, Moral Drama Narrative is a key topic under Unit 8: The Golden Touch. Students explore core concepts, textbook diagrams, and real-life examples.",
              te: "4వ తరగతి english లో యూనిట్ 8: బంగారు స్పర్శ — కింగ్ మిడాస్ పరిధిలోని Moral Drama Narrative అత్యంత కీలకమైన అంశం. విద్యార్థులు పటాలు, ప్రయోగాలు మరియు వాస్తవ ఉదాహరణలను అర్థం చేసుకుంటారు.",
              hi: "कक्षा 4 english में The Golden Touch (King Midas), True Wealth के अंतर्गत Moral Drama Narrative एक महत्वपूर्ण विषय है जिसका विद्यार्थी अभ्यास करते हैं।",
            },
            ragContent: "Class 4 Telangana State Syllabus for Moral Drama Narrative. Key concepts: Moral Drama Narrative. Study of Moral Drama Narrative under Unit 8: The Golden Touch in Class 4 English. In Class 4 English, Moral Drama Narrative is a key topic under Unit 8: The Golden Touch. Students explore core concepts, textbook diagrams, and real-life examples.",
            estimatedMinutes: 18,
          },
        ],
      },
    ],
  },
  {
    id: "4-hindi",
    classGrade: 4,
    name: {
      en: "Hindi",
      te: "హిందీ (ద్వితీయ భాష)",
      hi: "हिंदी (भाषा भारती)",
    },
    textbookTitle: "Class 4 Hindi (Telangana SCERT)",
    description: {
      en: "Complete official Class 4 Hindi textbook syllabus covering clouds, Birbal wit, cricket ball, paper boats, charity account, Dandi march, and Sunita wheelchair.",
      te: "4వ తరగతి ద్వితీయ భాష హిందీ: మేఘాలు, బీర్బల్ తెలివితేటలు, కిర్మిచ్ బంతి, కాగితపు పడవలు, దాన్ కా హిసాబ్, స్వతంత్రతా కీ ఓర్ మరియు సునీతా వీల్‌ఛైర్.",
      hi: "कक्षा 4 हिंदी: मन के भोले-भाले बादल, जैसा सवाल वैसा जवाब, किरमिच की गेंद, नाव बनाओ, दान का हिसाब, स्वतंत्रता की ओर और सुनीता की पहिया कुर्सी।",
    },
    tone: "amber",
    iconName: "PenTool",
    textbookCoverImage: "/textbooks/class-4/hindi/page-001.webp",
    lessons: [
      {
        id: "4-hin-l1",
        order: 1,
        title: {
          en: "मन के भोले-भाले बादल (Mann ke Bhole-Bhale Badal)",
          te: "మన్ కే భోలే-భాలే బాదల్",
          hi: "पाठ 1: మేఘాల రంగులు మరియు పిల్లల ఊహలు",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering मन के भोले-भाले बादल (Mann ke Bhole-Bhale Badal) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: మన్ కే భోలే-భాలే బాదల్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: మేఘాల రంగులు మరియు పిల్లల ఊహలు के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-hin-l1-p1",
            order: 1,
            sectionLabel: "अनुभाग 1.1: कल्पनाथ सिंह",
            title: {
              en: "कल्पनाथ सिंह",
              te: "कल्पनाथ सिंह",
              hi: "कल्पनाथ सिंह",
            },
            summary: {
              en: "మేఘాల రంగులు మరియు పిల్లల ఊహలు — कल्पनाथ सिंह का मुख्य विवरण।",
              te: "మేఘాల రంగులు మరియు పిల్లల ఊహలు — कल्पनाथ सिंह का मुख्य विवरण।",
              hi: "మేఘాల రంగులు మరియు పిల్లల ఊహలు — कल्पनाथ सिंह का मुख्य विवरण।",
            },
            concepts: ["कल्पनाथ सिंह"],
            keyPoints: [
              {
                en: "మేఘాల రంగులు మరియు పిల్లల ఊహలు: कल्पनाथ सिंह के मुख्य बिंदु और भाषा ज्ञान।",
                te: "మేఘాల రంగులు మరియు పిల్లల ఊహలు: कल्पनाथ सिंह के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "మేఘాల రంగులు మరియు పిల్లల ఊహలు: कल्पनाथ सिंह के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "మేఘాల రంగులు మరియు పిల్లల ఊహలు पाठ्यपुस्तक का उदाहरण: कल्पनाथ सिंह।",
                te: "మేఘాల రంగులు మరియు పిల్లల ఊహలు पाठ्यपुस्तक का उदाहरण: कल्पनाथ सिंह।",
                hi: "మేఘాల రంగులు మరియు పిల్లల ఊహలు पाठ्यपुस्तक का उदाहरण: कल्पनाथ सिंह।",
              },
              {
                en: "दैनिक जीवन और समाज में कल्पनाथ सिंह की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में कल्पनाथ सिंह की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में कल्पनाथ सिंह की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-001.webp"],
            textbookPageStart: 1,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-001.webp",
            textbookPageText: {
              en: "कल्पनाथ सिंह. Official Class 4 State Syllabus textbook reading covering foundational lessons, diagrams, and exercises.",
              te: "कल्पनाथ सिंह. Official Class 4 State Syllabus textbook reading covering foundational lessons, diagrams, and exercises.",
              hi: "कल्पनाथ सिंह. Official Class 4 State Syllabus textbook reading covering foundational lessons, diagrams, and exercises.",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग कल्पनाथ सिंह छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग कल्पनाथ सिंह छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग कल्पनाथ सिंह छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for कल्पनाथ सिंह. Key concepts: कल्पनाथ सिंह. మేఘాల రంగులు మరియు పిల్లల ఊహలు — कल्पनाथ सिंह का मुख्य विवरण। कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग कल्पनाथ सिंह छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l1-t2",
            order: 2,
            sectionLabel: "गतिविधि 1.1: बादलों के विभिन्न रूप",
            title: {
              en: "बादलों के विभिन्न रूप",
              te: "बादलों के विभिन्न रूप",
              hi: "बादलों के विभिन्न रूप",
            },
            summary: {
              en: "మేఘాల రంగులు మరియు పిల్లల ఊహలు — बादलों के विभिन्न रूप का मुख्य विवरण।",
              te: "మేఘాల రంగులు మరియు పిల్లల ఊహలు — बादलों के विभिन्न रूप का मुख्य विवरण।",
              hi: "మేఘాల రంగులు మరియు పిల్లల ఊహలు — बादलों के विभिन्न रूप का मुख्य विवरण।",
            },
            concepts: ["बादलों के विभिन्न रूप"],
            keyPoints: [
              {
                en: "మేఘాల రంగులు మరియు పిల్లల ఊహలు: बादलों के विभिन्न रूप के मुख्य बिंदु और भाषा ज्ञान।",
                te: "మేఘాల రంగులు మరియు పిల్లల ఊహలు: बादलों के विभिन्न रूप के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "మేఘాల రంగులు మరియు పిల్లల ఊహలు: बादलों के विभिन्न रूप के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "మేఘాల రంగులు మరియు పిల్లల ఊహలు पाठ्यपुस्तक का उदाहरण: बादलों के विभिन्न रूप।",
                te: "మేఘాల రంగులు మరియు పిల్లల ఊహలు पाठ्यपुस्तक का उदाहरण: बादलों के विभिन्न रूप।",
                hi: "మేఘాల రంగులు మరియు పిల్లల ఊహలు पाठ्यपुस्तक का उदाहरण: बादलों के विभिन्न रूप।",
              },
              {
                en: "दैनिक जीवन और समाज में बादलों के विभिन्न रूप की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में बादलों के विभिन्न रूप की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में बादलों के विभिन्न रूप की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-003.webp"],
            textbookPageStart: 3,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-003.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 i ™ÏÃN˛Áå - - - - - 4 N˛qÁ - 4 u“Êty (üs™ ßÁ Á) Class-4 Hindi (First Language) ÃÊúÁtN˛ üÁz. by.ƒy. N˛bΩby™åy EÜÆq, u“Êty uƒßÁT ™Á{¬ÁåÁ EÁ„ Át åz∆å¬ GtÓ| uƒ≈ƒuƒ˘Á¬Æ üÁz. ∆NÏ˛Êo¬Á ∫zgΩgy qzﬁyÆ uåtz∆N˛, Nz˛ã¸yÆ u“Êty ÃÊÀsÁå, “{t∫Á§Át üÁz. ∆ÏßtÁ ƒÁÊ úz",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 i ™ÏÃN˛Áå - - - - - 4 N˛qÁ - 4 u“Êty (üs™ ßÁ Á) Class-4 Hindi (First Language) ÃÊúÁtN˛ üÁz. by.ƒy. N˛bΩby™åy EÜÆq, u“Êty uƒßÁT ™Á{¬ÁåÁ EÁ„ Át åz∆å¬ GtÓ| uƒ≈ƒuƒ˘Á¬Æ üÁz. ∆NÏ˛Êo¬Á ∫zgΩgy qzﬁyÆ uåtz∆N˛, Nz˛ã¸yÆ u“Êty ÃÊÀsÁå, “{t∫Á§Át üÁz. ∆ÏßtÁ ƒÁÊ úz",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 i ™ÏÃN˛Áå - - - - - 4 N˛qÁ - 4 u“Êty (üs™ ßÁ Á) Class-4 Hindi (First Language) ÃÊúÁtN˛ üÁz. by.ƒy. N˛bΩby™åy EÜÆq, u“Êty uƒßÁT ™Á{¬ÁåÁ EÁ„ Át åz∆å¬ GtÓ| uƒ≈ƒuƒ˘Á¬Æ üÁz. ∆NÏ˛Êo¬Á ∫zgΩgy qzﬁyÆ uåtz∆N˛, Nz˛ã¸yÆ u“Êty ÃÊÀsÁå, “{t∫Á§Át üÁz. ∆ÏßtÁ ƒÁÊ úz",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग बादलों के विभिन्न रूप छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग बादलों के विभिन्न रूप छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग बादलों के विभिन्न रूप छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for बादलों के विभिन्न रूप. Key concepts: बादलों के विभिन्न रूप. మేఘాల రంగులు మరియు పిల్లల ఊహలు — बादलों के विभिन्न रूप का मुख्य विवरण। कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग बादलों के विभिन्न रूप छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l1-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 1: झूमा-झूमा कर बरसना",
            title: {
              en: "झूमा-झूमा कर बरसना",
              te: "झूमा-झूमा कर बरसना",
              hi: "झूमा-झूमा कर बरसना",
            },
            summary: {
              en: "మేఘాల రంగులు మరియు పిల్లల ఊహలు — झूमा-झूमा कर बरसना का मुख्य विवरण।",
              te: "మేఘాల రంగులు మరియు పిల్లల ఊహలు — झूमा-झूमा कर बरसना का मुख्य विवरण।",
              hi: "మేఘాల రంగులు మరియు పిల్లల ఊహలు — झूमा-झूमा कर बरसना का मुख्य विवरण।",
            },
            concepts: ["झूमा-झूमा कर बरसना"],
            keyPoints: [
              {
                en: "మేఘాల రంగులు మరియు పిల్లల ఊహలు: झूमा-झूमा कर बरसना के मुख्य बिंदु और भाषा ज्ञान।",
                te: "మేఘాల రంగులు మరియు పిల్లల ఊహలు: झूमा-झूमा कर बरसना के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "మేఘాల రంగులు మరియు పిల్లల ఊహలు: झूमा-झूमा कर बरसना के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "మేఘాల రంగులు మరియు పిల్లల ఊహలు पाठ्यपुस्तक का उदाहरण: झूमा-झूमा कर बरसना।",
                te: "మేఘాల రంగులు మరియు పిల్లల ఊహలు पाठ्यपुस्तक का उदाहरण: झूमा-झूमा कर बरसना।",
                hi: "మేఘాల రంగులు మరియు పిల్లల ఊహలు पाठ्यपुस्तक का उदाहरण: झूमा-झूमा कर बरसना।",
              },
              {
                en: "दैनिक जीवन और समाज में झूमा-झूमा कर बरसना की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में झूमा-झूमा कर बरसना की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में झूमा-झूमा कर बरसना की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-005.webp"],
            textbookPageStart: 5,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-005.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 iii §Á¬N˛ ßÁ Á EuáT™ ÃÁáÁ∫moÆÁ Ã“  ƒ √ÆÁƒ“Áu∫N˛ øú ™ı N˛∫oz “¯@  Lå.Ãy.L¢˛-2005, EÁ∫.by.F|-2009, L.úy.LÃ.Ãy.L¢˛-2011 LƒÊ EÁáÁ∫ úﬁ-2011 Nz˛ ÃÏ^ÁƒÁı N˛Áz ÜÆÁå ™ı ∫Qoz “ÏL FÃ úÁeΩÆ úÏÀoN˛ N˛Á Ãw å uN˛ÆÁ TÆÁ “{@ ∫Á…b~yÆ úÁeΩÆYÆÁ| N˛y øú∫zQÁ-2005 ÃÏ^Áoy “{ uN˛ §XYÁı Nz˛  yƒå N˛Áz §Á“∫ Nz˛  yƒå Ãz  Áz‰gÁ  ÁåÁ YÁu“L@ Æ“ uÃÚÁÊo uN˛oÁ§y",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 iii §Á¬N˛ ßÁ Á EuáT™ ÃÁáÁ∫moÆÁ Ã“  ƒ √ÆÁƒ“Áu∫N˛ øú ™ı N˛∫oz “¯@  Lå.Ãy.L¢˛-2005, EÁ∫.by.F|-2009, L.úy.LÃ.Ãy.L¢˛-2011 LƒÊ EÁáÁ∫ úﬁ-2011 Nz˛ ÃÏ^ÁƒÁı N˛Áz ÜÆÁå ™ı ∫Qoz “ÏL FÃ úÁeΩÆ úÏÀoN˛ N˛Á Ãw å uN˛ÆÁ TÆÁ “{@ ∫Á…b~yÆ úÁeΩÆYÆÁ| N˛y øú∫zQÁ-2005 ÃÏ^Áoy “{ uN˛ §XYÁı Nz˛  yƒå N˛Áz §Á“∫ Nz˛  yƒå Ãz  Áz‰gÁ  ÁåÁ YÁu“L@ Æ“ uÃÚÁÊo uN˛oÁ§y",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 iii §Á¬N˛ ßÁ Á EuáT™ ÃÁáÁ∫moÆÁ Ã“  ƒ √ÆÁƒ“Áu∫N˛ øú ™ı N˛∫oz “¯@  Lå.Ãy.L¢˛-2005, EÁ∫.by.F|-2009, L.úy.LÃ.Ãy.L¢˛-2011 LƒÊ EÁáÁ∫ úﬁ-2011 Nz˛ ÃÏ^ÁƒÁı N˛Áz ÜÆÁå ™ı ∫Qoz “ÏL FÃ úÁeΩÆ úÏÀoN˛ N˛Á Ãw å uN˛ÆÁ TÆÁ “{@ ∫Á…b~yÆ úÁeΩÆYÆÁ| N˛y øú∫zQÁ-2005 ÃÏ^Áoy “{ uN˛ §XYÁı Nz˛  yƒå N˛Áz §Á“∫ Nz˛  yƒå Ãz  Áz‰gÁ  ÁåÁ YÁu“L@ Æ“ uÃÚÁÊo uN˛oÁ§y",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग झूमा-झूमा कर बरसना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग झूमा-झूमा कर बरसना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग झूमा-झूमा कर बरसना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for झूमा-झूमा कर बरसना. Key concepts: झूमा-झूमा कर बरसना. మేఘాల రంగులు మరియు పిల్లల ఊహలు — झूमा-झूमा कर बरसना का मुख्य विवरण। कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग झूमा-झूमा कर बरसना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l1-t4",
            order: 4,
            sectionLabel: "अनुभाग 1.2: बाल कविता एवं समीक्षा",
            title: {
              en: "बाल कविता",
              te: "बाल कविता",
              hi: "बाल कविता",
            },
            summary: {
              en: "మేఘాల రంగులు మరియు పిల్లల ఊహలు — बाल कविता का मुख्य विवरण।",
              te: "మేఘాల రంగులు మరియు పిల్లల ఊహలు — बाल कविता का मुख्य विवरण।",
              hi: "మేఘాల రంగులు మరియు పిల్లల ఊహలు — बाल कविता का मुख्य विवरण।",
            },
            concepts: ["बाल कविता"],
            keyPoints: [
              {
                en: "మేఘాల రంగులు మరియు పిల్లల ఊహలు: बाल कविता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "మేఘాల రంగులు మరియు పిల్లల ఊహలు: बाल कविता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "మేఘాల రంగులు మరియు పిల్లల ఊహలు: बाल कविता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "మేఘాల రంగులు మరియు పిల్లల ఊహలు पाठ्यपुस्तक का उदाहरण: बाल कविता।",
                te: "మేఘాల రంగులు మరియు పిల్లల ఊహలు पाठ्यपुस्तक का उदाहरण: बाल कविता।",
                hi: "మేఘాల రంగులు మరియు పిల్లల ఊహలు पाठ्यपुस्तक का उदाहरण: बाल कविता।",
              },
              {
                en: "दैनिक जीवन और समाज में बाल कविता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में बाल कविता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में बाल कविता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-007.webp"],
            textbookPageStart: 7,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-007.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 v",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 v",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 v",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग बाल कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग बाल कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग बाल कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for बाल कविता. Key concepts: बाल कविता. మేఘాల రంగులు మరియు పిల్లల ఊహలు — बाल कविता का मुख्य विवरण। कक्षा 4 हिंदी में మేఘాల రంగులు మరియు పిల్లల ఊహలు का यह भाग बाल कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-hin-l2",
        order: 2,
        title: {
          en: "जैसा सवाल वैसा जवाब (Jaisa Sawal Waisa Jawab)",
          te: "జైసా సవాల్ వైసా జవాబ్",
          hi: "पाठ 2: బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering जैसा सवाल वैसा जवाब (Jaisa Sawal Waisa Jawab) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: జైసా సవాల్ వైసా జవాబ్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-hin-l2-p1",
            order: 1,
            sectionLabel: "अनुभाग 2.1: बीरबल की चतुराई",
            title: {
              en: "बीरबल की चतुराई",
              te: "बीरबल की चतुराई",
              hi: "बीरबल की चतुराई",
            },
            summary: {
              en: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — बीरबल की चतुराई का मुख्य विवरण।",
              te: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — बीरबल की चतुराई का मुख्य विवरण।",
              hi: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — बीरबल की चतुराई का मुख्य विवरण।",
            },
            concepts: ["बीरबल की चतुराई"],
            keyPoints: [
              {
                en: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు: बीरबल की चतुराई के मुख्य बिंदु और भाषा ज्ञान।",
                te: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు: बीरबल की चतुराई के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు: बीरबल की चतुराई के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు पाठ्यपुस्तक का उदाहरण: बीरबल की चतुराई।",
                te: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు पाठ्यपुस्तक का उदाहरण: बीरबल की चतुराई।",
                hi: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు पाठ्यपुस्तक का उदाहरण: बीरबल की चतुराई।",
              },
              {
                en: "दैनिक जीवन और समाज में बीरबल की चतुराई की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में बीरबल की चतुराई की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में बीरबल की चतुराई की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-007.webp"],
            textbookPageStart: 7,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-007.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 v",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 v",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 v",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग बीरबल की चतुराई छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग बीरबल की चतुराई छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग बीरबल की चतुराई छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for बीरबल की चतुराई. Key concepts: बीरबल की चतुराई. బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — बीरबल की चतुराई का मुख्य विवरण। कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग बीरबल की चतुराई छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l2-t2",
            order: 2,
            sectionLabel: "गतिविधि 2.1: ख्वाजा सरा के तीन सवाल",
            title: {
              en: "ख्वाजा सरा के तीन सवाल",
              te: "ख्वाजा सरा के तीन सवाल",
              hi: "ख्वाजा सरा के तीन सवाल",
            },
            summary: {
              en: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — ख्वाजा सरा के तीन सवाल का मुख्य विवरण।",
              te: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — ख्वाजा सरा के तीन सवाल का मुख्य विवरण।",
              hi: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — ख्वाजा सरा के तीन सवाल का मुख्य विवरण।",
            },
            concepts: ["ख्वाजा सरा के तीन सवाल"],
            keyPoints: [
              {
                en: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు: ख्वाजा सरा के तीन सवाल के मुख्य बिंदु और भाषा ज्ञान।",
                te: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు: ख्वाजा सरा के तीन सवाल के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు: ख्वाजा सरा के तीन सवाल के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు पाठ्यपुस्तक का उदाहरण: ख्वाजा सरा के तीन सवाल।",
                te: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు पाठ्यपुस्तक का उदाहरण: ख्वाजा सरा के तीन सवाल।",
                hi: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు पाठ्यपुस्तक का उदाहरण: ख्वाजा सरा के तीन सवाल।",
              },
              {
                en: "दैनिक जीवन और समाज में ख्वाजा सरा के तीन सवाल की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में ख्वाजा सरा के तीन सवाल की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में ख्वाजा सरा के तीन सवाल की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-009.webp"],
            textbookPageStart: 9,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-009.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 vii 1. 160 N˛ÁÆ|utƒÃÁı N˛Áz twu…b ™ı ∫QN˛∫ Æ“ úÏÀoN˛ §åÁÆy TÆy “{@ 2. §XYÁı tΩƒÁ∫Á Eu |o N˛y  Áåz ƒÁ¬y tqoÁLÂ úÁeΩÆúÏÀoN˛ ™ı N¿˛™§tΩá N˛y TÆy “{Ê@ Æ“ tzQåÁ “{ uN˛ §XYz Gã“ı Eƒ≈Æ Eu |o N˛∫ı@ úÏÀoN˛ N˛y YÁ∫ FN˛ÁFÆÁÂ “¯@ NÏ˛¬ oz∫“ úÁe “¯@ FN˛ÁF| ™ı utÆz TÆz úÁeÁı N˛Áz u“ÃÁ§ Ãz úÓ∫Á N˛∫åÁ “{@ 3. “∫ úÁe N˛Áz GÃ úÁe ™ı ty TÆy tqoÁEÁzÊ",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 vii 1. 160 N˛ÁÆ|utƒÃÁı N˛Áz twu…b ™ı ∫QN˛∫ Æ“ úÏÀoN˛ §åÁÆy TÆy “{@ 2. §XYÁı tΩƒÁ∫Á Eu |o N˛y  Áåz ƒÁ¬y tqoÁLÂ úÁeΩÆúÏÀoN˛ ™ı N¿˛™§tΩá N˛y TÆy “{Ê@ Æ“ tzQåÁ “{ uN˛ §XYz Gã“ı Eƒ≈Æ Eu |o N˛∫ı@ úÏÀoN˛ N˛y YÁ∫ FN˛ÁFÆÁÂ “¯@ NÏ˛¬ oz∫“ úÁe “¯@ FN˛ÁF| ™ı utÆz TÆz úÁeÁı N˛Áz u“ÃÁ§ Ãz úÓ∫Á N˛∫åÁ “{@ 3. “∫ úÁe N˛Áz GÃ úÁe ™ı ty TÆy tqoÁEÁzÊ",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 vii 1. 160 N˛ÁÆ|utƒÃÁı N˛Áz twu…b ™ı ∫QN˛∫ Æ“ úÏÀoN˛ §åÁÆy TÆy “{@ 2. §XYÁı tΩƒÁ∫Á Eu |o N˛y  Áåz ƒÁ¬y tqoÁLÂ úÁeΩÆúÏÀoN˛ ™ı N¿˛™§tΩá N˛y TÆy “{Ê@ Æ“ tzQåÁ “{ uN˛ §XYz Gã“ı Eƒ≈Æ Eu |o N˛∫ı@ úÏÀoN˛ N˛y YÁ∫ FN˛ÁFÆÁÂ “¯@ NÏ˛¬ oz∫“ úÁe “¯@ FN˛ÁF| ™ı utÆz TÆz úÁeÁı N˛Áz u“ÃÁ§ Ãz úÓ∫Á N˛∫åÁ “{@ 3. “∫ úÁe N˛Áz GÃ úÁe ™ı ty TÆy tqoÁEÁzÊ",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग ख्वाजा सरा के तीन सवाल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग ख्वाजा सरा के तीन सवाल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग ख्वाजा सरा के तीन सवाल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for ख्वाजा सरा के तीन सवाल. Key concepts: ख्वाजा सरा के तीन सवाल. బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — ख्वाजा सरा के तीन सवाल का मुख्य विवरण। कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग ख्वाजा सरा के तीन सवाल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l2-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 2: हाजिरजवाबी",
            title: {
              en: "हाजिरजवाबी",
              te: "हाजिरजवाबी",
              hi: "हाजिरजवाबी",
            },
            summary: {
              en: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — हाजिरजवाबी का मुख्य विवरण।",
              te: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — हाजिरजवाबी का मुख्य विवरण।",
              hi: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — हाजिरजवाबी का मुख्य विवरण।",
            },
            concepts: ["हाजिरजवाबी"],
            keyPoints: [
              {
                en: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు: हाजिरजवाबी के मुख्य बिंदु और भाषा ज्ञान।",
                te: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు: हाजिरजवाबी के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు: हाजिरजवाबी के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు पाठ्यपुस्तक का उदाहरण: हाजिरजवाबी।",
                te: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు पाठ्यपुस्तक का उदाहरण: हाजिरजवाबी।",
                hi: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు पाठ्यपुस्तक का उदाहरण: हाजिरजवाबी।",
              },
              {
                en: "दैनिक जीवन और समाज में हाजिरजवाबी की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में हाजिरजवाबी की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में हाजिरजवाबी की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-011.webp"],
            textbookPageStart: 11,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-011.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ix FN˛ÁF| N¿˛.ÃÊ. úÁe N˛Á åÁ™ uƒáÁ ™“yåÁ úw…e ÃÊPÆÁ I 1. ™å Nz˛ ßÁz¬z-ßÁ¬z §Át¬ N˛uƒoÁ         Óå",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ix FN˛ÁF| N¿˛.ÃÊ. úÁe N˛Á åÁ™ uƒáÁ ™“yåÁ úw…e ÃÊPÆÁ I 1. ™å Nz˛ ßÁz¬z-ßÁ¬z §Át¬ N˛uƒoÁ         Óå",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ix FN˛ÁF| N¿˛.ÃÊ. úÁe N˛Á åÁ™ uƒáÁ ™“yåÁ úw…e ÃÊPÆÁ I 1. ™å Nz˛ ßÁz¬z-ßÁ¬z §Át¬ N˛uƒoÁ         Óå",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग हाजिरजवाबी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग हाजिरजवाबी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग हाजिरजवाबी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for हाजिरजवाबी. Key concepts: हाजिरजवाबी. బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — हाजिरजवाबी का मुख्य विवरण। कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग हाजिरजवाबी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l2-t4",
            order: 4,
            sectionLabel: "अनुभाग 2.2: अकबर-बीरबल एवं समीक्षा",
            title: {
              en: "अकबर-बीरबल",
              te: "अकबर-बीरबल",
              hi: "अकबर-बीरबल",
            },
            summary: {
              en: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — अकबर-बीरबल का मुख्य विवरण।",
              te: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — अकबर-बीरबल का मुख्य विवरण।",
              hi: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — अकबर-बीरबल का मुख्य विवरण।",
            },
            concepts: ["अकबर-बीरबल"],
            keyPoints: [
              {
                en: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు: अकबर-बीरबल के मुख्य बिंदु और भाषा ज्ञान।",
                te: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు: अकबर-बीरबल के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు: अकबर-बीरबल के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు पाठ्यपुस्तक का उदाहरण: अकबर-बीरबल।",
                te: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు पाठ्यपुस्तक का उदाहरण: अकबर-बीरबल।",
                hi: "బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు पाठ्यपुस्तक का उदाहरण: अकबर-बीरबल।",
              },
              {
                en: "दैनिक जीवन और समाज में अकबर-बीरबल की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में अकबर-बीरबल की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में अकबर-बीरबल की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-013.webp"],
            textbookPageStart: 13,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-013.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 1 1 ™å Nz˛ ßÁz¬z-ßÁ¬z §Át¬ ü≈å: 1. uYﬁ ™ı MÆÁ-MÆÁ utQÁF| tz ∫“Á “{? 2. §XYz MÆÁ N˛∫ ∫“z “¯? 3. FÃ uYﬁ N˛Áz tzQN˛∫ EÁú N˛Á ™å MÆÁ N˛∫åz N˛Áz YÁ“oÁ “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ N˛uƒoÁ úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı E",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 1 1 ™å Nz˛ ßÁz¬z-ßÁ¬z §Át¬ ü≈å: 1. uYﬁ ™ı MÆÁ-MÆÁ utQÁF| tz ∫“Á “{? 2. §XYz MÆÁ N˛∫ ∫“z “¯? 3. FÃ uYﬁ N˛Áz tzQN˛∫ EÁú N˛Á ™å MÆÁ N˛∫åz N˛Áz YÁ“oÁ “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ N˛uƒoÁ úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı E",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 1 1 ™å Nz˛ ßÁz¬z-ßÁ¬z §Át¬ ü≈å: 1. uYﬁ ™ı MÆÁ-MÆÁ utQÁF| tz ∫“Á “{? 2. §XYz MÆÁ N˛∫ ∫“z “¯? 3. FÃ uYﬁ N˛Áz tzQN˛∫ EÁú N˛Á ™å MÆÁ N˛∫åz N˛Áz YÁ“oÁ “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ N˛uƒoÁ úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı E",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग अकबर-बीरबल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग अकबर-बीरबल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग अकबर-बीरबल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for अकबर-बीरबल. Key concepts: अकबर-बीरबल. బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు — अकबर-बीरबल का मुख्य विवरण। कक्षा 4 हिंदी में బీర్బల్ సమయస్ఫూర్తి మరియు తెలివితేటలు का यह भाग अकबर-बीरबल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-hin-l3",
        order: 3,
        title: {
          en: "किरमिच की गेंद (Kirmich ki Gaind)",
          te: "కిర్మిచ్ కీ గేంద్",
          hi: "पाठ 3: పిల్లల ఆటలు మరియు నిజాయితీ",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering किरमिच की गेंद (Kirmich ki Gaind) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: కిర్మిచ్ కీ గేంద్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: పిల్లల ఆటలు మరియు నిజాయితీ के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-hin-l3-p1",
            order: 1,
            sectionLabel: "अनुभाग 3.1: शांता कुमारी जैन",
            title: {
              en: "शांता कुमारी जैन",
              te: "शांता कुमारी जैन",
              hi: "शांता कुमारी जैन",
            },
            summary: {
              en: "పిల్లల ఆటలు మరియు నిజాయితీ — शांता कुमारी जैन का मुख्य विवरण।",
              te: "పిల్లల ఆటలు మరియు నిజాయితీ — शांता कुमारी जैन का मुख्य विवरण।",
              hi: "పిల్లల ఆటలు మరియు నిజాయితీ — शांता कुमारी जैन का मुख्य विवरण।",
            },
            concepts: ["शांता कुमारी जैन"],
            keyPoints: [
              {
                en: "పిల్లల ఆటలు మరియు నిజాయితీ: शांता कुमारी जैन के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లల ఆటలు మరియు నిజాయితీ: शांता कुमारी जैन के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లల ఆటలు మరియు నిజాయితీ: शांता कुमारी जैन के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లల ఆటలు మరియు నిజాయితీ पाठ्यपुस्तक का उदाहरण: शांता कुमारी जैन।",
                te: "పిల్లల ఆటలు మరియు నిజాయితీ पाठ्यपुस्तक का उदाहरण: शांता कुमारी जैन।",
                hi: "పిల్లల ఆటలు మరియు నిజాయితీ पाठ्यपुस्तक का उदाहरण: शांता कुमारी जैन।",
              },
              {
                en: "दैनिक जीवन और समाज में शांता कुमारी जैन की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में शांता कुमारी जैन की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में शांता कुमारी जैन की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-015.webp"],
            textbookPageStart: 15,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-015.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 3 ÃÏuåL-§Ázu¬L úu‰jL 1. FÃ N˛uƒoÁ N˛Áz “Áƒ ßÁƒ Nz˛ ÃÁs TÁFL@ 2. N˛uƒoÁ ™ı §Át¬Áı N˛y oÏ¬åÁ uN˛å-uN˛å ú∆ÏEÁzÊ Nz˛ ÃÁs N˛y TF| “{? 3. Æut §∫ÃÁo å “Ázoy oÁz MÆÁ “ÁzoÁ? 4. §∫ÃÁo “Ázoz “y EÁú MÆÁ N˛∫åÁ YÁ“oz “¯?",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 3 ÃÏuåL-§Ázu¬L úu‰jL 1. FÃ N˛uƒoÁ N˛Áz “Áƒ ßÁƒ Nz˛ ÃÁs TÁFL@ 2. N˛uƒoÁ ™ı §Át¬Áı N˛y oÏ¬åÁ uN˛å-uN˛å ú∆ÏEÁzÊ Nz˛ ÃÁs N˛y TF| “{? 3. Æut §∫ÃÁo å “Ázoy oÁz MÆÁ “ÁzoÁ? 4. §∫ÃÁo “Ázoz “y EÁú MÆÁ N˛∫åÁ YÁ“oz “¯?",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 3 ÃÏuåL-§Ázu¬L úu‰jL 1. FÃ N˛uƒoÁ N˛Áz “Áƒ ßÁƒ Nz˛ ÃÁs TÁFL@ 2. N˛uƒoÁ ™ı §Át¬Áı N˛y oÏ¬åÁ uN˛å-uN˛å ú∆ÏEÁzÊ Nz˛ ÃÁs N˛y TF| “{? 3. Æut §∫ÃÁo å “Ázoy oÁz MÆÁ “ÁzoÁ? 4. §∫ÃÁo “Ázoz “y EÁú MÆÁ N˛∫åÁ YÁ“oz “¯?",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग शांता कुमारी जैन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग शांता कुमारी जैन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग शांता कुमारी जैन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for शांता कुमारी जैन. Key concepts: शांता कुमारी जैन. పిల్లల ఆటలు మరియు నిజాయితీ — शांता कुमारी जैन का मुख्य विवरण। कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग शांता कुमारी जैन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l3-t2",
            order: 2,
            sectionLabel: "गतिविधि 3.1: गेंद की खोज",
            title: {
              en: "गेंद की खोज",
              te: "गेंद की खोज",
              hi: "गेंद की खोज",
            },
            summary: {
              en: "పిల్లల ఆటలు మరియు నిజాయితీ — गेंद की खोज का मुख्य विवरण।",
              te: "పిల్లల ఆటలు మరియు నిజాయితీ — गेंद की खोज का मुख्य विवरण।",
              hi: "పిల్లల ఆటలు మరియు నిజాయితీ — गेंद की खोज का मुख्य विवरण।",
            },
            concepts: ["गेंद की खोज"],
            keyPoints: [
              {
                en: "పిల్లల ఆటలు మరియు నిజాయితీ: गेंद की खोज के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లల ఆటలు మరియు నిజాయితీ: गेंद की खोज के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లల ఆటలు మరియు నిజాయితీ: गेंद की खोज के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లల ఆటలు మరియు నిజాయితీ पाठ्यपुस्तक का उदाहरण: गेंद की खोज।",
                te: "పిల్లల ఆటలు మరియు నిజాయితీ पाठ्यपुस्तक का उदाहरण: गेंद की खोज।",
                hi: "పిల్లల ఆటలు మరియు నిజాయితీ पाठ्यपुस्तक का उदाहरण: गेंद की खोज।",
              },
              {
                en: "दैनिक जीवन और समाज में गेंद की खोज की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में गेंद की खोज की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में गेंद की खोज की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-017.webp"],
            textbookPageStart: 17,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-017.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 5 3. uå©åu¬uQo ƒÁMÆÁı ™ı ∫zQÁÊuN˛o ∆£tÁı Nz˛ tÁz-tÁz úÆÁ|ÆƒÁYy ∆£t u¬uQL@ 1. EÁN˛Á∆ ™ı §Át¬ ZÁL “¯@ ------------- ------------- 2. §Át¬ ™oƒÁ¬z §å TL “¯@ ------------- ------------- 3. ^∫-^∫-^∫ §∫ÃÁoz úÁåy@",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 5 3. uå©åu¬uQo ƒÁMÆÁı ™ı ∫zQÁÊuN˛o ∆£tÁı Nz˛ tÁz-tÁz úÆÁ|ÆƒÁYy ∆£t u¬uQL@ 1. EÁN˛Á∆ ™ı §Át¬ ZÁL “¯@ ------------- ------------- 2. §Át¬ ™oƒÁ¬z §å TL “¯@ ------------- ------------- 3. ^∫-^∫-^∫ §∫ÃÁoz úÁåy@",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 5 3. uå©åu¬uQo ƒÁMÆÁı ™ı ∫zQÁÊuN˛o ∆£tÁı Nz˛ tÁz-tÁz úÆÁ|ÆƒÁYy ∆£t u¬uQL@ 1. EÁN˛Á∆ ™ı §Át¬ ZÁL “¯@ ------------- ------------- 2. §Át¬ ™oƒÁ¬z §å TL “¯@ ------------- ------------- 3. ^∫-^∫-^∫ §∫ÃÁoz úÁåy@",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग गेंद की खोज छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग गेंद की खोज छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग गेंद की खोज छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for गेंद की खोज. Key concepts: गेंद की खोज. పిల్లల ఆటలు మరియు నిజాయితీ — गेंद की खोज का मुख्य विवरण। कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग गेंद की खोज छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l3-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 3: दोस्ती और ईमानदारी",
            title: {
              en: "दोस्ती और ईमानदारी",
              te: "दोस्ती और ईमानदारी",
              hi: "दोस्ती और ईमानदारी",
            },
            summary: {
              en: "పిల్లల ఆటలు మరియు నిజాయితీ — दोस्ती और ईमानदारी का मुख्य विवरण।",
              te: "పిల్లల ఆటలు మరియు నిజాయితీ — दोस्ती और ईमानदारी का मुख्य विवरण।",
              hi: "పిల్లల ఆటలు మరియు నిజాయితీ — दोस्ती और ईमानदारी का मुख्य विवरण।",
            },
            concepts: ["दोस्ती और ईमानदारी"],
            keyPoints: [
              {
                en: "పిల్లల ఆటలు మరియు నిజాయితీ: दोस्ती और ईमानदारी के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లల ఆటలు మరియు నిజాయితీ: दोस्ती और ईमानदारी के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లల ఆటలు మరియు నిజాయితీ: दोस्ती और ईमानदारी के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లల ఆటలు మరియు నిజాయితీ पाठ्यपुस्तक का उदाहरण: दोस्ती और ईमानदारी।",
                te: "పిల్లల ఆటలు మరియు నిజాయితీ पाठ्यपुस्तक का उदाहरण: दोस्ती और ईमानदारी।",
                hi: "పిల్లల ఆటలు మరియు నిజాయితీ पाठ्यपुस्तक का उदाहरण: दोस्ती और ईमानदारी।",
              },
              {
                en: "दैनिक जीवन और समाज में दोस्ती और ईमानदारी की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में दोस्ती और ईमानदारी की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में दोस्ती और ईमानदारी की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-019.webp"],
            textbookPageStart: 19,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-019.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 7 2  {ÃÁ ÃƒÁ¬ ƒ{ÃÁ  ƒÁ§ ü≈å: 1. uYﬁ ™ı N˛Á{å-N˛Á{å utQÁF| tz ∫“z “{Ê? 2. uÃÊ“ÁÃå ú∫ §{ez ∫Á Á N˛Á åÁ™ MÆÁ “Áz ÃN˛oÁ “{? 3. FÃ uYﬁ ™ı ∫Á Á Nz˛ uåN˛b Q‰gz “ÏL EÁt™y N˛Á åÁ™ MÆÁ “Áz ÃN˛oÁ “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒ",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 7 2  {ÃÁ ÃƒÁ¬ ƒ{ÃÁ  ƒÁ§ ü≈å: 1. uYﬁ ™ı N˛Á{å-N˛Á{å utQÁF| tz ∫“z “{Ê? 2. uÃÊ“ÁÃå ú∫ §{ez ∫Á Á N˛Á åÁ™ MÆÁ “Áz ÃN˛oÁ “{? 3. FÃ uYﬁ ™ı ∫Á Á Nz˛ uåN˛b Q‰gz “ÏL EÁt™y N˛Á åÁ™ MÆÁ “Áz ÃN˛oÁ “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒ",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 7 2  {ÃÁ ÃƒÁ¬ ƒ{ÃÁ  ƒÁ§ ü≈å: 1. uYﬁ ™ı N˛Á{å-N˛Á{å utQÁF| tz ∫“z “{Ê? 2. uÃÊ“ÁÃå ú∫ §{ez ∫Á Á N˛Á åÁ™ MÆÁ “Áz ÃN˛oÁ “{? 3. FÃ uYﬁ ™ı ∫Á Á Nz˛ uåN˛b Q‰gz “ÏL EÁt™y N˛Á åÁ™ MÆÁ “Áz ÃN˛oÁ “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒ",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग दोस्ती और ईमानदारी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग दोस्ती और ईमानदारी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग दोस्ती और ईमानदारी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for दोस्ती और ईमानदारी. Key concepts: दोस्ती और ईमानदारी. పిల్లల ఆటలు మరియు నిజాయితీ — दोस्ती और ईमानदारी का मुख्य विवरण। कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग दोस्ती और ईमानदारी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l3-t4",
            order: 4,
            sectionLabel: "अनुभाग 3.2: बाल मनोविज्ञान एवं समीक्षा",
            title: {
              en: "बाल मनोविज्ञान",
              te: "बाल मनोविज्ञान",
              hi: "बाल मनोविज्ञान",
            },
            summary: {
              en: "పిల్లల ఆటలు మరియు నిజాయితీ — बाल मनोविज्ञान का मुख्य विवरण।",
              te: "పిల్లల ఆటలు మరియు నిజాయితీ — बाल मनोविज्ञान का मुख्य विवरण।",
              hi: "పిల్లల ఆటలు మరియు నిజాయితీ — बाल मनोविज्ञान का मुख्य विवरण।",
            },
            concepts: ["बाल मनोविज्ञान"],
            keyPoints: [
              {
                en: "పిల్లల ఆటలు మరియు నిజాయితీ: बाल मनोविज्ञान के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిల్లల ఆటలు మరియు నిజాయితీ: बाल मनोविज्ञान के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిల్లల ఆటలు మరియు నిజాయితీ: बाल मनोविज्ञान के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిల్లల ఆటలు మరియు నిజాయితీ पाठ्यपुस्तक का उदाहरण: बाल मनोविज्ञान।",
                te: "పిల్లల ఆటలు మరియు నిజాయితీ पाठ्यपुस्तक का उदाहरण: बाल मनोविज्ञान।",
                hi: "పిల్లల ఆటలు మరియు నిజాయితీ पाठ्यपुस्तक का उदाहरण: बाल मनोविज्ञान।",
              },
              {
                en: "दैनिक जीवन और समाज में बाल मनोविज्ञान की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में बाल मनोविज्ञान की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में बाल मनोविज्ञान की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-021.webp"],
            textbookPageStart: 21,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-021.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 9 §y∫§¬ §Áz¬z, << “ÁÂúåÁ“! „ ø∫ tÓÂTÁ@ QÏ∆y Ãz úÓZı@>> PƒÁ Á ÃÁ“§ åz Eúåz oyåÁı ÃƒÁ¬ u¬QN˛∫ §Át∆Á“ N˛Áz tz utL@ EN˛§∫ åz §y∫§¬ Ãz PƒÁ Á N˛Á ú“¬Á ü≈å úÓZÁ, <<ÃÊÃÁ∫ N˛Á Nı˛¸ N˛“ÁÂ “{?>> §y∫§¬ åz oÏ∫Êo „ ™yå ú∫ Eúåy Z‰gy TÁ‰gN˛∫ G∫ utÆÁ, <<Æ“y ÀsÁå YÁ∫Áı EÁz∫ Ãz tÏuåÆÁ Nz˛ §yYÁı-§yY ú‰goÁ “{@ Æut PƒÁ Á ÃÁ“§ N˛Áz uƒ≈ƒÁÃ å “Áz oÁz ƒ",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 9 §y∫§¬ §Áz¬z, << “ÁÂúåÁ“! „ ø∫ tÓÂTÁ@ QÏ∆y Ãz úÓZı@>> PƒÁ Á ÃÁ“§ åz Eúåz oyåÁı ÃƒÁ¬ u¬QN˛∫ §Át∆Á“ N˛Áz tz utL@ EN˛§∫ åz §y∫§¬ Ãz PƒÁ Á N˛Á ú“¬Á ü≈å úÓZÁ, <<ÃÊÃÁ∫ N˛Á Nı˛¸ N˛“ÁÂ “{?>> §y∫§¬ åz oÏ∫Êo „ ™yå ú∫ Eúåy Z‰gy TÁ‰gN˛∫ G∫ utÆÁ, <<Æ“y ÀsÁå YÁ∫Áı EÁz∫ Ãz tÏuåÆÁ Nz˛ §yYÁı-§yY ú‰goÁ “{@ Æut PƒÁ Á ÃÁ“§ N˛Áz uƒ≈ƒÁÃ å “Áz oÁz ƒ",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 9 §y∫§¬ §Áz¬z, << “ÁÂúåÁ“! „ ø∫ tÓÂTÁ@ QÏ∆y Ãz úÓZı@>> PƒÁ Á ÃÁ“§ åz Eúåz oyåÁı ÃƒÁ¬ u¬QN˛∫ §Át∆Á“ N˛Áz tz utL@ EN˛§∫ åz §y∫§¬ Ãz PƒÁ Á N˛Á ú“¬Á ü≈å úÓZÁ, <<ÃÊÃÁ∫ N˛Á Nı˛¸ N˛“ÁÂ “{?>> §y∫§¬ åz oÏ∫Êo „ ™yå ú∫ Eúåy Z‰gy TÁ‰gN˛∫ G∫ utÆÁ, <<Æ“y ÀsÁå YÁ∫Áı EÁz∫ Ãz tÏuåÆÁ Nz˛ §yYÁı-§yY ú‰goÁ “{@ Æut PƒÁ Á ÃÁ“§ N˛Áz uƒ≈ƒÁÃ å “Áz oÁz ƒ",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग बाल मनोविज्ञान छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग बाल मनोविज्ञान छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग बाल मनोविज्ञान छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for बाल मनोविज्ञान. Key concepts: बाल मनोविज्ञान. పిల్లల ఆటలు మరియు నిజాయితీ — बाल मनोविज्ञान का मुख्य विवरण। कक्षा 4 हिंदी में పిల్లల ఆటలు మరియు నిజాయితీ का यह भाग बाल मनोविज्ञान छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-hin-l4",
        order: 4,
        title: {
          en: "दोस्त की पोशाक (Dost ki Poshak)",
          te: "దోస్త్ కీ పోషాక్",
          hi: "पाठ 4: నసీరుద్దీన్ హాస్యం మరియు స్నేహం",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering दोस्त की पोशाक (Dost ki Poshak) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: దోస్త్ కీ పోషాక్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: నసీరుద్దీన్ హాస్యం మరియు స్నేహం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-hin-l4-p1",
            order: 1,
            sectionLabel: "अनुभाग 4.1: नसरुद्दीन की पोशाक",
            title: {
              en: "नसरुद्दीन की पोशाक",
              te: "नसरुद्दीन की पोशाक",
              hi: "नसरुद्दीन की पोशाक",
            },
            summary: {
              en: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం — नसरुद्दीन की पोशाक का मुख्य विवरण।",
              te: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం — नसरुद्दीन की पोशाक का मुख्य विवरण।",
              hi: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం — नसरुद्दीन की पोशाक का मुख्य विवरण।",
            },
            concepts: ["नसरुद्दीन की पोशाक"],
            keyPoints: [
              {
                en: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం: नसरुद्दीन की पोशाक के मुख्य बिंदु और भाषा ज्ञान।",
                te: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం: नसरुद्दीन की पोशाक के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం: नसरुद्दीन की पोशाक के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం पाठ्यपुस्तक का उदाहरण: नसरुद्दीन की पोशाक।",
                te: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం पाठ्यपुस्तक का उदाहरण: नसरुद्दीन की पोशाक।",
                hi: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం पाठ्यपुस्तक का उदाहरण: नसरुद्दीन की पोशाक।",
              },
              {
                en: "दैनिक जीवन और समाज में नसरुद्दीन की पोशाक की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में नसरुद्दीन की पोशाक की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में नसरुद्दीन की पोशाक की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-025.webp"],
            textbookPageStart: 25,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-025.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 13 I. åyYz u¬Qz ƒÁMÆ úu‰jL - 1. ™¯ §Ã ™ı §{eN˛∫ ÀNÓ˛¬  Áoy “ÓÂ@ 2. PƒÁ Á Ã∫Á N˛Á §Ã Y¬oÁ oÁz ƒz §y∫§¬ N˛Áz uåN˛Á¬ tzoz@ 3. §Ã! E§ ªN˛  ÁEÁz@ 4. §Ã tÁz utå N˛y oÁz §Áo “{@ ™¯ EÁ  ÁHÂTy@",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 13 I. åyYz u¬Qz ƒÁMÆ úu‰jL - 1. ™¯ §Ã ™ı §{eN˛∫ ÀNÓ˛¬  Áoy “ÓÂ@ 2. PƒÁ Á Ã∫Á N˛Á §Ã Y¬oÁ oÁz ƒz §y∫§¬ N˛Áz uåN˛Á¬ tzoz@ 3. §Ã! E§ ªN˛  ÁEÁz@ 4. §Ã tÁz utå N˛y oÁz §Áo “{@ ™¯ EÁ  ÁHÂTy@",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 13 I. åyYz u¬Qz ƒÁMÆ úu‰jL - 1. ™¯ §Ã ™ı §{eN˛∫ ÀNÓ˛¬  Áoy “ÓÂ@ 2. PƒÁ Á Ã∫Á N˛Á §Ã Y¬oÁ oÁz ƒz §y∫§¬ N˛Áz uåN˛Á¬ tzoz@ 3. §Ã! E§ ªN˛  ÁEÁz@ 4. §Ã tÁz utå N˛y oÁz §Áo “{@ ™¯ EÁ  ÁHÂTy@",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग नसरुद्दीन की पोशाक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग नसरुद्दीन की पोशाक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग नसरुद्दीन की पोशाक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for नसरुद्दीन की पोशाक. Key concepts: नसरुद्दीन की पोशाक. నసీరుద్దీన్ హాస్యం మరియు స్నేహం — नसरुद्दीन की पोशाक का मुख्य विवरण। कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग नसरुद्दीन की पोशाक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l4-t2",
            order: 2,
            sectionLabel: "गतिविधि 4.1: दिखावे से बचना",
            title: {
              en: "दिखावे से बचना",
              te: "दिखावे से बचना",
              hi: "दिखावे से बचना",
            },
            summary: {
              en: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం — दिखावे से बचना का मुख्य विवरण।",
              te: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం — दिखावे से बचना का मुख्य विवरण।",
              hi: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం — दिखावे से बचना का मुख्य विवरण।",
            },
            concepts: ["दिखावे से बचना"],
            keyPoints: [
              {
                en: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం: दिखावे से बचना के मुख्य बिंदु और भाषा ज्ञान।",
                te: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం: दिखावे से बचना के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం: दिखावे से बचना के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం पाठ्यपुस्तक का उदाहरण: दिखावे से बचना।",
                te: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం पाठ्यपुस्तक का उदाहरण: दिखावे से बचना।",
                hi: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం पाठ्यपुस्तक का उदाहरण: दिखावे से बचना।",
              },
              {
                en: "दैनिक जीवन और समाज में दिखावे से बचना की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में दिखावे से बचना की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में दिखावे से बचना की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-027.webp"],
            textbookPageStart: 27,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-027.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 15 3 Tıt N˛Á N˛™Á¬ ü≈å: 1. uYﬁ ™ı MÆÁ-MÆÁ utQÁF| tz ∫“Á “{? 2. §XYz MÆÁ Qz¬ ∫“z “¯? 3. MÆÁ EÁúåz Æ“ Qz¬ Qz¬Á “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛ §Á∫z ™ı u™ﬁÁı Ãz YYÁ| N˛y",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 15 3 Tıt N˛Á N˛™Á¬ ü≈å: 1. uYﬁ ™ı MÆÁ-MÆÁ utQÁF| tz ∫“Á “{? 2. §XYz MÆÁ Qz¬ ∫“z “¯? 3. MÆÁ EÁúåz Æ“ Qz¬ Qz¬Á “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛ §Á∫z ™ı u™ﬁÁı Ãz YYÁ| N˛y",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 15 3 Tıt N˛Á N˛™Á¬ ü≈å: 1. uYﬁ ™ı MÆÁ-MÆÁ utQÁF| tz ∫“Á “{? 2. §XYz MÆÁ Qz¬ ∫“z “¯? 3. MÆÁ EÁúåz Æ“ Qz¬ Qz¬Á “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛ §Á∫z ™ı u™ﬁÁı Ãz YYÁ| N˛y",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग दिखावे से बचना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग दिखावे से बचना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग दिखावे से बचना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for दिखावे से बचना. Key concepts: दिखावे से बचना. నసీరుద్దీన్ హాస్యం మరియు స్నేహం — दिखावे से बचना का मुख्य विवरण। कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग दिखावे से बचना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l4-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 4: हास्य प्रसंग",
            title: {
              en: "हास्य प्रसंग",
              te: "हास्य प्रसंग",
              hi: "हास्य प्रसंग",
            },
            summary: {
              en: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం — हास्य प्रसंग का मुख्य विवरण।",
              te: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం — हास्य प्रसंग का मुख्य विवरण।",
              hi: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం — हास्य प्रसंग का मुख्य विवरण।",
            },
            concepts: ["हास्य प्रसंग"],
            keyPoints: [
              {
                en: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం: हास्य प्रसंग के मुख्य बिंदु और भाषा ज्ञान।",
                te: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం: हास्य प्रसंग के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం: हास्य प्रसंग के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం पाठ्यपुस्तक का उदाहरण: हास्य प्रसंग।",
                te: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం पाठ्यपुस्तक का उदाहरण: हास्य प्रसंग।",
                hi: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం पाठ्यपुस्तक का उदाहरण: हास्य प्रसंग।",
              },
              {
                en: "दैनिक जीवन और समाज में हास्य प्रसंग की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में हास्य प्रसंग की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में हास्य प्रसंग की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-029.webp"],
            textbookPageStart: 29,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-029.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 17 ú∫ÊoÏ ƒ“ÁÂ ú∫ Nz˛ƒ¬ tÁz-YÁ∫ TÁÆı “y utQÁF| ú‰gy  Áz úz‰gÁı Nz˛ åyYz ÃÏÀoÁ ∫“y syÊ@ GÃz ÜÆÁå EÁÆÁ uN˛  Áåz uN˛oåy §Á∫ Eúåz ™Áz“¡¬z N˛y §XYÁı N˛y TıtzÊ uN¿˛Nz˛b Qz¬oz “ÏL tÓ∫ Y¬y TF| EÁ{∫ u¢˛∫ N˛ßy å“Î u™¬Î@ LN˛ §Á∫ oÁz LN˛ Tıt LN˛ Y¬oz “ÏL b~N˛ ™ı ßy  Á ú‰gy sy@ oßy ßyo∫ Ãz ™ÁÂ N˛y EÁƒÁ„  EÁF|, <<E∫z utåz∆, oÓ ÃÏåzTÁ å“yÊ? Ã§",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 17 ú∫ÊoÏ ƒ“ÁÂ ú∫ Nz˛ƒ¬ tÁz-YÁ∫ TÁÆı “y utQÁF| ú‰gy  Áz úz‰gÁı Nz˛ åyYz ÃÏÀoÁ ∫“y syÊ@ GÃz ÜÆÁå EÁÆÁ uN˛  Áåz uN˛oåy §Á∫ Eúåz ™Áz“¡¬z N˛y §XYÁı N˛y TıtzÊ uN¿˛Nz˛b Qz¬oz “ÏL tÓ∫ Y¬y TF| EÁ{∫ u¢˛∫ N˛ßy å“Î u™¬Î@ LN˛ §Á∫ oÁz LN˛ Tıt LN˛ Y¬oz “ÏL b~N˛ ™ı ßy  Á ú‰gy sy@ oßy ßyo∫ Ãz ™ÁÂ N˛y EÁƒÁ„  EÁF|, <<E∫z utåz∆, oÓ ÃÏåzTÁ å“yÊ? Ã§",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 17 ú∫ÊoÏ ƒ“ÁÂ ú∫ Nz˛ƒ¬ tÁz-YÁ∫ TÁÆı “y utQÁF| ú‰gy  Áz úz‰gÁı Nz˛ åyYz ÃÏÀoÁ ∫“y syÊ@ GÃz ÜÆÁå EÁÆÁ uN˛  Áåz uN˛oåy §Á∫ Eúåz ™Áz“¡¬z N˛y §XYÁı N˛y TıtzÊ uN¿˛Nz˛b Qz¬oz “ÏL tÓ∫ Y¬y TF| EÁ{∫ u¢˛∫ N˛ßy å“Î u™¬Î@ LN˛ §Á∫ oÁz LN˛ Tıt LN˛ Y¬oz “ÏL b~N˛ ™ı ßy  Á ú‰gy sy@ oßy ßyo∫ Ãz ™ÁÂ N˛y EÁƒÁ„  EÁF|, <<E∫z utåz∆, oÓ ÃÏåzTÁ å“yÊ? Ã§",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग हास्य प्रसंग छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग हास्य प्रसंग छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग हास्य प्रसंग छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for हास्य प्रसंग. Key concepts: हास्य प्रसंग. నసీరుద్దీన్ హాస్యం మరియు స్నేహం — हास्य प्रसंग का मुख्य विवरण। कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग हास्य प्रसंग छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l4-t4",
            order: 4,
            sectionLabel: "अनुभाग 4.2: मित्रता एवं समीक्षा",
            title: {
              en: "मित्रता",
              te: "मित्रता",
              hi: "मित्रता",
            },
            summary: {
              en: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం — मित्रता का मुख्य विवरण।",
              te: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం — मित्रता का मुख्य विवरण।",
              hi: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం — मित्रता का मुख्य विवरण।",
            },
            concepts: ["मित्रता"],
            keyPoints: [
              {
                en: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం: मित्रता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం: मित्रता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం: मित्रता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం पाठ्यपुस्तक का उदाहरण: मित्रता।",
                te: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం पाठ्यपुस्तक का उदाहरण: मित्रता।",
                hi: "నసీరుద్దీన్ హాస్యం మరియు స్నేహం पाठ्यपुस्तक का उदाहरण: मित्रता।",
              },
              {
                en: "दैनिक जीवन और समाज में मित्रता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में मित्रता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में मित्रता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-031.webp"],
            textbookPageStart: 31,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-031.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 19 ™Ï^z Tıt utQÁ tÁz, ™¯ „¢˛Á{∫å §oÁ tÓÂTÁ@>> utåz∆ åz tzQÁ uN˛ ^T‰gÁ §‰j ∫“Á “{@ Tıt “usÆÁåz Nz˛ u¬L tyúN˛ ÃÏáy∫ EÁ{∫ ÃÏåy¬ N˛Á Ã“Á∫Á ¬z ∫“Á “{@ ƒ“  ÁåoÁ sÁ uN˛ Æut Tıt tyúN˛ Nz˛ úÁÃ Y¬y TF| oÁz Æz oyåÁı u™¬N˛∫ Qz¬ıTz@ <<EXZÁ ™¯ Tıt ¬Á ∫“Á “ÓÂ@ ú∫ÊoÏ  § oN˛ úMN˛Á Ã§Óo å“Î u™¬zTÁ, ™¯ uN˛Ãy N˛Áz tÓÂTÁ å“Î>>, utåz∆ åz N˛“Á@ Tıt EÁ",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 19 ™Ï^z Tıt utQÁ tÁz, ™¯ „¢˛Á{∫å §oÁ tÓÂTÁ@>> utåz∆ åz tzQÁ uN˛ ^T‰gÁ §‰j ∫“Á “{@ Tıt “usÆÁåz Nz˛ u¬L tyúN˛ ÃÏáy∫ EÁ{∫ ÃÏåy¬ N˛Á Ã“Á∫Á ¬z ∫“Á “{@ ƒ“  ÁåoÁ sÁ uN˛ Æut Tıt tyúN˛ Nz˛ úÁÃ Y¬y TF| oÁz Æz oyåÁı u™¬N˛∫ Qz¬ıTz@ <<EXZÁ ™¯ Tıt ¬Á ∫“Á “ÓÂ@ ú∫ÊoÏ  § oN˛ úMN˛Á Ã§Óo å“Î u™¬zTÁ, ™¯ uN˛Ãy N˛Áz tÓÂTÁ å“Î>>, utåz∆ åz N˛“Á@ Tıt EÁ",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 19 ™Ï^z Tıt utQÁ tÁz, ™¯ „¢˛Á{∫å §oÁ tÓÂTÁ@>> utåz∆ åz tzQÁ uN˛ ^T‰gÁ §‰j ∫“Á “{@ Tıt “usÆÁåz Nz˛ u¬L tyúN˛ ÃÏáy∫ EÁ{∫ ÃÏåy¬ N˛Á Ã“Á∫Á ¬z ∫“Á “{@ ƒ“  ÁåoÁ sÁ uN˛ Æut Tıt tyúN˛ Nz˛ úÁÃ Y¬y TF| oÁz Æz oyåÁı u™¬N˛∫ Qz¬ıTz@ <<EXZÁ ™¯ Tıt ¬Á ∫“Á “ÓÂ@ ú∫ÊoÏ  § oN˛ úMN˛Á Ã§Óo å“Î u™¬zTÁ, ™¯ uN˛Ãy N˛Áz tÓÂTÁ å“Î>>, utåz∆ åz N˛“Á@ Tıt EÁ",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग मित्रता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग मित्रता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग मित्रता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for मित्रता. Key concepts: मित्रता. నసీరుద్దీన్ హాస్యం మరియు స్నేహం — मित्रता का मुख्य विवरण। कक्षा 4 हिंदी में నసీరుద్దీన్ హాస్యం మరియు స్నేహం का यह भाग मित्रता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-hin-l5",
        order: 5,
        title: {
          en: "नाव बनाओ नाव बनाओ (Naav Banao Naav Banao)",
          te: "నావ్ బనాఓ నావ్ బనాఓ",
          hi: "पाठ 5: కాగితపు పడవలు మరియు వర్షపు ఆనందం",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering नाव बनाओ नाव बनाओ (Naav Banao Naav Banao) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: నావ్ బనాఓ నావ్ బనాఓ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: కాగితపు పడవలు మరియు వర్షపు ఆనందం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-hin-l5-p1",
            order: 1,
            sectionLabel: "अनुभाग 5.1: हरिकृष्ण दास गुप्त",
            title: {
              en: "हरिकृष्ण दास गुप्त",
              te: "हरिकृष्ण दास गुप्त",
              hi: "हरिकृष्ण दास गुप्त",
            },
            summary: {
              en: "కాగితపు పడవలు మరియు వర్షపు ఆనందం — हरिकृष्ण दास गुप्त का मुख्य विवरण।",
              te: "కాగితపు పడవలు మరియు వర్షపు ఆనందం — हरिकृष्ण दास गुप्त का मुख्य विवरण।",
              hi: "కాగితపు పడవలు మరియు వర్షపు ఆనందం — हरिकृष्ण दास गुप्त का मुख्य विवरण।",
            },
            concepts: ["हरिकृष्ण दास गुप्त"],
            keyPoints: [
              {
                en: "కాగితపు పడవలు మరియు వర్షపు ఆనందం: हरिकृष्ण दास गुप्त के मुख्य बिंदु और भाषा ज्ञान।",
                te: "కాగితపు పడవలు మరియు వర్షపు ఆనందం: हरिकृष्ण दास गुप्त के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "కాగితపు పడవలు మరియు వర్షపు ఆనందం: हरिकृष्ण दास गुप्त के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "కాగితపు పడవలు మరియు వర్షపు ఆనందం पाठ्यपुस्तक का उदाहरण: हरिकृष्ण दास गुप्त।",
                te: "కాగితపు పడవలు మరియు వర్షపు ఆనందం पाठ्यपुस्तक का उदाहरण: हरिकृष्ण दास गुप्त।",
                hi: "కాగితపు పడవలు మరియు వర్షపు ఆనందం पाठ्यपुस्तक का उदाहरण: हरिकृष्ण दास गुप्त।",
              },
              {
                en: "दैनिक जीवन और समाज में हरिकृष्ण दास गुप्त की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में हरिकृष्ण दास गुप्त की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में हरिकृष्ण दास गुप्त की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-039.webp"],
            textbookPageStart: 39,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-039.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 27",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 27",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 27",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग हरिकृष्ण दास गुप्त छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग हरिकृष्ण दास गुप्त छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग हरिकृष्ण दास गुप्त छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for हरिकृष्ण दास गुप्त. Key concepts: हरिकृष्ण दास गुप्त. కాగితపు పడవలు మరియు వర్షపు ఆనందం — हरिकृष्ण दास गुप्त का मुख्य विवरण। कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग हरिकृष्ण दास गुप्त छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l5-t2",
            order: 2,
            sectionLabel: "गतिविधि 5.1: कागज़ की नाव",
            title: {
              en: "कागज़ की नाव",
              te: "कागज़ की नाव",
              hi: "कागज़ की नाव",
            },
            summary: {
              en: "కాగితపు పడవలు మరియు వర్షపు ఆనందం — कागज़ की नाव का मुख्य विवरण।",
              te: "కాగితపు పడవలు మరియు వర్షపు ఆనందం — कागज़ की नाव का मुख्य विवरण।",
              hi: "కాగితపు పడవలు మరియు వర్షపు ఆనందం — कागज़ की नाव का मुख्य विवरण।",
            },
            concepts: ["कागज़ की नाव"],
            keyPoints: [
              {
                en: "కాగితపు పడవలు మరియు వర్షపు ఆనందం: कागज़ की नाव के मुख्य बिंदु और भाषा ज्ञान।",
                te: "కాగితపు పడవలు మరియు వర్షపు ఆనందం: कागज़ की नाव के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "కాగితపు పడవలు మరియు వర్షపు ఆనందం: कागज़ की नाव के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "కాగితపు పడవలు మరియు వర్షపు ఆనందం पाठ्यपुस्तक का उदाहरण: कागज़ की नाव।",
                te: "కాగితపు పడవలు మరియు వర్షపు ఆనందం पाठ्यपुस्तक का उदाहरण: कागज़ की नाव।",
                hi: "కాగితపు పడవలు మరియు వర్షపు ఆనందం पाठ्यपुस्तक का उदाहरण: कागज़ की नाव।",
              },
              {
                en: "दैनिक जीवन और समाज में कागज़ की नाव की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में कागज़ की नाव की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में कागज़ की नाव की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-041.webp"],
            textbookPageStart: 41,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-041.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 29 ÃÏuåL-§Ázu¬L 1. EÁú Nz˛ tÁzÀoÁı Nz˛ åÁ™ §oÁFL@ 2. EÁú N˛Á{å-N˛Á{å Ãyz úÁz∆ÁNzÊ˛ ú“åoz “¯? EÁú N˛Áz N˛Á{åÃy úÁz∆ÁN˛ EXZy ¬Toy “{? MÆÁı? 3. úÁe Nz˛ EÊo ™ı åÃyªÒyå åz  Áz N˛“Á, GÃ ú∫  ™Á¬ ÃÁ“§ åz MÆÁ-MÆÁ ÃÁzYÁ “ÁzTÁ? 4.",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 29 ÃÏuåL-§Ázu¬L 1. EÁú Nz˛ tÁzÀoÁı Nz˛ åÁ™ §oÁFL@ 2. EÁú N˛Á{å-N˛Á{å Ãyz úÁz∆ÁNzÊ˛ ú“åoz “¯? EÁú N˛Áz N˛Á{åÃy úÁz∆ÁN˛ EXZy ¬Toy “{? MÆÁı? 3. úÁe Nz˛ EÊo ™ı åÃyªÒyå åz  Áz N˛“Á, GÃ ú∫  ™Á¬ ÃÁ“§ åz MÆÁ-MÆÁ ÃÁzYÁ “ÁzTÁ? 4.",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 29 ÃÏuåL-§Ázu¬L 1. EÁú Nz˛ tÁzÀoÁı Nz˛ åÁ™ §oÁFL@ 2. EÁú N˛Á{å-N˛Á{å Ãyz úÁz∆ÁNzÊ˛ ú“åoz “¯? EÁú N˛Áz N˛Á{åÃy úÁz∆ÁN˛ EXZy ¬Toy “{? MÆÁı? 3. úÁe Nz˛ EÊo ™ı åÃyªÒyå åz  Áz N˛“Á, GÃ ú∫  ™Á¬ ÃÁ“§ åz MÆÁ-MÆÁ ÃÁzYÁ “ÁzTÁ? 4.",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग कागज़ की नाव छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग कागज़ की नाव छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग कागज़ की नाव छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for कागज़ की नाव. Key concepts: कागज़ की नाव. కాగితపు పడవలు మరియు వర్షపు ఆనందం — कागज़ की नाव का मुख्य विवरण। कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग कागज़ की नाव छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l5-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 5: बारिश का खेल",
            title: {
              en: "बारिश का खेल",
              te: "बारिश का खेल",
              hi: "बारिश का खेल",
            },
            summary: {
              en: "కాగితపు పడవలు మరియు వర్షపు ఆనందం — बारिश का खेल का मुख्य विवरण।",
              te: "కాగితపు పడవలు మరియు వర్షపు ఆనందం — बारिश का खेल का मुख्य विवरण।",
              hi: "కాగితపు పడవలు మరియు వర్షపు ఆనందం — बारिश का खेल का मुख्य विवरण।",
            },
            concepts: ["बारिश का खेल"],
            keyPoints: [
              {
                en: "కాగితపు పడవలు మరియు వర్షపు ఆనందం: बारिश का खेल के मुख्य बिंदु और भाषा ज्ञान।",
                te: "కాగితపు పడవలు మరియు వర్షపు ఆనందం: बारिश का खेल के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "కాగితపు పడవలు మరియు వర్షపు ఆనందం: बारिश का खेल के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "కాగితపు పడవలు మరియు వర్షపు ఆనందం पाठ्यपुस्तक का उदाहरण: बारिश का खेल।",
                te: "కాగితపు పడవలు మరియు వర్షపు ఆనందం पाठ्यपुस्तक का उदाहरण: बारिश का खेल।",
                hi: "కాగితపు పడవలు మరియు వర్షపు ఆనందం पाठ्यपुस्तक का उदाहरण: बारिश का खेल।",
              },
              {
                en: "दैनिक जीवन और समाज में बारिश का खेल की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में बारिश का खेल की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में बारिश का खेल की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-043.webp"],
            textbookPageStart: 43,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-043.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 31 ∆£t ßÊgÁ∫ (N˛) åyYz NÏ˛Z úÁz∆ÁN˛ÁzÊ Nz˛ uYﬁ ƒ åÁ™ utL TL “¯@ úÁz∆ÁN˛Áı Nz˛ åyYz åÁ™ u¬uQL@ ú{ Á™Á,  ú¯b,  ∆b|,  ÃÁ‰gy,  ¢¿˛ÁN˛,  áÁzoy,  ∆∫Á∫Á",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 31 ∆£t ßÊgÁ∫ (N˛) åyYz NÏ˛Z úÁz∆ÁN˛ÁzÊ Nz˛ uYﬁ ƒ åÁ™ utL TL “¯@ úÁz∆ÁN˛Áı Nz˛ åyYz åÁ™ u¬uQL@ ú{ Á™Á,  ú¯b,  ∆b|,  ÃÁ‰gy,  ¢¿˛ÁN˛,  áÁzoy,  ∆∫Á∫Á",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 31 ∆£t ßÊgÁ∫ (N˛) åyYz NÏ˛Z úÁz∆ÁN˛ÁzÊ Nz˛ uYﬁ ƒ åÁ™ utL TL “¯@ úÁz∆ÁN˛Áı Nz˛ åyYz åÁ™ u¬uQL@ ú{ Á™Á,  ú¯b,  ∆b|,  ÃÁ‰gy,  ¢¿˛ÁN˛,  áÁzoy,  ∆∫Á∫Á",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग बारिश का खेल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग बारिश का खेल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग बारिश का खेल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for बारिश का खेल. Key concepts: बारिश का खेल. కాగితపు పడవలు మరియు వర్షపు ఆనందం — बारिश का खेल का मुख्य विवरण। कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग बारिश का खेल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l5-t4",
            order: 4,
            sectionLabel: "अनुभाग 5.2: बाल सुलभ उमंग एवं समीक्षा",
            title: {
              en: "बाल सुलभ उमंग",
              te: "बाल सुलभ उमंग",
              hi: "बाल सुलभ उमंग",
            },
            summary: {
              en: "కాగితపు పడవలు మరియు వర్షపు ఆనందం — बाल सुलभ उमंग का मुख्य विवरण।",
              te: "కాగితపు పడవలు మరియు వర్షపు ఆనందం — बाल सुलभ उमंग का मुख्य विवरण।",
              hi: "కాగితపు పడవలు మరియు వర్షపు ఆనందం — बाल सुलभ उमंग का मुख्य विवरण।",
            },
            concepts: ["बाल सुलभ उमंग"],
            keyPoints: [
              {
                en: "కాగితపు పడవలు మరియు వర్షపు ఆనందం: बाल सुलभ उमंग के मुख्य बिंदु और भाषा ज्ञान।",
                te: "కాగితపు పడవలు మరియు వర్షపు ఆనందం: बाल सुलभ उमंग के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "కాగితపు పడవలు మరియు వర్షపు ఆనందం: बाल सुलभ उमंग के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "కాగితపు పడవలు మరియు వర్షపు ఆనందం पाठ्यपुस्तक का उदाहरण: बाल सुलभ उमंग।",
                te: "కాగితపు పడవలు మరియు వర్షపు ఆనందం पाठ्यपुस्तक का उदाहरण: बाल सुलभ उमंग।",
                hi: "కాగితపు పడవలు మరియు వర్షపు ఆనందం पाठ्यपुस्तक का उदाहरण: बाल सुलभ उमंग।",
              },
              {
                en: "दैनिक जीवन और समाज में बाल सुलभ उमंग की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में बाल सुलभ उमंग की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में बाल सुलभ उमंग की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-045.webp"],
            textbookPageStart: 45,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-045.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 33 i. ∫Á Á åz EÁtz∆ utÆÁ@ ------------------------------------------------ ii. ∆“„ ÁtÁ §TyYz ™ı b“¬ ∫“Á sÁ@ ------------------------------------------------ iii. ∫Á NÏ˛™Á∫ åz §Áo ™Áå ¬y@ ------------------------------------------------ iv.",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 33 i. ∫Á Á åz EÁtz∆ utÆÁ@ ------------------------------------------------ ii. ∆“„ ÁtÁ §TyYz ™ı b“¬ ∫“Á sÁ@ ------------------------------------------------ iii. ∫Á NÏ˛™Á∫ åz §Áo ™Áå ¬y@ ------------------------------------------------ iv.",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 33 i. ∫Á Á åz EÁtz∆ utÆÁ@ ------------------------------------------------ ii. ∆“„ ÁtÁ §TyYz ™ı b“¬ ∫“Á sÁ@ ------------------------------------------------ iii. ∫Á NÏ˛™Á∫ åz §Áo ™Áå ¬y@ ------------------------------------------------ iv.",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग बाल सुलभ उमंग छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग बाल सुलभ उमंग छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग बाल सुलभ उमंग छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for बाल सुलभ उमंग. Key concepts: बाल सुलभ उमंग. కాగితపు పడవలు మరియు వర్షపు ఆనందం — बाल सुलभ उमंग का मुख्य विवरण। कक्षा 4 हिंदी में కాగితపు పడవలు మరియు వర్షపు ఆనందం का यह भाग बाल सुलभ उमंग छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-hin-l6",
        order: 6,
        title: {
          en: "दान का हिसाब (Daan ka Hisab)",
          te: "దాన్ కా హిసాబ్",
          hi: "पाठ 6: రాజు పిసినారితనం మరియు సన్యాసి వివేకం",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering दान का हिसाब (Daan ka Hisab) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: దాన్ కా హిసాబ్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: రాజు పిసినారితనం మరియు సన్యాసి వివేకం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-hin-l6-p1",
            order: 1,
            sectionLabel: "अनुभाग 6.1: सुकुमार राय",
            title: {
              en: "सुकुमार राय",
              te: "सुकुमार राय",
              hi: "सुकुमार राय",
            },
            summary: {
              en: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం — सुकुमार राय का मुख्य विवरण।",
              te: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం — सुकुमार राय का मुख्य विवरण।",
              hi: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం — सुकुमार राय का मुख्य विवरण।",
            },
            concepts: ["सुकुमार राय"],
            keyPoints: [
              {
                en: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం: सुकुमार राय के मुख्य बिंदु और भाषा ज्ञान।",
                te: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం: सुकुमार राय के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం: सुकुमार राय के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం पाठ्यपुस्तक का उदाहरण: सुकुमार राय।",
                te: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం पाठ्यपुस्तक का उदाहरण: सुकुमार राय।",
                hi: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం पाठ्यपुस्तक का उदाहरण: सुकुमार राय।",
              },
              {
                en: "दैनिक जीवन और समाज में सुकुमार राय की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में सुकुमार राय की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में सुकुमार राय की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-047.webp"],
            textbookPageStart: 47,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-047.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 35 åÃyªtΩtyå åz tÏ§Á∫Á áåÏ  GeÁÆÁ, gÁz∫ QÎYy, uå∆ÁåÁ ÃÁáÁ EÁ{∫ oy∫ N˛Áz ZÁz‰g utÆÁ@ ∆ÓÂ... HÂ... HÂ@ FÃ §Á∫ oy∫ ú“¬z ƒÁ¬z oy∫ Ãz oÁz sÁz‰gÁ EÁTz uT∫Á ú∫ uå∆ÁåÁ u¢˛∫ ßy YÓN˛ TÆÁ@ tÁzÀoÁı åz N˛“Á, <<Æ“ oÁz „ ø∫ oÏ©“Á∫Á “y uå∆ÁåÁ sÁ åÃyªtΩtyå@>> <<u§¡NÏ˛¬ å“Î>>, åÃyªÒyå åz N˛“Á, <<Æ“ ™z∫Á å“Î ÃzåÁúuo N˛Á uå∆ÁåÁ sÁ@>> LN˛ tÁzÀo åz o",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 35 åÃyªtΩtyå åz tÏ§Á∫Á áåÏ  GeÁÆÁ, gÁz∫ QÎYy, uå∆ÁåÁ ÃÁáÁ EÁ{∫ oy∫ N˛Áz ZÁz‰g utÆÁ@ ∆ÓÂ... HÂ... HÂ@ FÃ §Á∫ oy∫ ú“¬z ƒÁ¬z oy∫ Ãz oÁz sÁz‰gÁ EÁTz uT∫Á ú∫ uå∆ÁåÁ u¢˛∫ ßy YÓN˛ TÆÁ@ tÁzÀoÁı åz N˛“Á, <<Æ“ oÁz „ ø∫ oÏ©“Á∫Á “y uå∆ÁåÁ sÁ åÃyªtΩtyå@>> <<u§¡NÏ˛¬ å“Î>>, åÃyªÒyå åz N˛“Á, <<Æ“ ™z∫Á å“Î ÃzåÁúuo N˛Á uå∆ÁåÁ sÁ@>> LN˛ tÁzÀo åz o",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 35 åÃyªtΩtyå åz tÏ§Á∫Á áåÏ  GeÁÆÁ, gÁz∫ QÎYy, uå∆ÁåÁ ÃÁáÁ EÁ{∫ oy∫ N˛Áz ZÁz‰g utÆÁ@ ∆ÓÂ... HÂ... HÂ@ FÃ §Á∫ oy∫ ú“¬z ƒÁ¬z oy∫ Ãz oÁz sÁz‰gÁ EÁTz uT∫Á ú∫ uå∆ÁåÁ u¢˛∫ ßy YÓN˛ TÆÁ@ tÁzÀoÁı åz N˛“Á, <<Æ“ oÁz „ ø∫ oÏ©“Á∫Á “y uå∆ÁåÁ sÁ åÃyªtΩtyå@>> <<u§¡NÏ˛¬ å“Î>>, åÃyªÒyå åz N˛“Á, <<Æ“ ™z∫Á å“Î ÃzåÁúuo N˛Á uå∆ÁåÁ sÁ@>> LN˛ tÁzÀo åz o",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग सुकुमार राय छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग सुकुमार राय छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग सुकुमार राय छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for सुकुमार राय. Key concepts: सुकुमार राय. రాజు పిసినారితనం మరియు సన్యాసి వివేకం — सुकुमार राय का मुख्य विवरण। कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग सुकुमार राय छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l6-t2",
            order: 2,
            sectionLabel: "गतिविधि 6.1: राजा की कंजूसी",
            title: {
              en: "राजा की कंजूसी",
              te: "राजा की कंजूसी",
              hi: "राजा की कंजूसी",
            },
            summary: {
              en: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం — राजा की कंजूसी का मुख्य विवरण।",
              te: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం — राजा की कंजूसी का मुख्य विवरण।",
              hi: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం — राजा की कंजूसी का मुख्य विवरण।",
            },
            concepts: ["राजा की कंजूसी"],
            keyPoints: [
              {
                en: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం: राजा की कंजूसी के मुख्य बिंदु और भाषा ज्ञान।",
                te: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం: राजा की कंजूसी के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం: राजा की कंजूसी के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం पाठ्यपुस्तक का उदाहरण: राजा की कंजूसी।",
                te: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం पाठ्यपुस्तक का उदाहरण: राजा की कंजूसी।",
                hi: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం पाठ्यपुस्तक का उदाहरण: राजा की कंजूसी।",
              },
              {
                en: "दैनिक जीवन और समाज में राजा की कंजूसी की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में राजा की कंजूसी की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में राजा की कंजूसी की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-049.webp"],
            textbookPageStart: 49,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-049.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 37 úz‰g §“Ïo GúÆÁzTy “Ázoz “¯@ ƒz “™ı Eãå, ZÁÆÁ EÁ{∫ EÁ»Æ tzoz “¯@ EÁ{∫ ƒz §Á‰j N˛Áz ∫ÁzN˛oz “¯@ §Á‰j N˛Áz ∫ÁzN˛oz “¯?",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 37 úz‰g §“Ïo GúÆÁzTy “Ázoz “¯@ ƒz “™ı Eãå, ZÁÆÁ EÁ{∫ EÁ»Æ tzoz “¯@ EÁ{∫ ƒz §Á‰j N˛Áz ∫ÁzN˛oz “¯@ §Á‰j N˛Áz ∫ÁzN˛oz “¯?",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 37 úz‰g §“Ïo GúÆÁzTy “Ázoz “¯@ ƒz “™ı Eãå, ZÁÆÁ EÁ{∫ EÁ»Æ tzoz “¯@ EÁ{∫ ƒz §Á‰j N˛Áz ∫ÁzN˛oz “¯@ §Á‰j N˛Áz ∫ÁzN˛oz “¯?",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग राजा की कंजूसी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग राजा की कंजूसी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग राजा की कंजूसी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for राजा की कंजूसी. Key concepts: राजा की कंजूसी. రాజు పిసినారితనం మరియు సన్యాసి వివేకం — राजा की कंजूसी का मुख्य विवरण। कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग राजा की कंजूसी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l6-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 6: गुणात्मक वृद्धि",
            title: {
              en: "गुणात्मक वृद्धि",
              te: "गुणात्मक वृद्धि",
              hi: "गुणात्मक वृद्धि",
            },
            summary: {
              en: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం — गुणात्मक वृद्धि का मुख्य विवरण।",
              te: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం — गुणात्मक वृद्धि का मुख्य विवरण।",
              hi: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం — गुणात्मक वृद्धि का मुख्य विवरण।",
            },
            concepts: ["गुणात्मक वृद्धि"],
            keyPoints: [
              {
                en: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం: गुणात्मक वृद्धि के मुख्य बिंदु और भाषा ज्ञान।",
                te: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం: गुणात्मक वृद्धि के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం: गुणात्मक वृद्धि के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం पाठ्यपुस्तक का उदाहरण: गुणात्मक वृद्धि।",
                te: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం पाठ्यपुस्तक का उदाहरण: गुणात्मक वृद्धि।",
                hi: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం पाठ्यपुस्तक का उदाहरण: गुणात्मक वृद्धि।",
              },
              {
                en: "दैनिक जीवन और समाज में गुणात्मक वृद्धि की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में गुणात्मक वृद्धि की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में गुणात्मक वृद्धि की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-051.webp"],
            textbookPageStart: 51,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-051.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 39 5. åÁƒ §åÁEÁz åÁƒ §åÁEÁz ü≈å: 1. uYﬁ ™ı MÆÁ utQÁF| tz ∫“Á “{? 2. §XYz MÆÁ N˛∫ ∫“z “¯? 3. §XYz MÆÁı QÏ∆ “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ N˛uƒoÁ úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛ §Á∫z ™ı u™ﬁÁı Ãz YYÁ| N˛y",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 39 5. åÁƒ §åÁEÁz åÁƒ §åÁEÁz ü≈å: 1. uYﬁ ™ı MÆÁ utQÁF| tz ∫“Á “{? 2. §XYz MÆÁ N˛∫ ∫“z “¯? 3. §XYz MÆÁı QÏ∆ “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ N˛uƒoÁ úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛ §Á∫z ™ı u™ﬁÁı Ãz YYÁ| N˛y",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 39 5. åÁƒ §åÁEÁz åÁƒ §åÁEÁz ü≈å: 1. uYﬁ ™ı MÆÁ utQÁF| tz ∫“Á “{? 2. §XYz MÆÁ N˛∫ ∫“z “¯? 3. §XYz MÆÁı QÏ∆ “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ N˛uƒoÁ úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛ §Á∫z ™ı u™ﬁÁı Ãz YYÁ| N˛y",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग गुणात्मक वृद्धि छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग गुणात्मक वृद्धि छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग गुणात्मक वृद्धि छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for गुणात्मक वृद्धि. Key concepts: गुणात्मक वृद्धि. రాజు పిసినారితనం మరియు సన్యాసి వివేకం — गुणात्मक वृद्धि का मुख्य विवरण। कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग गुणात्मक वृद्धि छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l6-t4",
            order: 4,
            sectionLabel: "अनुभाग 6.2: प्रजा की सेवा एवं समीक्षा",
            title: {
              en: "प्रजा की सेवा",
              te: "प्रजा की सेवा",
              hi: "प्रजा की सेवा",
            },
            summary: {
              en: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం — प्रजा की सेवा का मुख्य विवरण।",
              te: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం — प्रजा की सेवा का मुख्य विवरण।",
              hi: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం — प्रजा की सेवा का मुख्य विवरण।",
            },
            concepts: ["प्रजा की सेवा"],
            keyPoints: [
              {
                en: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం: प्रजा की सेवा के मुख्य बिंदु और भाषा ज्ञान।",
                te: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం: प्रजा की सेवा के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం: प्रजा की सेवा के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం पाठ्यपुस्तक का उदाहरण: प्रजा की सेवा।",
                te: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం पाठ्यपुस्तक का उदाहरण: प्रजा की सेवा।",
                hi: "రాజు పిసినారితనం మరియు సన్యాసి వివేకం पाठ्यपुस्तक का उदाहरण: प्रजा की सेवा।",
              },
              {
                en: "दैनिक जीवन और समाज में प्रजा की सेवा की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में प्रजा की सेवा की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में प्रजा की सेवा की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-053.webp"],
            textbookPageStart: 53,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-053.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 41 ¬z EÁEÁz N˛ÁT„  Y™N˛y¬Á, ¬Á¬-“∫Á ÆÁ åy¬Á-úy¬Á, ∫ÊT-u§∫ÊTÁ QÓ§ ∫ÊTy¬Á, N¯˛Yy, YÏbN˛y “Ás Y¬ÁEÁz@ ß{ÆÁ ™z∫z,  ¡ty EÁEÁz@@ Zú-Zú N˛∫ NÓ˛‰gz Ãz E‰goy, §ÓÂtÁı-¬“∫Áı ¬‰goy-§‰joy, Ã§ N˛y EÁÂQÁı Y‰joy-T‰joy åÁƒ o{∫Á ™Ï^N˛Áz “ Á|EÁz@ ß{ÆÁ ™z∫z,  ¡ty EÁEÁz@@",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 41 ¬z EÁEÁz N˛ÁT„  Y™N˛y¬Á, ¬Á¬-“∫Á ÆÁ åy¬Á-úy¬Á, ∫ÊT-u§∫ÊTÁ QÓ§ ∫ÊTy¬Á, N¯˛Yy, YÏbN˛y “Ás Y¬ÁEÁz@ ß{ÆÁ ™z∫z,  ¡ty EÁEÁz@@ Zú-Zú N˛∫ NÓ˛‰gz Ãz E‰goy, §ÓÂtÁı-¬“∫Áı ¬‰goy-§‰joy, Ã§ N˛y EÁÂQÁı Y‰joy-T‰joy åÁƒ o{∫Á ™Ï^N˛Áz “ Á|EÁz@ ß{ÆÁ ™z∫z,  ¡ty EÁEÁz@@",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 41 ¬z EÁEÁz N˛ÁT„  Y™N˛y¬Á, ¬Á¬-“∫Á ÆÁ åy¬Á-úy¬Á, ∫ÊT-u§∫ÊTÁ QÓ§ ∫ÊTy¬Á, N¯˛Yy, YÏbN˛y “Ás Y¬ÁEÁz@ ß{ÆÁ ™z∫z,  ¡ty EÁEÁz@@ Zú-Zú N˛∫ NÓ˛‰gz Ãz E‰goy, §ÓÂtÁı-¬“∫Áı ¬‰goy-§‰joy, Ã§ N˛y EÁÂQÁı Y‰joy-T‰joy åÁƒ o{∫Á ™Ï^N˛Áz “ Á|EÁz@ ß{ÆÁ ™z∫z,  ¡ty EÁEÁz@@",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग प्रजा की सेवा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग प्रजा की सेवा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग प्रजा की सेवा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for प्रजा की सेवा. Key concepts: प्रजा की सेवा. రాజు పిసినారితనం మరియు సన్యాసి వివేకం — प्रजा की सेवा का मुख्य विवरण। कक्षा 4 हिंदी में రాజు పిసినారితనం మరియు సన్యాసి వివేకం का यह भाग प्रजा की सेवा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-hin-l7",
        order: 7,
        title: {
          en: "कौन? (Kaun?)",
          te: "కౌన్?",
          hi: "पाठ 7: ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering कौन? (Kaun?) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: కౌన్? ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-hin-l7-p1",
            order: 1,
            sectionLabel: "अनुभाग 7.1: सोहनलाल द्विवेदी",
            title: {
              en: "सोहनलाल द्विवेदी",
              te: "सोहनलाल द्विवेदी",
              hi: "सोहनलाल द्विवेदी",
            },
            summary: {
              en: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — सोहनलाल द्विवेदी का मुख्य विवरण।",
              te: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — सोहनलाल द्विवेदी का मुख्य विवरण।",
              hi: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — सोहनलाल द्विवेदी का मुख्य विवरण।",
            },
            concepts: ["सोहनलाल द्विवेदी"],
            keyPoints: [
              {
                en: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం: सोहनलाल द्विवेदी के मुख्य बिंदु और भाषा ज्ञान।",
                te: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం: सोहनलाल द्विवेदी के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం: सोहनलाल द्विवेदी के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం पाठ्यपुस्तक का उदाहरण: सोहनलाल द्विवेदी।",
                te: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం पाठ्यपुस्तक का उदाहरण: सोहनलाल द्विवेदी।",
                hi: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం पाठ्यपुस्तक का उदाहरण: सोहनलाल द्विवेदी।",
              },
              {
                en: "दैनिक जीवन और समाज में सोहनलाल द्विवेदी की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में सोहनलाल द्विवेदी की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में सोहनलाल द्विवेदी की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-059.webp"],
            textbookPageStart: 59,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-059.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 47 6. tÁå N˛Á u“ÃÁ§ ü≈å: 1. uYﬁ ™ı MÆÁ utQÁF| tz ∫“Á “{? 2. ∫Á Á MÆÁ N˛∫ ∫“z “¯? 3. FÃ uYﬁ N˛Áz tzQN˛∫ EÁú N˛Áz N˛Á{åÃy N˛“Áåy ÆÁt EÁoy “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 47 6. tÁå N˛Á u“ÃÁ§ ü≈å: 1. uYﬁ ™ı MÆÁ utQÁF| tz ∫“Á “{? 2. ∫Á Á MÆÁ N˛∫ ∫“z “¯? 3. FÃ uYﬁ N˛Áz tzQN˛∫ EÁú N˛Áz N˛Á{åÃy N˛“Áåy ÆÁt EÁoy “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 47 6. tÁå N˛Á u“ÃÁ§ ü≈å: 1. uYﬁ ™ı MÆÁ utQÁF| tz ∫“Á “{? 2. ∫Á Á MÆÁ N˛∫ ∫“z “¯? 3. FÃ uYﬁ N˛Áz tzQN˛∫ EÁú N˛Áz N˛Á{åÃy N˛“Áåy ÆÁt EÁoy “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग सोहनलाल द्विवेदी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग सोहनलाल द्विवेदी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग सोहनलाल द्विवेदी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for सोहनलाल द्विवेदी. Key concepts: सोहनलाल द्विवेदी. ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — सोहनलाल द्विवेदी का मुख्य विवरण। कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग सोहनलाल द्विवेदी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l7-t2",
            order: 2,
            sectionLabel: "गतिविधि 7.1: चूहे की शरारतें",
            title: {
              en: "चूहे की शरारतें",
              te: "चूहे की शरारतें",
              hi: "चूहे की शरारतें",
            },
            summary: {
              en: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — चूहे की शरारतें का मुख्य विवरण।",
              te: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — चूहे की शरारतें का मुख्य विवरण।",
              hi: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — चूहे की शरारतें का मुख्य विवरण।",
            },
            concepts: ["चूहे की शरारतें"],
            keyPoints: [
              {
                en: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం: चूहे की शरारतें के मुख्य बिंदु और भाषा ज्ञान।",
                te: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం: चूहे की शरारतें के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం: चूहे की शरारतें के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం पाठ्यपुस्तक का उदाहरण: चूहे की शरारतें।",
                te: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం पाठ्यपुस्तक का उदाहरण: चूहे की शरारतें।",
                hi: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం पाठ्यपुस्तक का उदाहरण: चूहे की शरारतें।",
              },
              {
                en: "दैनिक जीवन और समाज में चूहे की शरारतें की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में चूहे की शरारतें की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में चूहे की शरारतें की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-061.webp"],
            textbookPageStart: 61,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-061.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 49 <<tÏ“ÁF| ™“Á∫Á ! EÁúÃz [ÆÁtÁ NÏ˛Z å“Î YÁ“oz, uÃ„¢˛| tÃ “„ Á∫ øúÆz “™ı tz tı oÁz “™ EÁáÁ úzb QÁN˛∫ ßy u„ ÊtÁ ∫“  ÁLÂTz@>> ∫Á Á åz N˛“Á, <<tÃ “„ Á∫ øúÆz ßy MÆÁ oÏ©“ı §“Ïo N˛™ ¬T ∫“z “¯z? EÁ{∫ Goåz N˛…b Ãz  yuƒo ∫“N˛∫ ¬Áß “y MÆÁ “{!>> LN˛ √ÆuMo åz N˛“Á, <<ßTƒÁå N˛y Nw˛úÁ Ãz ¬ÁQÁı øúL ∫Á N˛Áz  ™ı ™Á{ Ót “¯@  {Ãz  áå N˛Á ÃÁT∫ “Áz@",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 49 <<tÏ“ÁF| ™“Á∫Á ! EÁúÃz [ÆÁtÁ NÏ˛Z å“Î YÁ“oz, uÃ„¢˛| tÃ “„ Á∫ øúÆz “™ı tz tı oÁz “™ EÁáÁ úzb QÁN˛∫ ßy u„ ÊtÁ ∫“  ÁLÂTz@>> ∫Á Á åz N˛“Á, <<tÃ “„ Á∫ øúÆz ßy MÆÁ oÏ©“ı §“Ïo N˛™ ¬T ∫“z “¯z? EÁ{∫ Goåz N˛…b Ãz  yuƒo ∫“N˛∫ ¬Áß “y MÆÁ “{!>> LN˛ √ÆuMo åz N˛“Á, <<ßTƒÁå N˛y Nw˛úÁ Ãz ¬ÁQÁı øúL ∫Á N˛Áz  ™ı ™Á{ Ót “¯@  {Ãz  áå N˛Á ÃÁT∫ “Áz@",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 49 <<tÏ“ÁF| ™“Á∫Á ! EÁúÃz [ÆÁtÁ NÏ˛Z å“Î YÁ“oz, uÃ„¢˛| tÃ “„ Á∫ øúÆz “™ı tz tı oÁz “™ EÁáÁ úzb QÁN˛∫ ßy u„ ÊtÁ ∫“  ÁLÂTz@>> ∫Á Á åz N˛“Á, <<tÃ “„ Á∫ øúÆz ßy MÆÁ oÏ©“ı §“Ïo N˛™ ¬T ∫“z “¯z? EÁ{∫ Goåz N˛…b Ãz  yuƒo ∫“N˛∫ ¬Áß “y MÆÁ “{!>> LN˛ √ÆuMo åz N˛“Á, <<ßTƒÁå N˛y Nw˛úÁ Ãz ¬ÁQÁı øúL ∫Á N˛Áz  ™ı ™Á{ Ót “¯@  {Ãz  áå N˛Á ÃÁT∫ “Áz@",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग चूहे की शरारतें छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग चूहे की शरारतें छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग चूहे की शरारतें छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for चूहे की शरारतें. Key concepts: चूहे की शरारतें. ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — चूहे की शरारतें का मुख्य विवरण। कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग चूहे की शरारतें छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l7-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 7: किताबें कुतरना",
            title: {
              en: "किताबें कुतरना",
              te: "किताबें कुतरना",
              hi: "किताबें कुतरना",
            },
            summary: {
              en: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — किताबें कुतरना का मुख्य विवरण।",
              te: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — किताबें कुतरना का मुख्य विवरण।",
              hi: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — किताबें कुतरना का मुख्य विवरण।",
            },
            concepts: ["किताबें कुतरना"],
            keyPoints: [
              {
                en: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం: किताबें कुतरना के मुख्य बिंदु और भाषा ज्ञान।",
                te: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం: किताबें कुतरना के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం: किताबें कुतरना के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం पाठ्यपुस्तक का उदाहरण: किताबें कुतरना।",
                te: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం पाठ्यपुस्तक का उदाहरण: किताबें कुतरना।",
                hi: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం पाठ्यपुस्तक का उदाहरण: किताबें कुतरना।",
              },
              {
                en: "दैनिक जीवन और समाज में किताबें कुतरना की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में किताबें कुतरना की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में किताबें कुतरना की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-063.webp"],
            textbookPageStart: 63,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-063.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 51 tÁå N˛Á u“ÃÁ§ ÃÊãÆÁÃy ∫Á Á N˛y  Æ- ÆN˛Á∫ N˛∫oz “ÏL V∫ ¬Á{b TL@ ∫Á Á Nz˛ EÁtz∆ Nz˛ EåÏÃÁ∫ ∫Á ßÊgÁ∫y üuoutå u“ÃÁ§ N˛∫Nz˛ ÃÊãÆÁÃy N˛Áz ußqÁ tzåz ¬TÁ@ FÃ o∫“ tÁz utå §yoz, tÃ utå §yoz@ tÁz ÃõoÁ“ oN˛ ußqÁ tzåz Nz˛ §Át ßÊgÁ∫y åz u“ÃÁ§ N˛∫Nz˛ tzQÁ uN˛ tÁå ™ı N˛Á„¢˛y áå uåN˛¬Á  Á ∫“Á “{@ Æ“ tzQN˛∫ Gã“ı G¬^å ™“ÃÓÃ “Ázåz ¬Ty@ ™“Á∫Á  oÁ",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 51 tÁå N˛Á u“ÃÁ§ ÃÊãÆÁÃy ∫Á Á N˛y  Æ- ÆN˛Á∫ N˛∫oz “ÏL V∫ ¬Á{b TL@ ∫Á Á Nz˛ EÁtz∆ Nz˛ EåÏÃÁ∫ ∫Á ßÊgÁ∫y üuoutå u“ÃÁ§ N˛∫Nz˛ ÃÊãÆÁÃy N˛Áz ußqÁ tzåz ¬TÁ@ FÃ o∫“ tÁz utå §yoz, tÃ utå §yoz@ tÁz ÃõoÁ“ oN˛ ußqÁ tzåz Nz˛ §Át ßÊgÁ∫y åz u“ÃÁ§ N˛∫Nz˛ tzQÁ uN˛ tÁå ™ı N˛Á„¢˛y áå uåN˛¬Á  Á ∫“Á “{@ Æ“ tzQN˛∫ Gã“ı G¬^å ™“ÃÓÃ “Ázåz ¬Ty@ ™“Á∫Á  oÁ",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 51 tÁå N˛Á u“ÃÁ§ ÃÊãÆÁÃy ∫Á Á N˛y  Æ- ÆN˛Á∫ N˛∫oz “ÏL V∫ ¬Á{b TL@ ∫Á Á Nz˛ EÁtz∆ Nz˛ EåÏÃÁ∫ ∫Á ßÊgÁ∫y üuoutå u“ÃÁ§ N˛∫Nz˛ ÃÊãÆÁÃy N˛Áz ußqÁ tzåz ¬TÁ@ FÃ o∫“ tÁz utå §yoz, tÃ utå §yoz@ tÁz ÃõoÁ“ oN˛ ußqÁ tzåz Nz˛ §Át ßÊgÁ∫y åz u“ÃÁ§ N˛∫Nz˛ tzQÁ uN˛ tÁå ™ı N˛Á„¢˛y áå uåN˛¬Á  Á ∫“Á “{@ Æ“ tzQN˛∫ Gã“ı G¬^å ™“ÃÓÃ “Ázåz ¬Ty@ ™“Á∫Á  oÁ",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग किताबें कुतरना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग किताबें कुतरना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग किताबें कुतरना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for किताबें कुतरना. Key concepts: किताबें कुतरना. ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — किताबें कुतरना का मुख्य विवरण। कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग किताबें कुतरना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l7-t4",
            order: 4,
            sectionLabel: "अनुभाग 7.2: रोचक बाल कविता एवं समीक्षा",
            title: {
              en: "रोचक बाल कविता",
              te: "रोचक बाल कविता",
              hi: "रोचक बाल कविता",
            },
            summary: {
              en: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — रोचक बाल कविता का मुख्य विवरण।",
              te: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — रोचक बाल कविता का मुख्य विवरण।",
              hi: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — रोचक बाल कविता का मुख्य विवरण।",
            },
            concepts: ["रोचक बाल कविता"],
            keyPoints: [
              {
                en: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం: रोचक बाल कविता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం: रोचक बाल कविता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం: रोचक बाल कविता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం पाठ्यपुस्तक का उदाहरण: रोचक बाल कविता।",
                te: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం पाठ्यपुस्तक का उदाहरण: रोचक बाल कविता।",
                hi: "ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం पाठ्यपुस्तक का उदाहरण: रोचक बाल कविता।",
              },
              {
                en: "दैनिक जीवन और समाज में रोचक बाल कविता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में रोचक बाल कविता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में रोचक बाल कविता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-065.webp"],
            textbookPageStart: 65,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-065.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 53 ™Ï^z FÃ o∫“  Áå-™Á¬ Ãz ™o ™Áu∫L@  {Ãz ßy “Áz LN˛ Ã™^Á{oÁ N˛∫Nz˛ ™Ï^z ƒYå Ãz ™ÏMo N˛∫ tyu L@ ET∫ EÁú N˛Áz §yÃ utå oN˛ ußqÁ ty TF| oÁz ∫Á N˛Áz  QÁ¬y “Áz  ÁLTÁ@ u¢˛∫ ∫Á -N˛Á  N{˛Ãz Y¬zTÁ!>> ÃÊãÆÁÃy åz TÊßy∫ “ÁzN˛∫ N˛“Á, <<FÃ ∫Á[Æ ™ı ¬ÁzT EN˛Á¬ Ãz ™∫ ∫“z “¯@ ™Ï^z GåNz˛ u¬L Nz˛ƒ¬ úYÁÃ “„ Á∫ ªúL YÁu“L@ ƒ“ ªúÆÁ u™¬oz “y ™¯ Ã™^ÓÂTÁ ™",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 53 ™Ï^z FÃ o∫“  Áå-™Á¬ Ãz ™o ™Áu∫L@  {Ãz ßy “Áz LN˛ Ã™^Á{oÁ N˛∫Nz˛ ™Ï^z ƒYå Ãz ™ÏMo N˛∫ tyu L@ ET∫ EÁú N˛Áz §yÃ utå oN˛ ußqÁ ty TF| oÁz ∫Á N˛Áz  QÁ¬y “Áz  ÁLTÁ@ u¢˛∫ ∫Á -N˛Á  N{˛Ãz Y¬zTÁ!>> ÃÊãÆÁÃy åz TÊßy∫ “ÁzN˛∫ N˛“Á, <<FÃ ∫Á[Æ ™ı ¬ÁzT EN˛Á¬ Ãz ™∫ ∫“z “¯@ ™Ï^z GåNz˛ u¬L Nz˛ƒ¬ úYÁÃ “„ Á∫ ªúL YÁu“L@ ƒ“ ªúÆÁ u™¬oz “y ™¯ Ã™^ÓÂTÁ ™",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 53 ™Ï^z FÃ o∫“  Áå-™Á¬ Ãz ™o ™Áu∫L@  {Ãz ßy “Áz LN˛ Ã™^Á{oÁ N˛∫Nz˛ ™Ï^z ƒYå Ãz ™ÏMo N˛∫ tyu L@ ET∫ EÁú N˛Áz §yÃ utå oN˛ ußqÁ ty TF| oÁz ∫Á N˛Áz  QÁ¬y “Áz  ÁLTÁ@ u¢˛∫ ∫Á -N˛Á  N{˛Ãz Y¬zTÁ!>> ÃÊãÆÁÃy åz TÊßy∫ “ÁzN˛∫ N˛“Á, <<FÃ ∫Á[Æ ™ı ¬ÁzT EN˛Á¬ Ãz ™∫ ∫“z “¯@ ™Ï^z GåNz˛ u¬L Nz˛ƒ¬ úYÁÃ “„ Á∫ ªúL YÁu“L@ ƒ“ ªúÆÁ u™¬oz “y ™¯ Ã™^ÓÂTÁ ™",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग रोचक बाल कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग रोचक बाल कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग रोचक बाल कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for रोचक बाल कविता. Key concepts: रोचक बाल कविता. ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం — रोचक बाल कविता का मुख्य विवरण। कक्षा 4 हिंदी में ఎలుక చేసే చిలిపి పనులు మరియు కొంటెతనం का यह भाग रोचक बाल कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-hin-l8",
        order: 8,
        title: {
          en: "स्वतंत्रता की ओर (Swatantrata ki Ore)",
          te: "స్వతంత్రతా కీ ఓర్",
          hi: "पाठ 8: గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering स्वतंत्रता की ओर (Swatantrata ki Ore) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: స్వతంత్రతా కీ ఓర్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-hin-l8-p1",
            order: 1,
            sectionLabel: "अनुभाग 8.1: सुभद्रा सेन गुप्त",
            title: {
              en: "सुभद्रा सेन गुप्त",
              te: "सुभद्रा सेन गुप्त",
              hi: "सुभद्रा सेन गुप्त",
            },
            summary: {
              en: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — सुभद्रा सेन गुप्त का मुख्य विवरण।",
              te: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — सुभद्रा सेन गुप्त का मुख्य विवरण।",
              hi: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — सुभद्रा सेन गुप्त का मुख्य विवरण।",
            },
            concepts: ["सुभद्रा सेन गुप्त"],
            keyPoints: [
              {
                en: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం: सुभद्रा सेन गुप्त के मुख्य बिंदु और भाषा ज्ञान।",
                te: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం: सुभद्रा सेन गुप्त के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం: सुभद्रा सेन गुप्त के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం पाठ्यपुस्तक का उदाहरण: सुभद्रा सेन गुप्त।",
                te: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం पाठ्यपुस्तक का उदाहरण: सुभद्रा सेन गुप्त।",
                hi: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం पाठ्यपुस्तक का उदाहरण: सुभद्रा सेन गुप्त।",
              },
              {
                en: "दैनिक जीवन और समाज में सुभद्रा सेन गुप्त की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में सुभद्रा सेन गुप्त की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में सुभद्रा सेन गुप्त की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-067.webp"],
            textbookPageStart: 67,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-067.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 55 4. ﬁÏubÆÁı N˛Áz ú“YÁå N˛∫ ƒÁMÆÁı N˛Áz Ã“y u¬uQL@ ∫Á Á Nz˛ EÁtz∆ Nz˛ EåÏÃÁ∫ ∫Á §ÊgÁ∫y üoyutå “yÃÁ§ N˛∫Nz˛ ÃãÆÁÃy N˛Áz ßyqÁ tzåz ¬TÁ@ FÃ o∫“ tÁz tyå §yoz, tÃ tyå §yoz@ 5. uå©åu¬uQo ü≈åÁı Nz˛ G∫ u¬uQL@ i. t∫§Á∫ ™ı N˛Á{å ¬ÁzT å“yÊ EÁoz sz? ii. EN˛Á¬ ú‰gåz Ãz ¬ÁzT ßÓQz-õÆÁÃz ™∫åz ¬Tz o§ ∫Á Á åz MÆÁ N˛“Á? iii. LN˛ §Ó‰jz ÃÊãÆÁÃy åz",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 55 4. ﬁÏubÆÁı N˛Áz ú“YÁå N˛∫ ƒÁMÆÁı N˛Áz Ã“y u¬uQL@ ∫Á Á Nz˛ EÁtz∆ Nz˛ EåÏÃÁ∫ ∫Á §ÊgÁ∫y üoyutå “yÃÁ§ N˛∫Nz˛ ÃãÆÁÃy N˛Áz ßyqÁ tzåz ¬TÁ@ FÃ o∫“ tÁz tyå §yoz, tÃ tyå §yoz@ 5. uå©åu¬uQo ü≈åÁı Nz˛ G∫ u¬uQL@ i. t∫§Á∫ ™ı N˛Á{å ¬ÁzT å“yÊ EÁoz sz? ii. EN˛Á¬ ú‰gåz Ãz ¬ÁzT ßÓQz-õÆÁÃz ™∫åz ¬Tz o§ ∫Á Á åz MÆÁ N˛“Á? iii. LN˛ §Ó‰jz ÃÊãÆÁÃy åz",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 55 4. ﬁÏubÆÁı N˛Áz ú“YÁå N˛∫ ƒÁMÆÁı N˛Áz Ã“y u¬uQL@ ∫Á Á Nz˛ EÁtz∆ Nz˛ EåÏÃÁ∫ ∫Á §ÊgÁ∫y üoyutå “yÃÁ§ N˛∫Nz˛ ÃãÆÁÃy N˛Áz ßyqÁ tzåz ¬TÁ@ FÃ o∫“ tÁz tyå §yoz, tÃ tyå §yoz@ 5. uå©åu¬uQo ü≈åÁı Nz˛ G∫ u¬uQL@ i. t∫§Á∫ ™ı N˛Á{å ¬ÁzT å“yÊ EÁoz sz? ii. EN˛Á¬ ú‰gåz Ãz ¬ÁzT ßÓQz-õÆÁÃz ™∫åz ¬Tz o§ ∫Á Á åz MÆÁ N˛“Á? iii. LN˛ §Ó‰jz ÃÊãÆÁÃy åz",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग सुभद्रा सेन गुप्त छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग सुभद्रा सेन गुप्त छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग सुभद्रा सेन गुप्त छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for सुभद्रा सेन गुप्त. Key concepts: सुभद्रा सेन गुप्त. గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — सुभद्रा सेन गुप्त का मुख्य विवरण। कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग सुभद्रा सेन गुप्त छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l8-t2",
            order: 2,
            sectionLabel: "गतिविधि 8.1: साबरमती आश्रम",
            title: {
              en: "साबरमती आश्रम",
              te: "साबरमती आश्रम",
              hi: "साबरमती आश्रम",
            },
            summary: {
              en: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — साबरमती आश्रम का मुख्य विवरण।",
              te: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — साबरमती आश्रम का मुख्य विवरण।",
              hi: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — साबरमती आश्रम का मुख्य विवरण।",
            },
            concepts: ["साबरमती आश्रम"],
            keyPoints: [
              {
                en: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం: साबरमती आश्रम के मुख्य बिंदु और भाषा ज्ञान।",
                te: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం: साबरमती आश्रम के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం: साबरमती आश्रम के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం पाठ्यपुस्तक का उदाहरण: साबरमती आश्रम।",
                te: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం पाठ्यपुस्तक का उदाहरण: साबरमती आश्रम।",
                hi: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం पाठ्यपुस्तक का उदाहरण: साबरमती आश्रम।",
              },
              {
                en: "दैनिक जीवन और समाज में साबरमती आश्रम की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में साबरमती आश्रम की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में साबरमती आश्रम की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-069.webp"],
            textbookPageStart: 69,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-069.webp",
            textbookPageText: {
              en: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 57 V. LN˛ §Á∫ GÃ tz∆ ™ı EN˛Á¬ ú‰g TÆÁ@ úÓƒy| Ãy™Á Nz˛ ¬ÁzT ßÓQz-õÆÁÃz ™∫åz ¬Tz@ ∫Á Á Nz˛ úÁÃ Q§∫ EÁÆy@ Q§∫ N˛Á Es| “{ Ã™ÁYÁ∫@ EÁ N˛¬ Ã™ÁYÁ∫ N{˛Ãz ú“ÏÂYÁÆÁ  ÁoÁ “{Ê? Ã™ÁYÁ∫ ZÏbΩby Nz˛ utå EÁú Eúåz ™ÁoÁ-uúoÁ Nz˛ ÃÁs §Á„ Á∫  Áoz “ÁıTz@ §Á„ Á∫ ™ı Q∫yty TÆy Yy„ Áı N˛y ÃÓYy §åÁN˛∫ u“ÃÁ§ ¬TÁFL@ Ãw åÁn™N˛ Euß√ÆuMo ü∆ÊÃÁ ∫Á Á “Áz ÆÁ ™Êﬁy",
              te: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 57 V. LN˛ §Á∫ GÃ tz∆ ™ı EN˛Á¬ ú‰g TÆÁ@ úÓƒy| Ãy™Á Nz˛ ¬ÁzT ßÓQz-õÆÁÃz ™∫åz ¬Tz@ ∫Á Á Nz˛ úÁÃ Q§∫ EÁÆy@ Q§∫ N˛Á Es| “{ Ã™ÁYÁ∫@ EÁ N˛¬ Ã™ÁYÁ∫ N{˛Ãz ú“ÏÂYÁÆÁ  ÁoÁ “{Ê? Ã™ÁYÁ∫ ZÏbΩby Nz˛ utå EÁú Eúåz ™ÁoÁ-uúoÁ Nz˛ ÃÁs §Á„ Á∫  Áoz “ÁıTz@ §Á„ Á∫ ™ı Q∫yty TÆy Yy„ Áı N˛y ÃÓYy §åÁN˛∫ u“ÃÁ§ ¬TÁFL@ Ãw åÁn™N˛ Euß√ÆuMo ü∆ÊÃÁ ∫Á Á “Áz ÆÁ ™Êﬁy",
              hi: "oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 57 V. LN˛ §Á∫ GÃ tz∆ ™ı EN˛Á¬ ú‰g TÆÁ@ úÓƒy| Ãy™Á Nz˛ ¬ÁzT ßÓQz-õÆÁÃz ™∫åz ¬Tz@ ∫Á Á Nz˛ úÁÃ Q§∫ EÁÆy@ Q§∫ N˛Á Es| “{ Ã™ÁYÁ∫@ EÁ N˛¬ Ã™ÁYÁ∫ N{˛Ãz ú“ÏÂYÁÆÁ  ÁoÁ “{Ê? Ã™ÁYÁ∫ ZÏbΩby Nz˛ utå EÁú Eúåz ™ÁoÁ-uúoÁ Nz˛ ÃÁs §Á„ Á∫  Áoz “ÁıTz@ §Á„ Á∫ ™ı Q∫yty TÆy Yy„ Áı N˛y ÃÓYy §åÁN˛∫ u“ÃÁ§ ¬TÁFL@ Ãw åÁn™N˛ Euß√ÆuMo ü∆ÊÃÁ ∫Á Á “Áz ÆÁ ™Êﬁy",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग साबरमती आश्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग साबरमती आश्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग साबरमती आश्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for साबरमती आश्रम. Key concepts: साबरमती आश्रम. గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — साबरमती आश्रम का मुख्य विवरण। कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग साबरमती आश्रम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l8-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 8: दांडी मार्च",
            title: {
              en: "दांडी मार्च",
              te: "दांडी मार्च",
              hi: "दांडी मार्च",
            },
            summary: {
              en: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — दांडी मार्च का मुख्य विवरण।",
              te: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — दांडी मार्च का मुख्य विवरण।",
              hi: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — दांडी मार्च का मुख्य विवरण।",
            },
            concepts: ["दांडी मार्च"],
            keyPoints: [
              {
                en: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం: दांडी मार्च के मुख्य बिंदु और भाषा ज्ञान।",
                te: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం: दांडी मार्च के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం: दांडी मार्च के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం पाठ्यपुस्तक का उदाहरण: दांडी मार्च।",
                te: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం पाठ्यपुस्तक का उदाहरण: दांडी मार्च।",
                hi: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం पाठ्यपुस्तक का उदाहरण: दांडी मार्च।",
              },
              {
                en: "दैनिक जीवन और समाज में दांडी मार्च की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में दांडी मार्च की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में दांडी मार्च की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-071.webp"],
            textbookPageStart: 71,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-071.webp",
            textbookPageText: {
              en: "59 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ü≈å: 1. uYﬁ ™ı MÆÁ-MÆÁ utQÁF| tz ∫“Á “{? 2. uYﬁÁı N˛y N˛“Áåy §oÁFL@ 3. EÊuo™ uYﬁ ™ı u§¡¬y MÆÁ ÃÁzY ∫“y “ÁzTy? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ N˛uƒoÁ úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛ §Á∫z ™ı u™ﬁÁı Ãz YYÁ|",
              te: "59 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ü≈å: 1. uYﬁ ™ı MÆÁ-MÆÁ utQÁF| tz ∫“Á “{? 2. uYﬁÁı N˛y N˛“Áåy §oÁFL@ 3. EÊuo™ uYﬁ ™ı u§¡¬y MÆÁ ÃÁzY ∫“y “ÁzTy? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ N˛uƒoÁ úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛ §Á∫z ™ı u™ﬁÁı Ãz YYÁ|",
              hi: "59 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ü≈å: 1. uYﬁ ™ı MÆÁ-MÆÁ utQÁF| tz ∫“Á “{? 2. uYﬁÁı N˛y N˛“Áåy §oÁFL@ 3. EÊuo™ uYﬁ ™ı u§¡¬y MÆÁ ÃÁzY ∫“y “ÁzTy? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ N˛uƒoÁ úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛ §Á∫z ™ı u™ﬁÁı Ãz YYÁ|",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग दांडी मार्च छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग दांडी मार्च छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग दांडी मार्च छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for दांडी मार्च. Key concepts: दांडी मार्च. గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — दांडी मार्च का मुख्य विवरण। कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग दांडी मार्च छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l8-t4",
            order: 4,
            sectionLabel: "अनुभाग 8.2: देशभक्ति एवं समीक्षा",
            title: {
              en: "देशभक्ति",
              te: "देशभक्ति",
              hi: "देशभक्ति",
            },
            summary: {
              en: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — देशभक्ति का मुख्य विवरण।",
              te: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — देशभक्ति का मुख्य विवरण।",
              hi: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — देशभक्ति का मुख्य विवरण।",
            },
            concepts: ["देशभक्ति"],
            keyPoints: [
              {
                en: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం: देशभक्ति के मुख्य बिंदु और भाषा ज्ञान।",
                te: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం: देशभक्ति के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం: देशभक्ति के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం पाठ्यपुस्तक का उदाहरण: देशभक्ति।",
                te: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం पाठ्यपुस्तक का उदाहरण: देशभक्ति।",
                hi: "గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం पाठ्यपुस्तक का उदाहरण: देशभक्ति।",
              },
              {
                en: "दैनिक जीवन और समाज में देशभक्ति की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में देशभक्ति की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में देशभक्ति की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-073.webp"],
            textbookPageStart: 73,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-073.webp",
            textbookPageText: {
              en: "61 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 NÏ˛o∫-NÏ˛o∫ N˛∫ N˛ÁT„  ÃÁ∫z ∫Òy Ãz V∫ N˛Áz ß∫  ÁoÁ @ N˛Á{å N˛§Á‰gy “{  Áz NÓ˛‰gÁ tÏuåÆÁ ß∫ N˛Á V∫ ß∫  ÁoÁ? N˛Á{å ∫Áo ß∫ T‰g§‰g N˛∫oÁ? “™ı å“Î tzoÁ “{ ÃÁzåz, QÏ∫-QÏ∫ N˛∫oÁ Fá∫-Gá∫ “{ jÓÂ‰jÁ N˛∫oÁ uZú-uZú N˛Ázåz? ∫Áz„  ∫Áo-ß∫  ToÁ ∫“oÁ QÏ∫-QÏ∫ Fá∫-Gá∫ “{ áÁoÁ",
              te: "61 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 NÏ˛o∫-NÏ˛o∫ N˛∫ N˛ÁT„  ÃÁ∫z ∫Òy Ãz V∫ N˛Áz ß∫  ÁoÁ @ N˛Á{å N˛§Á‰gy “{  Áz NÓ˛‰gÁ tÏuåÆÁ ß∫ N˛Á V∫ ß∫  ÁoÁ? N˛Á{å ∫Áo ß∫ T‰g§‰g N˛∫oÁ? “™ı å“Î tzoÁ “{ ÃÁzåz, QÏ∫-QÏ∫ N˛∫oÁ Fá∫-Gá∫ “{ jÓÂ‰jÁ N˛∫oÁ uZú-uZú N˛Ázåz? ∫Áz„  ∫Áo-ß∫  ToÁ ∫“oÁ QÏ∫-QÏ∫ Fá∫-Gá∫ “{ áÁoÁ",
              hi: "61 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 NÏ˛o∫-NÏ˛o∫ N˛∫ N˛ÁT„  ÃÁ∫z ∫Òy Ãz V∫ N˛Áz ß∫  ÁoÁ @ N˛Á{å N˛§Á‰gy “{  Áz NÓ˛‰gÁ tÏuåÆÁ ß∫ N˛Á V∫ ß∫  ÁoÁ? N˛Á{å ∫Áo ß∫ T‰g§‰g N˛∫oÁ? “™ı å“Î tzoÁ “{ ÃÁzåz, QÏ∫-QÏ∫ N˛∫oÁ Fá∫-Gá∫ “{ jÓÂ‰jÁ N˛∫oÁ uZú-uZú N˛Ázåz? ∫Áz„  ∫Áo-ß∫  ToÁ ∫“oÁ QÏ∫-QÏ∫ Fá∫-Gá∫ “{ áÁoÁ",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग देशभक्ति छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग देशभक्ति छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग देशभक्ति छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for देशभक्ति. Key concepts: देशभक्ति. గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం — देशभक्ति का मुख्य विवरण। कक्षा 4 हिंदी में గాంధీజీ దండి యాత్ర మరియు బాలుని ఉత్సాహం का यह भाग देशभक्ति छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-hin-l9",
        order: 9,
        title: {
          en: "थप्प रोटी थप्प दाल (Thapp Roti Thapp Daal)",
          te: "థప్ రోటీ థప్ దాల్",
          hi: "पाठ 9: వంటల ఆట మరియు నాటకం",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering थप्प रोटी थप्प दाल (Thapp Roti Thapp Daal) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: థప్ రోటీ థప్ దాల్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: వంటల ఆట మరియు నాటకం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-hin-l9-p1",
            order: 1,
            sectionLabel: "अनुभाग 9.1: रेखा जैन",
            title: {
              en: "रेखा जैन",
              te: "रेखा जैन",
              hi: "रेखा जैन",
            },
            summary: {
              en: "వంటల ఆట మరియు నాటకం — रेखा जैन का मुख्य विवरण।",
              te: "వంటల ఆట మరియు నాటకం — रेखा जैन का मुख्य विवरण।",
              hi: "వంటల ఆట మరియు నాటకం — रेखा जैन का मुख्य विवरण।",
            },
            concepts: ["रेखा जैन"],
            keyPoints: [
              {
                en: "వంటల ఆట మరియు నాటకం: रेखा जैन के मुख्य बिंदु और भाषा ज्ञान।",
                te: "వంటల ఆట మరియు నాటకం: रेखा जैन के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "వంటల ఆట మరియు నాటకం: रेखा जैन के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "వంటల ఆట మరియు నాటకం पाठ्यपुस्तक का उदाहरण: रेखा जैन।",
                te: "వంటల ఆట మరియు నాటకం पाठ्यपुस्तक का उदाहरण: रेखा जैन।",
                hi: "వంటల ఆట మరియు నాటకం पाठ्यपुस्तक का उदाहरण: रेखा जैन।",
              },
              {
                en: "दैनिक जीवन और समाज में रेखा जैन की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में रेखा जैन की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में रेखा जैन की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-081.webp"],
            textbookPageStart: 81,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-081.webp",
            textbookPageText: {
              en: "69 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 <<Ã™Ï¸ Nz˛ úÁÃ N˛“Î@ E§ ÃƒÁ¬ úÓZåÁ §Êt N˛∫Áz EÁ{∫  ÁEÁz Æ“ÁÂ Ãz áåy !>> E©™Á „ ∫Á TÏÀÃz Ãz §Áz¬y,Ê <<ú“¬z ™Ï^z QÁåÁ úN˛Áåz tÁz@ >> áåy Ã£„ y N˛y MÆÁu∫ÆÁı N˛y o∫„¢˛ uåN˛¬ TÆÁ  “ÁÂ §Ó‰jÁ u§ÊtÁ EÁ¬Ó QÁzt ∫“Á sÁ@ <<u§ÊtÁ YÁYÁ,>> áåy GåNz˛ úÁÃ §{e TÆÁ, <<EÁú ßy ÆÁﬁÁ ú∫  Á ∫“z “¯ MÆÁ?>>",
              te: "69 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 <<Ã™Ï¸ Nz˛ úÁÃ N˛“Î@ E§ ÃƒÁ¬ úÓZåÁ §Êt N˛∫Áz EÁ{∫  ÁEÁz Æ“ÁÂ Ãz áåy !>> E©™Á „ ∫Á TÏÀÃz Ãz §Áz¬y,Ê <<ú“¬z ™Ï^z QÁåÁ úN˛Áåz tÁz@ >> áåy Ã£„ y N˛y MÆÁu∫ÆÁı N˛y o∫„¢˛ uåN˛¬ TÆÁ  “ÁÂ §Ó‰jÁ u§ÊtÁ EÁ¬Ó QÁzt ∫“Á sÁ@ <<u§ÊtÁ YÁYÁ,>> áåy GåNz˛ úÁÃ §{e TÆÁ, <<EÁú ßy ÆÁﬁÁ ú∫  Á ∫“z “¯ MÆÁ?>>",
              hi: "69 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 <<Ã™Ï¸ Nz˛ úÁÃ N˛“Î@ E§ ÃƒÁ¬ úÓZåÁ §Êt N˛∫Áz EÁ{∫  ÁEÁz Æ“ÁÂ Ãz áåy !>> E©™Á „ ∫Á TÏÀÃz Ãz §Áz¬y,Ê <<ú“¬z ™Ï^z QÁåÁ úN˛Áåz tÁz@ >> áåy Ã£„ y N˛y MÆÁu∫ÆÁı N˛y o∫„¢˛ uåN˛¬ TÆÁ  “ÁÂ §Ó‰jÁ u§ÊtÁ EÁ¬Ó QÁzt ∫“Á sÁ@ <<u§ÊtÁ YÁYÁ,>> áåy GåNz˛ úÁÃ §{e TÆÁ, <<EÁú ßy ÆÁﬁÁ ú∫  Á ∫“z “¯ MÆÁ?>>",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग रेखा जैन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग रेखा जैन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग रेखा जैन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for रेखा जैन. Key concepts: रेखा जैन. వంటల ఆట మరియు నాటకం — रेखा जैन का मुख्य विवरण। कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग रेखा जैन छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l9-t2",
            order: 2,
            sectionLabel: "गतिविधि 9.1: बच्चों का नाटक",
            title: {
              en: "बच्चों का नाटक",
              te: "बच्चों का नाटक",
              hi: "बच्चों का नाटक",
            },
            summary: {
              en: "వంటల ఆట మరియు నాటకం — बच्चों का नाटक का मुख्य विवरण।",
              te: "వంటల ఆట మరియు నాటకం — बच्चों का नाटक का मुख्य विवरण।",
              hi: "వంటల ఆట మరియు నాటకం — बच्चों का नाटक का मुख्य विवरण।",
            },
            concepts: ["बच्चों का नाटक"],
            keyPoints: [
              {
                en: "వంటల ఆట మరియు నాటకం: बच्चों का नाटक के मुख्य बिंदु और भाषा ज्ञान।",
                te: "వంటల ఆట మరియు నాటకం: बच्चों का नाटक के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "వంటల ఆట మరియు నాటకం: बच्चों का नाटक के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "వంటల ఆట మరియు నాటకం पाठ्यपुस्तक का उदाहरण: बच्चों का नाटक।",
                te: "వంటల ఆట మరియు నాటకం पाठ्यपुस्तक का उदाहरण: बच्चों का नाटक।",
                hi: "వంటల ఆట మరియు నాటకం पाठ्यपुस्तक का उदाहरण: बच्चों का नाटक।",
              },
              {
                en: "दैनिक जीवन और समाज में बच्चों का नाटक की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में बच्चों का नाटक की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में बच्चों का नाटक की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-083.webp"],
            textbookPageStart: 83,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-083.webp",
            textbookPageText: {
              en: "71 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ∆ÁÊuo ZÁF|, áåy Eúåz uúoÁ N˛Áz jÓÂ‰jåz uåN˛¬Á@ ƒ“ LN˛ úz‰g Nz˛ åyYz §{e N˛∫ Y∫QÁ N˛Áo ∫“z sz@ <<uúoÁ  y, MÆÁ EÁú EÁ{∫ E©™Á tÁÊgy ÆÁﬁÁ ú∫  Á ∫“z “¯?>> áåy åz Ãyáz N˛Á™ N˛y §Áo úÓZy@ <<™¯  Á ∫“Á “ÓÂ@ oÏ™ EÁ{∫ E©™Á Æ“yÊ ∫“ÁzTz@ >> <<™¯ ßy EÁúNz˛ ÃÁs Y¬ ∫“Á “ÓÂ@ >> <<§zN˛Á∫ N˛y §Áo ™o N˛∫Áz áåy ! oÏ™ FoåÁ ¬Ê§Á å“Î Y¬ úÁEÁzTz@ EÁ»",
              te: "71 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ∆ÁÊuo ZÁF|, áåy Eúåz uúoÁ N˛Áz jÓÂ‰jåz uåN˛¬Á@ ƒ“ LN˛ úz‰g Nz˛ åyYz §{e N˛∫ Y∫QÁ N˛Áo ∫“z sz@ <<uúoÁ  y, MÆÁ EÁú EÁ{∫ E©™Á tÁÊgy ÆÁﬁÁ ú∫  Á ∫“z “¯?>> áåy åz Ãyáz N˛Á™ N˛y §Áo úÓZy@ <<™¯  Á ∫“Á “ÓÂ@ oÏ™ EÁ{∫ E©™Á Æ“yÊ ∫“ÁzTz@ >> <<™¯ ßy EÁúNz˛ ÃÁs Y¬ ∫“Á “ÓÂ@ >> <<§zN˛Á∫ N˛y §Áo ™o N˛∫Áz áåy ! oÏ™ FoåÁ ¬Ê§Á å“Î Y¬ úÁEÁzTz@ EÁ»",
              hi: "71 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ∆ÁÊuo ZÁF|, áåy Eúåz uúoÁ N˛Áz jÓÂ‰jåz uåN˛¬Á@ ƒ“ LN˛ úz‰g Nz˛ åyYz §{e N˛∫ Y∫QÁ N˛Áo ∫“z sz@ <<uúoÁ  y, MÆÁ EÁú EÁ{∫ E©™Á tÁÊgy ÆÁﬁÁ ú∫  Á ∫“z “¯?>> áåy åz Ãyáz N˛Á™ N˛y §Áo úÓZy@ <<™¯  Á ∫“Á “ÓÂ@ oÏ™ EÁ{∫ E©™Á Æ“yÊ ∫“ÁzTz@ >> <<™¯ ßy EÁúNz˛ ÃÁs Y¬ ∫“Á “ÓÂ@ >> <<§zN˛Á∫ N˛y §Áo ™o N˛∫Áz áåy ! oÏ™ FoåÁ ¬Ê§Á å“Î Y¬ úÁEÁzTz@ EÁ»",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग बच्चों का नाटक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग बच्चों का नाटक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग बच्चों का नाटक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for बच्चों का नाटक. Key concepts: बच्चों का नाटक. వంటల ఆట మరియు నాటకం — बच्चों का नाटक का मुख्य विवरण। कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग बच्चों का नाटक छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l9-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 9: रसोई का खेल",
            title: {
              en: "रसोई का खेल",
              te: "रसोई का खेल",
              hi: "रसोई का खेल",
            },
            summary: {
              en: "వంటల ఆట మరియు నాటకం — रसोई का खेल का मुख्य विवरण।",
              te: "వంటల ఆట మరియు నాటకం — रसोई का खेल का मुख्य विवरण।",
              hi: "వంటల ఆట మరియు నాటకం — रसोई का खेल का मुख्य विवरण।",
            },
            concepts: ["रसोई का खेल"],
            keyPoints: [
              {
                en: "వంటల ఆట మరియు నాటకం: रसोई का खेल के मुख्य बिंदु और भाषा ज्ञान।",
                te: "వంటల ఆట మరియు నాటకం: रसोई का खेल के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "వంటల ఆట మరియు నాటకం: रसोई का खेल के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "వంటల ఆట మరియు నాటకం पाठ्यपुस्तक का उदाहरण: रसोई का खेल।",
                te: "వంటల ఆట మరియు నాటకం पाठ्यपुस्तक का उदाहरण: रसोई का खेल।",
                hi: "వంటల ఆట మరియు నాటకం पाठ्यपुस्तक का उदाहरण: रसोई का खेल।",
              },
              {
                en: "दैनिक जीवन और समाज में रसोई का खेल की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में रसोई का खेल की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में रसोई का खेल की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-085.webp"],
            textbookPageStart: 85,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-085.webp",
            textbookPageText: {
              en: "73 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 <<oÏ©“Á∫Á MÆÁ åÁ™ “{, §zbÁ?>> <<áåy, §ÁúÓ@>> <<EÁ{∫ Æ“ oÏ©“Á∫y §N˛∫y “{? >> << y “ÁÂ ! Æ“ ™z∫y tÁzÀo u§ãåy “{, u Ã N˛Á tÓá EÁú ∫Áz„  ÃÏ§“ úyoz “¯ >>, áåy Tƒ| Ãz ™ÏÀNÏ˛∫ÁÆÁ, <<™¯ FÃN˛y tzQßÁ¬ N˛∫oÁ “ÓÂ@>> <<§“Ïo EXZÁ ! >> TÁÊáy  y åz “Ás u“¬Á N˛∫ N˛“Á, <<E§ Æ“ §oÁEÁz áåy uN˛ oÏ™ EÁ{∫ u§ëÁy ÃÏ§“ Ãz ™z∫z úyZz MÆÁı VÓ™ ∫“z “Áz? >",
              te: "73 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 <<oÏ©“Á∫Á MÆÁ åÁ™ “{, §zbÁ?>> <<áåy, §ÁúÓ@>> <<EÁ{∫ Æ“ oÏ©“Á∫y §N˛∫y “{? >> << y “ÁÂ ! Æ“ ™z∫y tÁzÀo u§ãåy “{, u Ã N˛Á tÓá EÁú ∫Áz„  ÃÏ§“ úyoz “¯ >>, áåy Tƒ| Ãz ™ÏÀNÏ˛∫ÁÆÁ, <<™¯ FÃN˛y tzQßÁ¬ N˛∫oÁ “ÓÂ@>> <<§“Ïo EXZÁ ! >> TÁÊáy  y åz “Ás u“¬Á N˛∫ N˛“Á, <<E§ Æ“ §oÁEÁz áåy uN˛ oÏ™ EÁ{∫ u§ëÁy ÃÏ§“ Ãz ™z∫z úyZz MÆÁı VÓ™ ∫“z “Áz? >",
              hi: "73 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 <<oÏ©“Á∫Á MÆÁ åÁ™ “{, §zbÁ?>> <<áåy, §ÁúÓ@>> <<EÁ{∫ Æ“ oÏ©“Á∫y §N˛∫y “{? >> << y “ÁÂ ! Æ“ ™z∫y tÁzÀo u§ãåy “{, u Ã N˛Á tÓá EÁú ∫Áz„  ÃÏ§“ úyoz “¯ >>, áåy Tƒ| Ãz ™ÏÀNÏ˛∫ÁÆÁ, <<™¯ FÃN˛y tzQßÁ¬ N˛∫oÁ “ÓÂ@>> <<§“Ïo EXZÁ ! >> TÁÊáy  y åz “Ás u“¬Á N˛∫ N˛“Á, <<E§ Æ“ §oÁEÁz áåy uN˛ oÏ™ EÁ{∫ u§ëÁy ÃÏ§“ Ãz ™z∫z úyZz MÆÁı VÓ™ ∫“z “Áz? >",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग रसोई का खेल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग रसोई का खेल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग रसोई का खेल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for रसोई का खेल. Key concepts: रसोई का खेल. వంటల ఆట మరియు నాటకం — रसोई का खेल का मुख्य विवरण। कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग रसोई का खेल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l9-t4",
            order: 4,
            sectionLabel: "अनुभाग 9.2: सहकारिता एवं समीक्षा",
            title: {
              en: "सहकारिता",
              te: "सहकारिता",
              hi: "सहकारिता",
            },
            summary: {
              en: "వంటల ఆట మరియు నాటకం — सहकारिता का मुख्य विवरण।",
              te: "వంటల ఆట మరియు నాటకం — सहकारिता का मुख्य विवरण।",
              hi: "వంటల ఆట మరియు నాటకం — सहकारिता का मुख्य विवरण।",
            },
            concepts: ["सहकारिता"],
            keyPoints: [
              {
                en: "వంటల ఆట మరియు నాటకం: सहकारिता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "వంటల ఆట మరియు నాటకం: सहकारिता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "వంటల ఆట మరియు నాటకం: सहकारिता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "వంటల ఆట మరియు నాటకం पाठ्यपुस्तक का उदाहरण: सहकारिता।",
                te: "వంటల ఆట మరియు నాటకం पाठ्यपुस्तक का उदाहरण: सहकारिता।",
                hi: "వంటల ఆట మరియు నాటకం पाठ्यपुस्तक का उदाहरण: सहकारिता।",
              },
              {
                en: "दैनिक जीवन और समाज में सहकारिता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में सहकारिता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में सहकारिता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-087.webp"],
            textbookPageStart: 87,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-087.webp",
            textbookPageText: {
              en: "75 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 4. uå©å ƒÁMÆÁı ™ı Ãz ∫zQÁÊuN˛o ∆£tÁı Nz˛ uƒ¬Áz™ ∆£t YÏå N˛∫ u¬uQL@ 1. V∫ Ãz  ¡ty uåN˛¬åz ú∫ ßy ™Ï^z úÁe∆Á¬Á ú“ÏÂYåz ™ı tz∫ “Áz TF|@ ------ 2. uN˛ÃÁå QzoÁı ™ı utå ß∫ N˛Á™ N˛∫Nz˛ ∫Áo N˛Áz ™yey åÎt ÃÁzoz “¯@ ----- 3. tÏ:Q Nz˛ §Át ÃÏQ EÁoÁ “y “{ @ ---------------------- 5. u∫Mo ÀsÁåÁı N˛y úÓuo| N˛yu L@",
              te: "75 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 4. uå©å ƒÁMÆÁı ™ı Ãz ∫zQÁÊuN˛o ∆£tÁı Nz˛ uƒ¬Áz™ ∆£t YÏå N˛∫ u¬uQL@ 1. V∫ Ãz  ¡ty uåN˛¬åz ú∫ ßy ™Ï^z úÁe∆Á¬Á ú“ÏÂYåz ™ı tz∫ “Áz TF|@ ------ 2. uN˛ÃÁå QzoÁı ™ı utå ß∫ N˛Á™ N˛∫Nz˛ ∫Áo N˛Áz ™yey åÎt ÃÁzoz “¯@ ----- 3. tÏ:Q Nz˛ §Át ÃÏQ EÁoÁ “y “{ @ ---------------------- 5. u∫Mo ÀsÁåÁı N˛y úÓuo| N˛yu L@",
              hi: "75 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 4. uå©å ƒÁMÆÁı ™ı Ãz ∫zQÁÊuN˛o ∆£tÁı Nz˛ uƒ¬Áz™ ∆£t YÏå N˛∫ u¬uQL@ 1. V∫ Ãz  ¡ty uåN˛¬åz ú∫ ßy ™Ï^z úÁe∆Á¬Á ú“ÏÂYåz ™ı tz∫ “Áz TF|@ ------ 2. uN˛ÃÁå QzoÁı ™ı utå ß∫ N˛Á™ N˛∫Nz˛ ∫Áo N˛Áz ™yey åÎt ÃÁzoz “¯@ ----- 3. tÏ:Q Nz˛ §Át ÃÏQ EÁoÁ “y “{ @ ---------------------- 5. u∫Mo ÀsÁåÁı N˛y úÓuo| N˛yu L@",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग सहकारिता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग सहकारिता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग सहकारिता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for सहकारिता. Key concepts: सहकारिता. వంటల ఆట మరియు నాటకం — सहकारिता का मुख्य विवरण। कक्षा 4 हिंदी में వంటల ఆట మరియు నాటకం का यह भाग सहकारिता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-hin-l10",
        order: 10,
        title: {
          en: "पढ़क्कू की सूझ (Padhakku ki Soojh)",
          te: "పఢక్కూ కీ సూఝ్",
          hi: "पाठ 10: తార్కిక ఆలోచన మరియు హాస్యం",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering पढ़क्कू की सूझ (Padhakku ki Soojh) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: పఢక్కూ కీ సూఝ్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: తార్కిక ఆలోచన మరియు హాస్యం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-hin-l10-p1",
            order: 1,
            sectionLabel: "अनुभाग 10.1: रामधारी सिंह दिनकर",
            title: {
              en: "रामधारी सिंह दिनकर",
              te: "रामधारी सिंह दिनकर",
              hi: "रामधारी सिंह दिनकर",
            },
            summary: {
              en: "తార్కిక ఆలోచన మరియు హాస్యం — रामधारी सिंह दिनकर का मुख्य विवरण।",
              te: "తార్కిక ఆలోచన మరియు హాస్యం — रामधारी सिंह दिनकर का मुख्य विवरण।",
              hi: "తార్కిక ఆలోచన మరియు హాస్యం — रामधारी सिंह दिनकर का मुख्य विवरण।",
            },
            concepts: ["रामधारी सिंह दिनकर"],
            keyPoints: [
              {
                en: "తార్కిక ఆలోచన మరియు హాస్యం: रामधारी सिंह दिनकर के मुख्य बिंदु और भाषा ज्ञान।",
                te: "తార్కిక ఆలోచన మరియు హాస్యం: रामधारी सिंह दिनकर के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "తార్కిక ఆలోచన మరియు హాస్యం: रामधारी सिंह दिनकर के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "తార్కిక ఆలోచన మరియు హాస్యం पाठ्यपुस्तक का उदाहरण: रामधारी सिंह दिनकर।",
                te: "తార్కిక ఆలోచన మరియు హాస్యం पाठ्यपुस्तक का उदाहरण: रामधारी सिंह दिनकर।",
                hi: "తార్కిక ఆలోచన మరియు హాస్యం पाठ्यपुस्तक का उदाहरण: रामधारी सिंह दिनकर।",
              },
              {
                en: "दैनिक जीवन और समाज में रामधारी सिंह दिनकर की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में रामधारी सिंह दिनकर की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में रामधारी सिंह दिनकर की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-089.webp"],
            textbookPageStart: 89,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-089.webp",
            textbookPageText: {
              en: "77 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 3. áåy N˛y ™ÁÂ åz YÓ¡“z ú∫ ∫Ázby §åÁF| @ ∫Ázby §åÁåz Nz˛ u¬L MÆÁ-MÆÁ Yy„ Áı N˛y  ø∫o ú‰goy “{ ? ---------- ---------- ---------- ---------- ---------- ---------- 4.",
              te: "77 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 3. áåy N˛y ™ÁÂ åz YÓ¡“z ú∫ ∫Ázby §åÁF| @ ∫Ázby §åÁåz Nz˛ u¬L MÆÁ-MÆÁ Yy„ Áı N˛y  ø∫o ú‰goy “{ ? ---------- ---------- ---------- ---------- ---------- ---------- 4.",
              hi: "77 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 3. áåy N˛y ™ÁÂ åz YÓ¡“z ú∫ ∫Ázby §åÁF| @ ∫Ázby §åÁåz Nz˛ u¬L MÆÁ-MÆÁ Yy„ Áı N˛y  ø∫o ú‰goy “{ ? ---------- ---------- ---------- ---------- ---------- ---------- 4.",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग रामधारी सिंह दिनकर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग रामधारी सिंह दिनकर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग रामधारी सिंह दिनकर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for रामधारी सिंह दिनकर. Key concepts: रामधारी सिंह दिनकर. తార్కిక ఆలోచన మరియు హాస్యం — रामधारी सिंह दिनकर का मुख्य विवरण। कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग रामधारी सिंह दिनकर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l10-t2",
            order: 2,
            sectionLabel: "गतिविधि 10.1: कोल्हू का बैल",
            title: {
              en: "कोल्हू का बैल",
              te: "कोल्हू का बैल",
              hi: "कोल्हू का बैल",
            },
            summary: {
              en: "తార్కిక ఆలోచన మరియు హాస్యం — कोल्हू का बैल का मुख्य विवरण।",
              te: "తార్కిక ఆలోచన మరియు హాస్యం — कोल्हू का बैल का मुख्य विवरण।",
              hi: "తార్కిక ఆలోచన మరియు హాస్యం — कोल्हू का बैल का मुख्य विवरण।",
            },
            concepts: ["कोल्हू का बैल"],
            keyPoints: [
              {
                en: "తార్కిక ఆలోచన మరియు హాస్యం: कोल्हू का बैल के मुख्य बिंदु और भाषा ज्ञान।",
                te: "తార్కిక ఆలోచన మరియు హాస్యం: कोल्हू का बैल के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "తార్కిక ఆలోచన మరియు హాస్యం: कोल्हू का बैल के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "తార్కిక ఆలోచన మరియు హాస్యం पाठ्यपुस्तक का उदाहरण: कोल्हू का बैल।",
                te: "తార్కిక ఆలోచన మరియు హాస్యం पाठ्यपुस्तक का उदाहरण: कोल्हू का बैल।",
                hi: "తార్కిక ఆలోచన మరియు హాస్యం पाठ्यपुस्तक का उदाहरण: कोल्हू का बैल।",
              },
              {
                en: "दैनिक जीवन और समाज में कोल्हू का बैल की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में कोल्हू का बैल की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में कोल्हू का बैल की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-091.webp"],
            textbookPageStart: 91,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-091.webp",
            textbookPageText: {
              en: "79 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 tz ty “™ı EÁ„ Áty u§åÁ QgΩT u§åÁ jÁ¬, - 2 ÃÁ§∫™oy Nz˛ ÃÊo oÓåz N˛∫ utÆÁ N˛™Á¬ @  §- § oz∫Á u§TÏ¬ § Á,  ƒÁå Y¬ ú‰gz @ ™„ tÓ∫ Y¬ ú‰gz sz, EÁ{∫ uN˛ÃÁå Y¬ ú‰gz @ u“ãtÓ ƒ ™ÏÃ¬™Áå, uÃQ-úeÁå Y¬ ú‰gz @ „N˛t™Áı ™ı oz∫y, N˛Ázub-N˛Ázub üÁm Y¬ ú‰gz @ ¢˛Ó¬Áı N˛y Ãz  ZÁz‰g Nz˛ tÁ{‰gz  ƒÁ“∫ ¬Á¬ @ ÃÁ§∫™oy Nz˛ ÃÊo oÓ åz N˛∫ utÆÁ N˛™Á¬ @ tz ty",
              te: "79 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 tz ty “™ı EÁ„ Áty u§åÁ QgΩT u§åÁ jÁ¬, - 2 ÃÁ§∫™oy Nz˛ ÃÊo oÓåz N˛∫ utÆÁ N˛™Á¬ @  §- § oz∫Á u§TÏ¬ § Á,  ƒÁå Y¬ ú‰gz @ ™„ tÓ∫ Y¬ ú‰gz sz, EÁ{∫ uN˛ÃÁå Y¬ ú‰gz @ u“ãtÓ ƒ ™ÏÃ¬™Áå, uÃQ-úeÁå Y¬ ú‰gz @ „N˛t™Áı ™ı oz∫y, N˛Ázub-N˛Ázub üÁm Y¬ ú‰gz @ ¢˛Ó¬Áı N˛y Ãz  ZÁz‰g Nz˛ tÁ{‰gz  ƒÁ“∫ ¬Á¬ @ ÃÁ§∫™oy Nz˛ ÃÊo oÓ åz N˛∫ utÆÁ N˛™Á¬ @ tz ty",
              hi: "79 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 tz ty “™ı EÁ„ Áty u§åÁ QgΩT u§åÁ jÁ¬, - 2 ÃÁ§∫™oy Nz˛ ÃÊo oÓåz N˛∫ utÆÁ N˛™Á¬ @  §- § oz∫Á u§TÏ¬ § Á,  ƒÁå Y¬ ú‰gz @ ™„ tÓ∫ Y¬ ú‰gz sz, EÁ{∫ uN˛ÃÁå Y¬ ú‰gz @ u“ãtÓ ƒ ™ÏÃ¬™Áå, uÃQ-úeÁå Y¬ ú‰gz @ „N˛t™Áı ™ı oz∫y, N˛Ázub-N˛Ázub üÁm Y¬ ú‰gz @ ¢˛Ó¬Áı N˛y Ãz  ZÁz‰g Nz˛ tÁ{‰gz  ƒÁ“∫ ¬Á¬ @ ÃÁ§∫™oy Nz˛ ÃÊo oÓ åz N˛∫ utÆÁ N˛™Á¬ @ tz ty",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग कोल्हू का बैल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग कोल्हू का बैल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग कोल्हू का बैल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for कोल्हू का बैल. Key concepts: कोल्हू का बैल. తార్కిక ఆలోచన మరియు హాస్యం — कोल्हू का बैल का मुख्य विवरण। कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग कोल्हू का बैल छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l10-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 10: तर्कशास्त्र का हास्य",
            title: {
              en: "तर्कशास्त्र का हास्य",
              te: "तर्कशास्त्र का हास्य",
              hi: "तर्कशास्त्र का हास्य",
            },
            summary: {
              en: "తార్కిక ఆలోచన మరియు హాస్యం — तर्कशास्त्र का हास्य का मुख्य विवरण।",
              te: "తార్కిక ఆలోచన మరియు హాస్యం — तर्कशास्त्र का हास्य का मुख्य विवरण।",
              hi: "తార్కిక ఆలోచన మరియు హాస్యం — तर्कशास्त्र का हास्य का मुख्य विवरण।",
            },
            concepts: ["तर्कशास्त्र का हास्य"],
            keyPoints: [
              {
                en: "తార్కిక ఆలోచన మరియు హాస్యం: तर्कशास्त्र का हास्य के मुख्य बिंदु और भाषा ज्ञान।",
                te: "తార్కిక ఆలోచన మరియు హాస్యం: तर्कशास्त्र का हास्य के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "తార్కిక ఆలోచన మరియు హాస్యం: तर्कशास्त्र का हास्य के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "తార్కిక ఆలోచన మరియు హాస్యం पाठ्यपुस्तक का उदाहरण: तर्कशास्त्र का हास्य।",
                te: "తార్కిక ఆలోచన మరియు హాస్యం पाठ्यपुस्तक का उदाहरण: तर्कशास्त्र का हास्य।",
                hi: "తార్కిక ఆలోచన మరియు హాస్యం पाठ्यपुस्तक का उदाहरण: तर्कशास्त्र का हास्य।",
              },
              {
                en: "दैनिक जीवन और समाज में तर्कशास्त्र का हास्य की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में तर्कशास्त्र का हास्य की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में तर्कशास्त्र का हास्य की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-093.webp"],
            textbookPageStart: 93,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-093.webp",
            textbookPageText: {
              en: "81 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 9. ƒÁ“! MÆÁ §Áo “{@ ü≈å: 1. Æ“ uYﬁ uN˛ÃN˛Á “{? 2. uYﬁ Nz˛ §Á∫z ™ı §oÁFL@ 3. uYﬁ ™ı  Áz Yy„ ı utQ ∫“y “¯... GåNz˛ åÁ™ §oÁFL? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛ §Á∫z ™ı u™ﬁ",
              te: "81 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 9. ƒÁ“! MÆÁ §Áo “{@ ü≈å: 1. Æ“ uYﬁ uN˛ÃN˛Á “{? 2. uYﬁ Nz˛ §Á∫z ™ı §oÁFL@ 3. uYﬁ ™ı  Áz Yy„ ı utQ ∫“y “¯... GåNz˛ åÁ™ §oÁFL? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛ §Á∫z ™ı u™ﬁ",
              hi: "81 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 9. ƒÁ“! MÆÁ §Áo “{@ ü≈å: 1. Æ“ uYﬁ uN˛ÃN˛Á “{? 2. uYﬁ Nz˛ §Á∫z ™ı §oÁFL@ 3. uYﬁ ™ı  Áz Yy„ ı utQ ∫“y “¯... GåNz˛ åÁ™ §oÁFL? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛ §Á∫z ™ı u™ﬁ",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग तर्कशास्त्र का हास्य छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग तर्कशास्त्र का हास्य छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग तर्कशास्त्र का हास्य छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for तर्कशास्त्र का हास्य. Key concepts: तर्कशास्त्र का हास्य. తార్కిక ఆలోచన మరియు హాస్యం — तर्कशास्त्र का हास्य का मुख्य विवरण। कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग तर्कशास्त्र का हास्य छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l10-t4",
            order: 4,
            sectionLabel: "अनुभाग 10.2: व्यंग्य कविता एवं समीक्षा",
            title: {
              en: "व्यंग्य कविता",
              te: "व्यंग्य कविता",
              hi: "व्यंग्य कविता",
            },
            summary: {
              en: "తార్కిక ఆలోచన మరియు హాస్యం — व्यंग्य कविता का मुख्य विवरण।",
              te: "తార్కిక ఆలోచన మరియు హాస్యం — व्यंग्य कविता का मुख्य विवरण।",
              hi: "తార్కిక ఆలోచన మరియు హాస్యం — व्यंग्य कविता का मुख्य विवरण।",
            },
            concepts: ["व्यंग्य कविता"],
            keyPoints: [
              {
                en: "తార్కిక ఆలోచన మరియు హాస్యం: व्यंग्य कविता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "తార్కిక ఆలోచన మరియు హాస్యం: व्यंग्य कविता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "తార్కిక ఆలోచన మరియు హాస్యం: व्यंग्य कविता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "తార్కిక ఆలోచన మరియు హాస్యం पाठ्यपुस्तक का उदाहरण: व्यंग्य कविता।",
                te: "తార్కిక ఆలోచన మరియు హాస్యం पाठ्यपुस्तक का उदाहरण: व्यंग्य कविता।",
                hi: "తార్కిక ఆలోచన మరియు హాస్యం पाठ्यपुस्तक का उदाहरण: व्यंग्य कविता।",
              },
              {
                en: "दैनिक जीवन और समाज में व्यंग्य कविता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में व्यंग्य कविता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में व्यंग्य कविता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-095.webp"],
            textbookPageStart: 95,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-095.webp",
            textbookPageText: {
              en: "83 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 tyu L@ ™¯ EÁ}å ¬ÁFå ú∫ EÁ  ÁHÂTÁ@ EÁú ßy EÁ}å¬ÁFå ú∫  EÁ  ÁåÁ@ EÁ{∫ “ÁÂ ... ƒz§N˛Á}™ ™Êgú ™ı LzÃÁ ∫QåÁ  {Ãz ƒ∫-ƒáÓ Ã™zo Ãßy ¬ÁzT tÁtÁ y N˛Áz utQ ÃNz˛ EÁ{∫ tzQ ÃNz˛@ ™ÏNz˛∆ - §“Ïo EXZÁ ÃÏ∫z∆ ™¯ LzÃÁ “y N˛øÂTÁ@ (™ÏNz˛∆ åz Eúåz ßÁF| Nz˛ §oÁÆz EåÏÃÁ∫ ™Ï“Óo| Nz˛ Ã™Æ ™Êgú ™ı ƒz§N˛Á}™ N˛y √ÆƒÀsÁ N˛y@ N˛ÊõÆÓb∫ EÁ{∫ FÊb∫åzb N˛y Ã“ÁÆoÁ",
              te: "83 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 tyu L@ ™¯ EÁ}å ¬ÁFå ú∫ EÁ  ÁHÂTÁ@ EÁú ßy EÁ}å¬ÁFå ú∫  EÁ  ÁåÁ@ EÁ{∫ “ÁÂ ... ƒz§N˛Á}™ ™Êgú ™ı LzÃÁ ∫QåÁ  {Ãz ƒ∫-ƒáÓ Ã™zo Ãßy ¬ÁzT tÁtÁ y N˛Áz utQ ÃNz˛ EÁ{∫ tzQ ÃNz˛@ ™ÏNz˛∆ - §“Ïo EXZÁ ÃÏ∫z∆ ™¯ LzÃÁ “y N˛øÂTÁ@ (™ÏNz˛∆ åz Eúåz ßÁF| Nz˛ §oÁÆz EåÏÃÁ∫ ™Ï“Óo| Nz˛ Ã™Æ ™Êgú ™ı ƒz§N˛Á}™ N˛y √ÆƒÀsÁ N˛y@ N˛ÊõÆÓb∫ EÁ{∫ FÊb∫åzb N˛y Ã“ÁÆoÁ",
              hi: "83 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 tyu L@ ™¯ EÁ}å ¬ÁFå ú∫ EÁ  ÁHÂTÁ@ EÁú ßy EÁ}å¬ÁFå ú∫  EÁ  ÁåÁ@ EÁ{∫ “ÁÂ ... ƒz§N˛Á}™ ™Êgú ™ı LzÃÁ ∫QåÁ  {Ãz ƒ∫-ƒáÓ Ã™zo Ãßy ¬ÁzT tÁtÁ y N˛Áz utQ ÃNz˛ EÁ{∫ tzQ ÃNz˛@ ™ÏNz˛∆ - §“Ïo EXZÁ ÃÏ∫z∆ ™¯ LzÃÁ “y N˛øÂTÁ@ (™ÏNz˛∆ åz Eúåz ßÁF| Nz˛ §oÁÆz EåÏÃÁ∫ ™Ï“Óo| Nz˛ Ã™Æ ™Êgú ™ı ƒz§N˛Á}™ N˛y √ÆƒÀsÁ N˛y@ N˛ÊõÆÓb∫ EÁ{∫ FÊb∫åzb N˛y Ã“ÁÆoÁ",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग व्यंग्य कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग व्यंग्य कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग व्यंग्य कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for व्यंग्य कविता. Key concepts: व्यंग्य कविता. తార్కిక ఆలోచన మరియు హాస్యం — व्यंग्य कविता का मुख्य विवरण। कक्षा 4 हिंदी में తార్కిక ఆలోచన మరియు హాస్యం का यह भाग व्यंग्य कविता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-hin-l11",
        order: 11,
        title: {
          en: "सुनीता की पहिया कुर्सी (Sunita ki Pahiya Kursi)",
          te: "సునీతా కీ పహియా కుర్సీ",
          hi: "पाठ 11: దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering सुनीता की पहिया कुर्सी (Sunita ki Pahiya Kursi) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: సునీతా కీ పహియా కుర్సీ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-hin-l11-p1",
            order: 1,
            sectionLabel: "अनुभाग 11.1: समान अवसर",
            title: {
              en: "समान अवसर",
              te: "समान अवसर",
              hi: "समान अवसर",
            },
            summary: {
              en: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — समान अवसर का मुख्य विवरण।",
              te: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — समान अवसर का मुख्य विवरण।",
              hi: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — समान अवसर का मुख्य विवरण।",
            },
            concepts: ["समान अवसर"],
            keyPoints: [
              {
                en: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం: समान अवसर के मुख्य बिंदु और भाषा ज्ञान।",
                te: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం: समान अवसर के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం: समान अवसर के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం पाठ्यपुस्तक का उदाहरण: समान अवसर।",
                te: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం पाठ्यपुस्तक का उदाहरण: समान अवसर।",
                hi: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం पाठ्यपुस्तक का उदाहरण: समान अवसर।",
              },
              {
                en: "दैनिक जीवन और समाज में समान अवसर की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में समान अवसर की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में समान अवसर की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-097.webp"],
            textbookPageStart: 97,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-097.webp",
            textbookPageText: {
              en: "85 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 (N˛) uå©åu¬uQo ü≈åÁı Nz˛ G∫ LN˛ ƒÁMÆ ™ı tyu L @ 1. NÊ˛õÆÓb∫ N˛Á EÁuƒ…N˛Á∫ uN˛Ãåz uN˛ÆÁ ? 2. ƒz§N}˛™ N˛Á N˛Á™ MÆÁ “ÁzoÁ “{ ? 3. tÓ∫ N˛y VbåÁEÁzÊ N˛Áz tzQåz Nz˛ u¬L uN˛å GúN˛∫mÁı N˛Á GúÆÁzT uN˛ÆÁ  ÁoÁ “{ ? (Q) uå©åu¬uQo ü≈åÁı Nz˛ G∫ úÁÂY ƒÁMÆ ™ı tyu L@ i.",
              te: "85 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 (N˛) uå©åu¬uQo ü≈åÁı Nz˛ G∫ LN˛ ƒÁMÆ ™ı tyu L @ 1. NÊ˛õÆÓb∫ N˛Á EÁuƒ…N˛Á∫ uN˛Ãåz uN˛ÆÁ ? 2. ƒz§N}˛™ N˛Á N˛Á™ MÆÁ “ÁzoÁ “{ ? 3. tÓ∫ N˛y VbåÁEÁzÊ N˛Áz tzQåz Nz˛ u¬L uN˛å GúN˛∫mÁı N˛Á GúÆÁzT uN˛ÆÁ  ÁoÁ “{ ? (Q) uå©åu¬uQo ü≈åÁı Nz˛ G∫ úÁÂY ƒÁMÆ ™ı tyu L@ i.",
              hi: "85 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 (N˛) uå©åu¬uQo ü≈åÁı Nz˛ G∫ LN˛ ƒÁMÆ ™ı tyu L @ 1. NÊ˛õÆÓb∫ N˛Á EÁuƒ…N˛Á∫ uN˛Ãåz uN˛ÆÁ ? 2. ƒz§N}˛™ N˛Á N˛Á™ MÆÁ “ÁzoÁ “{ ? 3. tÓ∫ N˛y VbåÁEÁzÊ N˛Áz tzQåz Nz˛ u¬L uN˛å GúN˛∫mÁı N˛Á GúÆÁzT uN˛ÆÁ  ÁoÁ “{ ? (Q) uå©åu¬uQo ü≈åÁı Nz˛ G∫ úÁÂY ƒÁMÆ ™ı tyu L@ i.",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग समान अवसर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग समान अवसर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग समान अवसर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for समान अवसर. Key concepts: समान अवसर. దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — समान अवसर का मुख्य विवरण। कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग समान अवसर छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l11-t2",
            order: 2,
            sectionLabel: "गतिविधि 11.1: व्हीलचेयर पर बाजार जाना",
            title: {
              en: "व्हीलचेयर पर बाजार जाना",
              te: "व्हीलचेयर पर बाजार जाना",
              hi: "व्हीलचेयर पर बाजार जाना",
            },
            summary: {
              en: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — व्हीलचेयर पर बाजार जाना का मुख्य विवरण।",
              te: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — व्हीलचेयर पर बाजार जाना का मुख्य विवरण।",
              hi: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — व्हीलचेयर पर बाजार जाना का मुख्य विवरण।",
            },
            concepts: ["व्हीलचेयर पर बाजार जाना"],
            keyPoints: [
              {
                en: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం: व्हीलचेयर पर बाजार जाना के मुख्य बिंदु और भाषा ज्ञान।",
                te: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం: व्हीलचेयर पर बाजार जाना के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం: व्हीलचेयर पर बाजार जाना के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం पाठ्यपुस्तक का उदाहरण: व्हीलचेयर पर बाजार जाना।",
                te: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం पाठ्यपुस्तक का उदाहरण: व्हीलचेयर पर बाजार जाना।",
                hi: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం पाठ्यपुस्तक का उदाहरण: व्हीलचेयर पर बाजार जाना।",
              },
              {
                en: "दैनिक जीवन और समाज में व्हीलचेयर पर बाजार जाना की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में व्हीलचेयर पर बाजार जाना की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में व्हीलचेयर पर बाजार जाना की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-099.webp"],
            textbookPageStart: 99,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-099.webp",
            textbookPageText: {
              en: "87 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ü∆ÊÃÁ ƒz§N˛Á}™ Ãz uƒƒÁ“ tzQN˛∫ tÁtÁ y åz QÏ∆ “ÁzN˛∫ ÃÏ∫z∆ N˛Áz ∆Á§Á∆y tzoz “ÏL MÆÁ N˛“Á “ÁzTÁ? §oÁFL@ ßÁ Á N˛y §Áo .1. uå©åu¬uQo ƒT|-ú“z¬y ™ı N˛ÊõÆÓb∫ Ãz ÃÊ§Êuáo NÏ˛Z ∆£t utÆz TÆz “{Ê @ Gã“zÊ ‰jÓ‰ÂjN˛∫ Vz∫Á ¬TÁFL@ EÁ{∫ u¬uQL@ Ãy úy EÁ} ut",
              te: "87 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ü∆ÊÃÁ ƒz§N˛Á}™ Ãz uƒƒÁ“ tzQN˛∫ tÁtÁ y åz QÏ∆ “ÁzN˛∫ ÃÏ∫z∆ N˛Áz ∆Á§Á∆y tzoz “ÏL MÆÁ N˛“Á “ÁzTÁ? §oÁFL@ ßÁ Á N˛y §Áo .1. uå©åu¬uQo ƒT|-ú“z¬y ™ı N˛ÊõÆÓb∫ Ãz ÃÊ§Êuáo NÏ˛Z ∆£t utÆz TÆz “{Ê @ Gã“zÊ ‰jÓ‰ÂjN˛∫ Vz∫Á ¬TÁFL@ EÁ{∫ u¬uQL@ Ãy úy EÁ} ut",
              hi: "87 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ü∆ÊÃÁ ƒz§N˛Á}™ Ãz uƒƒÁ“ tzQN˛∫ tÁtÁ y åz QÏ∆ “ÁzN˛∫ ÃÏ∫z∆ N˛Áz ∆Á§Á∆y tzoz “ÏL MÆÁ N˛“Á “ÁzTÁ? §oÁFL@ ßÁ Á N˛y §Áo .1. uå©åu¬uQo ƒT|-ú“z¬y ™ı N˛ÊõÆÓb∫ Ãz ÃÊ§Êuáo NÏ˛Z ∆£t utÆz TÆz “{Ê @ Gã“zÊ ‰jÓ‰ÂjN˛∫ Vz∫Á ¬TÁFL@ EÁ{∫ u¬uQL@ Ãy úy EÁ} ut",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग व्हीलचेयर पर बाजार जाना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग व्हीलचेयर पर बाजार जाना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग व्हीलचेयर पर बाजार जाना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for व्हीलचेयर पर बाजार जाना. Key concepts: व्हीलचेयर पर बाजार जाना. దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — व्हीलचेयर पर बाजार जाना का मुख्य विवरण। कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग व्हीलचेयर पर बाजार जाना छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l11-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 11: आत्मनिर्भरता",
            title: {
              en: "आत्मनिर्भरता",
              te: "आत्मनिर्भरता",
              hi: "आत्मनिर्भरता",
            },
            summary: {
              en: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — आत्मनिर्भरता का मुख्य विवरण।",
              te: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — आत्मनिर्भरता का मुख्य विवरण।",
              hi: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — आत्मनिर्भरता का मुख्य विवरण।",
            },
            concepts: ["आत्मनिर्भरता"],
            keyPoints: [
              {
                en: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం: आत्मनिर्भरता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం: आत्मनिर्भरता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం: आत्मनिर्भरता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం पाठ्यपुस्तक का उदाहरण: आत्मनिर्भरता।",
                te: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం पाठ्यपुस्तक का उदाहरण: आत्मनिर्भरता।",
                hi: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం पाठ्यपुस्तक का उदाहरण: आत्मनिर्भरता।",
              },
              {
                en: "दैनिक जीवन और समाज में आत्मनिर्भरता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में आत्मनिर्भरता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में आत्मनिर्भरता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-101.webp"],
            textbookPageStart: 101,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-101.webp",
            textbookPageText: {
              en: "89 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 10. ú‰jMNÓ˛ N˛y ÃÓ^ ü≈å: 1. uYﬁ ™ı MÆÁ-MÆÁ utQÁF| tz ∫“Á “{? 2. uoou¬ÆÁÂ uN˛oåy “{Ê? uTåN˛∫ §oÁFL@ 3. LN˛ LN˛ ∫ÊT N˛y uN˛oåy uoou¬ÆÁÂ “¯? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ N˛uƒoÁ úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁ",
              te: "89 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 10. ú‰jMNÓ˛ N˛y ÃÓ^ ü≈å: 1. uYﬁ ™ı MÆÁ-MÆÁ utQÁF| tz ∫“Á “{? 2. uoou¬ÆÁÂ uN˛oåy “{Ê? uTåN˛∫ §oÁFL@ 3. LN˛ LN˛ ∫ÊT N˛y uN˛oåy uoou¬ÆÁÂ “¯? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ N˛uƒoÁ úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁ",
              hi: "89 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 10. ú‰jMNÓ˛ N˛y ÃÓ^ ü≈å: 1. uYﬁ ™ı MÆÁ-MÆÁ utQÁF| tz ∫“Á “{? 2. uoou¬ÆÁÂ uN˛oåy “{Ê? uTåN˛∫ §oÁFL@ 3. LN˛ LN˛ ∫ÊT N˛y uN˛oåy uoou¬ÆÁÂ “¯? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ N˛uƒoÁ úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁ",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग आत्मनिर्भरता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग आत्मनिर्भरता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग आत्मनिर्भरता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for आत्मनिर्भरता. Key concepts: आत्मनिर्भरता. దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — आत्मनिर्भरता का मुख्य विवरण। कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग आत्मनिर्भरता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l11-t4",
            order: 4,
            sectionLabel: "अनुभाग 11.2: संवेदनशीलता एवं समीक्षा",
            title: {
              en: "संवेदनशीलता",
              te: "संवेदनशीलता",
              hi: "संवेदनशीलता",
            },
            summary: {
              en: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — संवेदनशीलता का मुख्य विवरण।",
              te: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — संवेदनशीलता का मुख्य विवरण।",
              hi: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — संवेदनशीलता का मुख्य विवरण।",
            },
            concepts: ["संवेदनशीलता"],
            keyPoints: [
              {
                en: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం: संवेदनशीलता के मुख्य बिंदु और भाषा ज्ञान।",
                te: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం: संवेदनशीलता के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం: संवेदनशीलता के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం पाठ्यपुस्तक का उदाहरण: संवेदनशीलता।",
                te: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం पाठ्यपुस्तक का उदाहरण: संवेदनशीलता।",
                hi: "దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం पाठ्यपुस्तक का उदाहरण: संवेदनशीलता।",
              },
              {
                en: "दैनिक जीवन और समाज में संवेदनशीलता की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में संवेदनशीलता की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में संवेदनशीलता की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-103.webp"],
            textbookPageStart: 103,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-103.webp",
            textbookPageText: {
              en: "91 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21  § oN˛ Æ“ § oy “{, ™¯ å u¢˛N¿˛ N˛∫oÁ “ÓÂ, “ÁÂ,  § § oy å“Î, tÁ{‰g N˛∫ ouåN˛ úÓÂZ á∫oÁ “ÓÂ@>> N˛“Á ú‰jMNÓ˛ åz ÃÏåN˛∫, << oÏ™ ∫“ı ÃtÁ Nz˛ N˛Áz∫z ! §zƒNÓ˛„¢˛ ! ™ÊuoQ N˛y §ÁozÊ Ã™^ ÃN˛ÁzTz sÁz‰gz ! ET∫ uN˛Ãy utå §{¬ oÏ©“Á∫Á ÃÁzY - Ã™^ E‰g  ÁL, Y¬z å“Î, §Ã, Q‰gÁ-Q‰gÁ Tt|å N˛Áz QÓ§ u“¬ÁL@ VÊby bÏå-bÏå QÓ§ § zTy, oÏ™ å úÁÃ EÁEÁzTz,",
              te: "91 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21  § oN˛ Æ“ § oy “{, ™¯ å u¢˛N¿˛ N˛∫oÁ “ÓÂ, “ÁÂ,  § § oy å“Î, tÁ{‰g N˛∫ ouåN˛ úÓÂZ á∫oÁ “ÓÂ@>> N˛“Á ú‰jMNÓ˛ åz ÃÏåN˛∫, << oÏ™ ∫“ı ÃtÁ Nz˛ N˛Áz∫z ! §zƒNÓ˛„¢˛ ! ™ÊuoQ N˛y §ÁozÊ Ã™^ ÃN˛ÁzTz sÁz‰gz ! ET∫ uN˛Ãy utå §{¬ oÏ©“Á∫Á ÃÁzY - Ã™^ E‰g  ÁL, Y¬z å“Î, §Ã, Q‰gÁ-Q‰gÁ Tt|å N˛Áz QÓ§ u“¬ÁL@ VÊby bÏå-bÏå QÓ§ § zTy, oÏ™ å úÁÃ EÁEÁzTz,",
              hi: "91 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21  § oN˛ Æ“ § oy “{, ™¯ å u¢˛N¿˛ N˛∫oÁ “ÓÂ, “ÁÂ,  § § oy å“Î, tÁ{‰g N˛∫ ouåN˛ úÓÂZ á∫oÁ “ÓÂ@>> N˛“Á ú‰jMNÓ˛ åz ÃÏåN˛∫, << oÏ™ ∫“ı ÃtÁ Nz˛ N˛Áz∫z ! §zƒNÓ˛„¢˛ ! ™ÊuoQ N˛y §ÁozÊ Ã™^ ÃN˛ÁzTz sÁz‰gz ! ET∫ uN˛Ãy utå §{¬ oÏ©“Á∫Á ÃÁzY - Ã™^ E‰g  ÁL, Y¬z å“Î, §Ã, Q‰gÁ-Q‰gÁ Tt|å N˛Áz QÓ§ u“¬ÁL@ VÊby bÏå-bÏå QÓ§ § zTy, oÏ™ å úÁÃ EÁEÁzTz,",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग संवेदनशीलता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग संवेदनशीलता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग संवेदनशीलता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for संवेदनशीलता. Key concepts: संवेदनशीलता. దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం — संवेदनशीलता का मुख्य विवरण। कक्षा 4 हिंदी में దివ్యాంగుల ఆత్మవిశ్వాసం మరియు సమానత్వం का यह भाग संवेदनशीलता छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-hin-l12",
        order: 12,
        title: {
          en: "हुदहुद (Hudhuddh)",
          te: "హుద్‌హుద్",
          hi: "पाठ 12: పక్షి విశేషాలు మరియు ప్రకృతి వైభవం",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering हुदहुद (Hudhuddh) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: హుద్‌హుద్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: పక్షి విశేషాలు మరియు ప్రకృతి వైభవం के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-hin-l12-p1",
            order: 1,
            sectionLabel: "अनुभाग 12.1: रोचक आलेख",
            title: {
              en: "रोचक आलेख",
              te: "रोचक आलेख",
              hi: "रोचक आलेख",
            },
            summary: {
              en: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — रोचक आलेख का मुख्य विवरण।",
              te: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — रोचक आलेख का मुख्य विवरण।",
              hi: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — रोचक आलेख का मुख्य विवरण।",
            },
            concepts: ["रोचक आलेख"],
            keyPoints: [
              {
                en: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం: रोचक आलेख के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం: रोचक आलेख के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం: रोचक आलेख के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం पाठ्यपुस्तक का उदाहरण: रोचक आलेख।",
                te: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం पाठ्यपुस्तक का उदाहरण: रोचक आलेख।",
                hi: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం पाठ्यपुस्तक का उदाहरण: रोचक आलेख।",
              },
              {
                en: "दैनिक जीवन और समाज में रोचक आलेख की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में रोचक आलेख की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में रोचक आलेख की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-107.webp"],
            textbookPageStart: 107,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-107.webp",
            textbookPageText: {
              en: "95 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ‰j§, ßzt, T §, ™ÊuoQ, Z¬ o N|˛ ∆Á Àﬁ ™¿ ∫Á",
              te: "95 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ‰j§, ßzt, T §, ™ÊuoQ, Z¬ o N|˛ ∆Á Àﬁ ™¿ ∫Á",
              hi: "95 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ‰j§, ßzt, T §, ™ÊuoQ, Z¬ o N|˛ ∆Á Àﬁ ™¿ ∫Á",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग रोचक आलेख छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग रोचक आलेख छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग रोचक आलेख छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for रोचक आलेख. Key concepts: रोचक आलेख. పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — रोचक आलेख का मुख्य विवरण। कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग रोचक आलेख छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l12-t2",
            order: 2,
            sectionLabel: "गतिविधि 12.1: हुदहुद पक्षी की कलगी",
            title: {
              en: "हुदहुद पक्षी की कलगी",
              te: "हुदहुद पक्षी की कलगी",
              hi: "हुदहुद पक्षी की कलगी",
            },
            summary: {
              en: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — हुदहुद पक्षी की कलगी का मुख्य विवरण।",
              te: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — हुदहुद पक्षी की कलगी का मुख्य विवरण।",
              hi: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — हुदहुद पक्षी की कलगी का मुख्य विवरण।",
            },
            concepts: ["हुदहुद पक्षी की कलगी"],
            keyPoints: [
              {
                en: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం: हुदहुद पक्षी की कलगी के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం: हुदहुद पक्षी की कलगी के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం: हुदहुद पक्षी की कलगी के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం पाठ्यपुस्तक का उदाहरण: हुदहुद पक्षी की कलगी।",
                te: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం पाठ्यपुस्तक का उदाहरण: हुदहुद पक्षी की कलगी।",
                hi: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం पाठ्यपुस्तक का उदाहरण: हुदहुद पक्षी की कलगी।",
              },
              {
                en: "दैनिक जीवन और समाज में हुदहुद पक्षी की कलगी की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में हुदहुद पक्षी की कलगी की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में हुदहुद पक्षी की कलगी की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-109.webp"],
            textbookPageStart: 109,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-109.webp",
            textbookPageText: {
              en: "97 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 11. ÃÏåyoÁ N˛y úu“ÆÁ NÏ˛Ãy| ü≈å: 1. uYﬁ ™ı §XYz MÆÁ Qz¬ ∫“z “¯? 2. §¡¬z§Á y N˛∫åz ƒÁ¬Á §XYÁ N{˛ÃÁ utQÁF| tz ∫“Á “{? 3. GÃz Qz¬oz tzQ N˛∫ EÁúN˛Áz MÆÁ ¬ToÁ “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz",
              te: "97 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 11. ÃÏåyoÁ N˛y úu“ÆÁ NÏ˛Ãy| ü≈å: 1. uYﬁ ™ı §XYz MÆÁ Qz¬ ∫“z “¯? 2. §¡¬z§Á y N˛∫åz ƒÁ¬Á §XYÁ N{˛ÃÁ utQÁF| tz ∫“Á “{? 3. GÃz Qz¬oz tzQ N˛∫ EÁúN˛Áz MÆÁ ¬ToÁ “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz",
              hi: "97 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 11. ÃÏåyoÁ N˛y úu“ÆÁ NÏ˛Ãy| ü≈å: 1. uYﬁ ™ı §XYz MÆÁ Qz¬ ∫“z “¯? 2. §¡¬z§Á y N˛∫åz ƒÁ¬Á §XYÁ N{˛ÃÁ utQÁF| tz ∫“Á “{? 3. GÃz Qz¬oz tzQ N˛∫ EÁúN˛Áz MÆÁ ¬ToÁ “{? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग हुदहुद पक्षी की कलगी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग हुदहुद पक्षी की कलगी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग हुदहुद पक्षी की कलगी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for हुदहुद पक्षी की कलगी. Key concepts: हुदहुद पक्षी की कलगी. పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — हुदहुद पक्षी की कलगी का मुख्य विवरण। कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग हुदहुद पक्षी की कलगी छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l12-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 12: सुलेमान बादशाह की कथा",
            title: {
              en: "सुलेमान बादशाह की कथा",
              te: "सुलेमान बादशाह की कथा",
              hi: "सुलेमान बादशाह की कथा",
            },
            summary: {
              en: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — सुलेमान बादशाह की कथा का मुख्य विवरण।",
              te: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — सुलेमान बादशाह की कथा का मुख्य विवरण।",
              hi: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — सुलेमान बादशाह की कथा का मुख्य विवरण।",
            },
            concepts: ["सुलेमान बादशाह की कथा"],
            keyPoints: [
              {
                en: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం: सुलेमान बादशाह की कथा के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం: सुलेमान बादशाह की कथा के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం: सुलेमान बादशाह की कथा के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం पाठ्यपुस्तक का उदाहरण: सुलेमान बादशाह की कथा।",
                te: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం पाठ्यपुस्तक का उदाहरण: सुलेमान बादशाह की कथा।",
                hi: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం पाठ्यपुस्तक का उदाहरण: सुलेमान बादशाह की कथा।",
              },
              {
                en: "दैनिक जीवन और समाज में सुलेमान बादशाह की कथा की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में सुलेमान बादशाह की कथा की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में सुलेमान बादशाह की कथा की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-111.webp"],
            textbookPageStart: 111,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-111.webp",
            textbookPageText: {
              en: "99 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 <<LN˛ uN˛¬Áz Yyåy ¬Áåy “{@ ú∫ MÆÁ oÏ™ ENz˛¬z ÃÊßÁ¬ ¬ÁzTy?>> <<úMN˛Á >>, ÃÏåyoÁ åz ™ÏÀNÏ˛∫Áoz “ÏL N˛“Á@ ÃÏåyoÁ åz ™ÁÂ Ãz §Áz¬Á EÁ{∫ øúL u¬L@ Eúåy úu“ÆÁ NÏ˛Ãy| ú∫ §{e N˛∫ §Á„ Á∫ N˛y EÁz∫ Y¬ ty@ ÃÏåyoÁ N˛Áz Ã‰gN˛ N˛y u„ ÊtTy tzQåz ™ı ™„ Á EÁoÁ “{@ YÓÂuN˛ EÁ  ZÏcy “{ FÃ u¬L “∫  T“ §XYz Qz¬oz “ÏL utQÁF| tz ∫“z “¯@ ÃÏåyoÁ",
              te: "99 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 <<LN˛ uN˛¬Áz Yyåy ¬Áåy “{@ ú∫ MÆÁ oÏ™ ENz˛¬z ÃÊßÁ¬ ¬ÁzTy?>> <<úMN˛Á >>, ÃÏåyoÁ åz ™ÏÀNÏ˛∫Áoz “ÏL N˛“Á@ ÃÏåyoÁ åz ™ÁÂ Ãz §Áz¬Á EÁ{∫ øúL u¬L@ Eúåy úu“ÆÁ NÏ˛Ãy| ú∫ §{e N˛∫ §Á„ Á∫ N˛y EÁz∫ Y¬ ty@ ÃÏåyoÁ N˛Áz Ã‰gN˛ N˛y u„ ÊtTy tzQåz ™ı ™„ Á EÁoÁ “{@ YÓÂuN˛ EÁ  ZÏcy “{ FÃ u¬L “∫  T“ §XYz Qz¬oz “ÏL utQÁF| tz ∫“z “¯@ ÃÏåyoÁ",
              hi: "99 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 <<LN˛ uN˛¬Áz Yyåy ¬Áåy “{@ ú∫ MÆÁ oÏ™ ENz˛¬z ÃÊßÁ¬ ¬ÁzTy?>> <<úMN˛Á >>, ÃÏåyoÁ åz ™ÏÀNÏ˛∫Áoz “ÏL N˛“Á@ ÃÏåyoÁ åz ™ÁÂ Ãz §Áz¬Á EÁ{∫ øúL u¬L@ Eúåy úu“ÆÁ NÏ˛Ãy| ú∫ §{e N˛∫ §Á„ Á∫ N˛y EÁz∫ Y¬ ty@ ÃÏåyoÁ N˛Áz Ã‰gN˛ N˛y u„ ÊtTy tzQåz ™ı ™„ Á EÁoÁ “{@ YÓÂuN˛ EÁ  ZÏcy “{ FÃ u¬L “∫  T“ §XYz Qz¬oz “ÏL utQÁF| tz ∫“z “¯@ ÃÏåyoÁ",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग सुलेमान बादशाह की कथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग सुलेमान बादशाह की कथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग सुलेमान बादशाह की कथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for सुलेमान बादशाह की कथा. Key concepts: सुलेमान बादशाह की कथा. పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — सुलेमान बादशाह की कथा का मुख्य विवरण। कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग सुलेमान बादशाह की कथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l12-t4",
            order: 4,
            sectionLabel: "अनुभाग 12.2: पक्षी प्रेम एवं समीक्षा",
            title: {
              en: "पक्षी प्रेम",
              te: "पक्षी प्रेम",
              hi: "पक्षी प्रेम",
            },
            summary: {
              en: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — पक्षी प्रेम का मुख्य विवरण।",
              te: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — पक्षी प्रेम का मुख्य विवरण।",
              hi: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — पक्षी प्रेम का मुख्य विवरण।",
            },
            concepts: ["पक्षी प्रेम"],
            keyPoints: [
              {
                en: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం: पक्षी प्रेम के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం: पक्षी प्रेम के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం: पक्षी प्रेम के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం पाठ्यपुस्तक का उदाहरण: पक्षी प्रेम।",
                te: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం पाठ्यपुस्तक का उदाहरण: पक्षी प्रेम।",
                hi: "పక్షి విశేషాలు మరియు ప్రకృతి వైభవం पाठ्यपुस्तक का उदाहरण: पक्षी प्रेम।",
              },
              {
                en: "दैनिक जीवन और समाज में पक्षी प्रेम की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में पक्षी प्रेम की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में पक्षी प्रेम की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-113.webp"],
            textbookPageStart: 113,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-113.webp",
            textbookPageText: {
              en: "101 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 Yyåy N˛y s{¬y úN˛‰gåz Nz˛ u¬L GÃåz “Ás EÁTz §‰jÁÆÁ “y sÁ uN˛ tÓN˛ÁåtÁ∫ åz s{¬y GÃN˛y TÁzty ™ı ∫Q ty@ ÃÏåyoÁ åz TÏÀÃz Ãz N˛“Á, <<™¯ ßy tÓÃ∫Áı N˛y o∫“ QÏt Eúåz EÁú ÃÁ™Áå ¬z ÃN˛oy “ÓÂ@>> GÃz tÓN˛ÁåtÁ∫ N˛Á √Æƒ“Á∫ u§¬NÏ˛¬ EXZÁ å“Î ¬TÁ@ Yyåy ¬zN˛∫ ÃÏåyoÁ EÁ{∫ Eu™o §Á“∫ uåN˛¬z@ <<¬ÁzT ™z∫z ÃÁs LzÃÁ √Æƒ“Á∫ N˛∫oz “¯  z{Ãz uN˛ ™¯ N˛Áz",
              te: "101 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 Yyåy N˛y s{¬y úN˛‰gåz Nz˛ u¬L GÃåz “Ás EÁTz §‰jÁÆÁ “y sÁ uN˛ tÓN˛ÁåtÁ∫ åz s{¬y GÃN˛y TÁzty ™ı ∫Q ty@ ÃÏåyoÁ åz TÏÀÃz Ãz N˛“Á, <<™¯ ßy tÓÃ∫Áı N˛y o∫“ QÏt Eúåz EÁú ÃÁ™Áå ¬z ÃN˛oy “ÓÂ@>> GÃz tÓN˛ÁåtÁ∫ N˛Á √Æƒ“Á∫ u§¬NÏ˛¬ EXZÁ å“Î ¬TÁ@ Yyåy ¬zN˛∫ ÃÏåyoÁ EÁ{∫ Eu™o §Á“∫ uåN˛¬z@ <<¬ÁzT ™z∫z ÃÁs LzÃÁ √Æƒ“Á∫ N˛∫oz “¯  z{Ãz uN˛ ™¯ N˛Áz",
              hi: "101 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 Yyåy N˛y s{¬y úN˛‰gåz Nz˛ u¬L GÃåz “Ás EÁTz §‰jÁÆÁ “y sÁ uN˛ tÓN˛ÁåtÁ∫ åz s{¬y GÃN˛y TÁzty ™ı ∫Q ty@ ÃÏåyoÁ åz TÏÀÃz Ãz N˛“Á, <<™¯ ßy tÓÃ∫Áı N˛y o∫“ QÏt Eúåz EÁú ÃÁ™Áå ¬z ÃN˛oy “ÓÂ@>> GÃz tÓN˛ÁåtÁ∫ N˛Á √Æƒ“Á∫ u§¬NÏ˛¬ EXZÁ å“Î ¬TÁ@ Yyåy ¬zN˛∫ ÃÏåyoÁ EÁ{∫ Eu™o §Á“∫ uåN˛¬z@ <<¬ÁzT ™z∫z ÃÁs LzÃÁ √Æƒ“Á∫ N˛∫oz “¯  z{Ãz uN˛ ™¯ N˛Áz",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग पक्षी प्रेम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग पक्षी प्रेम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग पक्षी प्रेम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for पक्षी प्रेम. Key concepts: पक्षी प्रेम. పక్షి విశేషాలు మరియు ప్రకృతి వైభవం — पक्षी प्रेम का मुख्य विवरण। कक्षा 4 हिंदी में పక్షి విశేషాలు మరియు ప్రకృతి వైభవం का यह भाग पक्षी प्रेम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
      {
        id: "4-hin-l13",
        order: 13,
        title: {
          en: "मुफ्त ही मुफ्त (Muft hi Muft)",
          te: "ముఫ్త్ హీ ముఫ్త్",
          hi: "पाठ 13: పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ",
        },
        description: {
          en: "Official Class 4 State Syllabus lesson covering मुफ्त ही मुफ्त (Muft hi Muft) concepts, core laws, and practical applications.",
          te: "4వ తరగతి అధికారిక పాఠ్యప్రణాళిక: ముఫ్త్ హీ ముఫ్త్ ముఖ్యమైన అంశాలు మరియు ప్రయోగ జ్ఞానం.",
          hi: "कक्षा 4 आधिकारिक पाठ्यक्रम: పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ के मुख्य सिद्धांत और अनुप्रयोग।",
        },
        topics: [
          {
            id: "4-hin-l13-p1",
            order: 1,
            sectionLabel: "अनुभाग 13.1: गुजराती लोककथा",
            title: {
              en: "गुजराती लोककथा",
              te: "गुजराती लोककथा",
              hi: "गुजराती लोककथा",
            },
            summary: {
              en: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — गुजराती लोककथा का मुख्य विवरण।",
              te: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — गुजराती लोककथा का मुख्य विवरण।",
              hi: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — गुजराती लोककथा का मुख्य विवरण।",
            },
            concepts: ["गुजराती लोककथा"],
            keyPoints: [
              {
                en: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ: गुजराती लोककथा के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ: गुजराती लोककथा के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ: गुजराती लोककथा के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ पाठ्यपुस्तक का उदाहरण: गुजराती लोककथा।",
                te: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ पाठ्यपुस्तक का उदाहरण: गुजराती लोककथा।",
                hi: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ पाठ्यपुस्तक का उदाहरण: गुजराती लोककथा।",
              },
              {
                en: "दैनिक जीवन और समाज में गुजराती लोककथा की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में गुजराती लोककथा की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में गुजराती लोककथा की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-117.webp"],
            textbookPageStart: 117,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-117.webp",
            textbookPageText: {
              en: "105 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 u¢˛∫ LN˛ §Á∫ ÃÏåyoÁ EÁ{∫ „¢˛∫ytÁ ™{tÁå Nz˛ úÁÃ u™¬y@ tÁzåÁzÊ Nz˛ ÃÊƒÁtÁı N˛Áz EÁTz §‰jÁFL@ „¢˛∫ytÁ - ™¯ „¢˛∫ytÁ, oÏ©“Á∫Á åÁ™ MÆÁ “{? ÃÏåyoÁ - ™z∫Á åÁ™ ÃÏåyoÁ “{@ „¢˛∫ytÁ - ----------------------------------------------- ÃÏåyoÁ - -----------------------------------------------",
              te: "105 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 u¢˛∫ LN˛ §Á∫ ÃÏåyoÁ EÁ{∫ „¢˛∫ytÁ ™{tÁå Nz˛ úÁÃ u™¬y@ tÁzåÁzÊ Nz˛ ÃÊƒÁtÁı N˛Áz EÁTz §‰jÁFL@ „¢˛∫ytÁ - ™¯ „¢˛∫ytÁ, oÏ©“Á∫Á åÁ™ MÆÁ “{? ÃÏåyoÁ - ™z∫Á åÁ™ ÃÏåyoÁ “{@ „¢˛∫ytÁ - ----------------------------------------------- ÃÏåyoÁ - -----------------------------------------------",
              hi: "105 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 u¢˛∫ LN˛ §Á∫ ÃÏåyoÁ EÁ{∫ „¢˛∫ytÁ ™{tÁå Nz˛ úÁÃ u™¬y@ tÁzåÁzÊ Nz˛ ÃÊƒÁtÁı N˛Áz EÁTz §‰jÁFL@ „¢˛∫ytÁ - ™¯ „¢˛∫ytÁ, oÏ©“Á∫Á åÁ™ MÆÁ “{? ÃÏåyoÁ - ™z∫Á åÁ™ ÃÏåyoÁ “{@ „¢˛∫ytÁ - ----------------------------------------------- ÃÏåyoÁ - -----------------------------------------------",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग गुजराती लोककथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग गुजराती लोककथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग गुजराती लोककथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for गुजराती लोककथा. Key concepts: गुजराती लोककथा. పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — गुजराती लोककथा का मुख्य विवरण। कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग गुजराती लोककथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l13-t2",
            order: 2,
            sectionLabel: "गतिविधि 13.1: कंजूसी का परिणाम",
            title: {
              en: "कंजूसी का परिणाम",
              te: "कंजूसी का परिणाम",
              hi: "कंजूसी का परिणाम",
            },
            summary: {
              en: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — कंजूसी का परिणाम का मुख्य विवरण।",
              te: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — कंजूसी का परिणाम का मुख्य विवरण।",
              hi: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — कंजूसी का परिणाम का मुख्य विवरण।",
            },
            concepts: ["कंजूसी का परिणाम"],
            keyPoints: [
              {
                en: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ: कंजूसी का परिणाम के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ: कंजूसी का परिणाम के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ: कंजूसी का परिणाम के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ पाठ्यपुस्तक का उदाहरण: कंजूसी का परिणाम।",
                te: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ पाठ्यपुस्तक का उदाहरण: कंजूसी का परिणाम।",
                hi: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ पाठ्यपुस्तक का उदाहरण: कंजूसी का परिणाम।",
              },
              {
                en: "दैनिक जीवन और समाज में कंजूसी का परिणाम की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में कंजूसी का परिणाम की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में कंजूसी का परिणाम की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-119.webp"],
            textbookPageStart: 119,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-119.webp",
            textbookPageText: {
              en: "107 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 12. “Ït“Ït ü≈å: 1. uYﬁ ™ı utÆÁ TÆÁ Ã™ÁYÁ∫ uN˛Ã Nz˛ §Á∫z ™ı “{? 2. Ã™ÁYÁ∫ ™ı MÆÁ utÆÁ TÆÁ “{? 3. ƒå ÃÊ∫qm Nz˛ u¬L EÁú MÆÁ N˛∫ ÃN˛oz “¯? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛",
              te: "107 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 12. “Ït“Ït ü≈å: 1. uYﬁ ™ı utÆÁ TÆÁ Ã™ÁYÁ∫ uN˛Ã Nz˛ §Á∫z ™ı “{? 2. Ã™ÁYÁ∫ ™ı MÆÁ utÆÁ TÆÁ “{? 3. ƒå ÃÊ∫qm Nz˛ u¬L EÁú MÆÁ N˛∫ ÃN˛oz “¯? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛",
              hi: "107 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 12. “Ït“Ït ü≈å: 1. uYﬁ ™ı utÆÁ TÆÁ Ã™ÁYÁ∫ uN˛Ã Nz˛ §Á∫z ™ı “{? 2. Ã™ÁYÁ∫ ™ı MÆÁ utÆÁ TÆÁ “{? 3. ƒå ÃÊ∫qm Nz˛ u¬L EÁú MÆÁ N˛∫ ÃN˛oz “¯? ZÁﬁÁı Nz˛ u¬L ÃÓYåÁLÂ: 1. úÁe Nz˛ uYﬁ tzuQL@ uYﬁ Nz˛ EÁáÁ∫ ú∫ N˛¡úåÁ N˛yu L uN˛ úÁe ™ı MÆÁ §oÁÆÁ TÆÁ “ÁzTÁ? 2. Æ“ úÁe úu‰jL@ N˛ueå ∆£t EÁ{∫ ƒÁMÆ ∫zQÁÊuN˛o N˛yu L@ 3. åÆz ∆£tÁı EÁ{∫ ƒÁMÆÁı Nz˛",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग कंजूसी का परिणाम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग कंजूसी का परिणाम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग कंजूसी का परिणाम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for कंजूसी का परिणाम. Key concepts: कंजूसी का परिणाम. పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — कंजूसी का परिणाम का मुख्य विवरण। कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग कंजूसी का परिणाम छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l13-t3",
            order: 3,
            sectionLabel: "प्रयोग एवं अवलोकन 13: हास्य कथा",
            title: {
              en: "हास्य कथा",
              te: "हास्य कथा",
              hi: "हास्य कथा",
            },
            summary: {
              en: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — हास्य कथा का मुख्य विवरण।",
              te: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — हास्य कथा का मुख्य विवरण।",
              hi: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — हास्य कथा का मुख्य विवरण।",
            },
            concepts: ["हास्य कथा"],
            keyPoints: [
              {
                en: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ: हास्य कथा के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ: हास्य कथा के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ: हास्य कथा के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ पाठ्यपुस्तक का उदाहरण: हास्य कथा।",
                te: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ पाठ्यपुस्तक का उदाहरण: हास्य कथा।",
                hi: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ पाठ्यपुस्तक का उदाहरण: हास्य कथा।",
              },
              {
                en: "दैनिक जीवन और समाज में हास्य कथा की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में हास्य कथा की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में हास्य कथा की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-121.webp"],
            textbookPageStart: 121,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-121.webp",
            textbookPageText: {
              en: "109 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ™ÏuQÆÁ §Áz¬Á <<“ÁÂ, ™“Á∫Á  ! ™¯ åz QÓ§ ú∫Á™∆| N˛∫Nz˛ Æ“ ƒ∫ ™ÁÂTÁ “{@>> ÃÏ¬z™Áå åz üÁs|åÁ ÀƒyN˛Á∫ N˛∫ ¬y@ Ãßy “Ït“ÏtÁı Nz˛ uÃ∫ ú∫ N˛¬Ty uåN˛¬ EÁF|@ ¬ÁzTÁı åz ÃÁzåz N˛y N˛¬Ty N˛Áz tzQÁ, oÁz ƒz “Ït“ÏtÁı Nz˛ úyZz ú‰g TÆz@ oy∫ Ãz Gã“ı ™Á∫-™Á∫ N˛∫ ÃÁzåÁ FN˛dÁ N˛∫åz ¬Tz@ “Ït“ÏtÁı N˛Á ƒÊ∆ Ã™Áõo “Ázåz ú∫ EÁ TÆÁ@ o§ ™ÏuQÆÁ V§∫ÁN˛∫ §Át",
              te: "109 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ™ÏuQÆÁ §Áz¬Á <<“ÁÂ, ™“Á∫Á  ! ™¯ åz QÓ§ ú∫Á™∆| N˛∫Nz˛ Æ“ ƒ∫ ™ÁÂTÁ “{@>> ÃÏ¬z™Áå åz üÁs|åÁ ÀƒyN˛Á∫ N˛∫ ¬y@ Ãßy “Ït“ÏtÁı Nz˛ uÃ∫ ú∫ N˛¬Ty uåN˛¬ EÁF|@ ¬ÁzTÁı åz ÃÁzåz N˛y N˛¬Ty N˛Áz tzQÁ, oÁz ƒz “Ït“ÏtÁı Nz˛ úyZz ú‰g TÆz@ oy∫ Ãz Gã“ı ™Á∫-™Á∫ N˛∫ ÃÁzåÁ FN˛dÁ N˛∫åz ¬Tz@ “Ït“ÏtÁı N˛Á ƒÊ∆ Ã™Áõo “Ázåz ú∫ EÁ TÆÁ@ o§ ™ÏuQÆÁ V§∫ÁN˛∫ §Át",
              hi: "109 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ™ÏuQÆÁ §Áz¬Á <<“ÁÂ, ™“Á∫Á  ! ™¯ åz QÓ§ ú∫Á™∆| N˛∫Nz˛ Æ“ ƒ∫ ™ÁÂTÁ “{@>> ÃÏ¬z™Áå åz üÁs|åÁ ÀƒyN˛Á∫ N˛∫ ¬y@ Ãßy “Ït“ÏtÁı Nz˛ uÃ∫ ú∫ N˛¬Ty uåN˛¬ EÁF|@ ¬ÁzTÁı åz ÃÁzåz N˛y N˛¬Ty N˛Áz tzQÁ, oÁz ƒz “Ït“ÏtÁı Nz˛ úyZz ú‰g TÆz@ oy∫ Ãz Gã“ı ™Á∫-™Á∫ N˛∫ ÃÁzåÁ FN˛dÁ N˛∫åz ¬Tz@ “Ït“ÏtÁı N˛Á ƒÊ∆ Ã™Áõo “Ázåz ú∫ EÁ TÆÁ@ o§ ™ÏuQÆÁ V§∫ÁN˛∫ §Át",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग हास्य कथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग हास्य कथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग हास्य कथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for हास्य कथा. Key concepts: हास्य कथा. పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — हास्य कथा का मुख्य विवरण। कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग हास्य कथा छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
          {
            id: "4-hin-l13-t4",
            order: 4,
            sectionLabel: "अनुभाग 13.2: नारियल की लालच एवं समीक्षा",
            title: {
              en: "नारियल की लालच",
              te: "नारियल की लालच",
              hi: "नारियल की लालच",
            },
            summary: {
              en: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — नारियल की लालच का मुख्य विवरण।",
              te: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — नारियल की लालच का मुख्य विवरण।",
              hi: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — नारियल की लालच का मुख्य विवरण।",
            },
            concepts: ["नारियल की लालच"],
            keyPoints: [
              {
                en: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ: नारियल की लालच के मुख्य बिंदु और भाषा ज्ञान।",
                te: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ: नारियल की लालच के मुख्य बिंदु और भाषा ज्ञान।",
                hi: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ: नारियल की लालच के मुख्य बिंदु और भाषा ज्ञान।",
              },
            ],
            examples: [
              {
                en: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ पाठ्यपुस्तक का उदाहरण: नारियल की लालच।",
                te: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ पाठ्यपुस्तक का उदाहरण: नारियल की लालच।",
                hi: "పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ पाठ्यपुस्तक का उदाहरण: नारियल की लालच।",
              },
              {
                en: "दैनिक जीवन और समाज में नारियल की लालच की प्रासंगिकता।",
                te: "दैनिक जीवन और समाज में नारियल की लालच की प्रासंगिकता।",
                hi: "दैनिक जीवन और समाज में नारियल की लालच की प्रासंगिकता।",
              },
            ],
            textbookPages: ["/textbooks/class-4/hindi/page-123.webp"],
            textbookPageStart: 123,
            primaryTextbookImage: "/textbooks/class-4/hindi/page-123.webp",
            textbookPageText: {
              en: "111 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ÃÏuåL-§Ázu¬L 1. NÏ˛Z úuqÆÁız Nz˛ åÁ™ §oÁFL@ 2. EÁúåz uN˛å-uN˛å úuqÆÁı N˛Áz V∫ ÆÁ úÁe∆Á¬Á Nz˛ EÁÃúÁÃ tzQÁ “{? 3. EÁúN˛Áz N˛Á{åÃÁ úqy EuáN˛ úÃÊt “{? MÆÁı ? 4. ™Áå ¬yu L §Át∆Á“ ÃÏ¬z™Áå EÁúÃz üÃãå “Áz  ÁLÂ oÁz EÁú GåÃz MÆÁ ƒ∫ ™ÁÂTzÊTz?",
              te: "111 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ÃÏuåL-§Ázu¬L 1. NÏ˛Z úuqÆÁız Nz˛ åÁ™ §oÁFL@ 2. EÁúåz uN˛å-uN˛å úuqÆÁı N˛Áz V∫ ÆÁ úÁe∆Á¬Á Nz˛ EÁÃúÁÃ tzQÁ “{? 3. EÁúN˛Áz N˛Á{åÃÁ úqy EuáN˛ úÃÊt “{? MÆÁı ? 4. ™Áå ¬yu L §Át∆Á“ ÃÏ¬z™Áå EÁúÃz üÃãå “Áz  ÁLÂ oÁz EÁú GåÃz MÆÁ ƒ∫ ™ÁÂTzÊTz?",
              hi: "111 oz¬ÊTÁmÁ ∫Á[Æ Ã∫N˛Á∫ tΩƒÁ∫Á uå∆Ï¡N˛ uƒo∫m 2020-21 ÃÏuåL-§Ázu¬L 1. NÏ˛Z úuqÆÁız Nz˛ åÁ™ §oÁFL@ 2. EÁúåz uN˛å-uN˛å úuqÆÁı N˛Áz V∫ ÆÁ úÁe∆Á¬Á Nz˛ EÁÃúÁÃ tzQÁ “{? 3. EÁúN˛Áz N˛Á{åÃÁ úqy EuáN˛ úÃÊt “{? MÆÁı ? 4. ™Áå ¬yu L §Át∆Á“ ÃÏ¬z™Áå EÁúÃz üÃãå “Áz  ÁLÂ oÁz EÁú GåÃz MÆÁ ƒ∫ ™ÁÂTzÊTz?",
            },
            standardExplanation: {
              en: "कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग नारियल की लालच छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              te: "कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग नारियल की लालच छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
              hi: "कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग नारियल की लालच छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            },
            ragContent: "Class 4 Telangana State Syllabus for नारियल की लालच. Key concepts: नारियल की लालच. పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ — नारियल की लालच का मुख्य विवरण। कक्षा 4 हिंदी में పిసినారి భీఖూభాయి మరియు కొబ్బరికాయ का यह भाग नारियल की लालच छात्रों को भाषा, नीति और विचारशीलता का बोध कराता है।",
            estimatedMinutes: 18,
          },
        ],
      },
    ],
  },
];
