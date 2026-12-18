import { randomBytes } from "node:crypto";
import {
  AI_GUIDE_TAP_ZONES,
  BuiltInGuideError,
  COURSE_ASSISTANTS,
  NotFoundError,
  type AiCourseLessonSummary,
  type AiCourseSummary,
  type AiGuide,
  type AiGuideStep,
  type AiGuideTapZone,
  type AiGuideView,
  type AiPhraseGroup,
  type CourseAssistant,
  type CreateAiGuideInput,
  type PracticeInput,
  type PracticeResult,
  type TutorMode,
} from "../domain/ai-guide.js";
import { newShareToken } from "../infrastructure/ids.js";
import { getCourseMetas, getPhraseGroups } from "../infrastructure/seed/ai-courses-data.js";
import { localizeBuiltInGuide } from "../infrastructure/seed/ai-guide-translations.js";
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

  get tutorMode(): TutorMode {
    return this.tutor.mode;
  }

  list(language?: string): AiGuideView[] {
    const normalized = language?.trim().toLowerCase() || undefined;
    if (!normalized) {
      return this.repo.list().map((guide) => this.toView(guide));
    }
    return this.repo.list().map((guide) => this.toView(localizeBuiltInGuide(guide, normalized)));
  }

  listCourses(language?: string): AiCourseSummary[] {
    const allGuides = this.list(language);
    const metas = getCourseMetas(language);
    return metas.map((meta) => {
      const courseGuides = allGuides
        .filter((g) => g.isBuiltIn && g.assistant === meta.assistant)
        .sort((a, b) => a.lessonOrder - b.lessonOrder);
      const lessons: AiCourseLessonSummary[] = courseGuides.map((g) => ({
        id: g.id,
        shareToken: g.shareToken,
        shareUrl: g.shareUrl,
        title: g.title,
        subtitle: g.subtitle,
        category: g.category,
        difficulty: g.difficulty,
        estimatedMinutes: g.estimatedMinutes,
        stepCount: g.steps.length,
        lessonOrder: g.lessonOrder,
      }));
      const totalMinutes = lessons.reduce((sum, l) => sum + l.estimatedMinutes, 0);
      return {
        assistant: meta.assistant,
        name: meta.name,
        tagline: meta.tagline,
        bestFor: meta.bestFor,
        description: meta.description,
        courseOrder: meta.courseOrder,
        lessonCount: lessons.length,
        totalMinutes,
        lessons,
      };
    });
  }

  getCourse(assistant: string, language?: string): AiCourseSummary | null {
    const normalized = assistant.trim().toLowerCase();
    if (!(COURSE_ASSISTANTS as readonly string[]).includes(normalized)) return null;
    const courses = this.listCourses(language);
    return courses.find((c) => c.assistant === (normalized as CourseAssistant)) ?? null;
  }

  listPhrases(language?: string): AiPhraseGroup[] {
    return getPhraseGroups(language);
  }

  get(id: string, language?: string): AiGuideView {
    const guide = this.repo.findById(id);
    if (!guide) throw new NotFoundError("AI guide not found");
    return this.toView(localizeBuiltInGuide(guide, language));
  }

  getByShareToken(shareToken: string, language?: string): AiGuideView | null {
    const guide = this.repo.findByShareToken(shareToken);
    return guide ? this.toView(localizeBuiltInGuide(guide, language)) : null;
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
      assistant: input.assistant ?? "general",
      courseOrder: 99,
      lessonOrder: 0,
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
    return this.tutor.practice(input, context);
  }

  private resolvePersonalNote(input: CreateAiGuideInput, language: string): string | null {
    const note = input.personalNote?.trim() || "";
    const recipient = input.recipientName?.trim() || "";
    if (note && recipient) return recipient + ", " + note;
    if (note) return note;
    if (recipient) {
      return language.startsWith("bg")
        ? recipient + ", следвай стъпките спокойно една по една — не можеш да счупиш нищо."
        : recipient + ", follow one step at a time — you cannot break anything.";
    }
    return null;
  }

  private resolveWhatAiCanDo(input: CreateAiGuideInput, language: string): string | null {
    if (input.whatAiCanDo?.trim()) return input.whatAiCanDo.trim();
    return language.startsWith("bg")
      ? "AI ще ти помогне стъпка по стъпка с прости думи, без технически жаргон."
      : "AI will help you step by step in plain language, without technical jargon.";
  }

  private defaultSubtitle(input: CreateAiGuideInput): string {
    if (input.notes?.trim()) return input.notes.trim().slice(0, 140);
    return input.language.toLowerCase().startsWith("bg")
      ? "Прост урок стъпка по стъпка, подготвен от близък човек."
      : "A simple step-by-step AI lesson shared by someone close to you.";
  }

  private uniqueShareToken(): string {
    for (let i = 0; i < 10; i += 1) {
      const token = newShareToken();
      if (!this.repo.findByShareToken(token)) return token;
    }
    return newShareToken();
  }

  private toView(guide: AiGuide): AiGuideView {
    return { ...guide, shareUrl: this.publicBaseUrl.replace(/\/+$/, "") + "/g/" + guide.shareToken };
  }
}
