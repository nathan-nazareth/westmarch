// Map every image -> matched roster slug(s), to spot misassignments.
import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys } from "../src/portrait.js";

const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

const imageToChar = {};
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  let matched = null;
  for (const c of chars) {
    if (portraitKeys(c).has(stem)) { matched = c.slug; break; }
  }
  imageToChar[f] = matched ?? "(NO MATCH - ORPHAN)";
}
for (const [f, c] of Object.entries(imageToChar)) {
  console.log(`${f.padEnd(40)} => ${c}`);
}
