import type { Sop, SopListFilter, SopRun } from "../domain/sop.js";

export interface SopRepository {
  count(): number;
  list(filter: SopListFilter): Sop[];
  findById(id: string): Sop | null;
  findByShareToken(shareToken: string): Sop | null;
  insert(sop: Sop): void;
  update(sop: Sop): void;
  delete(id: string): boolean;
  getTranslation(sopId: string, targetLanguage: string): Sop | null;
  saveTranslation(sopId: string, targetLanguage: string, translated: Sop): void;
  deleteTranslations(sopId: string): void;
  insertRun(run: SopRun): void;
  deleteRuns(sopId: string): void;
}

export interface UploadedMedia {
  path: string;
  url: string;
  mimeType: string;
  kind: "image" | "video" | "audio" | "other";
}

export interface GenerateSopRequest {
  title?: string;
  folder?: string;
  captureMode: Sop["captureMode"];
  language: string;
  notes?: string;
  media: UploadedMedia[];
}

export interface GeneratedStep {
  title: string;
  instruction: string;
  timestampSec: number;
  isSafetyCritical: boolean;
  warningText: string | null;
  /** Index into the list of available step images, or null for no image. */
  imageIndex: number | null;
  whereToTap?: string | null;
  whenToTap?: string | null;
  whatToSay?: string | null;
}

export interface GeneratedSop {
  title: string;
  summary: string;
  folder: string;
  estimatedMinutes: number;
  toolsRequired: string[];
  safetyWarnings: string[];
  steps: GeneratedStep[];
}

export interface TranslatableContent {
  title: string;
  summary: string;
  folder: string;
  toolsRequired: string[];
  safetyWarnings: string[];
  steps: Array<Pick<Sop["steps"][number], "title" | "instruction" | "warningText" | "whereToTap" | "whenToTap" | "whatToSay">>;
}

export interface SopAiProvider {
  readonly mode: "gemini" | "demo";
  generateSop(request: GenerateSopRequest, stepImageUrls: string[]): Promise<GeneratedSop>;
  translateSop(content: TranslatableContent, sourceLanguage: string, targetLanguage: string): Promise<TranslatableContent>;
}

export interface FrameExtractor {
  extract(videoPath: string, count: number): Promise<string[]>;
}
