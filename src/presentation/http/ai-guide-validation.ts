import { z } from "zod";
import {
  AI_GUIDE_ASSISTANTS,
  AI_GUIDE_CATEGORIES,
  AI_GUIDE_DIFFICULTIES,
  AI_GUIDE_TAP_ZONES,
} from "../../domain/ai-guide.js";

const language = z.string().trim().toLowerCase().regex(/^[a-z]{2,3}(-[a-z0-9]{2,8})?$/, "Invalid language code");

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

const nullableText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullable()
    .optional()
    .transform((v) => (v ? v : null));

export const aiGuideStepSchema = z.object({
  stepNumber: z.number().int().positive().optional(),
  title: z.string().trim().min(1).max(140),
  instruction: z.string().trim().min(1).max(1000),
  sayOrType: nullableText(1000),
  tip: nullableText(500),
  buttonHint: nullableText(80),
  tapZone: z.enum(AI_GUIDE_TAP_ZONES).optional().default("none"),
  whereToTap: nullableText(200),
  whenToTap: nullableText(200),
});

export const createAiGuideSchema = z.object({
  title: z.string().trim().min(3).max(140),
  subtitle: optionalText(300),
  category: z.enum(AI_GUIDE_CATEGORIES).default("custom"),
  difficulty: z.enum(AI_GUIDE_DIFFICULTIES).default("starter"),
  createdBy: z.string().trim().max(120).default("От близък"),
  language: language.default("bg"),
  assistant: z.enum(AI_GUIDE_ASSISTANTS).optional(),
  samplePrompt: optionalText(2000),
  notes: optionalText(4000),
  personalNote: optionalText(400),
  recipientName: optionalText(80),
  whatAiCanDo: optionalText(500),
  steps: z
    .array(aiGuideStepSchema)
    .max(20)
    .optional()
    .transform((steps) => steps?.map((s, i) => ({ ...s, stepNumber: i + 1 }))),
});

export const practiceSchema = z.object({
  prompt: z.string().trim().min(1).max(2000),
  guideId: optionalText(80),
  stepNumber: z.number().int().positive().max(100).optional(),
  language: language.optional(),
});

export const aiGuideListQuerySchema = z.object({ lang: language.optional() });

export const aiGuideIdParamSchema = z.object({ id: z.string().regex(/^[A-Za-z0-9_-]{3,80}$/) });

export const guideShareTokenParamSchema = z.object({ shareToken: z.string().regex(/^[A-Za-z0-9]{6,32}$/) });
