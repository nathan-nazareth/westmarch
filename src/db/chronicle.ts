// ─── The chronicle — the arena's bounded memory ─────────────────────────────
// Every duel the writable server judges is recorded in the `fights` table.
// That table lives inside db/duels.db, which is committed to the repository
// and bundled into the Cloudflare Worker, so it cannot be allowed to grow
// with the arena: an hour of dueling writes ~110,000 rows (~9 MB) and the
// deploy would carry all of it forever.
//
// Two numbers therefore live apart:
//
//   · the ROWS kept — the newest FIGHT_CAP fights, enough for the history
//     panel and any page that wants recent bouts;
//   · the TOTAL judged — MAX(id). The bounded table always retains the
//     newest rows, so SQLite's implicit rowid remains greater than every
//     historical id and the highest id is the count of duels ever judged,
//     even after the old rows are gone. That is the number the footer shows,
//     and it never goes backwards.

export interface ChronicleDb {
  prepare(sql: string): {
    run(...params: any[]): any;
    get(...params: any[]): any;
  };
}

/** Rows of fight history the database keeps. */
export const FIGHT_CAP = 5000;

/** How many new rows may pile up before the next trim runs (batching keeps
 *  the hot duel path free of a DELETE on every request). */
export const FIGHT_SLACK = 1024;

/** Total duels ever judged — the highest id ever handed out. */
export function fightTotal(db: ChronicleDb): number {
  const row = db.prepare("SELECT MAX(id) AS n FROM fights").get() as { n: number | null } | undefined;
  return row?.n ?? 0;
}

/** Drop every fight row older than the newest FIGHT_CAP. Idempotent. */
export function trimFights(db: ChronicleDb): number {
  // Compute the cutoff in the DELETE itself: one SQLite statement instead of
  // a separate MAX(id) query followed by a write, with no gap between reads.
  const res = db.prepare(`DELETE FROM fights
                          WHERE id <= (SELECT MAX(id) - ? FROM fights)`).run(FIGHT_CAP);
  return res?.changes ?? 0;
}
