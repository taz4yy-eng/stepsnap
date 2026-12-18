import { DatabaseSync } from "node:sqlite";
import type { AiGuideRepository } from "../../application/ai-guide-ports.js";
import {
  AI_GUIDE_ASSISTANTS,
  AI_GUIDE_CATEGORIES,
  AI_GUIDE_DIFFICULTIES,
  AI_GUIDE_TAP_ZONES,
  type AiGuide,
  type AiGuideAssistant,
  type AiGuideCategory,
  type AiGuideDifficulty,
  type AiGuideStep,
  type AiGuideTapZone,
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
  personal_note: string | null;
  what_ai_can_do: string | null;
  assistant: string | null;
  course_order: number | null;
  lesson_order: number | null;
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

function toTapZone(value: unknown): AiGuideTapZone {
  return typeof value === "string" && (AI_GUIDE_TAP_ZONES as readonly string[]).includes(value)
    ? (value as AiGuideTapZone)
    : "none";
}

function toAssistant(value: unknown): AiGuideAssistant {
  return typeof value === "string" && (AI_GUIDE_ASSISTANTS as readonly string[]).includes(value)
    ? (value as AiGuideAssistant)
    : "general";
}

function normalizeSteps(raw: AiGuideStep[]): AiGuideStep[] {
  return raw.map((s, i) => ({
    stepNumber: s.stepNumber ?? i + 1,
    title: s.title,
    instruction: s.instruction,
    sayOrType: s.sayOrType ?? null,
    tip: s.tip ?? null,
    buttonHint: s.buttonHint ?? null,
    tapZone: toTapZone(s.tapZone),
    whereToTap: s.whereToTap ?? null,
    whenToTap: s.whenToTap ?? null,
  }));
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
    personalNote: row.personal_note ?? null,
    whatAiCanDo: row.what_ai_can_do ?? null,
    assistant: toAssistant(row.assistant),
    courseOrder: Number(row.course_order ?? 99),
    lessonOrder: Number(row.lesson_order ?? 0),
    steps: normalizeSteps(JSON.parse(row.steps_json) as AiGuideStep[]),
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
        personal_note TEXT,
        what_ai_can_do TEXT,
        assistant TEXT NOT NULL DEFAULT 'general',
        course_order INTEGER NOT NULL DEFAULT 99,
        lesson_order INTEGER NOT NULL DEFAULT 0,
        steps_json TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_ai_guides_language ON ai_guides(language);
    `);
    this.ensureColumns();
  }

  private ensureColumns(): void {
    const columns = this.db.prepare("PRAGMA table_info(ai_guides)").all() as Array<{ name: string }>;
    const names = new Set(columns.map((c) => c.name));
    if (!names.has("personal_note")) {
      this.db.exec("ALTER TABLE ai_guides ADD COLUMN personal_note TEXT");
    }
    if (!names.has("what_ai_can_do")) {
      this.db.exec("ALTER TABLE ai_guides ADD COLUMN what_ai_can_do TEXT");
    }
    if (!names.has("assistant")) {
      this.db.exec("ALTER TABLE ai_guides ADD COLUMN assistant TEXT NOT NULL DEFAULT 'general'");
    }
    if (!names.has("course_order")) {
      this.db.exec("ALTER TABLE ai_guides ADD COLUMN course_order INTEGER NOT NULL DEFAULT 99");
    }
    if (!names.has("lesson_order")) {
      this.db.exec("ALTER TABLE ai_guides ADD COLUMN lesson_order INTEGER NOT NULL DEFAULT 0");
    }
  }

  list(language?: string): AiGuide[] {
    const order = " ORDER BY is_built_in DESC, course_order ASC, lesson_order ASC, created_at DESC";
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
        is_built_in, created_by, personal_note, what_ai_can_do, assistant, course_order, lesson_order, steps_json, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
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
        guide.personalNote ?? null,
        guide.whatAiCanDo ?? null,
        guide.assistant,
        guide.courseOrder,
        guide.lessonOrder,
        JSON.stringify(guide.steps),
        guide.createdAt,
        guide.updatedAt,
      );
  }

  upsertBuiltIn(guide: AiGuide): void {
    this.db
      .prepare(`INSERT INTO ai_guides (id, share_token, title, subtitle, category, difficulty, estimated_minutes, language,
        is_built_in, created_by, personal_note, what_ai_can_do, assistant, course_order, lesson_order, steps_json, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          share_token = excluded.share_token,
          title = excluded.title,
          subtitle = excluded.subtitle,
          category = excluded.category,
          difficulty = excluded.difficulty,
          estimated_minutes = excluded.estimated_minutes,
          language = excluded.language,
          is_built_in = 1,
          created_by = excluded.created_by,
          personal_note = excluded.personal_note,
          what_ai_can_do = excluded.what_ai_can_do,
          assistant = excluded.assistant,
          course_order = excluded.course_order,
          lesson_order = excluded.lesson_order,
          steps_json = excluded.steps_json,
          updated_at = excluded.updated_at`)
      .run(
        guide.id,
        guide.shareToken,
        guide.title,
        guide.subtitle,
        guide.category,
        guide.difficulty,
        guide.estimatedMinutes,
        guide.language,
        guide.createdBy,
        guide.personalNote ?? null,
        guide.whatAiCanDo ?? null,
        guide.assistant,
        guide.courseOrder,
        guide.lessonOrder,
        JSON.stringify(guide.steps),
        guide.createdAt,
        guide.updatedAt,
      );
  }

  delete(id: string): boolean {
    const result = this.db.prepare("DELETE FROM ai_guides WHERE id = ? AND is_built_in = 0").run(id);
    return Number(result.changes) > 0;
  }

  close(): void {
    this.db.close();
  }
}
