import { matchPortraitFile, portraitKeys } from "./src/portrait.js";
import fs from "fs";

// Canonical normalization (same as in portrait.js)
const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const imgFiles = fs.readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Thráin I keys
const thrain1 = { slug: "thrain-i", name: "Thrain I", aliasesNorm: "thrain-i,thráin the founder,thráin son of thrór founder,founder of Erebor" };
const keys1 = portraitKeys(thrain1);
console.log("Thráin I keys:", Array.from(keys1));

// Thráin II keys
const thrain2 = { slug: "thrain-ii", name: "Thrain II", aliasesNorm: "thrain-ii,thráin the wanderer,thráin son of thrór lost ring,last king in exile" };
const keys2 = portraitKeys(thrain2);
console.log("Thráin II keys:", Array.from(keys2));

// Check all image stems
console.log("\nAll image stems:");
for (const f of imgFiles) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  if (stem.includes("thrain") || stem.includes("thraini") || stem.includes("thrainii")) {
    console.log(`  ${f}: stem=${stem}`);
  }
}

// Check if any key matches an image
console.log("\nThráin I key matches:");
for (const k of keys1) {
  for (const f of imgFiles) {
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (stem === k) {
      console.log(`  ${f} matches key "${k}"`);
    }
  }
}

console.log("\nThráin II key matches:");
for (const k of keys2) {
  for (const f of imgFiles) {
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (stem === k) {
      console.log(`  ${f} matches key "${k}"`);
    }
  }
}