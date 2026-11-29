/** Drop every fight row older than the newest FIGHT_CAP. Idempotent.
 * Pre-compute the SQL with the param placeholder once so the same string never
 * gets re-compiled when the cap itself does not change between calls. */
export function trimFights(db: ChronicleDb): number {
  const res = chronicleStatement(db, `DELETE FROM fights
                                       WHERE id <= (SELECT MAX(id) - ? FROM fights)`)
    .run(FIGHT_CAP);
  return res?.changes ?? 0;
}
