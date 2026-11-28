// ── Generate data/images.json: character slug → portrait filename ──────────
// Runs locally (Node 22+ / Bun) against the seeded database; the Cloudflare
// Worker uses the manifest to redirect portrait requests to static /images files.
//
// The matching rule itself lives in src/portrait.js — the same module the
// servers use — so the manifest and the live lookup can never disagree.
import { readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";

const isBun = typeof Bun !== "undefined";
let db;
try {
  const { DatabaseSync } = await import("node:sqlite");
  db = new DatabaseSync("db/duels.db", { readonly: true });
} catch {
  const { Database } = await import("bun:sqlite");
  db = new Database("db/duels.db", { readonly: true });
}

const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close?.();
const files = readdirSync("images");

const map = {};
for (const c of chars) {
  const file = matchPortraitFile(files, portraitKeys(c));
  if (file) map[c.slug] = file;
}

mkdirSync("data", { recursive: true });
writeFileSync("data/images.json", JSON.stringify(map, null, 2));
console.log(`data/images.json: ${Object.keys(map).length} portraits mapped`);