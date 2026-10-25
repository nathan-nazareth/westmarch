// ── Prepare files for Vercel deployment ────────────────────────────────────
// The Bun server (server.ts) serves portraits from ./images at runtime, but
// the Vercel serverless function (api/[...path].ts) can only redirect
// portraits to files under ./public — Vercel's only static root. So here we:
//   1. mirror ./images into ./public/images (so redirects resolve),
//   2. refresh the slug → filename manifest,
//   3. copy the seeded DB into api/ so the function bundles it.
import { copyFileSync, mkdirSync, existsSync, readdirSync, writeFileSync } from "node:fs";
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

// 2. Refresh the slug → filename manifest.
const normalize = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");
const stem = (f) => f.replace(/\.[^.]+$/, "");
const db = new DatabaseSync(DB_SRC, { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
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

// 3. Copy the database into api/ so the serverless function bundles it, and
//    make sure it opens in a mode that survives Vercel's read-only runtime.
//    WAL mode needs write access to the directory (for -wal/-shm files), so we
//    checkpoint WAL into the main file and switch to the rollback journal
//    (DELETE) mode that works from a read-only mount.
mkdirSync(join(root, "api", "db"), { recursive: true });
// Copy the seeded DB into api/ so the serverless function bundles it.
// (api/db/ is gitignored, so this must happen at build time, not be shipped.)
copyFileSync(DB_SRC, DB_DST);
// Also enforce DELETE journal mode on the REPO db file itself: the function
// prefers process.cwd()/db/duels.db on the read-only mount, and a dev server
// (src/db.ts opens WAL) may have flipped the header back to WAL after the
// last local seed. WAL cannot create its -wal/-shm sidecars read-only.
for (const target of [DB_SRC, DB_DST]) {
  const w = new DatabaseSync(target, { readOnly: false });
  w.exec("PRAGMA wal_checkpoint(TRUNCATE);");
  w.exec("PRAGMA journal_mode = DELETE;");
  w.close();
}
console.log("Copied db/duels.db -> api/db/duels.db (DELETE journal mode)");

console.log("Vercel preparation complete");
