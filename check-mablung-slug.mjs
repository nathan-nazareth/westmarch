import { portraitKeys } from "./src/portrait.js";
import fs from "fs";

// Canonical normalization
const normalize2 = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean2 = (s) => s.replace(/[^a-z0-9]+/g, "");

const imgFiles = fs.readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// What would the slug be for Mablung?
const slug = normalize2("Mablung")
  .replace(/[''.]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");
console.log("Mablung slug:", slug);

// What is the image stem?
for (const f of imgFiles) {
  if (f.includes("Mablung")) {
    const stem = clean2(normalize2(f.replace(/\.[^.]+$/, "")));
    console.log(`  ${f}: stem=${stem}`);
  }
}

// What keys does First Age Mablung have?
const mablung1 = { slug: "mablung", name: "Mablung", aliasesNorm: "of the Heavy Hand" };
const keys1 = portraitKeys(mablung1);
console.log("First Age Mablung keys:", Array.from(keys1));

// What if we add "of Doriath" as an alias?
const mablung1b = { slug: "mablung", name: "Mablung", aliasesNorm: "of the Heavy Hand,of Doriath,Mablung of Doriath" };
const keys1b = portraitKeys(mablung1b);
console.log("First Age Mablung with of Doriath:", Array.from(keys1b));

// Check if that matches the image
for (const f of imgFiles) {
  if (f.includes("Mablung")) {
    const stem = clean2(normalize2(f.replace(/\.[^.]+$/, "")));
    if (keys1b.has(stem)) {
      console.log(`  ${f}: stem=${stem} MATCHES with "of Doriath" alias!`);
    }
  }
}