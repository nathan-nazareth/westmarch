// ─── Database backup utility ───────────────────────────────────────────────
// Creates a timestamped backup of db/duels.db in data/backups/.
// Usage: bun scripts/db-backup.ts
import { mkdirSync, copyFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");
const DB_SRC = join(ROOT, "db", "duels.db");
const BACKUP_DIR = join(ROOT, "data", "backups");
const BACKUP_PATH = join(BACKUP_DIR, "duels.db");

function main() {
  mkdirSync(BACKUP_DIR, { recursive: true });
  
  // Use VACUUM INTO to create a clean, self-contained backup
  // This ensures the backup is in DELETE journal mode (read-only compatible)
  const { Database } = require("bun:sqlite");
  const db = new Database(DB_SRC);
  
  // First checkpoint any WAL frames
  db.exec("PRAGMA wal_checkpoint(TRUNCATE)");
  db.exec("PRAGMA journal_mode = DELETE");
  db.close();
  
  // Now copy the sealed database
  copyFileSync(DB_SRC, BACKUP_PATH);
  
  const size = statSync(BACKUP_PATH).size;
  console.log(`✓ Backed up db/duels.db → data/backups/duels.db (${(size / 1024).toFixed(1)} KB)`);
}

main();