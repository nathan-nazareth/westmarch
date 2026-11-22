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