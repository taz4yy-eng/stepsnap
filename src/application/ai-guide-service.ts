import { randomBytes } from "node:crypto";
import {
  AI_GUIDE_TAP_ZONES,
  BuiltInGuideError,
  NotFoundError,
  type AiGuide,
  type AiGuideStep,
  type AiGuideTapZone,
  type AiGuideView,
  type CreateAiGuideInput,
  type PracticeInput,
  type PracticeResult,
} from "../domain/ai-guide.js";
import { newShareToken } from "../infrastructure/ids.js";
import type { AiGuideRepository, AiGuideTutor, PracticeContext } from "./ai-guide-ports.js";

function toTapZone(value: unknown): AiGuideTapZone {
  return typeof value === "string" && (AI_GUIDE_TAP_ZONES as readonly string[]).includes(value)
    ? (value as AiGuideTapZone)
    : "none";
}

function renumber(steps: AiGuideStep[]): AiGuideStep[] {
  return steps.map((step, i) => ({
    stepNumber: i + 1,
    title: step.title,
    instruction: step.instruction,
    sayOrType: step.sayOrType?.trim() || null,
    tip: step.tip?.trim() || null,
    buttonHint: step.buttonHint?.trim() || null,
    tapZone: toTapZone(step.tapZone),
    whereToTap: step.whereToTap?.trim() || null,
    whenToTap: step.whenToTap?.trim() || null,
  }));
}

export class AiGuideService {
  constructor(
    private readonly repo: AiGuideRepository,
    private readonly tutor: AiGuideTutor,
    private readonly publicBaseUrl: string,
  ) {}

  list(language?: string): AiGuideView[] {
    return this.repo.list(language?.trim().toLowerCase() || undefined).map((guide) => this.toView(guide));
  }

  get(id: string): AiGuideView {
    const guide = this.repo.findById(id);
    if (!guide) throw new NotFoundError("AI guide not found");
    return this.toView(guide);
  }

  getByShareToken(shareToken: string): AiGuideView | null {
    const guide = this.repo.findByShareToken(shareToken);
    return guide ? this.toView(guide) : null;
  }

  async create(input: CreateAiGuideInput): Promise<AiGuideView> {
    const language = input.language.trim().toLowerCase();
    const steps =
      input.steps && input.steps.length > 0
        ? renumber(input.steps)
        : renumber(
            await this.tutor.buildSteps({
              title: input.title,
              subtitle: input.subtitle ?? "",
              category: input.category,
              language,
              notes: input.notes,
              samplePrompt: input.samplePrompt,
            }),
          );
    const now = new Date().toISOString();
    const personalNote = this.resolvePersonalNote(input, language);
    const whatAiCanDo = this.resolveWhatAiCanDo(input, language);
    const guide: AiGuide = {
      id: "guide_" + randomBytes(8).toString("hex"),
      shareToken: this.uniqueShareToken(),
      title: input.title,
      subtitle: input.subtitle?.trim() || this.defaultSubtitle(input),
      category: input.category,
      difficulty: input.difficulty,
      estimatedMinutes: Math.max(2, steps.length),
      language,
      isBuiltIn: false,
      createdBy: input.createdBy.trim() || (language.startsWith("bg") ? "От близък" : "From family"),
      personalNote,
      whatAiCanDo,
      steps,
      createdAt: now,
      updatedAt: now,
    };
    this.repo.insert(guide);
    return this.toView(guide);
  }

  delete(id: string): void {
    const guide = this.repo.findById(id);
    if (!guide) throw new NotFoundError("AI guide not found");
    if (guide.isBuiltIn) throw new BuiltInGuideError("Built-in AI guides cannot be deleted");
    this.repo.delete(id);
  }

  async practice(input: PracticeInput): Promise<PracticeResult> {
    const guide = input.guideId ? this.repo.findById(input.guideId) : null;
    const step = guide && input.stepNumber ? guide.steps.find((s) => s.stepNumber === input.stepNumber) : undefined;
    const context: PracticeContext = {
      guideTitle: guide?.title ?? null,
      category: guide?.category ?? null,
      stepTitle: step?.title ?? null,
    };
    return this.tutor.practice({ ...input, language: input.language ?? guide?.language }, context);
  }

  private resolvePersonalNote(input: CreateAiGuideInput, language: string): string | null {
    const note = input.personalNote?.trim() || "";
    const recipient = input.recipientName?.trim() || "";
    if (note && recipient) {
      return note.toLowerCase().startsWith(recipient.toLowerCase()) ? note : recipient + ", " + note;
    }
    if (note) return note;
    if (recipient) {
      return language.startsWith("bg")
        ? recipient + ", не можеш да счупиш нищо — просто следвай стъпките една по една."
        : recipient + ", you cannot break anything — just follow the steps one by one.";
    }
    return null;
  }

  private resolveWhatAiCanDo(input: CreateAiGuideInput, language: string): string | null {
    if (input.whatAiCanDo?.trim()) return input.whatAiCanDo.trim();
    return language.startsWith("bg")
      ? "AI е като търпелив помощник в телефона ти — обяснява просто и ти помага стъпка по стъпка."
      : "AI is like a patient helper in your phone — it explains things simply and guides you step by step.";
  }

  private defaultSubtitle(input: CreateAiGuideInput): string {
    if (input.notes?.trim()) return input.notes.trim().slice(0, 200);
    return input.language.trim().toLowerCase().startsWith("bg")
      ? "Кратък урок стъпка по стъпка, с големи бутони и обяснение на глас."
      : "A short step-by-step lesson with large buttons and spoken instructions.";
  }

  private toView(guide: AiGuide): AiGuideView {
    return {
      ...guide,
      personalNote: guide.personalNote ?? null,
      whatAiCanDo: guide.whatAiCanDo ?? null,
      shareUrl: this.publicBaseUrl.replace(/\/+$/, "") + "/g/" + guide.shareToken,
    };
  }

  private uniqueShareToken(): string {
    for (;;) {
      const token = newShareToken();
      if (!this.repo.findByShareToken(token)) return token;
    }
  }
}
