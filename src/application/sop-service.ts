import type { Sop, SopDetail, SopPatch, SopRun, SopStep, SopSummary, SopListFilter } from "../domain/sop.js";
import { NotFoundError } from "../domain/sop.js";
import type { FrameExtractor, GenerateSopRequest, SopAiProvider, SopRepository, TranslatableContent } from "./ports.js";
import { newRunId, newShareToken, newSopId } from "../infrastructure/ids.js";

export interface GenerateInput extends Omit<GenerateSopRequest, "media"> {
  media: GenerateSopRequest["media"];
}

export interface RunInput {
  completedStepIds: string[];
  durationSeconds?: number;
  completedBy?: string;
}

export function toDetail(sop: Sop, publicBaseUrl: string): SopDetail {
  return {
    id: sop.id,
    shareToken: sop.shareToken,
    shareUrl: publicBaseUrl.replace(/\/+$/, "") + "/s/" + sop.shareToken,
    title: sop.title,
    summary: sop.summary,
    folder: sop.folder,
    captureMode: sop.captureMode,
    language: sop.language,
    estimatedMinutes: sop.estimatedMinutes,
    toolsRequired: sop.toolsRequired,
    safetyWarnings: sop.safetyWarnings,
    steps: sop.steps.map((s) => ({
      ...s,
      whereToTap: s.whereToTap ?? null,
      whenToTap: s.whenToTap ?? null,
      whatToSay: s.whatToSay ?? null,
    })),
    createdAt: sop.createdAt,
    updatedAt: sop.updatedAt,
  };
}

export function toSummary(sop: Sop, publicBaseUrl: string): SopSummary {
  return {
    id: sop.id,
    shareToken: sop.shareToken,
    shareUrl: publicBaseUrl.replace(/\/+$/, "") + "/s/" + sop.shareToken,
    title: sop.title,
    summary: sop.summary,
    folder: sop.folder,
    captureMode: sop.captureMode,
    language: sop.language,
    estimatedMinutes: sop.estimatedMinutes,
    stepCount: sop.steps.length,
    createdAt: sop.createdAt,
    updatedAt: sop.updatedAt,
  };
}

function normalizeLanguage(language: string): string {
  return language.trim().toLowerCase();
}

function renumber(steps: SopStep[]): SopStep[] {
  return steps.map((step, i) => ({ ...step, order: i + 1 }));
}

export class SopService {
  constructor(
    private readonly repo: SopRepository,
    private readonly ai: SopAiProvider,
    private readonly frames: FrameExtractor,
    private readonly publicBaseUrl: string,
  ) {}

  get aiMode(): SopAiProvider["mode"] {
    return this.ai.mode;
  }

  list(filter: SopListFilter): SopSummary[] {
    return this.repo.list(filter).map((sop) => toSummary(sop, this.publicBaseUrl));
  }

  get(id: string): SopDetail {
    return toDetail(this.require(id), this.publicBaseUrl);
  }

  getByShareToken(shareToken: string, language?: string): SopDetail | null {
    const sop = this.repo.findByShareToken(shareToken);
    if (!sop) return null;
    if (language && normalizeLanguage(language) !== sop.language) {
      const translated = this.repo.getTranslation(sop.id, normalizeLanguage(language));
      if (translated) return toDetail({ ...translated, language: normalizeLanguage(language) }, this.publicBaseUrl);
    }
    return toDetail(sop, this.publicBaseUrl);
  }

  async generate(input: GenerateInput): Promise<SopDetail> {
    const stepImageUrls = input.media.filter((m) => m.kind === "image").map((m) => m.url);
    if (stepImageUrls.length === 0) {
      const video = input.media.find((m) => m.kind === "video");
      if (video) stepImageUrls.push(...(await this.frames.extract(video.path, 6)));
    }

    const generated = await this.ai.generateSop(input, stepImageUrls);
    const now = new Date().toISOString();
    const sop: Sop = {
      id: newSopId(),
      shareToken: this.uniqueShareToken(),
      title: generated.title,
      summary: generated.summary,
      folder: generated.folder,
      captureMode: input.captureMode,
      language: normalizeLanguage(input.language),
      estimatedMinutes: generated.estimatedMinutes,
      toolsRequired: generated.toolsRequired,
      safetyWarnings: generated.safetyWarnings,
      steps: renumber(
        generated.steps.map((s, i) => ({
          id: "step_" + (i + 1),
          order: i + 1,
          title: s.title,
          instruction: s.instruction,
          timestampSec: s.timestampSec,
          imageUrl: s.imageIndex !== null ? (stepImageUrls[s.imageIndex] ?? null) : null,
          isSafetyCritical: s.isSafetyCritical,
          warningText: s.warningText,
          whereToTap: s.whereToTap ?? null,
          whenToTap: s.whenToTap ?? null,
          whatToSay: s.whatToSay ?? null,
        })),
      ),
      createdAt: now,
      updatedAt: now,
    };
    this.repo.insert(sop);
    return toDetail(sop, this.publicBaseUrl);
  }

  update(id: string, patch: SopPatch): SopDetail {
    const current = this.require(id);
    const usedIds = new Set<string>();
    const steps = patch.steps
      ? renumber(
          patch.steps.map((s, i) => {
            let stepId = s.id && !usedIds.has(s.id) ? s.id : "";
            if (!stepId) {
              let n = i + 1;
              while (current.steps.some((c) => c.id === "step_" + n) || usedIds.has("step_" + n)) n++;
              stepId = "step_" + n;
            }
            usedIds.add(stepId);
            const existing = current.steps.find((c) => c.id === stepId);
            return {
              id: stepId,
              order: i + 1,
              title: s.title,
              instruction: s.instruction,
              timestampSec: s.timestampSec ?? existing?.timestampSec ?? 0,
              imageUrl: s.imageUrl !== undefined ? s.imageUrl : (existing?.imageUrl ?? null),
              isSafetyCritical: s.isSafetyCritical ?? existing?.isSafetyCritical ?? false,
              warningText: s.warningText !== undefined ? s.warningText : (existing?.warningText ?? null),
              whereToTap: s.whereToTap !== undefined ? s.whereToTap : (existing?.whereToTap ?? null),
              whenToTap: s.whenToTap !== undefined ? s.whenToTap : (existing?.whenToTap ?? null),
              whatToSay: s.whatToSay !== undefined ? s.whatToSay : (existing?.whatToSay ?? null),
            };
          }),
        )
      : current.steps;

    const updated: Sop = {
      ...current,
      title: patch.title ?? current.title,
      summary: patch.summary ?? current.summary,
      folder: patch.folder ?? current.folder,
      toolsRequired: patch.toolsRequired ?? current.toolsRequired,
      safetyWarnings: patch.safetyWarnings ?? current.safetyWarnings,
      steps,
      updatedAt: new Date().toISOString(),
    };
    this.repo.update(updated);
    this.repo.deleteTranslations(id);
    return toDetail(updated, this.publicBaseUrl);
  }

  delete(id: string): string[] {
    const sop = this.require(id);
    this.repo.deleteTranslations(id);
    this.repo.deleteRuns(id);
    this.repo.delete(id);
    return sop.steps.map((s) => s.imageUrl).filter((u): u is string => u !== null);
  }

  isUploadReferenced(url: string): boolean {
    return this.repo.list({}).some((s) => s.steps.some((step) => step.imageUrl === url));
  }

  async translate(id: string, targetLanguage: string): Promise<SopDetail> {
    const sop = this.require(id);
    const target = normalizeLanguage(targetLanguage);
    if (target === sop.language) return toDetail(sop, this.publicBaseUrl);

    const cached = this.repo.getTranslation(id, target);
    if (cached) return toDetail({ ...cached, language: target }, this.publicBaseUrl);

    const content: TranslatableContent = {
      title: sop.title,
      summary: sop.summary,
      folder: sop.folder,
      toolsRequired: sop.toolsRequired,
      safetyWarnings: sop.safetyWarnings,
      steps: sop.steps.map((s) => ({
        title: s.title,
        instruction: s.instruction,
        warningText: s.warningText,
        whereToTap: s.whereToTap ?? null,
        whenToTap: s.whenToTap ?? null,
        whatToSay: s.whatToSay ?? null,
      })),
    };
    const translated = await this.ai.translateSop(content, sop.language, target);
    const result: Sop = {
      ...sop,
      language: target,
      title: translated.title,
      summary: translated.summary,
      folder: translated.folder,
      toolsRequired: translated.toolsRequired,
      safetyWarnings: translated.safetyWarnings,
      steps: sop.steps.map((s, i) => ({
        ...s,
        title: translated.steps[i]?.title ?? s.title,
        instruction: translated.steps[i]?.instruction ?? s.instruction,
        warningText: translated.steps[i]?.warningText ?? null,
        whereToTap: translated.steps[i]?.whereToTap ?? s.whereToTap ?? null,
        whenToTap: translated.steps[i]?.whenToTap ?? s.whenToTap ?? null,
        whatToSay: translated.steps[i]?.whatToSay ?? s.whatToSay ?? null,
      })),
    };
    this.repo.saveTranslation(id, target, result);
    return toDetail(result, this.publicBaseUrl);
  }

  recordRun(id: string, input: RunInput): SopRun {
    const sop = this.require(id);
    const validIds = new Set(sop.steps.map((s) => s.id));
    const run: SopRun = {
      id: newRunId(),
      sopId: id,
      completedStepIds: [...new Set(input.completedStepIds)].filter((stepId) => validIds.has(stepId)),
      durationSeconds: input.durationSeconds ?? null,
      completedBy: input.completedBy?.trim() || null,
      createdAt: new Date().toISOString(),
    };
    this.repo.insertRun(run);
    return run;
  }

  requireForExport(id: string): Sop {
    return this.require(id);
  }

  private require(id: string): Sop {
    const sop = this.repo.findById(id);
    if (!sop) throw new NotFoundError("SOP not found");
    return sop;
  }

  private uniqueShareToken(): string {
    for (;;) {
      const token = newShareToken();
      if (!this.repo.findByShareToken(token)) return token;
    }
  }
}
