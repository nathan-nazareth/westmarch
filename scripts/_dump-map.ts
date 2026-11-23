import { readdirSync } from "node:fs";
import { ROSTER } from "../src/content/roster.js";
import { EXTRA_ALIASES } from "../src/content/aliases.js";
import { slugify } from "../src/domain/species.js";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";

const IMG_RE = /\.(png|jpe?g|webp|gif|svg)$/i;
const files = readdirSync("images").filter((f) => IMG_RE.test(f)).sort();
const fighters = ROSTER.map((row) => {
  const name = row[0]; const slug = slugify(name);
  const all = [row[1] ?? "", EXTRA_ALIASES[slug] ?? ""].filter(Boolean).join(",");
  const seen = new Set<string>();
  const aliases = all.split(",").map(t=>t.trim()).filter(t=>{const k=t.toLowerCase(); if(!t||seen.has(k))return false; seen.add(k); return true;});
  return { name, slug, aliasStr: aliases.join(","), keys: portraitKeys({slug,name,aliasesNorm:aliases.join(",")}) };
});
for (const f of fighters) {
  const hit = matchPortraitFile(files, f.keys);
  console.log(`${f.slug.padEnd(30)} ${(hit ?? "-- MONOGRAM --").padEnd(34)} ${f.name}`);
}
