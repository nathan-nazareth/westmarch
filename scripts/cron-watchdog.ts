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
const paused = db.query("SELECT id, name FROM cron_jobs WHERE enabled = 0").all();
for (const job of paused) {
  db.prepare("UPDATE cron_jobs SET enabled = 1 WHERE id = ?").run(job.id);
  console.log(`re-enabled paused job ${job.id.slice(0, 8)} (${job.name ?? "unnamed"})`);
}

// 2. Clear a lock whose run is no longer in flight. The comparison is done in
// JS on purpose: SQLite's date functions cannot parse the nanosecond ISO
// timestamps ZeroClaw writes, and a string comparison across the two
// timestamp formats would silently treat every live run as finished.
const locked = db
  .query("SELECT id, locked_at FROM cron_jobs WHERE locked_at IS NOT NULL")
  .all();
const active = db
  .query("SELECT job_id, started_at FROM cron_runs WHERE finished_at IS NULL")
  .all()
  .map((run) => ({
    jobId: run.job_id,
    startedAt: Date.parse(run.started_at),
  }))
  .filter((run) => Number.isFinite(run.startedAt));

const stale = locked.filter((job) => {
  const lockedAt = Date.parse(job.locked_at);
  if (!Number.isFinite(lockedAt)) return true;
  // A run started within a minute of the claim and still open is live work.
  return !active.some(
    (run) => run.jobId === job.id && Math.abs(run.startedAt - lockedAt) < 120_000,
  );
});
for (const job of stale) {
  db.prepare("UPDATE cron_jobs SET locked_at = NULL, lock_token = NULL WHERE id = ?").run(job.id);
  console.log(`cleared stale lock on ${job.id.slice(0, 8)} (held since ${job.locked_at})`);
}

// 3. Report, so the cron run's own output shows what happened.
const summary = db
  .query(
    `SELECT COUNT(*) AS total,
            SUM(CASE WHEN enabled = 1 THEN 1 ELSE 0 END) AS enabled,
            SUM(CASE WHEN locked_at IS NOT NULL THEN 1 ELSE 0 END) AS locked
       FROM cron_jobs`,
  )
  .get();
console.log(
  `watchdog: ${summary.enabled}/${summary.total} enabled, ${summary.locked} locked, ${paused.length} re-enabled, ${stale.length} locks cleared`,
);
