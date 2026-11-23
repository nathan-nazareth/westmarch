// audit7.mjs — which pictures resolve only through a SHARED alias (steal risk)
import { readdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { portraitKeys, matchPortraitFile } from "./src/portrait.js";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images").filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const stemOf = (f) => f.replace(/\.[^.]+$/, "").normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");

const keyOwner = new Map();
for (const c of chars) {
  for (const k of portraitKeys(c)) {
    if (!keyOwner.has(k)) keyOwner.set(k, []);
    keyOwner.get(k).push(c.slug);
  }
}

console.log("=== pictures that resolve ONLY via an alias shared with another fighter ===");
for (const c of chars) {
  const keys = portraitKeys(c);
  const file = matchPortraitFile(files, keys);
  if (!file) continue;
  const stem = stemOf(file);
  // the robust keys: slug + name
  const robust = new Set([c.slug.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, ""),
                          c.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "")]);
  if (robust.has(stem)) continue;             // resolved by slug/name — robust
  const owners = keyOwner.get(stem) ?? [];
  if (owners.length > 1) {
    console.log("  " + c.slug.padEnd(22) + " <- " + file.padEnd(28) + " stem '" + stem + "' shared with " + owners.join(", "));
  }
}

console.log("\n=== pictures whose ONLY route is an alias (single owner, alias-only) ===");
for (const c of chars) {
  const keys = portraitKeys(c);
  const file = matchPortraitFile(files, keys);
  if (!file) continue;
  const stem = stemOf(file);
  const robust = new Set([c.slug.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, ""),
                          c.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "")]);
  if (!robust.has(stem)) {
    console.log("  " + c.slug.padEnd(22) + " <- " + file);
  }
}
