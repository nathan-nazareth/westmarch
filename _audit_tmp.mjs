import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const rosterText = readFileSync(join(root, "src/content/roster.ts"), "utf8");

// Parse roster rows: [name, aliases, species, faction, ...]
const rows = [];
let i = 0;
while (i < rosterText.length) {
  const start = rosterText.indexOf('["', i);
  if (start === -1) break;
  let depth = 0, j = start, inStr = false, esc = false;
  for (; j < rosterText.length; j++) {
    const c = rosterText[j];
    if (esc) { esc = false; continue; }
    if (c === "\\") { esc = true; continue; }
    if (c === '"') { inStr = !inStr; continue; }
    if (!inStr) {
      if (c === "[") depth++;
      else if (c === "]") { depth--; if (depth === 0) break; }
    }
  }
  const raw = rosterText.slice(start, j + 1);
  try {
    const arr = eval(raw);
    rows.push(arr);
  } catch (e) {
    console.error("parse fail at", start, e.message);
  }
  i = j + 1;
}

console.log("roster rows:", rows.length);

function normalize(s) {
  return String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
function clean(s) {
  return s.replace(/[^a-z0-9]+/g, "");
}
function slugify(name) {
  return normalize(name)
    .replace(/['’.]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function portraitKeys(char) {
  const { slug, name } = char;
  const aliasList = char.aliasesNorm ?? char.aliases_norm ?? char[1] ?? "";
  const keys = new Set([clean(slug), clean(normalize(name))]);
  for (const a of String(aliasList).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  return keys;
}

const fighters = rows.map((r) => {
  const name = r[0];
  const aliases = r[1] || "";
  const slug = slugify(name);
  return { slug, name, aliases, raw: r };
});

const files = readdirSync(join(root, "images")).filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
console.log("image files:", files.length);

const matches = {}; // fighterSlug -> file
const matchedFiles = new Set();
const unmatched = [];

for (const f of fighters) {
  const keys = portraitKeys(f);
  let found = null;
  for (const file of files) {
    const stem = clean(normalize(file.replace(/\.[^.]+$/, "")));
    if (keys.has(stem)) { found = file; break; }
  }
  if (found) {
    matches[f.slug] = found;
    matchedFiles.add(found);
  } else {
    unmatched.push(f);
  }
}

console.log("\n--- UNMATCHED FIGHTERS (no image, will get SVG monogram fallback) ---");
for (const f of unmatched) {
  console.log("  ", f.slug, "|", f.name, "| aliases:", f.aliases);
}
console.log("count:", unmatched.length);

console.log("\n--- ORPHAN IMAGES (match no slug/name/alias) ---");
for (const file of files) {
  if (!matchedFiles.has(file)) {
    const stem = clean(normalize(file.replace(/\.[^.]+$/, "")));
    console.log("  ", file, "(stem:", stem + ")");
  }
}
console.log("count:", files.length - matchedFiles.size);

console.log("\n--- DUPLICATES (two files claiming one fighter) ---");
const byFile = {};
for (const [slug, file] of Object.entries(matches)) {
  (byFile[file] = byFile[file] || []).push(slug);
}
let dups = 0;
for (const [file, slugs] of Object.entries(byFile)) {
  if (slugs.length > 1) {
    console.log("  ", file, "<-", slugs.join(", "));
    dups++;
  }
}
console.log("count:", dups);
