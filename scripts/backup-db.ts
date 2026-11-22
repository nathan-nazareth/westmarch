// ─── Backup the duels database ─────────────────────────────────────────────
// Creates a copy of db/duels.db in data/backups/ with a timestamp.
import { Database } from "bun:sqlite";
import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const srcDb = join(root, "db", "duels.db");
const backupDir = join(root, "data", "backups");
const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
const backupPath = join(backupDir, `duels-${timestamp}.db`);

// Ensure source exists
if (!existsSync(srcDb)) {
  console.error("db/duels.db not found — run `bun run seed` first");
  process.exit(1);
}

// Ensure backup directory exists
mkdirSync(backupDir, { recursive: true });

// Open the source database and ensure it's checkpointed (no WAL files)
const db = new Database(srcDb);
// Force checkpoint and switch to DELETE mode for clean copy
// This ensures the db file is self-contained for read-only access
db.exec("PRAGMA wal_checkpoint(TRUNCATE);");
db.exec("PRAGMA journal_mode = DELETE;");
db.close();

// Now copy the file (it should be a clean standalone file)
copyFileSync(srcDb, backupPath);

// Also write to the canonical backup path
const canonicalBackup = join(backupDir, "duels.db");
copyFileSync(backupPath, canonicalBackup);

console.log(`✅ Backup created: ${backupPath}`);
console.log(`✅ Canonical backup: ${canonicalBackup}`);
||||||| c6c48c4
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

  // SQLite's backup API: create a new database and copy page-by-page
  const backupDb = new Database(backupPath);
  try {
    // Use the backup API - this is the proper way to backup SQLite databases
    // It creates a consistent snapshot even if the source DB is being written to
    db.backup(backupPath);
    console.log(`✅ Backed up to ${backupPath}`);
  } finally {
    backupDb.close();
  }

  return backupPath;
}

// If run directly, perform backup
if (import.meta.main) {
  await backupDatabase();
}
