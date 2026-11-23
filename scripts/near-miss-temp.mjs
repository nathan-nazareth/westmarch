// Near-miss analysis: for each missed roster slug, find closest image stems.
import { DatabaseSync } from "node:sqlite";
import { readdirSync } from "node:fs";
import { portraitKeys } from "../src/portrait.js";

const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const db = new DatabaseSync("db/duels.db", { readOnly: true });
const chars = db.prepare("SELECT slug, name, aliases_norm FROM characters").all();
db.close();

const files = readdirSync("images").filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
const stems = files.map(f => clean(normalize(f.replace(/\.[^.]+$/, ""))));

function dist(a, b) {
  // Levenshtein
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) d[i][0] = i;
  for (let j = 0; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      d[i][j] = Math.min(
        d[i-1][j] + 1,
        d[i][j-1] + 1,
        d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)
      );
    }
  }
  return d[m][n];
}

for (const c of chars) {
  const keys = portraitKeys(c);
  const hit = files.some(f => keys.has(clean(normalize(f.replace(/\.[^.]+$/, "")))));
  if (hit) continue;
  // find nearest stems
  const near = stems.map(s => ({ s, d: dist(clean(normalize(c.slug)), s) }))
    .sort((a, b) => a.d - b.d).slice(0, 3);
  console.log(`${c.slug}  (${c.name})  -> nearest: ${near.map(x => x.s + "(" + x.d + ")").join(" | ")}`);
}
