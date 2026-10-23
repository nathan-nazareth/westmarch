// ── Prepare files for Vercel deployment ────────────────────────────────────
import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

// Copy database to api directory so it's guaranteed to be bundled
const dbSrc = join("db", "duels.db");
const dbDstDir = join("api", "db");
const dbDst = join(dbDstDir, "duels.db");

if (existsSync(dbSrc)) {
  mkdirSync(dbDstDir, { recursive: true });
  copyFileSync(dbSrc, join(dbDstDir, "duels.db"));
  console.log("Copied db/duels.db -> api/db/duels.db");
} else {
  console.error("Source database not found:", dbSrc);
  process.exit(1);
}

// Ensure images manifest is in data folder (already committed)
const manifestSrc = join("data", "images.json");
if (existsSync(manifestSrc)) {
  console.log("images.json manifest found");
} else {
  console.error("images.json manifest not found");
  process.exit(1);
}

console.log("Vercel preparation complete");