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
console.log("VERDICT_AB", r1.winner.name, r1.winner.power, "vs", r1.loser.name, r1.loser.power, "| deterministic:", JSON.stringify(r1) === JSON.stringify(r1b));
console.log("VERDICT_BA", r2.winner.name, r2.winner.power, "| symmetric:", r1.winner.slug === r2.winner.slug);
console.log("WHY", r1.why);
console.log("CANON", JSON.stringify(r1.canon));

const variants = (f: any) => {
  const out = [String(f.name)];
  if (Array.isArray(f.aliases)) for (const al of f.aliases) if (typeof al === "string" && al.trim()) out.push(al);
  return out.map((s) => s.toLowerCase()).filter((s) => s.length > 2);
};
const av = variants(a), bv = variants(b);
console.log("NAME_VARIANTS", a.name, JSON.stringify(av), "|", b.name, JSON.stringify(bv));
const has = (low: string, vs: string[]) => vs.some((v) => low.includes(v));
const deepPair = (val: any, path: string, out: string[], depth = 0) => {
  if (depth > 6 || val === null || val === undefined) return;
  let s = "";
  try { s = JSON.stringify(val) || ""; } catch { s = ""; }
  if (!s) return;
  const low = s.toLowerCase();
  if (has(low, av) && has(low, bv)) { out.push(path + " => " + s.slice(0, 700)); return; }
  if (typeof val === "object") { for (const k of Object.keys(val)) deepPair(val[k], path + "." + k, out, depth + 1); }
};
for (const f of ["src/content/book-outcomes.ts", "src/content/canon-duels.ts"]) {
  let txt = "";
  try { txt = readFileSync(f, "utf8"); } catch (e) { console.log("READ_FAILED", f, String(e).slice(0, 120)); continue; }
  console.log("=== FILE", f, "bytes", txt.length);
  let mod: any = null;
  try { mod = await import("./" + f.replace(/\.ts$/, ".js")); } catch (e) { console.log("IMPORT_FAILED", f, String(e).slice(0, 160)); }
  if (mod) {
    for (const k of Object.keys(mod)) {
      const v = mod[k];
      console.log("EXPORT", k, Array.isArray(v) ? "array[" + v.length + "]" : typeof v, "sample", JSON.stringify(v).slice(0, 320));
    }
    const out: string[] = [];
    for (const k of Object.keys(mod)) deepPair(mod[k], k, out);
    console.log("PAIR_ENTRIES", out.length);
    for (const line of out.slice(0, 10)) console.log("  PAIR", line);
  }
  const lines = txt.split("\n");
  const hits: string[] = [];
  lines.forEach((l, idx) => { const low = l.toLowerCase(); if (has(low, av) || has(low, bv)) hits.push("L" + (idx + 1) + ": " + l.trim().slice(0, 240)); });
  console.log("TEXT_MENTIONS", hits.length);
  for (const h of hits.slice(0, 14)) console.log("  " + h);
}
try {
  const exp = JSON.parse(readFileSync("data/expected-duels.json", "utf8"));
  const low = (x: any) => String(x).toLowerCase();
  const hit = exp.filter((e: any) => Array.isArray(e) && e.length >= 2 && ((has(low(e[0]), av) && has(low(e[1]), bv)) || (has(low(e[0]), bv) && has(low(e[1]), av))));
  console.log("EXPECTED_PAIR", JSON.stringify(hit));
} catch (e) { console.log("EXPECTED_READ_FAILED", String(e).slice(0, 160)); }
const src = readFileSync("src/content/roster.ts", "utf8").split("\n");
for (const f of [a, b]) {
  const hits = src.map((l, idx) => "L" + (idx + 1) + ": " + l).filter((l) => l.toLowerCase().includes(String(f.name).toLowerCase()));
  console.log("ROSTER_SRC", f.name, "=>", hits.slice(0, 2).join(" || ").slice(0, 420));
}
console.log("SEED", Date.now());
