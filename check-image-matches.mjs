import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys } from "./src/portrait.js";

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const db = new DatabaseSync("/tmp/d2.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

console.log("=== Image stems matching MULTIPLE characters ===");
let found = false;
for (const f of files) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  const matching = [];
  for (const c of chars) {
    if (portraitKeys(c).has(stem)) {
      matching.push(c.slug);
    }
  }
  if (matching.length > 1) {
    found = true;
    console.log(`  ${f} (stem: ${stem}) matches: ${matching.join(", ")}`);
  }
}
if (!found) console.log("  None");

console.log("\n=== Characters matching MULTIPLE images ===");
for (const c of chars) {
  const keys = portraitKeys(c);
  const matchingFiles = [];
  for (const f of files) {
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (keys.has(stem)) {
      matchingFiles.push(f);
    }
  }
  if (matchingFiles.length > 1) {
    console.log(`  ${c.slug} matches: ${matchingFiles.join(", ")}`);
  }
}

console.log("\n=== Duplicate content pairs detail ===");
import { readFileSync, statSync } from "fs";
import { createHash } from "crypto";
const hashes = {};
for (const f of files) {
  const buf = readFileSync("images/" + f);
  const hash = createHash("md5").update(buf).digest("hex");
  if (!hashes[hash]) hashes[hash] = [];
  hashes[hash].push(f);
}
for (const [hash, fs] of Object.entries(hashes)) {
  if (fs.length > 1) {
    console.log(`  ${fs[0]} <-> ${fs[1]} (hash: ${hash})`);
    // Check which characters each maps to
    for (const f of fs) {
      const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
      const matching = [];
      for (const c of chars) {
        if (portraitKeys(c).has(stem)) {
          matching.push(c.slug);
        }
      }
      console.log(`    ${f} -> ${matching.join(", ") || "NONE"}`);
    }
  }
}