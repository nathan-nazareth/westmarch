// ── Generate data/images.json: character slug → portrait filename ──────────
// Runs locally (Node 22+) against the seeded database; the Vercel function
// uses the manifest to redirect portrait requests to static /images files.
import { DatabaseSync } from "node:sqlite";
import { readdirSync, writeFileSync, mkdirSync } from "node:fs";

const normalize = (s) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");
const stem = (f) => f.replace(/\.[^.]+$/, "");

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
const files = readdirSync("images").filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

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

mkdirSync("data", { recursive: true });
writeFileSync("data/images.json", JSON.stringify(map, null, 2));
console.log(`data/images.json: ${Object.keys(map).length} portraits mapped`);
