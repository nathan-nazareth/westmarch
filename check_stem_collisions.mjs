import { Database } from "bun:sqlite";
import { readdirSync } from "node:fs";

const db = new Database("db/duels.db", { readonly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

// Build stem -> characters map
const stemToChars = new Map();
for (const c of chars) {
  const keys = new Set();
  // slug
  keys.add(clean(normalize(c.slug)));
  // name
  keys.add(clean(normalize(c.name)));
  // aliases
  for (const a of String(c.aliases_norm).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  for (const key of keys) {
    if (!stemToChars.has(key)) stemToChars.set(key, []);
    stemToChars.get(key).push(c.slug);
  }
}

// Check each image stem
console.log("IMAGE STEMS MATCHING MULTIPLE CHARACTERS:");
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  const matches = stemToChars.get(stem);
  if (matches && matches.length > 1) {
    console.log(`  ${f} (stem: ${stem}) -> ${matches.join(", ")}`);
  }
}

console.log("\nCHARACTER KEYS MATCHING MULTIPLE IMAGES:");
const stemToFiles = new Map();
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  if (!stemToFiles.has(stem)) stemToFiles.set(stem, []);
  stemToFiles.get(stem).push(f);
}

for (const c of chars) {
  const keys = new Set();
  keys.add(clean(normalize(c.slug)));
  keys.add(clean(normalize(c.name)));
  for (const a of String(c.aliases_norm).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  const matchingFiles = [];
  for (const key of keys) {
    const files = stemToFiles.get(key);
    if (files) matchingFiles.push(...files);
  }
  if (matchingFiles.length > 1) {
    console.log(`  ${c.slug} (${c.name}) -> ${matchingFiles.join(", ")}`);
  }
}