// ─── SQLite database backup ─────────────────────────────────────────────────
// Uses SQLite's online backup API to create a consistent snapshot of the
// database without locking it for long. The backup is written to data/backups/.
//
// Usage: bun scripts/backup-db.ts
//        bun run seed --backup  (seeds first, then backs up)

import { db } from "../src/db/index.js";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const BACKUP_DIR = join(import.meta.dir, "..", "data", "backups");
const DB_PATH = join(import.meta.dir, "..", "db", "duels.db");

function timestamp(): string {
  const now = new Date();
  return now.toISOString().replace(/[:.]/g, "-").slice(0, 19);
}

export async function backupDatabase(): Promise<string> {
  mkdirSync(BACKUP_DIR, { recursive: true });

  const backupPath = join(BACKUP_DIR, `duels-${timestamp()}.db`);

  // SQLite's VACUUM INTO: writes a consistent copy of the database to a new
  // file. It is the portable way to snapshot a database that may be being
  // written to, and it works on every SQLite build.
  db.exec(`VACUUM INTO ${JSON.stringify(backupPath)}`);
  console.log(`✅ Backed up to ${backupPath}`);

  return backupPath;
}

// If run directly, perform backup
if (import.meta.main) {
  await backupDatabase();
}