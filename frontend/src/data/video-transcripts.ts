import type { TeachingLanguage } from "@/types";

/**
 * Scene-timed narration for pre-rendered explanation videos.
 *
 * `start`/`end` are seconds in the video file, measured from its scene cuts. The tutor
 * player speaks one cue per scene and holds the video on the scene's last frame until
 * the narration finishes, so audio and picture stay in step in every language even
 * though Telugu/Hindi narration runs longer than English.
 */
export interface VideoCue {
  start: number;
  end: number;
  /** On-screen scene title (used for the transcript list). */
  title: Record<TeachingLanguage, string>;
  text: Record<TeachingLanguage, string>;
}

export interface VideoTranscript {
  /** Region of the frame (percent of width/height) where the video has a placeholder
   *  "teacher avatar" box. The player paints the live animated tutor over it. */
  avatarSlot?: { left: number; top: number; width: number; height: number };
  cues: VideoCue[];
}

export const VIDEO_TRANSCRIPTS: Record<string, VideoTranscript> = {
  // public/generated-videos/fractions-class5-en.mp4 (76 s). Scene cuts detected at
  // 0, 6.73, 20.73, 38.73, 53.73, 65.73 s.
  "5-math-l13-p1": {
    avatarSlot: { left: 72.4, top: 14.8, width: 25.6, height: 80.6 },
    cues: [
      {
        start: 0,
        end: 6.73,
        title: { en: "Fractions", hi: "भिन्न", te: "భిన్నాలు" },
        text: {
          en: "Hello! Today we are going to learn about fractions. Let's begin!",
          hi: "नमस्ते! आज हम भिन्न के बारे में सीखेंगे। चलो शुरू करते हैं!",
          te: "నమస్తే! ఈ రోజు మనం భిన్నాల గురించి నేర్చుకుందాం. మొదలుపెడదాం!",
        },
      },
      {
        start: 6.73,
        end: 20.73,
        title: { en: "What is a fraction?", hi: "भिन्न क्या है?", te: "భిన్నం అంటే ఏమిటి?" },
        text: {
          en: "A fraction is a part of a whole. Look at this pizza. It is cut into 4 equal parts. One part is one out of four, and we write it as one by four.",
          hi: "भिन्न किसी पूरी चीज़ का एक हिस्सा होता है। इस पिज़्ज़ा को देखो। इसे 4 बराबर हिस्सों में काटा गया है। एक हिस्सा, चार में से एक है, जिसे हम एक बटा चार लिखते हैं।",
          te: "భిన్నం అంటే ఒక పూర్తి వస్తువులోని ఒక భాగం. ఈ పిజ్జాను చూడండి. దీన్ని 4 సమాన భాగాలుగా కోశారు. ఒక భాగం అంటే నాలుగింటిలో ఒకటి, దాన్ని నాలుగో వంతు అని రాస్తాం.",
        },
      },
      {
        start: 20.73,
        end: 38.73,
        title: { en: "Numerator & Denominator", hi: "अंश और हर", te: "లవం మరియు హారం" },
        text: {
          en: "Now we take 3 parts of the pizza. We write three by four. The top number, 3, is the numerator. It tells the parts we take. The bottom number, 4, is the denominator. It tells how many equal parts there are in all.",
          hi: "अब हमने पिज़्ज़ा के 3 हिस्से लिए। हम लिखते हैं तीन बटा चार। ऊपर वाली संख्या 3 अंश है, यह बताती है कि हमने कितने हिस्से लिए। नीचे वाली संख्या 4 हर है, यह बताती है कि कुल कितने बराबर हिस्से हैं।",
          te: "ఇప్పుడు పిజ్జాలో 3 భాగాలు తీసుకున్నాం. దాన్ని నాలుగింట మూడు అని రాస్తాం. పైన ఉన్న సంఖ్య 3 ని లవం అంటారు, మనం ఎన్ని భాగాలు తీసుకున్నామో అది చెబుతుంది. కింద ఉన్న సంఖ్య 4 ని హారం అంటారు, మొత్తం ఎన్ని సమాన భాగాలు ఉన్నాయో అది చెబుతుంది.",
        },
      },
      {
        start: 38.73,
        end: 53.73,
        title: { en: "Equivalent Fractions", hi: "तुल्य भिन्न", te: "సమాన భిన్నాలు" },
        text: {
          en: "Look at these three bars. Half of the first bar is coloured. Two out of four parts of the next bar, and four out of eight parts of the last bar. They cover the same amount! So one half, two fourths and four eighths are equivalent fractions.",
          hi: "इन तीन पट्टियों को देखो। पहली पट्टी का आधा हिस्सा रंगा है। दूसरी के चार में से दो हिस्से, और तीसरी के आठ में से चार हिस्से रंगे हैं। तीनों बराबर हैं! इसलिए आधा, दो बटा चार और चार बटा आठ तुल्य भिन्न हैं।",
          te: "ఈ మూడు పట్టీలను చూడండి. మొదటి పట్టీలో సగం రంగు వేశారు. రెండో పట్టీలో నాలుగింట రెండు, మూడో పట్టీలో ఎనిమిదింట నాలుగు భాగాలు రంగు వేశారు. మూడూ సమానంగా ఉన్నాయి! అందుకే సగం, నాలుగింట రెండు, ఎనిమిదింట నాలుగు సమాన భిన్నాలు.",
        },
      },
      {
        start: 53.73,
        end: 65.73,
        title: { en: "Quick Quiz!", hi: "छोटी प्रश्नोत्तरी!", te: "చిన్న క్విజ్!" },
        text: {
          en: "Quick quiz! What fraction of this pizza is shaded? Count the parts. Two parts out of five are shaded. That is two fifths!",
          hi: "छोटी प्रश्नोत्तरी! इस पिज़्ज़ा का कितना भाग रंगा है? हिस्से गिनो। पाँच में से दो हिस्से रंगे हैं। यह है दो बटा पाँच!",
          te: "చిన్న క్విజ్! ఈ పిజ్జాలో ఎంత భాగం రంగులో ఉంది? భాగాలు లెక్కపెట్టండి. ఐదింటిలో రెండు భాగాలు రంగులో ఉన్నాయి. అంటే ఐదింట రెండు!",
        },
      },
      {
        start: 65.73,
        end: 76,
        title: { en: "Recap", hi: "दोहराव", te: "పునశ్చరణ" },
        text: {
          en: "Let's remember. A fraction is a part of a whole. The numerator on top is the parts we take. Great job today!",
          hi: "चलो याद करें। भिन्न पूरी चीज़ का एक हिस्सा है। ऊपर का अंश बताता है कि हमने कितने हिस्से लिए। आज तुमने बहुत अच्छा किया!",
          te: "గుర్తుపెట్టుకుందాం. భిన్నం అంటే పూర్తి వస్తువులో ఒక భాగం. పైన ఉండే లవం మనం తీసుకున్న భాగాలను చెబుతుంది. ఈ రోజు చాలా బాగా నేర్చుకున్నారు!",
        },
      },
    ],
  },
};
