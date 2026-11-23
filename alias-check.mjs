import { readdirSync } from 'node:fs';
import { Database } from 'bun:sqlite';
import { portraitKeys } from './src/portrait.js';

const db = new Database("db/duels.db", { readonly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images");

// Build all character keys
const allCharKeys = new Map();
for (const c of chars) {
  const keys = portraitKeys(c);
  for (const k of keys) {
    if (!allCharKeys.has(k)) allCharKeys.set(k, []);
    allCharKeys.get(k).push(c.slug);
  }
}

// Check if any file stem matches multiple characters (collisions)
const fileStems = new Map();
for (const f of files) {
  if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
  const stem = f.replace(/\.[^.]+$/, "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "");
  if (!fileStems.has(stem)) fileStems.set(stem, []);
  fileStems.get(stem).push(f);
}

console.log("=== FILE STEMS WITH MULTIPLE FILES (case/accent variants) ===");
for (const [stem, filesList] of fileStems) {
  if (filesList.length > 1) {
    console.log(stem + ": " + filesList.join(", "));
  }
}
