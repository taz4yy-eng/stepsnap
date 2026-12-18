import { DatabaseSync } from "node:sqlite";
import type { AiGuideRepository } from "../../application/ai-guide-ports.js";
import {
  AI_GUIDE_CATEGORIES,
  AI_GUIDE_DIFFICULTIES,
  type AiGuide,
  type AiGuideCategory,
  type AiGuideDifficulty,
  type AiGuideStep,
} from "../../domain/ai-guide.js";

interface AiGuideRow {
  id: string;
  share_token: string;
  title: string;
  subtitle: string;
  category: string;
  difficulty: string;
  estimated_minutes: number;
  language: string;
  is_built_in: number;
  created_by: string;
  steps_json: string;
  created_at: string;
  updated_at: string;
}

function toCategory(value: string): AiGuideCategory {
  return (AI_GUIDE_CATEGORIES as readonly string[]).includes(value) ? (value as AiGuideCategory) : "custom";
}

function toDifficulty(value: string): AiGuideDifficulty {
  return (AI_GUIDE_DIFFICULTIES as readonly string[]).includes(value) ? (value as AiGuideDifficulty) : "starter";
}

function rowToGuide(row: AiGuideRow): AiGuide {
  return {
    id: row.id,
    shareToken: row.share_token,
    title: row.title,
    subtitle: row.subtitle,
    category: toCategory(row.category),
    difficulty: toDifficulty(row.difficulty),
    estimatedMinutes: Number(row.estimated_minutes),
    language: row.language,
    isBuiltIn: Number(row.is_built_in) === 1,
    createdBy: row.created_by,
    steps: JSON.parse(row.steps_json) as AiGuideStep[],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export class SqliteAiGuideRepository implements AiGuideRepository {
  private readonly db: DatabaseSync;

  constructor(databasePath: string) {
    this.db = new DatabaseSync(databasePath);
    this.db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS ai_guides (
        id TEXT PRIMARY KEY,
        share_token TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        subtitle TEXT NOT NULL,
        category TEXT NOT NULL,
        difficulty TEXT NOT NULL,
        estimated_minutes INTEGER NOT NULL,
        language TEXT NOT NULL DEFAULT 'bg',
        is_built_in INTEGER NOT NULL DEFAULT 0,
        created_by TEXT NOT NULL,
        steps_json TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_ai_guides_language ON ai_guides(language);
    `);
  }

  list(language?: string): AiGuide[] {
    const order = " ORDER BY is_built_in ASC, created_at DESC";
    const rows = language
      ? this.db.prepare("SELECT * FROM ai_guides WHERE language = ?" + order).all(language)
      : this.db.prepare("SELECT * FROM ai_guides" + order).all();
    return (rows as unknown as AiGuideRow[]).map(rowToGuide);
  }

  findById(id: string): AiGuide | null {
    const row = this.db.prepare("SELECT * FROM ai_guides WHERE id = ?").get(id) as unknown as AiGuideRow | undefined;
    return row ? rowToGuide(row) : null;
  }

  findByShareToken(shareToken: string): AiGuide | null {
    const row = this.db.prepare("SELECT * FROM ai_guides WHERE share_token = ?").get(shareToken) as unknown as AiGuideRow | undefined;
    return row ? rowToGuide(row) : null;
  }

  countBuiltIn(): number {
    const row = this.db.prepare("SELECT COUNT(*) AS n FROM ai_guides WHERE is_built_in = 1").get() as { n: number };
    return Number(row.n);
  }

  insert(guide: AiGuide): void {
    this.db
      .prepare(`INSERT INTO ai_guides (id, share_token, title, subtitle, category, difficulty, estimated_minutes, language,
        is_built_in, created_by, steps_json, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(
        guide.id,
        guide.shareToken,
        guide.title,
        guide.subtitle,
        guide.category,
        guide.difficulty,
        guide.estimatedMinutes,
        guide.language,
        guide.isBuiltIn ? 1 : 0,
        guide.createdBy,
        JSON.stringify(guide.steps),
        guide.createdAt,
        guide.updatedAt,
      );
  }

  delete(id: string): boolean {
    return Number(this.db.prepare("DELETE FROM ai_guides WHERE id = ?").run(id).changes) > 0;
  }

  close(): void {
    this.db.close();
  }
}
