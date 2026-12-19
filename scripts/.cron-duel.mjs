import { readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const src = readFileSync(path.join(root, "src/content/roster.ts"), "utf8");

const rows = [];
const re = /^\s*\["((?:[^"\\]|\\.)*)","((?:[^"\\]|\\.)*)","((?:[^"\\]|\\.)*)","((?:[^"\\]|\\.)*)",(\d+),(\d+),(\d+),(\d+),(\d+),(\d+),"(?:"(?:[^"\\]|\\.)*)",((?:[^"\\]|\\.)*)\](.*)$/;
for (const line of src.split(/\r?\n/)) {
  const m = line.match(re);
  if (m) {
    let last = m[12].trim().replace(/\/\/.*$/, "").replace(/[,;\s]+$/, "");
    let maxAge = m[10] | 0, vigor = "M";
    const mm = last.match(/^\[(\d+),\s*"(M|T|I)"\]$/);
    if (mm) { maxAge = mm[1] | 0; vigor = mm[2]; }
    rows.push({
      slug: m[1], name: JSON.parse('"' + m[1] + '"'),
      aliases: m[2], species: m[3], faction: m[4],
      str: m[5] | 0, ment: m[6] | 0, weapon: m[7] | 0, agi: m[8] | 0, exp: m[9] | 0,
      age: maxAge, maxAge, vigor, rawLine: line.slice(0, 200).trim()
    });
  }
}
function rawScore(f) {
  return f.weapon * 0.24 + f.str * 0.21 + f.exp * 0.2 + f.ment * 0.19 + f.agi * 0.16;
}
function ageFactor(age, maxAge, vigor) {
  const n = age | 0, d = maxAge | 0;
  const clamp = x => (x > 1 ? 1 : x < 0 ? 0 : x);
  if (vigor === "I") return d === 0 ? 0.55 : 0.55 + 0.45 * Math.sqrt(n / d);
  const frac = d === 0 ? 0 : clamp(n / d);
  if (vigor === "T") return frac < 0.55 ? 0.7 + 0.3 * (frac / 0.55) : 1 - 0.15 * (() => { const x = (frac - 0.55) / 0.45; return x * Math.sqrt(x); })();
  return frac < 0.3 ? 0.5 + 0.5 * (frac / 0.3) : 1 - 0.55 * Math.pow((frac - 0.3) / 0.7, 1.3);
}
function pick(seed, n) {
  let h = seed >>> 0;
  for (let i = 0; i < n; i++) {
    h ^= h << 13; h >>>= 0; h ^= h >> 7; h >>>= 0; h ^= h << 17; h >>>= 0;
    h = (h * 0x9E3779B1) >>> 0;
  }
  return h;
}
if (rows.length < 2) { console.error("roster parse failed: " + rows.length); process.exit(1); }
const seed = 202612191416;
const i = pick(seed, 0) % rows.length;
let j = pick(seed, 1) % (rows.length - 1);
if (j >= i) j++;
const A = rows[i], B = rows[j];
const ra = rawScore(A), rb = rawScore(B);
const fa = ageFactor(A.age, A.maxAge, A.vigor), fb = ageFactor(B.age, B.maxAge, B.vigor);
const pa = Math.round(ra * fa * 10) / 10, pb = Math.round(rb * fb * 10) / 10;
console.log(JSON.stringify({
  rosterSize: rows.length, seed,
  a: { slug: A.slug, name: A.name, raw: ra, ageFactor: +fa.toFixed(4), vigor: A.vigor, age: A.age, maxAge: A.maxAge, power: pa, species: A.species, faction: A.faction, str: A.str, ment: A.ment, weapon: A.weapon, agi: A.agi, exp: A.exp, row: A.rawLine },
  b: { slug: B.slug, name: B.name, raw: rb, ageFactor: +fb.toFixed(4), vigor: B.vigor, age: B.age, maxAge: B.maxAge, power: pb, species: B.species, faction: B.faction, str: B.str, ment: B.ment, weapon: B.weapon, agi: B.agi, exp: B.exp, row: B.rawLine },
  winner: pa > pb ? "A" : pb > pa ? "B" : "tie",
}, null, 1));
