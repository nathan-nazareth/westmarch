// Fuzzy near-miss: image stems vs keys of fighters that currently get the monogram.
import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all() as {
  slug: string;
  name: string;
  aliases_norm: string;
}[];
db.close();
const files = readdirSync("images").filter((f: string) => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

const clean = (s: string) => s.replace(/[^a-z0-9]+/g, "");
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const stems = files.map((f) => clean(norm(f.replace(/\.[^.]+$/, ""))));

function lev(a: string, b: string): number {
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 4) return 99;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}

for (const c of chars) {
  if (matchPortraitFile(files, portraitKeys(c))) continue; // only monogram fighters
  const keys = portraitKeys(c);
  const hits: string[] = [];
  for (let i = 0; i < files.length; i++) {
    let best = 99;
    for (const k of keys) best = Math.min(best, lev(k, stems[i]));
    if (best <= 3) hits.push(`${files[i]} (dist ${best})`);
  }
  if (hits.length) {
    console.log(`${c.slug} (${c.name})`);
    for (const h of hits) console.log("   near: " + h);
  }
}
