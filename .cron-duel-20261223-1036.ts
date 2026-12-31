import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, normalize, slugify } from "./src/domain/species.ts";
import { rawScore, ageEffect, powerScore, resolveFight, UNWEIGHABLE } from "./src/domain/combat.ts";
import { readFileSync, existsSync } from "node:fs";

const rows = ROSTER as unknown as any[][];

// Mirror src/db/seed.ts exactly: species default, override tuple, slugify.
const fighters = rows
  .map((r) => {
    const [name, aliases, species, faction, s, m, w, a, e, age, blurb, ov] = r;
    const def = (SPECIES as any)[species];
    if (!def) return null;
    const maxAge = ov?.[0] ?? def.maxAge;
    const vigor = (ov?.[1] ?? def.vigor) as any;
    return {
      slug: slugify(String(name)), name: String(name), aliases: String(aliases ?? ""),
      species, faction, strength: s, mental: m, weapon: w, agility: a, experience: e,
      age, maxAge, vigor, blurb: String(blurb ?? ""),
    };
  })
  .filter((f): f is NonNullable<typeof f> => f !== null);

console.log("roster rows:", rows.length, "| duellable fighters:", fighters.length);
console.log("species keys:", Object.keys(SPECIES as any).join(","));

// Self-check: do our slugs reproduce every CANON_DUELS key in combat.ts?
const combatSrc = readFileSync("src/domain/combat.ts", "utf8");
const canonKeys = [...combatSrc.matchAll(/"([a-z0-9-]+\|[a-z0-9-]+)":\s*\{/g)].map((m) => m[1]);
const slugSet = new Set(fighters.map((f) => f.slug));
const misses = [...new Set(canonKeys.flatMap((k) => k.split("|")))].filter((x) => !slugSet.has(x));
console.log("canon keys parsed:", canonKeys.length, "| slug misses:", misses.length ? misses.join(",") : "none");

// Deterministic seeded pick of two distinct duellable fighters.
const seed = Date.now();
let s = (seed % 2147483646) + 1;
const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647;
const pool = fighters.filter((f) => f.slug !== UNWEIGHABLE);
const ia = Math.floor(rnd() * pool.length);
let ib = Math.floor(rnd() * pool.length);
while (ib === ia) ib = Math.floor(rnd() * pool.length);
const a = pool[ia];
const b = pool[ib];

console.log("\n=== SEED", seed, "===");
const show = (f: any) => {
  const raw = rawScore(f);
  const eff = ageEffect(f.age, f.maxAge, f.vigor);
  const pw = powerScore(f);
  console.log(
    `\n${f.name}  [${f.slug}]  aliases: ${f.aliases || "-"}\n  species=${f.species} faction=${f.faction} STR=${f.strength} MENT=${f.mental} WPN=${f.weapon} AGI=${f.agility} EXP=${f.experience}\n  age=${f.age}/${f.maxAge} vigor=${f.vigor}\n  raw=${raw.toFixed(2)} ageEffect=${eff.toFixed(4)} -> power=${pw.toFixed(1)}\n  blurb: ${f.blurb}`,
  );
  return { raw, eff, pw };
};
const sa = show(a);
const sb = show(b);

const ab = resolveFight(a, b);
const ba = resolveFight(b, a);
console.log("\n--- resolveFight(a,b) ---");
console.log("WINNER:", ab.winner.name, "(" + ab.winner.power.toFixed(1) + ")  LOSER:", ab.loser.name, "(" + ab.loser.power.toFixed(1) + ")");
console.log("why:", ab.why);
console.log("canon note:", JSON.stringify(ab.canon));
console.log("--- resolveFight(b,a) ---");
console.log("winner:", ba.winner.name, "| order-independent:", ab.winner.slug === ba.winner.slug);
console.log("deterministic repeat:", resolveFight(a, b).winner.slug === ab.winner.slug);
console.log("margin:", Math.abs(sa.pw - sb.pw).toFixed(1));

// data/expected-duels.json = the retired book-outcomes / canon-duels data.
const p = "data/expected-duels.json";
console.log("\n--- data/expected-duels.json ---");
if (!existsSync(p)) {
  console.log("MISSING");
} else {
  const j = JSON.parse(readFileSync(p, "utf8"));
  console.log("shape:", Array.isArray(j) ? "array(" + j.length + ")" : Object.keys(j).slice(0, 14).join(","));
  const hits: string[] = [];
  const walk = (n: any, path: string) => {
    if (typeof n === "string") {
      if (n.includes(a.slug) && n.includes(b.slug)) hits.push(path + " :: " + n.slice(0, 300));
    } else if (Array.isArray(n)) n.forEach((x, i) => walk(x, path + "[" + i + "]"));
    else if (n && typeof n === "object") {
      for (const k of Object.keys(n)) {
        if (k.includes(a.slug) && k.includes(b.slug)) hits.push(path + " KEY " + k);
        walk(n[k], path + "." + k);
      }
    }
  };
  walk(j, "");
  console.log("pairing hits:", hits.length ? hits.join("\n") : "none");
}
