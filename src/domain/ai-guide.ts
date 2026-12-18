export const AI_GUIDE_CATEGORIES = ["voice", "photo", "writing", "safety", "custom"] as const;
export type AiGuideCategory = (typeof AI_GUIDE_CATEGORIES)[number];

export const AI_GUIDE_DIFFICULTIES = ["starter", "everyday"] as const;
export type AiGuideDifficulty = (typeof AI_GUIDE_DIFFICULTIES)[number];

export const AI_GUIDE_TAP_ZONES = ["open-app", "mic", "camera", "upload", "input", "send", "none"] as const;
export type AiGuideTapZone = (typeof AI_GUIDE_TAP_ZONES)[number];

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
  steps: AiGuideStep[];
  createdAt: string;
  updatedAt: string;
}

export interface AiGuideView extends AiGuide {
  shareUrl: string;
}

export interface CreateAiGuideInput {
  title: string;
  subtitle?: string;
  category: AiGuideCategory;
  difficulty: AiGuideDifficulty;
  createdBy: string;
  language: string;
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
