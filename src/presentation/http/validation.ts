import { z } from "zod";
import { CAPTURE_MODES } from "../../domain/sop.js";

const shortText = (max: number) => z.string().trim().min(1).max(max);
const language = z.string().trim().toLowerCase().regex(/^[a-z]{2,3}(-[a-z0-9]{2,8})?$/, "Invalid language code");
const imageUrl = z
  .string()
  .regex(/^\/uploads\/[A-Za-z0-9][A-Za-z0-9._-]{0,120}$/, "imageUrl must be an /uploads/ path")
  .nullable();

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

const nullableStepCue = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullable()
    .optional()
    .transform((v) => (v === "" ? null : v));

export const generateFieldsSchema = z.object({
  title: optionalText(200),
  folder: optionalText(80),
  captureMode: z.enum(CAPTURE_MODES).default("camera"),
  language: language.default("bg"),
  notes: optionalText(4000),
});

export const listQuerySchema = z.object({
  folder: optionalText(80),
  q: optionalText(200),
});

export const idParamSchema = z.object({ id: z.string().regex(/^sop_[a-f0-9]{16}$/) });
export const shareTokenParamSchema = z.object({ shareToken: z.string().regex(/^[A-Za-z0-9]{6,32}$/) });

const stepPatchSchema = z.object({
  id: z.string().trim().min(1).max(64).optional(),
  order: z.number().int().positive().optional(),
  title: shortText(200),
  instruction: shortText(4000),
  timestampSec: z.number().min(0).max(86_400).optional(),
  imageUrl: imageUrl.optional(),
  isSafetyCritical: z.boolean().optional(),
  warningText: nullableStepCue(1000),
  whereToTap: nullableStepCue(240),
  whenToTap: nullableStepCue(240),
  whatToSay: nullableStepCue(500),
});

export const patchSchema = z
  .object({
    title: shortText(200).optional(),
    summary: z.string().trim().max(2000).optional(),
    folder: shortText(80).optional(),
    toolsRequired: z.array(shortText(200)).max(50).optional(),
    safetyWarnings: z.array(shortText(1000)).max(50).optional(),
    steps: z.array(stepPatchSchema).min(1).max(100).optional(),
  })
  .refine((v) => Object.values(v).some((x) => x !== undefined), "At least one field is required");

export const translateSchema = z.object({ targetLanguage: language });

export const runSchema = z.object({
  completedStepIds: z.array(z.string().trim().min(1).max(64)).max(200),
  durationSeconds: z.number().int().min(0).max(86_400).optional(),
  completedBy: z.string().trim().max(120).optional(),
});
