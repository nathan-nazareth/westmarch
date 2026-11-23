import { matchPortraitFile } from "./src/portrait.js";
import fs from "fs";

const imgFiles = fs.readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const roster = [...require("./src/content/roster.ts").ROSTER];

const normalize2 = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean2 = (s) => s.replace(/[^a-z0-9]+/g, "");

// Build: image stem -> character it matches
const charToImage = {};
for (const char of roster) {
  const keys = new Set([clean2(normalize2(char[1] || "")), clean2(normalize2(char[0]))]);
  const aliasList = String(char[1] || "").split(",");
  for (const a of aliasList) { keys.add(clean2(normalize2(a.trim()))); }
  const matched = matchPortraitFile(imgFiles, keys);
  charToImage[char[0]] = { matched, keys };
}

// For each image, find ALL characters whose keys include this image's stem
const imgStemToChars = {};
for (const [name, data] of Object.entries(charToImage)) {
  if (data.matched && data.matched !== "NONE") {
    const stem = clean2(normalize2(data.matched.replace(/\.[^.]+$/, "")));
    if (!imgStemToChars[stem]) imgStemToChars[stem] = [];
    imgStemToChars[stem].push(name);
  }
}

// Check for: an image stem that matches one character but another character's alias also points to it
console.log("=== Image stems matched by multiple characters ===\n");

let collisionCount = 0;
for (const [stem, charNames] of Object.entries(imgStemToChars)) {
  if (charNames.length > 1) {
    console.log(`  Stem "${stem}" matched by: ${charNames.join(", ")}`);
    collisionCount++;
  }
}

// Also check: for each pair of characters, does any key from one match the other's image?
console.log("\n=== Cross-check: alias from character A matches image of character B ===\n");

let blockingCount = 0;
const checked = new Set();

for (let i = 0; i < roster.length; i++) {
  for (let j = 0; j < roster.length; j++) {
    if (i === j) continue;
    
    const key = `${i}-${j}`;
    if (checked.has(key)) continue;
    checked.add(key);
    
    const charI = roster[i];
    const charJ = roster[j];
    
    // Get all keys for charI
    const keysI = new Set([clean2(normalize2(charI[1] || "")), clean2(normalize2(charI[0]))]);
    const aliasListI = String(charI[1] || "").split(",");
    for (const a of aliasListI) { keysI.add(clean2(normalize2(a.trim()))); }
    
    // Get the image matched for charJ
    const matchedJ = charToImage[charJ[0]].matched;
    
    // Check if any key from charI matches charJ's image
    if (matchedJ && matchedJ !== "NONE") {
      const testKeys = new Set([matchedJ]);
      // Actually, let me just check if any keyI equals the image stem of charJ
      const jStem = clean2(normalize2(matchedJ.replace(/\.[^.]+$/, "")));
      for (const k of keysI) {
        if (k === jStem) {
          blockingCount++;
          if (blockingCount <= 15) {
            console.log(`  BLOCK: ${charI[0]} alias "${k}" blocks ${charJ[0]} image ${matchedJ}`);
          }
        }
      }
    }
  }
}

console.log(`\nTotal blocking alias collisions: ${blockingCount}`);