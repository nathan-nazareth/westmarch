import { readdirSync } from "node:fs";
import { ROSTER } from "../src/content/roster.js";
import { EXTRA_ALIASES } from "../src/content/aliases.js";
import { slugify, normalize } from "../src/domain/species.js";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";

const files = readdirSync("images");

// Build character rows
const chars = ROSTER.map((r) => {
  const [name, aliases] = r;
  const slug = slugify(name);
  const allAliases = [aliases, EXTRA_ALIASES[slug] ?? ""].filter(Boolean).join(",");
  const seen = new Set();
  const uniqueAliases = allAliases.split(",").map((t) => t.trim()).filter((t) => {
    const key = t.toLowerCase();
    if (seen.has(key) || !t) return false;
    seen.add(key);
    return true;
  });
  const aliasStr = uniqueAliases.join(",");
  return {
    slug,
    name,
    aliases_norm: normalize(aliasStr),
  };
});

console.log(`Total roster fighters: ${chars.length}`);
console.log(`Total images in images/: ${files.length}`);

// 1. Fighter resolution
const missing: string[] = [];
const resolvedMap = new Map<string, string>(); // file -> list of slugs matching it
const slugToFile = new Map<string, string>(); // slug -> file

for (const c of chars) {
  const keys = portraitKeys(c);
  const file = matchPortraitFile(files, keys);
  if (!file) {
    missing.push(c.slug);
  } else {
    slugToFile.set(c.slug, file);
    if (!resolvedMap.has(file)) resolvedMap.set(file, []);
    resolvedMap.get(file)!.push(c.slug);
  }
}

console.log(`\nFighters without images (using SVG fallback): ${missing.length}`);
console.log(missing.join(", "));

// 2. Orphan files (files in images/ that match NO character)
const cleanToKeysMap = new Map<string, Set<string>>(); // file -> key matched
const orphanFiles: string[] = [];

// Clean function from portrait.js
const clean = (s: string) => s.replace(/[^a-z0-9]+/g, "");

for (const f of files) {
  if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
  let matched = false;
  for (const c of chars) {
    const keys = portraitKeys(c);
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (keys.has(stem)) {
      matched = true;
      break;
    }
  }
  if (!matched) {
    orphanFiles.push(f);
  }
}

console.log(`\nOrphan files in images/ (${orphanFiles.length}):`);
for (const o of orphanFiles) {
  console.log(` - ${o}`);
}

// 3. Duplicates (multiple files matching the SAME character or multiple fighters matching SAME file)
console.log(`\nFiles matched by multiple fighters:`);
for (const [file, slugs] of resolvedMap.entries()) {
  if (slugs.length > 1) {
    console.log(` - ${file} matches fighters: ${slugs.join(", ")}`);
  }
}

console.log(`\nCharacters that could match multiple files in images/:`);
for (const c of chars) {
  const keys = portraitKeys(c);
  const matchingFiles: string[] = [];
  for (const f of files) {
    if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (keys.has(stem)) {
      matchingFiles.push(f);
    }
  }
  if (matchingFiles.length > 1) {
    console.log(` - Fighter ${c.slug} matches multiple files: ${matchingFiles.join(", ")}`);
  }
}
