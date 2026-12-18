import path from "node:path";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

export interface Config {
  port: number;
  publicBaseUrl: string;
  dataDir: string;
  uploadsDir: string;
  databasePath: string;
  geminiApiKey: string | null;
  geminiModel: string;
  groqApiKey: string | null;
  groqModel: string;
  maxUploadMb: number;
  pdfFontPath?: string;
  apiKey: string | null;
  supportEmail: string;
}

export function loadConfig(): Config {
  const port = Number.parseInt(process.env.PORT ?? "4000", 10);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) throw new Error("PORT must be a valid port number");
  const dataDir = path.resolve(process.env.DATA_DIR ?? path.resolve(__dirname, "../../data"));
  const maxUploadMb = Number.parseFloat(process.env.MAX_UPLOAD_MB ?? "200");
  return {
    port,
    publicBaseUrl: (process.env.PUBLIC_BASE_URL ?? "http://localhost:" + port).replace(/\/+$/, ""),
    dataDir,
    uploadsDir: path.join(dataDir, "uploads"),
    databasePath: path.join(dataDir, "stepsnap.db"),
    geminiApiKey: process.env.GEMINI_API_KEY?.trim() || null,
    geminiModel: process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash",
    groqApiKey: process.env.GROQ_API_KEY?.trim() || null,
    groqModel: process.env.GROQ_MODEL?.trim() || "llama-3.3-70b-versatile",
    maxUploadMb: Number.isFinite(maxUploadMb) && maxUploadMb > 0 ? maxUploadMb : 200,
    pdfFontPath: process.env.PDF_FONT_PATH?.trim() || undefined,
    apiKey: process.env.API_KEY?.trim() || null,
    supportEmail: process.env.SUPPORT_EMAIL?.trim() || "support@stepsnap.app",
  };
}
