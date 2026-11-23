import { matchPortraitFile, portraitKeys } from "./src/portrait.js";
import fs from "fs";

const imgFiles = fs.readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Check Tom Bombadil aliases: Iarwain Ben-adar, Forn, Ord
const tom = { slug: "tom-bombadil", name: "Tom Bombadil", aliasesNorm: "Iarwain Ben-adar,Forn,Orald" };
const file1 = matchPortraitFile(imgFiles, portraitKeys(tom));
console.log("Tom Bombadil matches:", file1);

// Check Goldberry
const goldberry = { slug: "goldberry", name: "Goldberry", aliasesNorm: "" };
const file2 = matchPortraitFile(imgFiles, portraitKeys(goldberry));
console.log("Goldberry matches:", file2);

// Check if any of the Tom aliases' stems match any image
const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const tomAliasKeys = new Set();
for (const a of String(tom.aliasesNorm).split(",")) {
  const t = clean(normalize(a.trim()));
  if (t) tomAliasKeys.add(t);
}
console.log("Tom alias keys:", Array.from(tomAliasKeys));

for (const f of imgFiles) {
  const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
  if (tomAliasKeys.has(stem)) {
    console.log(`  ${f}: stem=${stem} - matches Tom alias`);
  }
}