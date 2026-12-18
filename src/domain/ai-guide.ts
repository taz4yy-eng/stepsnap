export const AI_GUIDE_CATEGORIES = ["voice", "photo", "writing", "safety", "custom"] as const;
export type AiGuideCategory = (typeof AI_GUIDE_CATEGORIES)[number];

export const AI_GUIDE_DIFFICULTIES = ["starter", "everyday"] as const;
export type AiGuideDifficulty = (typeof AI_GUIDE_DIFFICULTIES)[number];

export const AI_GUIDE_TAP_ZONES = ["open-app", "mic", "camera", "upload", "input", "send", "none"] as const;
export type AiGuideTapZone = (typeof AI_GUIDE_TAP_ZONES)[number];

export const AI_GUIDE_ASSISTANTS = ["chatgpt", "gemini", "claude", "grok", "general"] as const;
export type AiGuideAssistant = (typeof AI_GUIDE_ASSISTANTS)[number];

export const COURSE_ASSISTANTS = ["chatgpt", "gemini", "claude", "grok"] as const;
export type CourseAssistant = (typeof COURSE_ASSISTANTS)[number];

export const PHRASE_GROUPS = ["medicine", "bill", "letter", "scam", "simpler"] as const;
export type PhraseGroupId = (typeof PHRASE_GROUPS)[number];

export interface AiGuideStep {
  stepNumber: number;
  title: string;
  instruction: string;
  sayOrType: string | null;
  tip: string | null;
  buttonHint: string | null;
  tapZone: AiGuideTapZone;
  whereToTap: string | null;
  whenToTap: string | null;
}

export interface AiGuide {
  id: string;
  shareToken: string;
  title: string;
  subtitle: string;
  category: AiGuideCategory;
  difficulty: AiGuideDifficulty;
  estimatedMinutes: number;
  language: string;
  isBuiltIn: boolean;
  createdBy: string;
  personalNote: string | null;
  whatAiCanDo: string | null;
  assistant: AiGuideAssistant;
  courseOrder: number;
  lessonOrder: number;
  steps: AiGuideStep[];
  createdAt: string;
  updatedAt: string;
}

export interface AiGuideView extends AiGuide {
  shareUrl: string;
}

export interface AiCourseLessonSummary {
  id: string;
  shareToken: string;
  shareUrl: string;
  title: string;
  subtitle: string;
  category: AiGuideCategory;
  difficulty: AiGuideDifficulty;
  estimatedMinutes: number;
  stepCount: number;
  lessonOrder: number;
}

export interface AiCourseSummary {
  assistant: CourseAssistant;
  name: string;
  tagline: string;
  bestFor: string;
  description: string;
  courseOrder: number;
  lessonCount: number;
  totalMinutes: number;
  lessons: AiCourseLessonSummary[];
}

export interface AiPhraseItem {
  id: string;
  text: string;
  whenToUse: string;
}

export interface AiPhraseGroup {
  id: PhraseGroupId;
  title: string;
  subtitle: string;
  phrases: AiPhraseItem[];
}

export interface CreateAiGuideInput {
  title: string;
  subtitle?: string;
  category: AiGuideCategory;
  difficulty: AiGuideDifficulty;
  createdBy: string;
  language: string;
  assistant?: AiGuideAssistant;
  samplePrompt?: string;
  notes?: string;
  personalNote?: string;
  recipientName?: string;
  whatAiCanDo?: string;
  steps?: AiGuideStep[];
}

export interface PracticeInput {
  prompt: string;
  guideId?: string;
  stepNumber?: number;
  language?: string;
}

export type TutorMode = "gemini" | "groq" | "guided";

export interface PracticeResult {
  reply: string;
  coachingTip: string;
  mode: TutorMode;
}

export class BuiltInGuideError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BuiltInGuideError";
  }
}

export { NotFoundError } from "./sop.js";
