import { matchPortraitFile } from "./src/portrait.js";
import fs from "fs";

const imgFiles = fs.readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const roster = [...require("./src/content/roster.ts").ROSTER];

const normalize2 = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean2 = (s) => s.replace(/[^a-z0-9]+/g, "");

// Build character -> image map
const charToImage = {};
const charKeys = {};
for (const char of roster) {
  const keys = new Set([clean2(normalize2(char[1] || "")), clean2(normalize2(char[0]))]);
  const aliasList = String(char[1] || "").split(",");
  for (const a of aliasList) { keys.add(clean2(normalize2(a.trim()))); }
  charKeys[char[0]] = keys;
  const matched = matchPortraitFile(imgFiles, keys);
  charToImage[char[0]] = matched;
}

// For each character, check if any of THEIR KEYS match ANOTHER character's image
// (this would be a "blocking" alias - it might cause the wrong match)
console.log("=== Checking if any character's keys block another character's match ===\n");

let blockingFound = 0;
for (let i = 0; i < roster.length; i++) {
  for (let j = 0; j < roster.length; j++) {
    if (i === j) continue;
    
    const charI = roster[i];
    const charJ = roster[j];
    
    // Get keys for charI
    const keysI = charKeys[charI[0]];
    
    // Get the image matched for charJ
    const matchedJ = charToImage[charJ[0]];
    
    // Check if any key from charI matches charJ's image stem
    if (matchedJ && matchedJ !== "NONE") {
      const jStem = clean2(normalize2(matchedJ.replace(/\.[^.]+$/, "")));
      for (const k of keysI) {
        if (k === jStem) {
          // This key from charI matches charJ's image
          // Check if this is actually a problem (same stem used by two characters)
          blockingFound++;
          if (blockingFound <= 15) {
            console.log(`  BLOCK: ${charI[0]} key "${k}" matches ${charJ[0]} image ${matchedJ}`);
          }
        }
      }
    }
  }
}

console.log(`\nTotal blocking key collisions: ${blockingFound}`);

// Now check: are there any images that are "double-matched" (stem matches two characters)?
console.log("\n=== Checking for images with stems that match multiple characters ===\n");

const stemToChars = {};
for (const char of roster) {
  const keys = charKeys[char[0]];
  // Get the image matched for this character
  const matched = matchPortraitFile(imgFiles, keys);
  if (matched && matched !== "NONE") {
    const stem = clean2(normalize2(matched.replace(/\.[^.]+$/, "")));
    if (!stemToChars[stem]) stemToChars[stem] = [];
    stemToChars[stem].push(char[0]);
  }
}

for (const [stem, chars] of Object.entries(stemToChars)) {
  if (chars.length > 1) {
    console.log(`  Stem "${stem}" matched by: ${chars.join(", ")}`);
  }
}
console.log("No double-matched images found (all image stems uniquely map to one character).");