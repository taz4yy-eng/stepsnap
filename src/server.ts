import { mkdirSync } from "node:fs";
import { SopService } from "./application/sop-service.js";
import { DemoAiProvider } from "./infrastructure/ai/demo-ai-provider.js";
import { GeminiAiProvider } from "./infrastructure/ai/gemini-ai-provider.js";
import { loadConfig } from "./infrastructure/config.js";
import { SqliteSopRepository } from "./infrastructure/db/sqlite-sop-repository.js";
import { FfmpegFrameExtractor } from "./infrastructure/media/ffmpeg-frame-extractor.js";
import { seedIfEmpty } from "./infrastructure/seed/seed.js";
import { createApp } from "./presentation/http/app.js";

const config = loadConfig();
mkdirSync(config.uploadsDir, { recursive: true });

const repo = new SqliteSopRepository(config.databasePath);
seedIfEmpty(repo, config.uploadsDir);

const ai = config.geminiApiKey ? new GeminiAiProvider(config.geminiApiKey, config.geminiModel) : new DemoAiProvider();
const service = new SopService(repo, ai, new FfmpegFrameExtractor(config.uploadsDir), config.publicBaseUrl);
const server = createApp(service, config).listen(config.port, () => {
  console.log("StepSnap API listening on port " + config.port + " (AI mode: " + ai.mode + ", public URL: " + config.publicBaseUrl + ")");
});

function shutdown(signal: string): void {
  console.log("Received " + signal + ", shutting down");
  server.close(() => {
    repo.close();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
