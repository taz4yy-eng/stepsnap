import type { AiGuideTutor, GuideStepDraft, PracticeContext } from "../../application/ai-guide-ports.js";
import { AI_GUIDE_TAP_ZONES, type AiGuideStep, type AiGuideTapZone, type PracticeInput, type PracticeResult } from "../../domain/ai-guide.js";
import { buildFallbackSteps, guidedPractice } from "./guided-ai-guide-tutor.js";

const REQUEST_TIMEOUT_MS = 30_000;
const GROQ_BASE_URL = "https://api.groq.com/openai/v1";

const LANG_NAMES: Record<string, string> = {
  bg: "Bulgarian",
  en: "English",
  es: "Spanish",
  it: "Italian",
  fr: "French",
};

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function toTapZone(value: unknown): AiGuideTapZone {
  return typeof value === "string" && (AI_GUIDE_TAP_ZONES as readonly string[]).includes(value)
    ? (value as AiGuideTapZone)
    : "none";
}

function languageName(code?: string): string | null {
  const key = code?.trim().toLowerCase().slice(0, 2);
  return key && LANG_NAMES[key] ? LANG_NAMES[key]! : null;
}

/** Free-tier OpenAI-compatible Groq AI tutor (Llama 3.3). */
export class GroqAiGuideTutor implements AiGuideTutor {
  readonly mode = "groq" as const;
  private activeModel: string;

  constructor(
    private readonly apiKey: string,
    model = "llama-3.3-70b-versatile",
  ) {
    this.activeModel = model;
  }

  get model(): string {
    return this.activeModel;
  }

  async buildSteps(draft: GuideStepDraft): Promise<AiGuideStep[]> {
    const langLabel = languageName(draft.language) ?? draft.language;
    const system =
      "You create ultra-simple, warm, jargon-free step-by-step AI lessons for beginners and older adults. " +
      "Always return valid JSON only.";
    const user = [
      "Create a 3-to-5-step guide in " + langLabel + ".",
      "Title: " + draft.title,
      draft.subtitle ? "Subtitle: " + draft.subtitle : "",
      "Category: " + draft.category,
      draft.samplePrompt ? "Sample prompt to include: " + draft.samplePrompt : "",
      draft.notes ? "Extra notes from family: " + draft.notes : "",
      'Return JSON: {"steps":[{"title":"...","instruction":"...","sayOrType":"...|null","tip":"...|null","buttonHint":"...|null","tapZone":"open-app|mic|camera|upload|input|send|none","whereToTap":"...|null","whenToTap":"...|null"}]}',
    ]
      .filter(Boolean)
      .join("\n");
    try {
      const json = await this.chatJson(system, user);
      const rawSteps = Array.isArray(json.steps) ? json.steps : [];
      const steps: AiGuideStep[] = rawSteps
        .map((item, i): AiGuideStep | null => {
          const obj = item as Record<string, unknown>;
          const title = str(obj.title);
          const instruction = str(obj.instruction);
          if (!title || !instruction) return null;
          return {
            stepNumber: i + 1,
            title: title.slice(0, 120),
            instruction: instruction.slice(0, 1000),
            sayOrType: str(obj.sayOrType).slice(0, 2000) || null,
            tip: str(obj.tip).slice(0, 300) || null,
            buttonHint: str(obj.buttonHint).slice(0, 80) || null,
            tapZone: toTapZone(obj.tapZone),
            whereToTap: str(obj.whereToTap).slice(0, 160) || null,
            whenToTap: str(obj.whenToTap).slice(0, 160) || null,
          };
        })
        .filter((s): s is AiGuideStep => s !== null);
      return steps.length >= 2 ? steps : buildFallbackSteps(draft);
    } catch (error) {
      console.error("Groq buildSteps failed, using fallback:", error instanceof Error ? error.message : error);
      return buildFallbackSteps(draft);
    }
  }

  async practice(input: PracticeInput, context: PracticeContext): Promise<PracticeResult> {
    const langLabel = languageName(input.language);
    const system =
      "You are a warm, patient AI tutor helping a beginner or older adult practice asking AI for help. " +
      (langLabel
        ? "Always reply in natural " + langLabel + ". "
        : "Always reply in the same language as the learner's message. ") +
      "Keep sentences short, calm, and jargon-free. For medical or financial matters, gently remind them to confirm with a doctor, pharmacist, bank, or family member. " +
      'Return valid JSON only: {"reply":"2-5 short sentences","coachingTip":"1 short encouraging sentence"}';
    const user = [
      context.guideTitle ? "Current lesson: " + context.guideTitle : "",
      context.stepTitle ? "Current step: " + context.stepTitle : "",
      "Learner message: " + input.prompt,
    ]
      .filter(Boolean)
      .join("\n");
    try {
      const json = await this.chatJson(system, user);
      const reply = str(json.reply);
      const coachingTip = str(json.coachingTip);
      if (!reply || !coachingTip) throw new Error("empty Groq tutor response");
      return { reply: reply.slice(0, 4000), coachingTip: coachingTip.slice(0, 500), mode: "groq" };
    } catch (error) {
      console.error("Groq practice failed, using guided fallback:", error instanceof Error ? error.message : error);
      return guidedPractice(input, context);
    }
  }

  private async chatJson(system: string, user: string): Promise<Record<string, unknown>> {
    let response = await this.callCompletion(this.activeModel, system, user);
    if (response.status === 400 || response.status === 404) {
      const fallbackModel = await this.discoverAvailableModel();
      if (fallbackModel && fallbackModel !== this.activeModel) {
        this.activeModel = fallbackModel;
        response = await this.callCompletion(this.activeModel, system, user);
      }
    }
    if (!response.ok) throw new Error("Groq request failed (" + response.status + ")");
    const body = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const text = body.choices?.[0]?.message?.content ?? "";
    const cleaned = text.replace(/^\s*```(?:json)?/i, "").replace(/```\s*$/, "").trim();
    if (!cleaned) throw new Error("Groq returned an empty response");
    return JSON.parse(cleaned) as Record<string, unknown>;
  }

  private callCompletion(model: string, system: string, user: string): Promise<Response> {
    return fetch(GROQ_BASE_URL + "/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + this.apiKey,
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  }

  private async discoverAvailableModel(): Promise<string | null> {
    try {
      const res = await fetch(GROQ_BASE_URL + "/models", {
        headers: { Authorization: "Bearer " + this.apiKey },
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) return null;
      const body = (await res.json()) as { data?: Array<{ id?: string }> };
      const ids = (body.data ?? []).map((m) => m.id ?? "").filter(Boolean);
      const preferred = ids.find((id) => /llama-3\.3|llama-3\.1|llama3/i.test(id) && !/guard|whisper|tts/i.test(id));
      return preferred ?? ids.find((id) => !/whisper|tts|guard/i.test(id)) ?? null;
    } catch {
      return null;
    }
  }
}
