import { matchPortraitFile, portraitKeys } from "./src/portrait.js";
import { ROSTER } from "./src/content/roster.ts";
import fs from "fs";
import path from "path";

// Use local normalization (same logic as portrait.js but inline)
const normalize2 = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean2 = (s) => s.replace(/[^a-z0-9]+/g, "");

const imgDir = path.join(process.cwd(), "images");
const imgFiles = fs.readdirSync(imgDir).filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// For each character, show what image matches and what keys are generated
console.log("=== Character -> Matched Image ===\n");

for (const char of ROSTER) {
  const fullName = char[0];
  const aliasList = char[1] || "";
  
  // Build slug like seed.ts does
  const slug = normalize2(fullName)
    .replace(/['’.]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  
  // Generate keys like portraitKeys does
  const keys = new Set([clean2(normalize2(slug || fullName)), clean2(normalize2(fullName))]);
  const aliasesArr = String(aliasList).split(",");
  for (const a of aliasesArr) {
    const t = clean2(normalize2(a.trim()));
    if (t) keys.add(t);
  }
  
  const matched = matchPortraitFile(imgFiles, keys);
  
  if (matched) {
    console.log(`  ✓ ${fullName.padEnd(30)} -> ${matched} (slug: ${slug})`);
  } else {
    // Show all keys
    console.log(`  ✗ ${fullName.padEnd(30)} (slug: ${slug}) keys: [${Array.from(keys).join(", ")}]`);
  }
}