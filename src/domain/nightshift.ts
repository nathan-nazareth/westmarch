// ─── Night-shift status — the board the ten sessions report to ─────────────
// Each session writes its own small JSON file into data/nightshift/ and the
// board reads them all. Nothing polls: the file mtimes are read once per
// request and the browser ticks its own clock locally, so a running shift
// costs nothing to watch.
//
// A session's file is the single source of truth for "is this one done?".
// It is written by the session itself, never assumed by the board.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

export type SessionState = "working" | "done" | "blocked" | "idle";

export interface SessionReport {
  id: string;
  title: string;
  scope: string;
  state: SessionState;
  /** What the session has finished so far, in its own words. */
  summary: string;
  /** ISO timestamp of the last heartbeat. */
  updatedAt: string;
  /** ISO timestamp of when the session started. */
  startedAt: string;
  /** Free-form notes: what it did, what it found, what it could not do. */
  notes: string[];
  /** Check results the session ran and passed, e.g. { lore: "59/59" }. */
  checks: Record<string, string>;
  /** How many commits the session made. */
  commits: number;
}

export interface NightShift {
  /** ISO timestamp when the shift started. */
  startedAt: string;
  /** ISO timestamp the shift is scheduled to end. */
  endsAt: string;
  sessions: SessionReport[];
  /** Aggregate counts for the board's summary line. */
  totals: {
    sessions: number;
    working: number;
    done: number;
    blocked: number;
    idle: number;
    /** Sessions whose last heartbeat is older than this — stale, not done. */
    stale: number;
  };
}

/** A heartbeat older than this means the session has gone quiet. */
export const STALE_AFTER_MS = 45 * 60 * 1000;

/**
 * Read every session report in `dir`. A missing or malformed file is reported
 * as an idle session rather than an error — the board must never break
 * because one session wrote its file badly.
 */
export function readNightShift(dir: string, window: { startedAt: string; endsAt: string }): NightShift {
  const sessions: SessionReport[] = [];
  let files: string[] = [];
  try {
    files = readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
  } catch { /* no shift running yet */ }

  for (const f of files) {
    try {
      const raw = JSON.parse(readFileSync(join(dir, f), "utf-8")) as Partial<SessionReport>;
      sessions.push({
        id: String(raw.id ?? f.replace(/\.json$/, "")),
        title: String(raw.title ?? f.replace(/\.json$/, "")),
        scope: String(raw.scope ?? ""),
        state: (["working", "done", "blocked", "idle"] as const).includes(raw.state as SessionState)
          ? (raw.state as SessionState) : "idle",
        summary: String(raw.summary ?? ""),
        updatedAt: String(raw.updatedAt ?? ""),
        startedAt: String(raw.startedAt ?? ""),
        notes: Array.isArray(raw.notes) ? raw.notes.map(String) : [],
        checks: raw.checks && typeof raw.checks === "object" ? raw.checks as Record<string, string> : {},
        commits: Number(raw.commits ?? 0),
      });
    } catch {
      sessions.push({
        id: f.replace(/\.json$/, ""), title: f.replace(/\.json$/, ""), scope: "",
        state: "idle", summary: "unreadable status file", updatedAt: "", startedAt: "",
        notes: [], checks: {}, commits: 0,
      });
    }
  }

  const now = Date.now();
  const totals = {
    sessions: sessions.length,
    working: sessions.filter((s) => s.state === "working").length,
    done: sessions.filter((s) => s.state === "done").length,
    blocked: sessions.filter((s) => s.state === "blocked").length,
    idle: sessions.filter((s) => s.state === "idle").length,
    // Stale means "was working and has gone quiet" — a session that never
    // started is idle, not stale.
    stale: sessions.filter((s) => {
      if (s.state === "done" || s.state === "idle") return false;
      const t = Date.parse(s.updatedAt);
      return !t || now - t > STALE_AFTER_MS;
    }).length,
  };

  return { startedAt: window.startedAt, endsAt: window.endsAt, sessions, totals };
}

/** The shift window — when the night began and when it should end. */
export function shiftWindow(dataDir: string): { startedAt: string; endsAt: string } {
  try {
    const raw = JSON.parse(readFileSync(join(dataDir, "nightshift.json"), "utf-8"));
    return { startedAt: String(raw.startedAt ?? ""), endsAt: String(raw.endsAt ?? "") };
  } catch {
    return { startedAt: "", endsAt: "" };
  }
}

/** When a session file was last touched, for the board's staleness column. */
export function fileAge(dir: string, id: string): number | null {
  try {
    return Date.now() - statSync(join(dir, `${id}.json`)).mtimeMs;
  } catch {
    return null;
  }
}
