import { readFile, stat } from "node:fs/promises";
import type { GenerateSopRequest, GeneratedSop, SopAiProvider, TranslatableContent, UploadedMedia } from "../../application/ports.js";
import { UpstreamError } from "../../domain/sop.js";

const API_BASE = "https://generativelanguage.googleapis.com";
const INLINE_LIMIT_BYTES = 18 * 1024 * 1024;
const REQUEST_TIMEOUT_MS = 180_000;

type Part = { text: string } | { inlineData: { mimeType: string; data: string } } | { fileData: { mimeType: string; fileUri: string } };

interface GeminiFile {
  name: string;
  uri: string;
  state: "PROCESSING" | "ACTIVE" | "FAILED" | string;
}

const SOP_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    summary: { type: "STRING" },
    folder: { type: "STRING" },
    estimatedMinutes: { type: "INTEGER" },
    toolsRequired: { type: "ARRAY", items: { type: "STRING" } },
    safetyWarnings: { type: "ARRAY", items: { type: "STRING" } },
    steps: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          title: { type: "STRING" },
          instruction: { type: "STRING" },
          timestampSec: { type: "INTEGER" },
          isSafetyCritical: { type: "BOOLEAN" },
          warningText: { type: "STRING", nullable: true },
          imageIndex: { type: "INTEGER", nullable: true },
          whereToTap: { type: "STRING", nullable: true },
          whenToTap: { type: "STRING", nullable: true },
          whatToSay: { type: "STRING", nullable: true },
        },
        required: ["title", "instruction", "timestampSec", "isSafetyCritical"],
      },
    },
  },
  required: ["title", "summary", "folder", "estimatedMinutes", "toolsRequired", "safetyWarnings", "steps"],
};

const TRANSLATION_SCHEMA = {
  type: "OBJECT",
  properties: {
    title: { type: "STRING" },
    summary: { type: "STRING" },
    folder: { type: "STRING" },
    toolsRequired: { type: "ARRAY", items: { type: "STRING" } },
    safetyWarnings: { type: "ARRAY", items: { type: "STRING" } },
    steps: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          title: { type: "STRING" },
          instruction: { type: "STRING" },
          warningText: { type: "STRING", nullable: true },
          whereToTap: { type: "STRING", nullable: true },
          whenToTap: { type: "STRING", nullable: true },
          whatToSay: { type: "STRING", nullable: true },
        },
        required: ["title", "instruction"],
      },
    },
  },
  required: ["title", "summary", "folder", "toolsRequired", "safetyWarnings", "steps"],
};

function str(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value.trim() : fallback;
}

function strList(value: unknown): string[] {
  return Array.isArray(value) ? value.map((v) => str(v)).filter(Boolean) : [];
}

function parseJson(text: string): Record<string, unknown> {
  const cleaned = text.replace(/^\s*\`\`\`(?:json)?/i, "").replace(/\`\`\`\s*$/, "").trim();
  try {
    return JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    throw new UpstreamError("AI provider returned invalid JSON");
  }
}

export class GeminiAiProvider implements SopAiProvider {
  readonly mode = "gemini" as const;

  constructor(
    private readonly apiKey: string,
    private readonly model: string,
  ) {}

  async generateSop(request: GenerateSopRequest, stepImageUrls: string[]): Promise<GeneratedSop> {
    const mediaParts: Part[] = [];
    for (const media of request.media) {
      if (media.kind === "other") continue;
      mediaParts.push(await this.mediaPart(media));
    }

    const prompt = [
      "You are an expert operations trainer. Turn the attached recording (video, audio narration and/or photos) into a clear Standard Operating Procedure (SOP) for frontline staff.",
      "Write ALL output text in the language with code \"" + request.language + "\".",
      "Capture mode: " + request.captureMode + " (camera = filming physical work, screen = phone screen recording, voice_photos = voice notes plus photos).",
      request.title ? "Suggested title: " + request.title : "Create a short, specific title.",
      request.folder ? "Folder: " + request.folder : "Suggest a short folder name (department or area).",
      request.notes ? "Author notes: " + request.notes : "",
      "There are " + stepImageUrls.length + " candidate step images available, indexed from 0 in chronological order. For each step set imageIndex to the best matching image, or null.",
      "Produce 3–15 ordered steps. Each instruction is 1–3 imperative sentences with concrete details (quantities, times, button names). Also populate whereToTap (exact button/spot to tap or touch), whenToTap (exact timing cue), and whatToSay (exact phrase to say/type/log if applicable, else null). timestampSec is the second in the recording where the step starts (0 if unknown).",
      "Mark isSafetyCritical true and fill warningText only for steps with real safety risks. Remove filler words. Return JSON only.",
    ]
      .filter(Boolean)
      .join("\n");

    const json = await this.generate([{ text: prompt }, ...mediaParts], SOP_SCHEMA);
    const rawSteps = Array.isArray(json.steps) ? (json.steps as Array<Record<string, unknown>>) : [];
    if (rawSteps.length === 0) throw new UpstreamError("AI provider returned a SOP without steps");

    return {
      title: str(json.title) || request.title || "SOP",
      summary: str(json.summary),
      folder: request.folder?.trim() || str(json.folder) || "General",
      estimatedMinutes: Math.max(1, Math.round(Number(json.estimatedMinutes) || Math.ceil(rawSteps.length * 1.5))),
      toolsRequired: strList(json.toolsRequired),
      safetyWarnings: strList(json.safetyWarnings),
      steps: rawSteps.map((s, i) => {
        const idx = typeof s.imageIndex === "number" && Number.isInteger(s.imageIndex) ? s.imageIndex : null;
        const warning = str(s.warningText) || null;
        return {
          title: str(s.title) || "Step " + (i + 1),
          instruction: str(s.instruction),
          timestampSec: Math.max(0, Math.round(Number(s.timestampSec) || 0)),
          isSafetyCritical: s.isSafetyCritical === true || warning !== null,
          warningText: warning,
          imageIndex: idx !== null && idx >= 0 && idx < stepImageUrls.length ? idx : null,
          whereToTap: str(s.whereToTap) || null,
          whenToTap: str(s.whenToTap) || null,
          whatToSay: str(s.whatToSay) || null,
        };
      }),
    };
  }

  async translateSop(content: TranslatableContent, sourceLanguage: string, targetLanguage: string): Promise<TranslatableContent> {
    const prompt = [
      "Translate this SOP JSON from language \"" + sourceLanguage + "\" to language \"" + targetLanguage + "\".",
      "Keep the meaning, tone and ordering exactly; keep the same number of array items; keep null warningText as null. Do not translate brand names. Return JSON only.",
      JSON.stringify(content),
    ].join("\n");
    const json = await this.generate([{ text: prompt }], TRANSLATION_SCHEMA);
    const steps = Array.isArray(json.steps) ? (json.steps as Array<Record<string, unknown>>) : [];
    if (steps.length !== content.steps.length) throw new UpstreamError("AI translation returned a different number of steps");
    return {
      title: str(json.title, content.title),
      summary: str(json.summary, content.summary),
      folder: str(json.folder, content.folder),
      toolsRequired: strList(json.toolsRequired),
      safetyWarnings: strList(json.safetyWarnings),
      steps: steps.map((s, i) => ({
        title: str(s.title, content.steps[i]?.title),
        instruction: str(s.instruction, content.steps[i]?.instruction),
        warningText: s.warningText === null || s.warningText === undefined ? (content.steps[i]?.warningText ? str(s.warningText) || null : null) : str(s.warningText) || null,
      })),
    };
  }

  private async generate(parts: Part[], schema: object): Promise<Record<string, unknown>> {
    const response = await this.fetchJson(API_BASE + "/v1beta/models/" + encodeURIComponent(this.model) + ":generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": this.apiKey },
      body: JSON.stringify({
        contents: [{ role: "user", parts }],
        generationConfig: { responseMimeType: "application/json", responseSchema: schema, temperature: 0.2 },
      }),
    });
    const candidates = response.candidates as Array<{ content?: { parts?: Array<{ text?: string }> } }> | undefined;
    const text = candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
    if (!text) throw new UpstreamError("AI provider returned an empty response");
    return parseJson(text);
  }

  private async mediaPart(media: UploadedMedia): Promise<Part> {
    const size = (await stat(media.path)).size;
    if (size <= INLINE_LIMIT_BYTES && media.kind === "image") {
      return { inlineData: { mimeType: media.mimeType, data: (await readFile(media.path)).toString("base64") } };
    }
    if (size <= INLINE_LIMIT_BYTES && media.kind === "audio") {
      return { inlineData: { mimeType: media.mimeType, data: (await readFile(media.path)).toString("base64") } };
    }
    const file = await this.uploadFile(media, size);
    return { fileData: { mimeType: media.mimeType, fileUri: file.uri } };
  }

  private async uploadFile(media: UploadedMedia, size: number): Promise<GeminiFile> {
    const start = await fetch(API_BASE + "/upload/v1beta/files", {
      method: "POST",
      headers: {
        "x-goog-api-key": this.apiKey,
        "X-Goog-Upload-Protocol": "resumable",
        "X-Goog-Upload-Command": "start",
        "X-Goog-Upload-Header-Content-Length": String(size),
        "X-Goog-Upload-Header-Content-Type": media.mimeType,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ file: { display_name: "stepsnap-media" } }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    const uploadUrl = start.headers.get("x-goog-upload-url");
    if (!start.ok || !uploadUrl) throw new UpstreamError("AI media upload could not be started (" + start.status + ")");

    const upload = await fetch(uploadUrl, {
      method: "POST",
      headers: { "Content-Length": String(size), "X-Goog-Upload-Offset": "0", "X-Goog-Upload-Command": "upload, finalize" },
      body: await readFile(media.path),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!upload.ok) throw new UpstreamError("AI media upload failed (" + upload.status + ")");
    let file = ((await upload.json()) as { file: GeminiFile }).file;

    for (let attempt = 0; file.state === "PROCESSING" && attempt < 60; attempt++) {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const poll = await fetch(API_BASE + "/v1beta/" + file.name, {
        headers: { "x-goog-api-key": this.apiKey },
        signal: AbortSignal.timeout(30_000),
      });
      if (!poll.ok) throw new UpstreamError("AI media processing status failed (" + poll.status + ")");
      file = (await poll.json()) as GeminiFile;
    }
    if (file.state !== "ACTIVE") throw new UpstreamError("AI media processing did not complete");
    return file;
  }

  private async fetchJson(url: string, init: RequestInit): Promise<Record<string, unknown>> {
    let response: Response;
    try {
      response = await fetch(url, { ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
    } catch {
      throw new UpstreamError("AI provider is unreachable");
    }
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error("Gemini error", response.status, detail.slice(0, 500));
      throw new UpstreamError("AI provider request failed (" + response.status + ")");
    }
    return (await response.json()) as Record<string, unknown>;
  }
}
