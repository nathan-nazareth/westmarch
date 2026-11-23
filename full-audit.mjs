import { readdirSync } from 'node:fs';
import { Database } from 'bun:sqlite';
import { portraitKeys } from './src/portrait.js';

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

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

console.log("=== ALL FILE STEMS AND THEIR CHARACTER MATCHES ===");
let noMatchFiles = 0;
for (const f of files) {
  if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  const matches = allCharKeys.get(stem);
  if (matches) {
    console.log(f + " -> " + matches.join(", "));
  } else {
    console.log(f + " -> NO MATCH (stem: " + stem + ")");
    noMatchFiles++;
  }
}
console.log("\nTotal NO MATCH files:", noMatchFiles);
