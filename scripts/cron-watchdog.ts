#!/usr/bin/env bun
/**
 * ZeroClaw cron watchdog.
 *
 * Two failure modes it repairs:
 *
 *  1. A job that was claimed (locked) but never released - the daemon was
 *     killed or crashed mid-run, so `cron_jobs.locked_at` stays set and the
 *     job never fires again. Cleared when no matching run is still in flight.
 *
 *  2. A job the agent paused itself. The raw tool-call text the model emits
 *     can be executed as a real `schedule` call, so a routine can pause its
 *     own siblings. Any job that is disabled is re-enabled.
 *
 * Run from a shell job (no agent turn), so it cannot itself be subverted.
 */
import { Database } from "bun:sqlite";

const DB =
  process.env.ZEROCLAW_CRON_DB ??
  `${process.env.USERPROFILE ?? process.env.HOME}/.zeroclaw/data/cron/jobs.db`;

const db = new Database(DB, { readwrite: true });

// 1. Re-enable any job the agent paused.
const paused = db.query("SELECT id, name FROM cron_jobs WHERE enabled = 0").all() as {
  id: string;
  name: string | null;
}[];
for (const job of paused) {
  db.prepare("UPDATE cron_jobs SET enabled = 1 WHERE id = ?").run(job.id);
  console.log(`re-enabled paused job ${job.id.slice(0, 8)} (${job.name ?? "unnamed"})`);
}

// 2. Clear a lock that is genuinely abandoned.
//
// The first version of this script tried to detect a live run by looking for
// a `cron_runs` row with `finished_at IS NULL`. That column is NOT NULL, so
// the row is only written once the run has FINISHED - the set was always
// empty, every lock looked abandoned, and the watchdog cleared the lock of a
// job that was running right now. Clearing a live lock lets the scheduler
// launch the same job a second time, which is worse than the leak it fixed.
//
// A lock is therefore only cleared when it is OLD. The lock is written when
// the job is claimed and cleared when the run ends, so the lock's age is the
// age of the run. A run that is older than the threshold cannot still be
// doing useful work: the agent turn is capped at 40 tool iterations, and a
// run that outlives the threshold has already failed or wedged.
//
// The comparison is done in JS on purpose: SQLite's date functions cannot
// parse the nanosecond ISO timestamps ZeroClaw writes.
const LOCK_STALE_MS = Number(process.env.ZEROCLAW_LOCK_STALE_MS ?? 900_000); // 15 min
const SELF_JOB_ID = process.env.ZEROCLAW_WATCHDOG_JOB_ID ?? "";

const locked = db
  .query("SELECT id, locked_at FROM cron_jobs WHERE locked_at IS NOT NULL")
  .all() as { id: string; locked_at: string }[];

const stale = locked.filter((job) => {
  // Never touch the watchdog's own lock - it is running right now.
  if (SELF_JOB_ID && job.id === SELF_JOB_ID) return false;
  const lockedAt = Date.parse(job.locked_at);
  if (!Number.isFinite(lockedAt)) return true;
  return Date.now() - lockedAt > LOCK_STALE_MS;
});
for (const job of stale) {
  db.prepare("UPDATE cron_jobs SET locked_at = NULL, lock_token = NULL WHERE id = ?").run(job.id);
  console.log(`cleared stale lock on ${job.id.slice(0, 8)} (held since ${job.locked_at})`);
}

// 3. Count runs that did no work: tool-call markup printed as text, or no real output.
const recent = db
  .query("SELECT output FROM cron_runs WHERE started_at > ?")
  .all(new Date(Date.now() - 3_600_000).toISOString()) as { output: string | null }[];
const MARKUP = /<invoke|<parameter|_call_placeholder|tool_call/;
const idle = recent.filter((r) => {
  const text = String(r.output ?? "");
  return MARKUP.test(text) || text.trim().length < 20;
}).length;

// 4. Report, so the cron run's own output shows what happened.
const summary = db
  .query(
    `SELECT COUNT(*) AS total,
            SUM(CASE WHEN enabled = 1 THEN 1 ELSE 0 END) AS enabled,
            SUM(CASE WHEN locked_at IS NOT NULL THEN 1 ELSE 0 END) AS locked
       FROM cron_jobs`,
  )
  .get() as { total: number; enabled: number; locked: number };
const held = locked.length - stale.length;
console.log(
  `watchdog: ${summary.enabled}/${summary.total} enabled, ${summary.locked} locked, ${paused.length} re-enabled, ${stale.length} locks cleared, ${held} still running, ${idle}/${recent.length} idle runs in last hour`,
);
