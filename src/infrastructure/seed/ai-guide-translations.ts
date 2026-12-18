import type { AiGuide, AiGuideStep } from "../../domain/ai-guide.js";
import { EN_TRANSLATIONS } from "./translations/en.js";
import { ES_TRANSLATIONS } from "./translations/es.js";
import { FR_TRANSLATIONS } from "./translations/fr.js";
import { IT_TRANSLATIONS } from "./translations/it.js";

export type SupportedLang = "bg" | "en" | "es" | "it" | "fr";

export interface StepTranslation {
  title: string;
  instruction: string;
  sayOrType: string | null;
  tip: string | null;
  buttonHint: string | null;
  whereToTap: string | null;
  whenToTap: string | null;
}

export interface GuideTranslation {
  title: string;
  subtitle: string;
  personalNote: string;
  whatAiCanDo: string;
  steps: StepTranslation[];
}

const TRANSLATIONS: Record<Exclude<SupportedLang, "bg">, Record<string, GuideTranslation>> = {
  en: EN_TRANSLATIONS,
  es: ES_TRANSLATIONS,
  it: IT_TRANSLATIONS,
  fr: FR_TRANSLATIONS,
};

function normalizeLang(lang?: string): SupportedLang {
  const code = (lang ?? "bg").trim().toLowerCase().slice(0, 2);
  if (code === "en" || code === "es" || code === "it" || code === "fr") return code;
  return "bg";
}

export function localizeBuiltInGuide(guide: AiGuide, lang?: string): AiGuide {
  if (!guide.isBuiltIn) return guide;
  const target = normalizeLang(lang);
  if (target === "bg") return guide;
  const tr = TRANSLATIONS[target][guide.id];
  if (!tr) return guide;
  const steps: AiGuideStep[] = guide.steps.map((step, i) => {
    const s = tr.steps[i];
    if (!s) return step;
    return {
      ...step,
      title: s.title,
      instruction: s.instruction,
      sayOrType: s.sayOrType,
      tip: s.tip,
      buttonHint: s.buttonHint,
      whereToTap: s.whereToTap,
      whenToTap: s.whenToTap,
    };
  });
  return {
    ...guide,
    language: target,
    title: tr.title,
    subtitle: tr.subtitle,
    personalNote: tr.personalNote,
    whatAiCanDo: tr.whatAiCanDo,
    steps,
  };
}
