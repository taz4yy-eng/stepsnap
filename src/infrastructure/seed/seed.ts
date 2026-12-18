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
  if (repo.count() > 0) {
    // Gently backfill whereToTap / whenToTap / whatToSay on existing seeded SOPs when upgrading.
    const existing = repo.list({});
    for (const sop of existing) {
      const seed = SEED_SOPS.find((s) => s.title === sop.title);
      if (!seed) continue;
      const missingCues = sop.steps.every((st) => !st.whereToTap && !st.whenToTap && !st.whatToSay);
      if (!missingCues) continue;
      const upgradedSteps = sop.steps.map((st, i) => ({
        ...st,
        whereToTap: st.whereToTap ?? seed.steps[i]?.whereToTap ?? null,
        whenToTap: st.whenToTap ?? seed.steps[i]?.whenToTap ?? null,
        whatToSay: st.whatToSay ?? seed.steps[i]?.whatToSay ?? null,
      }));
      repo.update({ ...sop, steps: upgradedSteps, updatedAt: new Date().toISOString() });
    }
    return;
  }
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
          whereToTap: step.whereToTap ?? null,
          whenToTap: step.whenToTap ?? null,
          whatToSay: step.whatToSay ?? null,
        };
      }),
      createdAt,
      updatedAt: createdAt,
    };
    repo.insert(sop);
  });
}
