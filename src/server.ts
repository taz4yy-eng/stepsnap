import { mkdirSync } from "node:fs";
import { AiGuideService } from "./application/ai-guide-service.js";
import { SopService } from "./application/sop-service.js";
import { DemoAiProvider } from "./infrastructure/ai/demo-ai-provider.js";
import { GeminiAiGuideTutor } from "./infrastructure/ai/gemini-ai-guide-tutor.js";
import { GeminiAiProvider } from "./infrastructure/ai/gemini-ai-provider.js";
import { GroqAiGuideTutor } from "./infrastructure/ai/groq-ai-guide-tutor.js";
import { GuidedAiGuideTutor } from "./infrastructure/ai/guided-ai-guide-tutor.js";
import { loadConfig } from "./infrastructure/config.js";
import { SqliteAiGuideRepository } from "./infrastructure/db/sqlite-ai-guide-repository.js";
import { SqliteSopRepository } from "./infrastructure/db/sqlite-sop-repository.js";
import { FfmpegFrameExtractor } from "./infrastructure/media/ffmpeg-frame-extractor.js";
import { seedAiGuidesIfMissing } from "./infrastructure/seed/ai-guide-seed.js";
import { seedIfEmpty } from "./infrastructure/seed/seed.js";
import { createApp } from "./presentation/http/app.js";

const config = loadConfig();
mkdirSync(config.uploadsDir, { recursive: true });

const repo = new SqliteSopRepository(config.databasePath);
seedIfEmpty(repo, config.uploadsDir);

const ai = config.geminiApiKey ? new GeminiAiProvider(config.geminiApiKey, config.geminiModel) : new DemoAiProvider();
const service = new SopService(repo, ai, new FfmpegFrameExtractor(config.uploadsDir), config.publicBaseUrl);
const guideRepo = new SqliteAiGuideRepository(config.databasePath);
seedAiGuidesIfMissing(guideRepo);

const tutor = config.geminiApiKey
  ? new GeminiAiGuideTutor(config.geminiApiKey, config.geminiModel)
  : config.groqApiKey
    ? new GroqAiGuideTutor(config.groqApiKey, config.groqModel)
    : new GuidedAiGuideTutor();

const guideService = new AiGuideService(guideRepo, tutor, config.publicBaseUrl);
const server = createApp(service, config, guideService).listen(config.port, () => {
  console.log(
    "StepSnap API listening on port " +
      config.port +
      " (AI mode: " +
      (tutor.mode === "guided" ? ai.mode : tutor.mode) +
      ", public URL: " +
      config.publicBaseUrl +
      ")",
  );
});

function shutdown(signal: string): void {
  console.log("Received " + signal + ", shutting down");
  server.close(() => {
    repo.close();
    guideRepo.close();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
