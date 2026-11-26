import { extractHindiPhrase } from "@/lib/concept-teacher-engine";
import { buildDynamicTopicScenes } from "@/lib/scene-teaching-engine";
import type { TeachingLanguage, VideoItem } from "@/types";
import type {
  ClassGrade,
  SyllabusLesson,
  SyllabusSubject,
  SyllabusTopic,
  SyncedLessonPlan,
  VideoAssetKind,
  VideoAssetMetadata,
  VideoSceneItem,
  VisualHotspot,
  VisualTheme,
} from "@/types/rag";

export interface PreGeneratedMediaEntry {
  videoId: string;
  mediaUrl: string;
  thumbnailUrl: string;
  captionsUrl?: string;
  assetKind: VideoAssetKind;
  durationSec: number;
  sourceInfo: string;
  licenseInfo: string;
}

/**
 * Registry of verified locally generated WebM educational video assets rendered
 * with EduSphere's GPU/Canvas pipeline in `public/generated-videos/`.
 */
export const PREGENERATED_VIDEO_REGISTRY: Record<string, PreGeneratedMediaEntry> = {
  "v-player-tour": {
    videoId: "v-player-tour",
    mediaUrl: "/media/player-tour.webm",
    thumbnailUrl: "/generated-videos/thumb-player-tour.png",
    captionsUrl: "/media/player-tour.en.vtt",
    assetKind: "generated-video",
    durationSec: 45,
    sourceInfo: "EduSphere Original Screen Tutorial (WebM VP8)",
    licenseInfo: "CC-BY-4.0 • EduSphere Educational Media",
  },
  "6-sci-l3-t1": {
    videoId: "vid-6-sci-water-cycle",
    mediaUrl: "/generated-videos/water-cycle.webm",
    thumbnailUrl: "/generated-videos/water-cycle.png",
    captionsUrl: "/generated-videos/water-cycle.vtt",
    assetKind: "generated-video",
    durationSec: 90,
    sourceInfo: "EduSphere CUDA/Canvas 6-Scene Video Pipeline (WebM VP8)",
    licenseInfo: "CC-BY-4.0 • Original Telangana SCERT Visual Explanation",
  },
  "10-phy-l2-t1": {
    videoId: "vid-10-phy-ohms-law",
    mediaUrl: "/generated-videos/ohms-law.webm",
    thumbnailUrl: "/generated-videos/ohms-law.png",
    captionsUrl: "/generated-videos/ohms-law.vtt",
    assetKind: "generated-video",
    durationSec: 90,
    sourceInfo: "EduSphere CUDA/Canvas Physics Simulation Video (WebM VP8)",
    licenseInfo: "CC-BY-4.0 • EduSphere Physics Visualization",
  },
  "10-phy-l1-t1": {
    videoId: "vid-10-phy-curved-mirrors",
    mediaUrl: "/generated-videos/curved-mirrors.webm",
    thumbnailUrl: "/generated-videos/curved-mirrors.png",
    captionsUrl: "/generated-videos/curved-mirrors.vtt",
    assetKind: "generated-video",
    durationSec: 90,
    sourceInfo: "EduSphere CUDA/Canvas Ray Optics Video (WebM VP8)",
    licenseInfo: "CC-BY-4.0 • EduSphere Physics Visualization",
  },
  "6-mat-l1-t1": {
    videoId: "vid-6-mat-area-perimeter",
    mediaUrl: "/generated-videos/rectangle-area.webm",
    thumbnailUrl: "/generated-videos/rectangle-area.png",
    captionsUrl: "/generated-videos/rectangle-area.vtt",
    assetKind: "generated-video",
    durationSec: 80,
    sourceInfo: "EduSphere Geometry Step Animation (WebM VP8)",
    licenseInfo: "CC-BY-4.0 • EduSphere Mathematics Media",
  },
  "v-solar": {
    videoId: "v-solar",
    mediaUrl: "/generated-videos/solar-system.webm",
    thumbnailUrl: "/generated-videos/solar-system.png",
    captionsUrl: "/generated-videos/solar-system.vtt",
    assetKind: "generated-video",
    durationSec: 90,
    sourceInfo: "EduSphere CUDA Astronomy Simulation (WebM VP8)",
    licenseInfo: "CC-BY-4.0 • EduSphere Space Media",
  },
  "v-plants": {
    videoId: "v-plants",
    mediaUrl: "/generated-videos/plant-growth.webm",
    thumbnailUrl: "/generated-videos/plant-growth.png",
    captionsUrl: "/generated-videos/plant-growth.vtt",
    assetKind: "generated-video",
    durationSec: 75,
    sourceInfo: "EduSphere Botanical Animation (WebM VP8)",
    licenseInfo: "CC-BY-4.0 • EduSphere Science Media",
  },
  // Class 5 Maths · Ch.13 Fractions · 13.1 "Fractions as Equal Parts of a Whole".
  // H.264 MP4 (1280x720, 76s). Video-only: narration comes from the tutor's TTS/transcript layer.
  "5-math-l13-p1": {
    videoId: "vid-5-math-fractions-pilot",
    mediaUrl: "/generated-videos/fractions-class5-en.mp4",
    thumbnailUrl: "/generated-videos/fractions-class5-en.png",
    assetKind: "generated-video",
    durationSec: 76,
    sourceInfo: "EduSphere Class 5 Fractions Pilot Lesson (MP4 H.264, English)",
    licenseInfo: "CC-BY-4.0 • EduSphere Mathematics Media",
  },
  "v-fractions": {
    videoId: "v-fractions",
    mediaUrl: "/generated-videos/fractions-visual.webm",
    thumbnailUrl: "/generated-videos/fractions-visual.png",
    captionsUrl: "/generated-videos/fractions-visual.vtt",
    assetKind: "generated-video",
    durationSec: 75,
    sourceInfo: "EduSphere Visual Math Animation (WebM VP8)",
    licenseInfo: "CC-BY-4.0 • EduSphere Math Media",
  },
};

function formatVttClock(sec: number): string {
  const whole = Math.max(0, Math.floor(sec));
  const hrs = Math.floor(whole / 3600);
  const mins = Math.floor((whole % 3600) / 60);
  const secs = whole % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.000`;
}

export function buildCaptionsVtt(scenes: VideoSceneItem[]): string {
  const cues = scenes.map((scene, idx) => {
    const start = formatVttClock(scene.startSec);
    const end = formatVttClock(scene.endSec);
    return `${idx + 1}\n${start} --> ${end}\n${scene.title}\n${scene.caption}`;
  });
  return `WEBVTT\n\n${cues.join("\n\n")}\n`;
}

export function buildVideoThumbnailSvgDataUri(title: string, badge: string, accentHex = "#4f46e5"): string {
  const safeTitle = title.replace(/[<>&"]/g, "").slice(0, 42);
  const safeBadge = badge.replace(/[<>&"]/g, "").slice(0, 28);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="${accentHex}"/></linearGradient></defs><rect width="640" height="360" rx="20" fill="url(#g)"/><circle cx="540" cy="80" r="64" fill="rgba(255,255,255,0.12)"/><rect x="36" y="42" width="180" height="28" rx="14" fill="rgba(255,255,255,0.18)"/><text x="50" y="60" font-family="sans-serif" font-size="13" font-weight="700" fill="#fff">${safeBadge}</text><text x="36" y="185" font-family="sans-serif" font-size="28" font-weight="800" fill="#fff">${safeTitle}</text><circle cx="540" cy="270" r="34" fill="#fff"/><polygon points="532,256 532,284 556,270" fill="${accentHex}"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function localizeTitleForAsset(
  subject: SyllabusSubject,
  topic: SyllabusTopic,
  lang: TeachingLanguage,
): string {
  if (lang === "te") return topic.title.te || topic.title.en;
  if (lang === "hi") {
    return extractHindiPhrase(topic.title.hi ?? topic.title.en, "हिन्दी दृश्य पाठ");
  }
  return topic.title.en;
}

/**
 * Generates or enriches a complete `VideoAssetMetadata` object (5–6 structured scenes,
 * synchronized timestamps, WebVTT subtitles, thumbnail, asset-type classification, and source info)
 * for any curriculum topic in its resolved instructional language.
 */
export function buildTopicVideoAsset(params: {
  subject: SyllabusSubject;
  lesson: SyllabusLesson;
  topic: SyllabusTopic;
  plan: SyncedLessonPlan;
  hotspots?: VisualHotspot[];
  classGrade: ClassGrade;
}): VideoAssetMetadata {
  const { subject, lesson, topic, plan, classGrade } = params;
  const lang = plan.teachingLanguage;
  const registry = PREGENERATED_VIDEO_REGISTRY[topic.id];
  const theme = plan.theme;
  const title = localizeTitleForAsset(subject, topic, lang);
  const chapterTitle =
    lang === "te"
      ? lesson.title.te
      : lang === "hi"
        ? extractHindiPhrase(lesson.title.hi ?? lesson.title.en, "हिन्दी अध्याय")
        : lesson.title.en;

  const hasRealMedia = Boolean(registry && lang === "en");
  const scenes = buildDynamicTopicScenes({
    subject,
    lesson,
    topic,
    theme,
    classGrade,
    lang,
    steps: plan.steps,
    hotspots: params.hotspots ?? plan.hotspots,
    realWorldExamples: plan.realWorldExamples,
    formulaSheet: plan.formulaSheet,
    realVideoUrl: hasRealMedia ? registry?.mediaUrl : undefined,
  });

  const durationSec = scenes[scenes.length - 1]?.endSec ?? 90;
  const defaultAssetKind: VideoAssetKind = hasRealMedia
    ? registry.assetKind
    : theme.startsWith("physics-")
      ? "canvas-simulation"
      : "interactive-animation";

  return {
    id: registry?.videoId ?? `vid-${topic.id}-${lang}`,
    subjectId: subject.id,
    classGrade,
    chapterId: lesson.id,
    chapterTitle,
    topicId: topic.id,
    language: lang,
    title,
    assetKind: defaultAssetKind,
    durationSec,
    scenes,
    captionsVtt: buildCaptionsVtt(scenes),
    thumbnailUrl: registry?.thumbnailUrl ?? buildVideoThumbnailSvgDataUri(title, `Class ${classGrade} • ${lang.toUpperCase()}`),
    mediaUrl: hasRealMedia ? registry?.mediaUrl : undefined,
    sourceInfo:
      hasRealMedia && registry
        ? registry.sourceInfo
        : `EduSphere Synchronized ${scenes.length}-Scene Visual Engine (${lang.toUpperCase()})`,
    licenseInfo:
      hasRealMedia && registry
        ? registry.licenseInfo
        : "CC-BY-4.0 • EduSphere Original Curriculum Animation",
    reviewStatus: "approved",
    version: 1,
    updatedAt: "2026-11-11T00:00:00.000Z",
  };
}

/**
 * Converts a Digital Library / Videos catalog `VideoItem` into a full `VideoAssetMetadata`
 * so every catalog item plays either its genuine WebM stream or a synchronized scene visual — never a dead player.
 */
export function buildCatalogVideoAsset(
  video: VideoItem,
  lang: TeachingLanguage,
): VideoAssetMetadata {
  const safeTranscript = video.transcript ?? {
    en: [video.description.en],
    te: [video.description.te],
  };
  const effectiveLang: TeachingLanguage = lang === "te" && safeTranscript.te ? "te" : "en";
  const transcriptLines =
    (effectiveLang === "te" ? safeTranscript.te : safeTranscript.en) ??
    safeTranscript.en ??
    [video.description.en];
  const objectives = video.objectives.map((o) => o[effectiveLang === "te" ? "te" : "en"]);

  const sceneDur = Math.max(12, Math.floor(video.durationSec / Math.max(1, transcriptLines.length)));
  const presetTheme: VisualTheme =
    video.category === "mathematics"
      ? "math-addition"
      : video.category === "science" || video.category === "nature"
        ? "science-photosynthesis"
        : video.category === "space"
          ? "social-globe-earth"
          : "story-english-peace";

  const scenes: VideoSceneItem[] = transcriptLines.map((line, i) => ({
    id: `${video.id}-sc-${i + 1}`,
    sceneNumber: i + 1,
    sceneType: i === 0 ? "intro" : i === transcriptLines.length - 1 ? "application" : "concept",
    conceptLabel: objectives[i] ?? video.title[effectiveLang === "te" ? "te" : "en"],
    title: `${effectiveLang === "te" ? "భాగం" : "Scene"} ${i + 1}`,
    explanation: line,
    narration: line,
    caption: line,
    realLifeExample: objectives[i % Math.max(1, objectives.length)] ?? video.description[effectiveLang === "te" ? "te" : "en"],
    keywords: [video.category],
    visualFocus: `scene-${i}`,
    startSec: i * sceneDur,
    endSec: (i + 1) * sceneDur,
    animationPreset: presetTheme,
  }));

  const reg = PREGENERATED_VIDEO_REGISTRY[video.id];
  const mediaUrl = video.media?.src ?? reg?.mediaUrl;

  return {
    id: video.id,
    subjectId: video.category,
    classGrade: video.bands.includes("7-9") ? 3 : 6,
    chapterId: video.category,
    chapterTitle: video.category,
    topicId: video.id,
    language: effectiveLang,
    title: video.title[effectiveLang === "te" ? "te" : "en"],
    assetKind: mediaUrl ? "generated-video" : "interactive-animation",
    durationSec: video.durationSec,
    scenes,
    captionsVtt: buildCaptionsVtt(scenes),
    thumbnailUrl: reg?.thumbnailUrl ?? buildVideoThumbnailSvgDataUri(video.title.en, video.creator),
    mediaUrl,
    sourceInfo: mediaUrl ? (reg?.sourceInfo ?? "EduSphere Verified Video Stream") : `EduSphere Synchronized Scene Player • ${video.creator}`,
    licenseInfo: reg?.licenseInfo ?? "CC-BY-4.0 • EduSphere Educational Media",
    reviewStatus: "approved",
    version: 1,
    updatedAt: video.addedOn,
  };
}
