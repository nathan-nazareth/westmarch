// ─── Data backup routine ──────────────────────────────────────────────────────
// Ensures duels.db backups are current.
//
// Usage:
//   node scripts/backup.mjs           # run the full routine
//   node scripts/backup.mjs --check   # only check staleness, don't create backup
//
// Routine:
//   1. git pull → fetch latest roster changes
//   2. Check data/backups/ for recent duels.db backup
//   3. If stale or missing, run `bun run seed --backup`
//   4. Commit updated backup with message "backup: Update duels.db"
import { spawnSync } from "node:child_process";
import { mkdirSync, opendirSync, statSync, existsSync, writeFileSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = process.cwd();
const BACKUP_DIR = join(ROOT, "data", "backups");
const DB_PATH = join(ROOT, "db", "duels.db");
const MAX_AGE_DAYS = 1; // Consider stale after 1 day

function log(...args) {
  console.log(`[backup] ${args.join(" ")}`);
}

function run(command, options = {}) {
  const result = spawnSync(command, {
    shell: true,
    cwd: ROOT,
    env: { ...process.env, PATH: process.env.PATH },
    ...options,
  });
  return {
    stdout: result.stdout.toString(),
    stderr: result.stderr.toString(),
    status: result.status,
  };
}

function getLatestBackup() {
  if (!existsSync(BACKUP_DIR)) return null;
  const files = readdirSync(BACKUP_DIR);
  const backupFiles = files.filter((f) => f.startsWith("duels.db."));
  if (backupFiles.length === 0) return null;
  
  let latest = null;
  let latestTime = 0;
  for (const name of backupFiles) {
    const fullPath = join(BACKUP_DIR, name);
    const mtime = statSync(fullPath).mtime.getTime();
    if (mtime > latestTime) {
      latestTime = mtime;
      latest = { name, path: fullPath, mtime };
    }
  }
  return latest;
}

function isStale(backup) {
  if (!backup) return true;
  const ageMs = Date.now() - backup.mtime;
  const maxAgeMs = MAX_AGE_DAYS * 24 * 60 * 60 * 1000;
  return ageMs > maxAgeMs;
}

function gitPull() {
  log("Running git pull...");
  const result = run("git pull");
  if (result.status !== 0) {
    log("WARNING: git pull failed or had no changes to pull");
    if (result.stderr) log(result.stderr.trim());
  } else {
    log("git pull completed");
  }
  return result.status === 0 || result.status === 1; // status 1 = already up to date
}

function seedAndBackup() {
  log("Running bun run seed --backup...");
  const result = run("bun run seed --backup");
  if (result.stdout) log(result.stdout.trim());
  if (result.stderr) log(result.stderr.trim());
  if (result.status !== 0) {
    log(`ERROR: seed failed with status ${result.status}`);
    process.exit(1);
  }
  log("Seed and backup completed");
}

function commitBackup(backupPath) {
  log(`Committing backup file ${backupPath}...`);
  const fileName = backupPath.split("/").pop();
  const result = run(`git add data/backups/${fileName} && git commit -m "backup: Update duels.db"`);
  if (result.status === 0) {
    log("Backup committed successfully");
    if (result.stdout) log(result.stdout.trim());
  } else if (result.status === 1) {
    log("Nothing to commit (backup already staged)");
  } else {
    log("ERROR: git commit failed");
    if (result.stderr) log(result.stderr.trim());
    process.exit(1);
  }
}

async function main() {
  const args = process.argv.slice(2);
  const checkOnly = args.includes("--check");

  log("=== Data backup routine ===");
  log(`Working directory: ${ROOT}`);
  log(`Backup directory: ${BACKUP_DIR}`);
  log(`Max backup age: ${MAX_AGE_DAYS} day(s)`);

  // Step 1: git pull
  gitPull();

  // Step 2: Check existing backup
  const backup = getLatestBackup();
  const stale = isStale(backup);
  log(`Latest backup: ${backup ? backup.name : "none"} (${stale ? "STALE" : "fresh"})`);

  if (checkOnly) {
    log("Check-only mode: exiting");
    process.exit(stale ? 1 : 0);
  }

  // Step 3: If stale, create new backup
  if (stale) {
    seedAndBackup();
    const newBackup = getLatestBackup();
    if (newBackup) {
      // Step 4: Commit the backup
      commitBackup(newBackup.path);
    }
  } else {
    log("Backup is current, nothing to do");
  }

  log("=== Backup routine complete ===");
}

main();