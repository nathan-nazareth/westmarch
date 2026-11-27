import { Database } from "bun:sqlite";
import { readdirSync } from "node:fs";

const db = new Database("db/duels.db", { readonly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

// Build stem -> file map (first file wins)
const stemToFile = new Map();
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  if (!stemToFile.has(stem)) stemToFile.set(stem, f);
}

// For each character, find their matched file
const charToFile = new Map();
for (const c of chars) {
  const keys = new Set();
  keys.add(clean(normalize(c.slug)));
  keys.add(clean(normalize(c.name)));
  for (const a of String(c.aliases_norm).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  let matchedFile = null;
  let matchedKey = null;
  for (const key of keys) {
    if (stemToFile.has(key)) {
      matchedFile = stemToFile.get(key);
      matchedKey = key;
      break;
    }
  }
  if (matchedFile) {
    charToFile.set(c.slug, { file: matchedFile, key: matchedKey, name: c.name });
  }
}

// Find files shared by multiple characters
const fileToChars = new Map();
for (const [slug, info] of charToFile) {
  if (!fileToChars.has(info.file)) fileToChars.set(info.file, []);
  fileToChars.get(info.file).push({ slug, name: info.name, key: info.key });
}

console.log("IMAGES SHARED BY MULTIPLE CHARACTERS:");
for (const [file, charList] of fileToChars) {
  if (charList.length > 1) {
    console.log(`  ${file}:`);
    for (const c of charList) {
      console.log(`    - ${c.slug} (${c.name}) via key: ${c.key}`);
    }
  }
}