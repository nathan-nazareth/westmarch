import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys } from "./src/portrait.js";

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images");
const imageStems = new Set();
for (const f of files) {
  if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  imageStems.add(stem);
}

// Check each unmatched character's keys against image stems
const unmatchedSlugs = ["aerin", "tar-miriel", "tar-atanamir", "erendis", "lothiriel", "ioreth", "old-noakes", "will-whitfoot", "ted-sandyman", "dis", "thrain-i"];

console.log("=== Checking unmatched characters for near-matches ===\n");
for (const slug of unmatchedSlugs) {
  const c = chars.find(x => x.slug === slug);
  if (!c) continue;
  const keys = portraitKeys(c);
  console.log(`${slug} ("${c.name}"):`);
  for (const k of keys) {
    if (imageStems.has(k)) {
      console.log(`  KEY MATCHES IMAGE: ${k}`);
    }
  }
  // Also check if any key is a substring of an image stem or vice versa
  for (const k of keys) {
    for (const stem of imageStems) {
      if (stem.includes(k) || k.includes(stem)) {
        if (stem !== k) {
          console.log(`  NEAR MATCH: key="${k}" ~ stem="${stem}"`);
        }
      }
    }
  }
}

console.log("\n=== Checking for alias collisions (same key for multiple characters) ===");
const keyToSlugs = new Map();
for (const c of chars) {
  const keys = portraitKeys(c);
  for (const k of keys) {
    if (!keyToSlugs.has(k)) keyToSlugs.set(k, []);
    keyToSlugs.get(k).push(c.slug);
  }
}
let collisions = 0;
for (const [k, slugs] of keyToSlugs) {
  if (slugs.length > 1) {
    collisions++;
    console.log(`  Key "${k}" claimed by: ${slugs.join(", ")}`);
  }
}
console.log(`Total collisions: ${collisions}`);

console.log("\n=== Checking if any image stem matches multiple characters ===");
for (const stem of imageStems) {
  const matchingSlugs = [];
  for (const c of chars) {
    if (portraitKeys(c).has(stem)) {
      matchingSlugs.push(c.slug);
    }
  }
  if (matchingSlugs.length > 1) {
    console.log(`  Image stem "${stem}" matches: ${matchingSlugs.join(", ")}`);
  }
}