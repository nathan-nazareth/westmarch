import { matchPortraitFile } from "./src/portrait.js";
import fs from "fs";

const imgFiles = fs.readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const roster = [...require("./src/content/roster.ts").ROSTER];

// For each image, find which character it matches
console.log("=== Each image -> matching character ===\n");

let matchedCount = 0;
let unmatchedFiles = [];

for (const f of imgFiles) {
  // Try to match this image against all characters
  // Use the image's stem as the key
  const normalize2 = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const clean2 = (s) => s.replace(/[^a-z0-9]+/g, "");
  const stem = clean2(normalize2(f.replace(/\.[^.]+$/, "")));
  
  let matched = false;
  for (const char of roster) {
    const keys = new Set([clean2(normalize2(char[1] || "")), clean2(normalize2(char[0]))]);
    const aliasList = String(char[1] || "").split(",");
    for (const a of aliasList) {
      const t = clean2(normalize2(a.trim()));
      if (t) keys.add(t);
    }
    if (keys.has(stem)) {
      matched = true;
      break;
    }
  }
  
  if (matched) {
    matchedCount++;
    console.log(`  ✓ ${f}`);
  } else {
    unmatchedFiles.push(f);
    console.log(`  ✗ ${f} -> NO MATCH`);
  }
}

console.log(`\n=== Summary ===`);
console.log(`Total image files: ${imgFiles.length}`);
console.log(`Matched: ${matchedCount}`);
console.log(`Unmatched (orphaned): ${unmatchedFiles.length}`);
if (unmatchedFiles.length > 0) {
  console.log("Orphaned files:");
  for (const f of unmatchedFiles) {
    console.log(`  ${f}`);
  }
}