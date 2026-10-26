// ── Prepare files for Vercel deployment ────────────────────────────────────
// The Bun server (server.ts) serves portraits from ./images at runtime, but
// the Vercel serverless function (api/[...path].ts) can only redirect
// portraits to files under ./public — Vercel's only static root. So here we:
//   1. mirror ./images into ./public/images (so redirects resolve),
//   2. refresh the slug → filename manifest,
//   3. snapshot the seeded DB into api/ so the function bundles it.
//
// The snapshot uses VACUUM INTO, which writes a clean, self-contained
// rollback-journal (DELETE-mode) database from a consistent read of the
// source — correct even if a dev server holds the source open in WAL mode,
// and never requiring exclusive access (byte-copying + flipping
// journal_mode used to deadlock the build: SQLITE_BUSY).
import { copyFileSync, mkdirSync, existsSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";

const root = process.cwd();
const IMAGES = join(root, "images");
const PUBLIC_IMAGES = join(root, "public", "images");
const DB_SRC = join(root, "db", "duels.db");
const DB_DST = join(root, "api", "db", "duels.db");
const MANIFEST = join(root, "data", "images.json");
const IMG_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"]);

// 1. Mirror images/ → public/images/ so the serverless redirect resolves.
if (!existsSync(IMAGES)) throw new Error("images/ directory not found");
if (!existsSync(DB_SRC)) throw new Error("db/duels.db not found — run `bun run seed` first");
mkdirSync(PUBLIC_IMAGES, { recursive: true });
let copied = 0;
for (const f of readdirSync(IMAGES)) {
  const ext = "." + f.split(".").pop().toLowerCase();
  if (IMG_EXTS.has(ext)) {
    copyFileSync(join(IMAGES, f), join(PUBLIC_IMAGES, f));
    copied++;
  }
}
console.log(`Synced ${copied} images from images/ -> public/images/`);

// 2. Refresh the slug → filename manifest. (Connection is closed when done —
//    a lingering handle on the source is what used to break step 3.)
const normalize = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");
const stem = (f) => f.replace(/\.[^.]+$/, "");
const manifestDb = new DatabaseSync(DB_SRC, { readOnly: true });
const chars = manifestDb.prepare("SELECT slug, name, aliases_norm FROM characters").all();
manifestDb.close();
const files = readdirSync(IMAGES).filter((f) => IMG_EXTS.has("." + f.split(".").pop().toLowerCase()));
const map = {};
for (const c of chars) {
  const variants = new Set([clean(c.slug), clean(normalize(c.name))]);
  for (const a of (c.aliases_norm || "").split(",")) {
    const t = clean(a.trim());
    if (t) variants.add(t);
  }
  for (const f of files) {
    if (variants.has(clean(normalize(stem(f))))) { map[c.slug] = f; break; }
  }
}
mkdirSync(join(root, "data"), { recursive: true });
writeFileSync(MANIFEST, JSON.stringify(map, null, 2));
console.log(`data/images.json: ${Object.keys(map).length} portraits mapped`);

// 3. Snapshot the database into api/db/ for the serverless function.
//    Vercel mounts the function read-only, and a WAL-mode database cannot
//    create its -wal/-shm sidecars there — VACUUM INTO always emits a
//    rollback-journal (DELETE-mode) file, ideal for the read-only mount.
mkdirSync(join(root, "api", "db"), { recursive: true });
rmSync(DB_DST, { force: true });
const src = new DatabaseSync(DB_SRC, { readOnly: true });
src.exec(`VACUUM INTO '${DB_DST.replaceAll("'", "''")}'`);
src.close();

// Verify the snapshot: rollback journal mode and a non-empty roster.
const check = new DatabaseSync(DB_DST, { readOnly: true });
const mode = check.prepare("PRAGMA journal_mode").get();
const n = check.prepare("SELECT COUNT(*) AS n FROM characters").get();
check.close();
if (String(mode.journal_mode) !== "delete") {
  console.error(`Snapshot verification failed: journal_mode=${JSON.stringify(mode)}`);
  process.exit(1);
}
if (!n || n.n === 0) {
  console.error("Snapshot verification failed: characters table is empty");
  process.exit(1);
}
console.log(`Snapshotted db/duels.db -> api/db/duels.db (DELETE journal mode, ${n.n} characters)`);

console.log("Vercel preparation complete");
