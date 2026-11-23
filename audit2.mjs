import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "./src/portrait.js";

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const db = new (await import("node:sqlite")).DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images");

const items = new Set(["horn-of-the-mark", "arkenstone", "sceptre-of-annuminas", "anduril"]);
const fighters = chars.filter(c => !items.has(c.slug));

// Check each fighter's keys against all file stems
const fileStems = new Map();
for (const f of files) {
  if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  if (!fileStems.has(stem)) fileStems.set(stem, []);
  fileStems.get(stem).push(f);
}

console.log("=== DETAILED CHECK FOR UNMAPPED FIGHTERS ===");
for (const c of fighters) {
  const keys = portraitKeys(c);
  const file = matchPortraitFile(files, keys);
  if (!file) {
    console.log(`\n${c.slug} | ${c.name}`);
    console.log(`  Keys: [${Array.from(keys).join(", ")}]`);
    console.log(`  Aliases: ${c.aliases_norm}`);
    // Check for close matches
    for (const key of keys) {
      for (const [stem, flist] of fileStems) {
        if (stem.includes(key) || key.includes(stem)) {
          console.log(`  Close match: ${flist.join(", ")} (stem: ${stem})`);
        }
      }
    }
  }
}
