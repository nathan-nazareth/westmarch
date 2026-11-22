// ─── Database backup utility ───────────────────────────────────────────────
import { mkdirSync, copyFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { db } from "./index.js";

const ROOT = join(import.meta.dir, "..", "..");
const BACKUP_DIR = join(ROOT, "data", "backups");
const BACKUP_PATH = join(BACKUP_DIR, "duels.db");

export async function backupDatabase() {
  mkdirSync(BACKUP_DIR, { recursive: true });
  
  // Checkpoint WAL frames and ensure DELETE mode for read-only compatibility
  db.exec("PRAGMA wal_checkpoint(TRUNCATE)");
  db.exec("PRAGMA journal_mode = DELETE");
  
  // Copy the sealed database
  copyFileSync(join(ROOT, "db", "duels.db"), BACKUP_PATH);
  
  const size = statSync(BACKUP_PATH).size;
  console.log(`✓ Backed up db/duels.db → data/backups/duels.db (${(size / 1024).toFixed(1)} KB)`);
}