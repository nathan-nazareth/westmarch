import { matchPortraitFile, portraitKeys } from "./src/portrait.js";
import fs from "fs";

// Canonical normalization (same as in portrait.js)
const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const imgFiles = fs.readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// First Age Finduilas (from ELF_FIRST)
const firstAgeFinduilas = { slug: "finduilas", name: "Finduilas", aliasesNorm: "of the Heavy Hand" };
const firstKeys = portraitKeys(firstAgeFinduilas);
console.log("First Age Finduilas keys:", Array.from(firstKeys));

// Third Age Finduilas (from MEN_THIRD)  
const thirdAgeFinduilas = { slug: "finduilas-of-dol-amroth", name: "Finduilas of Dol Amroth", aliasesNorm: "denethor's wife,finduilas of dol amroth,mother of boromir and faramir" };
const thirdKeys = portraitKeys(thirdAgeFinduilas);
console.log("Third Age Finduilas keys:", Array.from(thirdKeys));

// What are the image stems?
for (const f of imgFiles) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  const matchesFirst = firstKeys.has(stem);
  const matchesThird = thirdKeys.has(stem);
  if (matchesFirst || matchesThird) {
    console.log(`  ${f}: stem=${stem} - first: ${matchesFirst}, third: ${matchesThird}`);
  }
}