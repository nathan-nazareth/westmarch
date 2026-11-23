import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys } from "./src/portrait.js";

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const imageStems = {};
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  imageStems[stem] = f;
}

// Check each character's keys against image stems
console.log("=== Unmatched characters and their keys ===");
for (const c of chars) {
  const keys = portraitKeys(c);
  let matched = false;
  let matchedFile = null;
  for (const k of keys) {
    if (imageStems[k]) {
      matched = true;
      matchedFile = imageStems[k];
      break;
    }
  }
  if (!matched) {
    console.log(`${c.slug} ("${c.name}"):`);
    console.log(`  keys: [${Array.from(keys).join(", ")}]`);
    // Check near matches
    for (const k of keys) {
      for (const [stem, file] of Object.entries(imageStems)) {
        if (stem.includes(k) || k.includes(stem)) {
          if (stem !== k) {
            console.log(`  NEAR: ${stem} (${file})`);
          }
        }
      }
    }
  }
}