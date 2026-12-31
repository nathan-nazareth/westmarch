import * as R from "./src/content/roster.js";
import { resolveFight, rawScore, ageEffect, powerScore, UNWEIGHABLE } from "./src/domain/combat.js";
import { readFileSync } from "node:fs";

const norm = (x: any, src: string) => {
  if (!x) return null;
  if (Array.isArray(x)) {
    if (typeof x[0] !== "string" || x.length < 9 || typeof x[4] !== "number") return null;
    const [name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, tail] = x;
    const mv = Array.isArray(tail) ? tail : [];
    return { slug: String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), name, aliases, species, faction, strength: STR, mental: MENT, weapon: WEAPON, agility: AGI, experience: EXP, age, maxAge: mv[0], vigor: mv[1], blurb, __src: src };
  }
  if (typeof x === "object" && typeof x.name === "string" && typeof x.strength === "number") return { ...x, __src: src };
  return null;
};
const harvest = (mod: any, label: string, out: any[]) => {
  for (const k of Object.keys(mod)) {
    let v: any = mod[k];
    if (typeof v === "function") { try { v = v(); } catch { continue; } }
    if (Array.isArray(v)) { for (const it of v) { const f = norm(it, label + "." + k); if (f) out.push(f); } }
    else if (v && typeof v === "object") { for (const kk of Object.keys(v)) { const inner = v[kk]; if (Array.isArray(inner)) for (const it of inner) { const f = norm(it, label + "." + k + "." + kk); if (f) out.push(f); } } }
  }
};
const all: any[] = [];
harvest(R, "roster", all);
try { const P: any = await import("./src/content/packs/index.js"); harvest(P, "packs", all); } catch (e) { console.log("PACKS_IMPORT_FAILED", String(e).slice(0, 200)); }

const seen = new Set<string>();
const pool = all.filter((f) => {
  const key = String(f.name).toLowerCase();
  if (seen.has(key)) return false; seen.add(key);
  return typeof f.strength === "number" && typeof f.maxAge === "number" && typeof f.vigor === "string" && f.slug !== UNWEIGHABLE && key !== "tom bombadil";
});
console.log("POOL_SIZE", pool.length, "of", all.length);
const i = Math.floor(Math.random() * pool.length);
let j = Math.floor(Math.random() * pool.length);
while (j === i) j = Math.floor(Math.random() * pool.length);
const a = pool[i], b = pool[j];
const show = (f: any) => JSON.stringify({ name: f.name, slug: f.slug, species: f.species, faction: f.faction, STR: f.strength, MENT: f.mental, WEAPON: f.weapon, AGI: f.agility, EXP: f.experience, age: f.age, maxAge: f.maxAge, vigor: f.vigor, src: f.__src });
console.log("A", show(a));
console.log("B", show(b));
for (const f of [a, b]) {
  const raw = rawScore(f), ae = ageEffect(f.age, f.maxAge, f.vigor), pw = powerScore(f);
  console.log("SCORE", f.name, "raw", raw.toFixed(2), "ageEffect", ae.toFixed(4), "power", pw);
}
const r1 = resolveFight(a, b), r1b = resolveFight(a, b), r2 = resolveFight(b, a);
console.log("VERDICT_AB", r1.winner.name, r1.winner.power, "vs", r1.loser.name, r1.loser.power, "| repeat identical:", JSON.stringify(r1) === JSON.stringify(r1b));
console.log("VERDICT_BA", r2.winner.name, r2.winner.power, "| same winner:", r1.winner.slug === r2.winner.slug);
console.log("WHY", r1.why);
console.log("CANON", JSON.stringify(r1.canon));
try {
  const exp = JSON.parse(readFileSync("data/expected-duels.json", "utf8"));
  const an = String(a.name).toLowerCase(), bn = String(b.name).toLowerCase();
  const hit = exp.filter((e: any) => Array.isArray(e) && e.length >= 2 && ((String(e[0]).toLowerCase() === an && String(e[1]).toLowerCase() === bn) || (String(e[0]).toLowerCase() === bn && String(e[1]).toLowerCase() === an)));
  console.log("EXPECTED_PAIR_ENTRIES", JSON.stringify(hit));
  const anyHit = exp.filter((e: any) => Array.isArray(e) && e.some((n: any) => String(n).toLowerCase() === an || String(n).toLowerCase() === bn));
  console.log("EXPECTED_ANY_MENTIONS", anyHit.length, JSON.stringify(anyHit.slice(0, 8)));
} catch (e) { console.log("EXPECTED_READ_FAILED", String(e).slice(0, 200)); }
const src = readFileSync("src/content/roster.ts", "utf8").split("\n");
for (const f of [a, b]) {
  const hits = src.filter((l) => l.toLowerCase().includes(String(f.name).toLowerCase()));
  console.log("ROSTER_SRC", f.name, "=>", hits.slice(0, 2).join(" || ").slice(0, 400));
}
console.log("SEED", Date.now());
