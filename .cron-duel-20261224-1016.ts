// One-off cron duel runner for 2026-12-24 10:16 — same pattern as
// .cron-duel-20261223-1036.ts. Not committed (untracked, outside the
// cron-commit allowlist).
import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, slugify } from "./src/domain/species.ts";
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
// Entries are [nameA, nameB, expectedWinner] with display names, so
// slugify each side before comparing (diacritics/spaces).
const p = "data/expected-duels.json";
console.log("\n--- data/expected-duels.json ---");
if (!existsSync(p)) {
  console.log("MISSING");
} else {
  const j = JSON.parse(readFileSync(p, "utf8"));
  console.log("entries:", Array.isArray(j) ? j.length : "not-an-array");
  const slugA = a.slug, slugB = b.slug;
  let hit: [string, string, string] | null = null;
  for (const e of j as [string, string, string][]) {
    const ea = slugify(e[0]), eb = slugify(e[1]), ew = slugify(e[2]);
    if ((ea === slugA && eb === slugB) || (ea === slugB && eb === slugA)) { hit = e; break; }
  }
  if (hit) {
    console.log("PAIRING HIT:", JSON.stringify(hit), "-> expected winner:", hit[2]);
    const engineWinner = ab.winner.slug;
    const expectedWinner = slugify(hit[2]);
    console.log("engine winner:", engineWinner, "| AGREES:", engineWinner === expectedWinner);
  } else {
    console.log("pairing hits: none");
  }
}
