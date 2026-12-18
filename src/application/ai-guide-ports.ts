import type { AiGuide, AiGuideCategory, AiGuideStep, PracticeInput, PracticeResult, TutorMode } from "../domain/ai-guide.js";

export interface AiGuideRepository {
  list(language?: string): AiGuide[];
  findById(id: string): AiGuide | null;
  findByShareToken(shareToken: string): AiGuide | null;
  countBuiltIn(): number;
  insert(guide: AiGuide): void;
  upsertBuiltIn(guide: AiGuide): void;
  delete(id: string): boolean;
}

export interface GuideStepDraft {
  title: string;
  subtitle: string;
  category: AiGuideCategory;
  language: string;
  notes?: string;
  samplePrompt?: string;
}

export interface PracticeContext {
  guideTitle: string | null;
  category: AiGuideCategory | null;
  stepTitle: string | null;
}

export interface AiGuideTutor {
  readonly mode: TutorMode;
  buildSteps(draft: GuideStepDraft): Promise<AiGuideStep[]>;
  practice(input: PracticeInput, context: PracticeContext): Promise<PracticeResult>;
}
