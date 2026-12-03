// ─── Database backup utility ───────────────────────────────────────────────
import { mkdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
import { db } from "./index.js";

const ROOT = join(import.meta.dirname ?? process.cwd(), "..", "..");
const BACKUP_DIR = join(ROOT, "data", "backups");

/** Snapshot the chronicle with `VACUUM INTO`: a consistent copy even while a
 *  writer is mid-transaction, which a plain copyFileSync could not promise.
 *  The default path is the tracked `data/backups/duels.db`; pass a timestamped
 *  path for snapshot-style backups. The target must not exist, so any stale
 *  file is removed first. */
export async function backupDatabase(backupPath = join(BACKUP_DIR, "duels.db")): Promise<string> {
  mkdirSync(BACKUP_DIR, { recursive: true });
  rmSync(backupPath, { force: true });
  db.exec(`VACUUM INTO ${JSON.stringify(backupPath)}`);
  const size = statSync(backupPath).size;
  console.log(`✓ Backed up db/duels.db → ${backupPath} (${(size / 1024).toFixed(1)} KB)`);
  return backupPath;
}
