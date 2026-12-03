import type { DataFs } from "../api/platform.js";

export interface ShiftWindow {
  startedAt: string;
  endsAt: string;
}

export interface SessionReport {
  id: string;
  title: string;
  scope: string;
  state: "working" | "done" | "blocked" | "idle";
  summary: string;
  startedAt: string;
  updatedAt: string;
  notes: string[];
  checks: Record<string, string>;
  commits: number;
}

export interface NightShiftBoard {
  startedAt: string;
  endsAt: string;
  totals: {
    sessions: number;
    working: number;
    done: number;
    blocked: number;
    idle: number;
    stale: number;
  };
  sessions: SessionReport[];
}

const STALE_AFTER_MS = 45 * 60 * 1000;

export function shiftWindow(dataFs: DataFs): ShiftWindow {
  const raw = dataFs.readText("nightshift.json");
  if (!raw) return { startedAt: "", endsAt: "" };
  try {
    const parsed = JSON.parse(raw) as Partial<ShiftWindow>;
    return {
      startedAt: typeof parsed.startedAt === "string" ? parsed.startedAt : "",
      endsAt: typeof parsed.endsAt === "string" ? parsed.endsAt : "",
    };
  } catch {
    return { startedAt: "", endsAt: "" };
  }
}

function isStale(s: SessionReport): boolean {
  if (s.state === "done" || s.state === "idle" || !s.updatedAt) return false;
  const t = Date.parse(s.updatedAt);
  if (!Number.isFinite(t)) return false;
  return Date.now() - t > STALE_AFTER_MS;
}

export function readNightShift(dataFs: DataFs, window: ShiftWindow): NightShiftBoard {
  const files = dataFs
    .listDir("nightshift")
    .filter((f) => /^session-.*\.json$/i.test(f))
    .sort();

  const sessions: SessionReport[] = [];
  for (const f of files) {
    const raw = dataFs.readText(`nightshift/${f}`);
    if (!raw) continue;
    try {
      const s = JSON.parse(raw) as Partial<SessionReport>;
      const state =
        s.state === "working" || s.state === "done" || s.state === "blocked" || s.state === "idle"
          ? s.state
          : "idle";
      sessions.push({
        id: String(s.id ?? f.replace(/\.json$/i, "")),
        title: String(s.title ?? f),
        scope: String(s.scope ?? ""),
        state,
        summary: String(s.summary ?? ""),
        startedAt: String(s.startedAt ?? ""),
        updatedAt: String(s.updatedAt ?? ""),
        notes: Array.isArray(s.notes) ? s.notes.map(String) : [],
        checks: s.checks && typeof s.checks === "object" ? (s.checks as Record<string, string>) : {},
        commits: Number(s.commits ?? 0),
      });
    } catch {
      // Ignore malformed session status files.
    }
  }

  let working = 0;
  let done = 0;
  let blocked = 0;
  let idle = 0;
  let stale = 0;

  for (const s of sessions) {
    if (s.state === "working") working++;
    else if (s.state === "done") done++;
    else if (s.state === "blocked") blocked++;
    else idle++;
    if (isStale(s)) stale++;
  }

  return {
    startedAt: window.startedAt,
    endsAt: window.endsAt,
    totals: {
      sessions: sessions.length,
      working,
      done,
      blocked,
      idle,
      stale,
    },
    sessions,
  };
}
