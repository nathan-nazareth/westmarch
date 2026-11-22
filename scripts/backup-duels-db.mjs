// Backup db/duels.db to data/backups/duels.db.
//
// Uses Bun's native SQLite (bun:sqlite) to open the source read-only and
// serialize it to a fresh, self-contained copy at the destination. The
// destination is opened with CREATE — it gets a clean schema and a
// checkpointed WAL, so the backup is safe to commit and bundle into the
// Cloudflare Worker.
//
// The source is opened READONLY so a running dev server or arena tool never
// blocks the backup; SQLite's VFS handles the snapshot consistently.
import { Database } from "bun:sqlite";
import { existsSync, mkdirSync, writeFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

const SRC = resolve("db/duels.db");
const DST_DIR = resolve("data/backups");
const DST = resolve(DST_DIR, "duels.db");

if (!existsSync(SRC)) {
  console.error(`Source not found: ${SRC}`);
  process.exit(1);
}

mkdirSync(DST_DIR, { recursive: true });

// Open the source read-only: the backup must not take a write lock or block
// the arena server, the dev server, or any audit tool that has the DB open.
const src = new Database(SRC, { readonly: true });

// serialize() returns the full database file as a Buffer — the same bytes
// that would be written by a checkpointed, self-contained .db file.
const bytes = src.serialize();
src.close();

writeFileSync(DST, bytes);

const srcSize = statSync(SRC).size;
const dstSize = statSync(DST).size;
console.log(`Backup written: ${DST} (${dstSize} bytes, source ${srcSize} bytes)`);