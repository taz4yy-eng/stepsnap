import { DatabaseSync } from "node:sqlite";
import type { SopRepository } from "../../application/ports.js";
import { CAPTURE_MODES, type CaptureMode, type Sop, type SopListFilter, type SopRun, type SopStep } from "../../domain/sop.js";

interface SopRow {
  id: string;
  share_token: string;
  title: string;
  summary: string;
  folder: string;
  capture_mode: string;
  language: string;
  estimated_minutes: number;
  tools_required: string;
  safety_warnings: string;
  steps: string;
  created_at: string;
  updated_at: string;
}

function toCaptureMode(value: string): CaptureMode {
  return (CAPTURE_MODES as readonly string[]).includes(value) ? (value as CaptureMode) : "camera";
}

function rowToSop(row: SopRow): Sop {
  return {
    id: row.id,
    shareToken: row.share_token,
    title: row.title,
    summary: row.summary,
    folder: row.folder,
    captureMode: toCaptureMode(row.capture_mode),
    language: row.language,
    estimatedMinutes: Number(row.estimated_minutes),
    toolsRequired: JSON.parse(row.tools_required) as string[],
    safetyWarnings: JSON.parse(row.safety_warnings) as string[],
    steps: JSON.parse(row.steps) as SopStep[],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (ch) => "\\" + ch);
}

export class SqliteSopRepository implements SopRepository {
  private readonly db: DatabaseSync;

  constructor(databasePath: string) {
    this.db = new DatabaseSync(databasePath);
    this.db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS sops (
        id TEXT PRIMARY KEY,
        share_token TEXT NOT NULL UNIQUE,
        title TEXT NOT NULL,
        summary TEXT NOT NULL,
        folder TEXT NOT NULL,
        capture_mode TEXT NOT NULL,
        language TEXT NOT NULL,
        estimated_minutes INTEGER NOT NULL,
        tools_required TEXT NOT NULL,
        safety_warnings TEXT NOT NULL,
        steps TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_sops_folder ON sops(folder);
      CREATE TABLE IF NOT EXISTS sop_translations (
        sop_id TEXT NOT NULL REFERENCES sops(id) ON DELETE CASCADE,
        target_language TEXT NOT NULL,
        payload TEXT NOT NULL,
        created_at TEXT NOT NULL,
        PRIMARY KEY (sop_id, target_language)
      );
      CREATE TABLE IF NOT EXISTS sop_runs (
        id TEXT PRIMARY KEY,
        sop_id TEXT NOT NULL REFERENCES sops(id) ON DELETE CASCADE,
        completed_step_ids TEXT NOT NULL,
        duration_seconds INTEGER,
        completed_by TEXT,
        created_at TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_sop_runs_sop ON sop_runs(sop_id);
    `);
  }

  count(): number {
    const row = this.db.prepare("SELECT COUNT(*) AS n FROM sops").get() as { n: number };
    return Number(row.n);
  }

  list(filter: SopListFilter): Sop[] {
    const where: string[] = [];
    const params: string[] = [];
    if (filter.folder) {
      where.push("folder = ? COLLATE NOCASE");
      params.push(filter.folder);
    }
    if (filter.q) {
      where.push("(title LIKE ? ESCAPE '\\' OR summary LIKE ? ESCAPE '\\' OR folder LIKE ? ESCAPE '\\')");
      const like = "%" + escapeLike(filter.q) + "%";
      params.push(like, like, like);
    }
    const sql = "SELECT * FROM sops " + (where.length ? "WHERE " + where.join(" AND ") : "") + " ORDER BY updated_at DESC";
    return (this.db.prepare(sql).all(...params) as unknown as SopRow[]).map(rowToSop);
  }

  findById(id: string): Sop | null {
    const row = this.db.prepare("SELECT * FROM sops WHERE id = ?").get(id) as unknown as SopRow | undefined;
    return row ? rowToSop(row) : null;
  }

  findByShareToken(shareToken: string): Sop | null {
    const row = this.db.prepare("SELECT * FROM sops WHERE share_token = ?").get(shareToken) as unknown as SopRow | undefined;
    return row ? rowToSop(row) : null;
  }

  insert(sop: Sop): void {
    this.db
      .prepare(`INSERT INTO sops (id, share_token, title, summary, folder, capture_mode, language, estimated_minutes,
        tools_required, safety_warnings, steps, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(...this.columns(sop));
  }

  update(sop: Sop): void {
    this.db
      .prepare(`UPDATE sops SET share_token = ?, title = ?, summary = ?, folder = ?, capture_mode = ?, language = ?,
        estimated_minutes = ?, tools_required = ?, safety_warnings = ?, steps = ?, created_at = ?, updated_at = ? WHERE id = ?`)
      .run(...this.columns(sop).slice(1), sop.id);
  }

  delete(id: string): boolean {
    return Number(this.db.prepare("DELETE FROM sops WHERE id = ?").run(id).changes) > 0;
  }

  getTranslation(sopId: string, targetLanguage: string): Sop | null {
    const row = this.db
      .prepare("SELECT payload FROM sop_translations WHERE sop_id = ? AND target_language = ?")
      .get(sopId, targetLanguage) as { payload: string } | undefined;
    return row ? (JSON.parse(row.payload) as Sop) : null;
  }

  saveTranslation(sopId: string, targetLanguage: string, translated: Sop): void {
    this.db
      .prepare(`INSERT INTO sop_translations (sop_id, target_language, payload, created_at) VALUES (?, ?, ?, ?)
        ON CONFLICT(sop_id, target_language) DO UPDATE SET payload = excluded.payload, created_at = excluded.created_at`)
      .run(sopId, targetLanguage, JSON.stringify(translated), new Date().toISOString());
  }

  deleteTranslations(sopId: string): void {
    this.db.prepare("DELETE FROM sop_translations WHERE sop_id = ?").run(sopId);
  }

  insertRun(run: SopRun): void {
    this.db
      .prepare("INSERT INTO sop_runs (id, sop_id, completed_step_ids, duration_seconds, completed_by, created_at) VALUES (?, ?, ?, ?, ?, ?)")
      .run(run.id, run.sopId, JSON.stringify(run.completedStepIds), run.durationSeconds, run.completedBy, run.createdAt);
  }

  deleteRuns(sopId: string): void {
    this.db.prepare("DELETE FROM sop_runs WHERE sop_id = ?").run(sopId);
  }

  close(): void {
    this.db.close();
  }

  private columns(sop: Sop): Array<string | number> {
    return [
      sop.id,
      sop.shareToken,
      sop.title,
      sop.summary,
      sop.folder,
      sop.captureMode,
      sop.language,
      sop.estimatedMinutes,
      JSON.stringify(sop.toolsRequired),
      JSON.stringify(sop.safetyWarnings),
      JSON.stringify(sop.steps),
      sop.createdAt,
      sop.updatedAt,
    ];
  }
}
