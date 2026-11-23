import { matchPortraitFile, portraitKeys } from "./src/portrait.js";
import fs from "fs";

// Canonical normalization (same as in portrait.js)
const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const imgFiles = fs.readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// First Age Mablung
const mablung1 = { slug: "mablung", name: "Mablung", aliasesNorm: "of the Heavy Hand" };
const keys1 = portraitKeys(mablung1);
console.log("First Age Mablung keys:", Array.from(keys1));

// Third Age Mablung of Ithilien
const mablung2 = { slug: "mablung-of-ithilien", name: "Mablung of Ithilien", aliasesNorm: "ranger mablung,mablung of gondor" };
const keys2 = portraitKeys(mablung2);
console.log("Third Age Mablung of Ithilien keys:", Array.from(keys2));

// Check matching images
console.log("\nMatching images:");
for (const f of imgFiles) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  if (keys1.has(stem)) console.log(`  ${f}: stem=${stem} -> MATCHES First Age Mablung`);
  if (keys2.has(stem)) console.log(`  ${f}: stem=${stem} -> MATCHES Third Age Mablung`);
}

// Check the actual Mablung image files
console.log("\nMablung image files:");
for (const f of imgFiles) {
  if (f.includes("Mablung") || f.includes("mablung")) {
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    const m1 = keys1.has(stem) ? "1" : "";
    const m2 = keys2.has(stem) ? "2" : "";
    console.log(`  ${f}: stem=${stem} matches: ${m1}${m2}`);
  }
}