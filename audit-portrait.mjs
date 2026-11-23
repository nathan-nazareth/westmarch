#!/usr/bin/env node

import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys } from "./src/portrait.js";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images");

const norm = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => String(s ?? "").replace(/[^a-z0-9]+/g, "");

// Build index: normalized key -> roster slugs it could match
const keyToSlugs = new Map();
for (const c of chars) {
  for (const k of portraitKeys(c)) {
    if (!keyToSlugs.has(k)) keyToSlugs.set(k, []);
    keyToSlugs.get(k).push(c.slug);
  }
}

const missingImages = [];
const orphanFiles = [];
const misMatched = [];
const imageMap = new Map();

// For each image, find matching roster entries
for (const f of files) {
  if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
  const stem = clean(norm(f.replace(/\.[^.]+$/, "")));
  const matches = keyToSlugs.get(stem) || [];

  if (matches.length === 0) {
    orphanFiles.push(f);
  } else if (matches.length > 1) {
    misMatched.push({ file: f, matches });
  }
}

// For each roster entry, find matching images
for (const c of chars) {
  const keys = portraitKeys(c);
  const matchedImages = files.filter((f) => {
    if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) return false;
    const stem = clean(norm(f.replace(/\.[^.]+$/, "")));
    return keys.has(stem);
  });
  imageMap.set(c.slug, matchedImages);
  if (matchedImages.length === 0) missingImages.push(c.slug);
}

console.log(`Roster entries: ${chars.length}`);
console.log(`Images: ${files.length}`);

if (missingImages.length) {
  console.log(`\nMISSING IMAGES (${missingImages.length}):`);
  for (const slug of missingImages) console.log(`  - ${slug}`);
}

if (orphanFiles.length) {
  console.log(`\nORPHAN IMAGES (${orphanFiles.length}):`);
  for (const f of orphanFiles) console.log(`  - ${f}`);
}

if (misMatched.length) {
  console.log(`\nMISMATCHED IMAGES (${misMatched.length}):`);
  for (const { file, matches } of misMatched) {
    console.log(`  - ${file}: matches ${matches.join(", ")}`);
  }
}

const duplicates = [];
for (const [slug, imgs] of imageMap) {
  if (imgs.length > 1) duplicates.push({ slug, images: imgs });
}

if (duplicates.length) {
  console.log(`\nDUPLICATES (${duplicates.length}):`);
  for (const { slug, images } of duplicates) {
    console.log(`  - ${slug}: ${images.join(", ")}`);
  }
}

const cleanState = missingImages.length === 0 && orphanFiles.length === 0 && misMatched.length === 0 && duplicates.length === 0;
if (cleanState) console.log(`\nAll checks passed!`);
else console.log(`\nIssues found.`);

process.exit(0);