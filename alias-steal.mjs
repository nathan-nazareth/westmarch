// Does any fighter's ALIAS claim a file that belongs to another fighter?
// matchPortraitFile() walks the file list in readdir order and returns the
// FIRST file whose stem is in the character's key set. So an alias that
// equals another fighter's file stem can steal that fighter's picture —
// the rightful owner is left with a broken <img> or a monogram.
import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "./src/portrait.js";

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const stemOf = (f) => clean(normalize(f.replace(/\.[^.]+$/, "")));

// Which file does each fighter's OWN slug/name point at?
const own = new Map(); // slug -> file
for (const c of chars) {
  const k = new Set([clean(c.slug), clean(normalize(c.name))]);
  const hit = files.find(f => k.has(stemOf(f)));
  if (hit) own.set(c.slug, hit);
}

console.log("=== A fighter's alias equals another fighter's file stem ===\n");
let found = 0;
for (const c of chars) {
  const aliasKeys = new Set(
    String(c.aliases_norm ?? "").split(",").map(a => clean(normalize(a.trim()))).filter(Boolean),
  );
  const ownKeys = new Set([clean(c.slug), clean(normalize(c.name))]);
  for (const [ownerSlug, ownerFile] of own) {
    if (ownerSlug === c.slug) continue;
    const stem = stemOf(ownerFile);
    if (!aliasKeys.has(stem)) continue;
    // Does the alias actually steal it? Only if the alias file comes first.
    const got = matchPortraitFile(files, portraitKeys(c));
    found++;
    console.log(`${c.slug} ("${c.name"}) has the alias "${stem}"`);
    console.log(`   that file belongs to ${ownerSlug} ("${chars.find(x => x.slug === ownerSlug).name}") — ${ownerFile}`);
    console.log(`   ${c.slug} currently resolves to: ${got ?? "(monogram)"}`);
    console.log(`   ${ownerSlug} currently resolves to: ${matchPortraitFile(files, portraitKeys(chars.find(x => x.slug === ownerSlug))) ?? "(monogram)"}`);
    console.log("");
  }
}
if (!found) console.log("  none");

console.log("\n=== Fighters on monogram fallback ===\n");
for (const c of chars) {
  if (!matchPortraitFile(files, portraitKeys(c))) {
    const ownHit = own.get(c.slug);
    console.log(`  ${c.slug} ("${c.name}")` + (ownHit ? `  [a file named after them exists: ${ownHit}]` : ""));
  }
}