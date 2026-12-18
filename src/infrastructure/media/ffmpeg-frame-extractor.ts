import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";
import path from "node:path";
import { promisify } from "node:util";
import type { FrameExtractor } from "../../application/ports.js";

const run = promisify(execFile);

async function probeDuration(videoPath: string): Promise<number> {
  const { stdout } = await run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", videoPath], { timeout: 20_000 });
  const duration = Number.parseFloat(stdout.trim());
  return Number.isFinite(duration) && duration > 0 ? duration : 0;
}

export class FfmpegFrameExtractor implements FrameExtractor {
  constructor(private readonly uploadsDir: string) {}

  /** Returns public /uploads URLs of extracted JPEG frames; empty if ffmpeg is unavailable or fails. */
  async extract(videoPath: string, count: number): Promise<string[]> {
    try {
      const duration = await probeDuration(videoPath);
      if (duration === 0) return [];
      const urls: string[] = [];
      for (let i = 0; i < count; i++) {
        const at = (duration * (i + 0.5)) / count;
        const name = "frame_" + Date.now().toString(36) + "_" + randomBytes(6).toString("hex") + ".jpg";
        await run(
          "ffmpeg",
          ["-v", "error", "-y", "-ss", at.toFixed(2), "-i", videoPath, "-frames:v", "1", "-vf", "scale='min(1280,iw)':-2", "-q:v", "3", path.join(this.uploadsDir, name)],
          { timeout: 30_000 },
        );
        urls.push("/uploads/" + name);
      }
      return urls;
    } catch (error) {
      console.warn("Frame extraction skipped:", error instanceof Error ? error.message : error);
      return [];
    }
  }
}
