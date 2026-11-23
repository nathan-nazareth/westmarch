import { portraitKeys, matchPortraitFile } from "./src/portrait.js";
import { ROSTER } from "./src/content/roster.ts";
import { readdirSync } from "node:fs";
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");
const files = readdirSync("images");

const slugify = (name) =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/['’.]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const filesWithStem = files.filter((f) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f)).map((f) => ({
  f,
  stem: clean(f.replace(/\.[^.]+$/, "")),
}));

const editDist = (a, b) => {
  const d = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) d[i][0] = i;
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        d[i][j - 1] + 1,
        d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
  return d[a.length][b.length];
};

let unmatchedCount = 0;
for (const r of ROSTER) {
  const name = r[0], aliases = r[1] ?? "";
  const slug = slugify(name);
  const char = { slug, name, aliasesNorm: aliases };
  const file = matchPortraitFile(files, portraitKeys(char));
  if (file) continue;
  unmatchedCount++;
  const keys = portraitKeys(char);
  // nearest image stems to any of this fighter's keys
  let best = [];
  for (const key of keys) {
    for (const { f, stem } of filesWithStem) {
      const dist = editDist(key, stem);
      if (dist <= 3) best.push({ dist, key, f, stem });
    }
  }
  best.sort((a, b) => a.dist - b.dist || a.f.localeCompare(b.f));
  const top = best.slice(0, 4);
  if (top.length) {
    console.log(`\n${name} (slug=${slug}) keys=[${[...keys].join(",")}]`);
    for (const t of top)
      console.log(`   dist=${t.dist}  key="${t.key}"  ~  image="${t.f}" (stem="${t.stem}")`);
  } else {
    console.log(`\n${name} (slug=${slug}) keys=[${[...keys].join(",")}]  -> NO near-miss image`);
  }
}
console.log("\n=== TOTAL UNMATCHED:", unmatchedCount);
