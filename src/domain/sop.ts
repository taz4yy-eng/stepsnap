export const CAPTURE_MODES = ["camera", "screen", "voice_photos"] as const;
export type CaptureMode = (typeof CAPTURE_MODES)[number];

export interface SopStep {
  id: string;
  order: number;
  title: string;
  instruction: string;
  timestampSec: number;
  imageUrl: string | null;
  isSafetyCritical: boolean;
  warningText: string | null;
  whereToTap?: string | null;
  whenToTap?: string | null;
  whatToSay?: string | null;
}

export interface Sop {
  id: string;
  shareToken: string;
  title: string;
  summary: string;
  folder: string;
  captureMode: CaptureMode;
  language: string;
  estimatedMinutes: number;
  toolsRequired: string[];
  safetyWarnings: string[];
  steps: SopStep[];
  createdAt: string;
  updatedAt: string;
}

export interface SopStepDetail extends SopStep {}

export interface SopDetail extends Omit<Sop, "steps"> {
  shareUrl: string;
  steps: SopStepDetail[];
}

export interface SopSummary {
  id: string;
  shareToken: string;
  shareUrl: string;
  title: string;
  summary: string;
  folder: string;
  captureMode: CaptureMode;
  language: string;
  estimatedMinutes: number;
  stepCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface SopRun {
  id: string;
  sopId: string;
  completedStepIds: string[];
  durationSeconds: number | null;
  completedBy: string | null;
  createdAt: string;
}

export interface SopPatch {
  title?: string;
  summary?: string;
  folder?: string;
  toolsRequired?: string[];
  safetyWarnings?: string[];
  steps?: Array<Partial<SopStep> & Pick<SopStep, "title" | "instruction">>;
}

export interface SopListFilter {
  folder?: string;
  q?: string;
}

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NotFoundError";
  }
}

export class UpstreamError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UpstreamError";
  }
}
