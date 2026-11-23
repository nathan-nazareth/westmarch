import { matchPortraitFile, portraitKeys, normalize, clean } from "./src/portrait.js";
import fs from "fs";

const imgFiles = fs.readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Mablung of Doriath
const mablung = { slug: "mablung", name: "Mablung", aliasesNorm: "of the Heavy Hand" };
const keys = portraitKeys(mablung);
console.log("Mablung (of Heavy Hand) keys:", Array.from(keys));

// Check matching images
console.log("\nMatching images:");
for (const f of imgFiles) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  if (keys.has(stem)) {
    console.log(`  ${f}: stem=${stem} MATCHES`);
  }
}

// What about the actual image file "Mablung of Doriath.svg"?
console.log("\nMablung of Doriath.svg stem:");
for (const f of imgFiles) {
  if (f.includes("Mablung of Doriath") || f.includes("Mablung")) {
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    const matches = keys.has(stem);
    console.log(`  ${f}: stem=${stem}, matches=${matches}`);
  }
}