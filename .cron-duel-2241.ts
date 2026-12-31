import * as fs from "node:fs";
import * as combat from "./src/domain/combat.ts";
import { ROSTER } from "./src/content/roster.ts";

const slugify = (n: string) =>
  n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const fighters = (ROSTER as any[]).map((row: any) => {
  const [name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, tail] = row;
  return {
    slug: slugify(String(name)), name: String(name), aliases, species, faction,
    strength: STR, mental: MENT, weapon: WEAPON, agility: AGI, experience: EXP,
    age, maxAge: Array.isArray(tail) ? tail[0] : 0, vigor: Array.isArray(tail) ? tail[1] : "M",
    blurb, row,
  } as any;
});
const pool = fighters.filter((f) => f.slug !== (combat as any).UNWEIGHABLE);
console.log("pool:", pool.length);

const seed = Date.now();
let s = seed % 2147483647;
const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
const i = Math.floor(rnd() * pool.length);
let j = Math.floor(rnd() * pool.length);
if (j === i) j = (i + 1) % pool.length;
const a = pool[i], b = pool[j];
console.log("SEED", seed);
console.log("ROWA", JSON.stringify(a.row));
console.log("ROWB", JSON.stringify(b.row));

const show = (f: any) => {
  const raw = (combat as any).rawScore(f);
  const ae = (combat as any).ageEffect(f.age, f.maxAge, f.vigor);
  const p = (combat as any).powerScore(f);
  return `${f.name} [${f.slug}] raw=${raw.toFixed(2)} age=${f.age}/${f.maxAge} ${f.vigor} ae=${ae.toFixed(4)} power=${p}`;
};
console.log("A:", show(a));
console.log("B:", show(b));
const ab = (combat as any).resolveFight(a, b);
const ba = (combat as any).resolveFight(b, a);
const ab2 = (combat as any).resolveFight(a, b);
console.log("A vs B ->", ab.winner.name, ab.winner.power, "| loser", ab.loser.name, ab.loser.power);
console.log("B vs A ->", ba.winner.name, ba.winner.power);
console.log("SYMMETRIC:", ab.winner.slug === ba.winner.slug, "DETERMINISTIC:", ab2.winner.slug === ab.winner.slug && ab2.winner.power === ab.winner.power);
console.log("WHY:", ab.why);
console.log("CANON:", JSON.stringify(ab.canon));

try {
  const data = JSON.parse(fs.readFileSync("data/expected-duels.json", "utf8"));
  const hits: string[] = [];
  const walk = (n: any, path: string, pa: string, pb: string) => {
    if (n === null || typeof n !== "object") return;
    const str = JSON.stringify(n);
    if (str.length < 1500 && str.includes(pa) && str.includes(pb)) hits.push(path + " :: " + str);
    if (Array.isArray(n)) n.forEach((c, k) => walk(c, path + "[" + k + "]", pa, pb));
    else for (const k of Object.keys(n)) walk(n[k], path + "." + k, pa, pb);
  };
  walk(data, "$slug", a.slug, b.slug);
  walk(data, "$name", a.name, b.name);
  console.log("EXPECTED-DUELS HITS:", hits.length);
  hits.forEach((h) => console.log("  ", h));
} catch (e: any) { console.log("expected-duels error:", e.message); }
