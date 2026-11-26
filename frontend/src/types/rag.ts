import type { Localized, TeachingLanguage, ToneKey } from "./index";

export type { TeachingLanguage };

export type ClassGrade = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface RagStudentAccount {
  id: string;
  name: string;
  username: string;
  password: string;
  classGrade: ClassGrade;
  rollNumber?: string;
  initials: string;
  tone: ToneKey;
  createdAt: string;
  createdBy: string;
}

export interface SyllabusTopic {
  id: string;
  order: number;
  title: Localized;
  summary: Localized;
  concepts: string[];
  keyPoints: Localized[];
  examples: Localized[];
  /** Detailed textbook-aligned narrative used for RAG indexing & retrieval. */
  ragContent: string;
  estimatedMinutes: number;
  /** Extracted textbook page image URLs for visual teaching (e.g. "/textbooks/class-1/maths/page-013.webp"). */
  textbookPages?: string[];
  /** Starting page number in the physical textbook. */
  textbookPageStart?: number;
  /** Primary illustration or cover page for this topic. */
  primaryTextbookImage?: string;
  /** Exact printed text appearing on the physical textbook page, read aloud first by AI Tutor. */
  textbookPageText?: Localized;
  /** Child-friendly explanation tailored to the student's grade standard. */
  standardExplanation?: Localized;
  /** Sub-part or section label from textbook (e.g. "Part I", "Part IV.A", "Part IV.C"). */
  sectionLabel?: string;
}

export interface SyllabusLesson {
  id: string;
  order: number;
  title: Localized;
  description: Localized;
  topics: SyllabusTopic[];
}

export interface SyllabusSubject {
  id: string;
  classGrade: ClassGrade;
  name: Localized;
  medium?: TeachingLanguage;
  textbookTitle: string;
  description: Localized;
  tone: ToneKey;
  iconName: string;
  lessons: SyllabusLesson[];
  textbookCoverImage?: string;
}

export interface RagChunk {
  id: string;
  classGrade: ClassGrade;
  subjectId: string;
  subjectName: string;
  lessonId: string;
  lessonOrder: number;
  lessonTitle: string;
  topicId: string;
  topicOrder: number;
  topicTitle: string;
  text: string;
  keywords: string[];
  keyPoints: string[];
  examples: string[];
  isCustom?: boolean;
}

export interface RetrievedChunk {
  chunk: RagChunk;
  score: number;
  matchedTerms: string[];
  citation: string;
}

export type TeacherGender = "female" | "male";

export interface WhiteboardLine {
  kind: "heading" | "step" | "formula" | "chemical" | "equation" | "rule" | "note";
  label?: string;
  text: string;
}

export interface TopicStudyNotes {
  definition: string;
  howItWorks: string[];
  formulasOrEquations: { label: string; expression: string; meaning?: string }[];
  stepByStepDerivation: { stepNumber: number; title: string; detail: string }[];
  examTips: string[];
}

export interface TeachingSegment {
  id: string;
  stage: "welcome" | "concept" | "example" | "summary";
  title: string;
  spokenText: string;
  boardTitle: string;
  boardBullets: string[];
  whiteboardLines?: WhiteboardLine[];
  highlightTerm?: string;
}

export interface RagTeacherResponse {
  topicId: string;
  topicTitle: string;
  subjectName: string;
  lessonTitle: string;
  classGrade: ClassGrade;
  teachingLanguage?: TeachingLanguage;
  teacherName: string;
  mode: "llm" | "rag-synthesizer" | "gpu-accelerated";
  contentSource?: ContentSourceMode;
  cacheHit?: boolean;
  segments: TeachingSegment[];
  studyNotes?: TopicStudyNotes;
  retrievedChunks: RetrievedChunk[];
  suggestedQuestions: string[];
}

export interface RagAskResponse {
  question: string;
  answer: string;
  teachingLanguage?: TeachingLanguage;
  mode: "llm" | "rag-synthesizer" | "gpu-accelerated" | "local-rag";
  contentSource?: ContentSourceMode;
  cacheHit?: boolean;
  retrievedChunks: RetrievedChunk[];
  /** Present when the local FAISS + Ollama tutor (backend/edusphere_ai) produced or grounded the answer. */
  localTutor?: {
    mode: "llm" | "llm-ungrounded" | "extractive" | "not-found" | "safety";
    grounded: boolean;
    model: string | null;
    sources: { source: string; page: number | null; score: number; excerpt: string }[];
  };
}

export interface RagAssignmentQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceCitation: string;
}

export interface RagAssignment {
  id: string;
  topicId: string;
  lessonId: string;
  subjectId: string;
  title: string;
  passingScore: number; // e.g., 60 (percentage)
  questions: RagAssignmentQuestion[];
  generatedAt: string;
  retrievedChunks: RetrievedChunk[];
}

export interface TopicCompletionRecord {
  topicId: string;
  lessonId: string;
  subjectId: string;
  explanationViewed: boolean;
  assignmentPassed: boolean;
  bestScore: number; // percentage 0..100
  attempts: number;
  completedAt?: string;
}

export interface StudentRagProgress {
  studentId: string;
  /** Map of topicId -> TopicCompletionRecord */
  topics: Record<string, TopicCompletionRecord>;
  /** List of completed lessonIds */
  completedLessons: string[];
  /** Assignment attempt history */
  assignments: {
    id: string;
    topicId: string;
    lessonId: string;
    subjectId: string;
    score: number;
    correct: number;
    total: number;
    passed: boolean;
    submittedAt: string;
  }[];
}

export type RagApiAction = "explain" | "ask" | "assignment" | "search";

export interface RagApiRequest {
  action: RagApiAction;
  classGrade: ClassGrade;
  subjectId: string;
  lessonId?: string;
  topicId?: string;
  question?: string;
  language?: TeachingLanguage;
  teachingLanguage?: TeachingLanguage;
  contentLanguage?: string;
  customChunks?: RagChunk[];
}

/* -------------------------------------------------------------------------- */
/*  Visual AI Tutor & Synchronized Lesson Synchronization Types               */
/* -------------------------------------------------------------------------- */

export type GradeTier = "foundational" | "intermediate" | "advanced";

export type GradeBandTier =
  | "early-primary"     // Classes 1-2
  | "upper-primary"     // Classes 3-4
  | "middle"            // Classes 5-6
  | "high-foundation"   // Classes 7-8
  | "secondary-exam";   // Classes 9-10

export type LessonPhase = "learn" | "explore" | "practice" | "review";

export type VisualTheme =
  | "math-place-value"
  | "math-addition"
  | "math-subtraction"
  | "math-multiplication"
  | "math-division"
  | "math-fractions"
  | "math-integers"
  | "geometry-rectangle"
  | "geometry-lines-angles"
  | "math-data-handling"
  | "math-algebra-balance"
  | "science-digestive-system"
  | "science-chemical-mixture"
  | "science-water-cycle"
  | "science-photosynthesis"
  | "science-magnets"
  | "science-circuits"
  | "science-light-shadows"
  | "science-food-nutrition"
  | "science-habitats-animals"
  | "physics-optics-rays"
  | "physics-ohms-law"
  | "physics-electromagnetism"
  | "social-maps-directions"
  | "social-globe-earth"
  | "social-telangana-landforms"
  | "social-village-panchayat"
  | "social-history-leaders"
  | "telugu-culture-festivals"
  | "hindi-varnamala-story"
  | "story-english-peace";

export interface VisualHotspot {
  id: string;
  beatIndex: number;
  label: string;
  shortTitle: string;
  explanation: string;
  realLifeHint: string;
}

export interface VideoChapter {
  id: string;
  stepIndex: number;
  title: string;
  startSec: number;
  endSec: number;
  caption: string;
  visualFocus: string;
}

export interface RealWorldExampleCard {
  id: string;
  title: string;
  scenario: string;
  connection: string;
  tag: string;
}

export interface MindMapBranch {
  id: string;
  title: string;
  items: string[];
  color: "purple" | "teal" | "sky" | "amber";
}

export interface WordGlossaryItem {
  word: string;
  simpleMeaning: string;
}

export interface AdaptiveFollowUp {
  misconceptionNote: string;
  alternateSimpleExplanation: string;
  alternateExample: string;
  gentlerCheckQuestion: string;
  gentlerOptions: string[];
  gentlerCorrectIndex: number;
  correctPraise: string;
  challengePrompt?: string;
}

export interface QuickCheckPrompt {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  adaptiveSupport?: AdaptiveFollowUp;
}

export interface SyncedTeachingStep {
  id: string;
  stepIndex: number;
  stage: TeachingSegment["stage"];
  conceptTitle: string;
  learningObjective?: string;
  whyItMatters?: string;
  difficultWordTip?: WordGlossaryItem;
  misconceptionCleared?: string;
  bilingualHelperNote?: string;
  explanationText: string;
  simplerExplanationText: string;
  spokenNarration: string;
  simplerSpokenNarration: string;
  keywords: string[];
  visualBeat: number;
  highlightTerm?: string;
  videoChapter: VideoChapter;
  whiteboardLines: WhiteboardLine[];
  quickCheck?: QuickCheckPrompt;
}

export interface DiagramSpotQuestion {
  id: string;
  prompt: string;
  targetHotspotId: string;
  hint: string;
  explanation: string;
}

export interface MatchPair {
  id: string;
  left: string;
  right: string;
}

export interface FillBlankItem {
  id: string;
  sentenceBefore: string;
  sentenceAfter: string;
  answer: string;
  wordBank: string[];
  explanation: string;
}

export interface TrueFalseItem {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface DragSequenceItem {
  id: string;
  label: string;
  detail: string;
  correctOrder: number;
}

export interface ExamBankQuestion {
  id: string;
  kind: "mcq" | "descriptive";
  marks: number;
  question: string;
  options?: string[];
  correctIndex?: number;
  modelAnswer: string;
  examinerTip: string;
}

export type VideoAssetKind =
  | "generated-video"
  | "licensed-video"
  | "external-approved"
  | "interactive-animation"
  | "canvas-simulation";

export type ContentReviewStatus = "draft" | "pending_review" | "approved" | "rejected";

export type ContentSourceMode =
  | "pregenerated"
  | "live-ai"
  | "admin-authored"
  | "gpu-rendered";

export type VisualFormatType =
  | "sequential-images"
  | "animated-demo"
  | "educational-video"
  | "interactive-diagram"
  | "real-life-photo"
  | "3d-model"
  | "map-timeline";

export type GradeVisualComplexityBand = "1-3" | "4-6" | "7-8" | "9-10";

export interface VisualCueFrame {
  id: string;
  cueOrder: number;
  visualFormat: VisualFormatType;
  formatBadge: string;
  visualDescription: string;
  visualKey: string;
  caption: string;
  triggerSentenceMatch?: string;
  highlightLabels: string[];
  startSec: number;
  endSec: number;
  assetRef?: string;
  isReadingBeat?: boolean;
  textbookText?: string;
  validatedConceptMatch: boolean;
}

export interface VideoSceneItem {
  id: string;
  sceneNumber: number;
  sceneType: "intro" | "concept" | "mechanism" | "real-life" | "application" | "check";
  conceptId?: string;
  conceptLabel: string;
  title: string;
  explanation: string;
  narration: string;
  caption: string;
  realLifeExample: string;
  keywords: string[];
  visualFocus: string;
  startSec: number;
  endSec: number;
  animationPreset: VisualTheme;
  visualFormat?: VisualFormatType;
  formatBadge?: string;
  visualDescription?: string;
  gradeComplexityBand?: GradeVisualComplexityBand;
  gradeComplexityLabel?: string;
  visualCues?: VisualCueFrame[];
  assetRef?: string;
  isReadingBeat?: boolean;
  textbookText?: string;
  bilingualHelper?: string;
  quickCheck?: QuickCheckPrompt;
}

export interface VideoAssetMetadata {
  id: string;
  subjectId: string;
  classGrade: ClassGrade;
  chapterId: string;
  chapterTitle: string;
  topicId: string;
  language: TeachingLanguage;
  title: string;
  assetKind: VideoAssetKind;
  durationSec: number;
  scenes: VideoSceneItem[];
  captionsVtt: string;
  thumbnailUrl: string;
  mediaUrl?: string;
  sourceInfo: string;
  licenseInfo: string;
  reviewStatus: ContentReviewStatus;
  version: number;
  updatedAt: string;
}

export interface LessonRevisionRecord {
  id: string;
  lessonContentId: string;
  version: number;
  changeSummary: string;
  authorId: string;
  createdAt: string;
  snapshot: {
    title: string;
    learningObjective: string;
    whyItMatters: string;
    steps: SyncedTeachingStep[];
  };
}

export interface LessonContentRecord {
  id: string;
  topicId: string;
  subjectId: string;
  lessonId: string;
  classGrade: ClassGrade;
  teachingLanguage: TeachingLanguage;
  title: string;
  learningObjective: string;
  whyItMatters: string;
  steps: SyncedTeachingStep[];
  sourceMode: ContentSourceMode;
  reviewStatus: ContentReviewStatus;
  version: number;
  updatedBy: string;
  updatedAt: string;
  approvedBy?: string | null;
  approvedAt?: string | null;
}

export interface SyncedLessonPlan {
  topicId: string;
  theme: VisualTheme;
  gradeTier: GradeTier;
  gradeBandTier?: GradeBandTier;
  gradeVisualBand?: GradeVisualComplexityBand;
  gradeLabel: string;
  teachingLanguage: TeachingLanguage;
  subjectDefaultLanguage: TeachingLanguage;
  languageReason: string;
  hasVideoExplanation: boolean;
  durationMinutes: number;
  contentSource?: ContentSourceMode;
  reviewStatus?: ContentReviewStatus;
  videoAsset?: VideoAssetMetadata;
  sceneTimeline?: VideoSceneItem[];
  steps: SyncedTeachingStep[];
  hotspots: VisualHotspot[];
  mindMapBranches: MindMapBranch[];
  realWorldExamples: RealWorldExampleCard[];
  diagramSpotQuestion: DiagramSpotQuestion;
  matchPairs: MatchPair[];
  fillBlankItem: FillBlankItem;
  trueFalseItems: TrueFalseItem[];
  dragSequence: DragSequenceItem[];
  formulaSheet?: { title: string; expression: string; note: string }[];
  examBank?: ExamBankQuestion[];
}


