import { copyFileSync, existsSync } from "node:fs";
import path from "node:path";
import type { SopRepository } from "../../application/ports.js";
import type { Sop } from "../../domain/sop.js";
import { newShareToken, newSopId } from "../ids.js";
import { SEED_SOPS } from "./seed-data.js";

export function seedAssetsDir(): string {
  return path.resolve(__dirname, "../../../assets/seed");
}

export function seedIfEmpty(repo: SopRepository, uploadsDir: string): void {
  if (repo.count() > 0) return;
  const assets = seedAssetsDir();
  const base = Date.now();
  SEED_SOPS.forEach((seed, index) => {
    const createdAt = new Date(base - (SEED_SOPS.length - index) * 3_600_000).toISOString();
    const sop: Sop = {
      id: newSopId(),
      shareToken: newShareToken(),
      title: seed.title,
      summary: seed.summary,
      folder: seed.folder,
      captureMode: seed.captureMode,
      language: seed.language,
      estimatedMinutes: seed.estimatedMinutes,
      toolsRequired: seed.toolsRequired,
      safetyWarnings: seed.safetyWarnings,
      steps: seed.steps.map((step, i) => {
        const source = path.join(assets, step.image);
        const target = path.join(uploadsDir, "seed-" + step.image);
        if (existsSync(source)) copyFileSync(source, target);
        return {
          id: "step_" + (i + 1),
          order: i + 1,
          title: step.title,
          instruction: step.instruction,
          timestampSec: step.timestampSec,
          imageUrl: existsSync(target) ? "/uploads/seed-" + step.image : null,
          isSafetyCritical: step.isSafetyCritical,
          warningText: step.warningText,
        };
      }),
      createdAt,
      updatedAt: createdAt,
    };
    repo.insert(sop);
  });
}
