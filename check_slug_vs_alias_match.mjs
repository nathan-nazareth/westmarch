import { Database } from "bun:sqlite";
import { readdirSync } from "node:fs";

const db = new Database("db/duels.db", { readonly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

// Build stem -> file map
const stemToFile = new Map();
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  stemToFile.set(stem, f);
}

console.log("IMAGES MATCHING VIA ALIAS BUT NOT SLUG:");
for (const c of chars) {
  const slugKey = clean(normalize(c.slug));
  const nameKey = clean(normalize(c.name));
  const aliasKeys = new Set();
  for (const a of String(c.aliases_norm).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) aliasKeys.add(t);
  }
  
  // Check which key matches an image
  let matchedKey = null;
  let matchedFile = null;
  
  if (stemToFile.has(slugKey)) {
    matchedKey = "slug";
    matchedFile = stemToFile.get(slugKey);
  } else if (stemToFile.has(nameKey)) {
    matchedKey = "name";
    matchedFile = stemToFile.get(nameKey);
  } else {
    for (const aliasKey of aliasKeys) {
      if (stemToFile.has(aliasKey)) {
        matchedKey = "alias: " + aliasKey;
        matchedFile = stemToFile.get(aliasKey);
        break;
      }
    }
  }
  
  if (matchedFile && matchedKey !== "slug") {
    console.log(`  ${c.slug} (${c.name}): matched via ${matchedKey} -> ${matchedFile} (slug would be ${slugKey})`);
  }
}