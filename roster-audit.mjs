// roster-audit.mjs — parse roster.ts directly and test the canonical rule
import { readdirSync, readFileSync } from "node:fs";

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

function keysOf(slug, name, aliasList) {
  const keys = new Set([clean(slug), clean(normalize(name))]);
  for (const a of String(aliasList ?? "").split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  return keys;
}

/** Pull the quoted strings out of one roster row. */
function parseRow(line) {
  const quoted = [];
  let i = 0;
  while (quoted.length < 2) {
    const open = line.indexOf('"', i);
    if (open < 0) break;
    const close = line.indexOf('"', open + 1);
    if (close < 0) break;
    quoted.push(line.slice(open + 1, close));
    i = close + 1;
  }
  return quoted;
}

/** Slug rule used by the seed: lowercase, non-alnum -> '-', trim '-'. */
const slugify = (name) =>
  name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const rosterSrc = readFileSync("src/content/roster.ts", "utf8");
const rows = [];
for (const line of rosterSrc.split("\n")) {
  const t = line.trim();
  if (!t.startsWith('["')) continue;
  const [name, aliases] = parseRow(t);
  if (!name) continue;
  rows.push({ name, aliases: aliases ?? "", slug: slugify(name) });
}
console.log("roster.ts rows parsed:", rows.length);

const files = readdirSync("images").filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const stemOf = (f) => clean(normalize(f.replace(/\.[^.]+$/, "")));

const match = (keys) => files.find((f) => keys.has(stemOf(f))) ?? null;

// Roster.ts alone (no aliases.ts EXTRA layer)
console.log("\n=== FIGHTERS WHOSE PICTURE NEEDS aliases.ts (roster.ts alone fails) ===");
for (const r of rows) {
  const rosterOnly = keysOf(r.slug, r.name, r.aliases);
  if (!match(rosterOnly)) {
    console.log("  " + r.slug.padEnd(26) + " name=\"" + r.name + "\"  aliases=[\"" + r.aliases + "\"]");
  }
}

// What the full DB (roster + EXTRA_ALIASES) resolves
const { DatabaseSync } = await import("node:sqlite");
const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

console.log("\n=== roster.ts vs db: name/alias drift ===");
const bySlug = new Map(chars.map((c) => [c.slug, c]));
for (const r of rows) {
  const c = bySlug.get(r.slug);
  if (!c) { console.log("  NOT IN DB: " + r.slug); continue; }
  const dbAliases = new Set(c.aliases_norm.split(",").map((s) => s.trim().toLowerCase()));
  const rosterAliases = new Set(r.aliases.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean));
  const extra = [...dbAliases].filter((a) => !rosterAliases.has(a));
  if (extra.length) {
    console.log("  " + r.slug.padEnd(24) + " EXTRA: " + extra.join(" | "));
  }
}
