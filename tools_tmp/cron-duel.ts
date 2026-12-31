// cron 2026-12-16: one random arena duel via the deterministic engine.
import { ROSTER, type Row } from "../src/content/roster.js";
import { SPECIES, type Vigor } from "../src/domain/species.js";
import { UNWEIGHABLE, powerScore, resolveFight } from "../src/domain/combat.js";

const rows: Row[] = ROSTER.filter(
  (r) => !UNWEIGHABLE.includes(r[0].toLowerCase()),
);
const a = rows[Math.floor(Math.random() * rows.length)];
let b = rows[Math.floor(Math.random() * rows.length)];
while (b[0] === a[0]) b = rows[Math.floor(Math.random() * rows.length)];

// Row: [name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, [maxAge, vigor]?]
function fighter(r: Row) {
  const ov = (r[11] as [number, Vigor] | undefined) ?? undefined;
  const sp = SPECIES[r[2]] as { maxAge?: number; vigor?: Vigor } | undefined;
  return {
    slug: r[0],
    name: r[0],
    strength: r[4],
    mental: r[5],
    weapon: r[6],
    agility: r[7],
    experience: r[8],
    age: r[9],
    maxAge: ov?.[0] ?? sp?.maxAge ?? 90,
    vigor: ov?.[1] ?? sp?.vigor ?? "mortal",
  };
}

const f1 = fighter(a);
const f2 = fighter(b);
const p1 = powerScore(f1);
const p2 = powerScore(f2);
const fwd = resolveFight(f1, f2);
const rev = resolveFight(f2, f1);
console.log(JSON.stringify({
  a: { slug: a[0], power: p1, maxAge: f1.maxAge, vigor: f1.vigor },
  b: { slug: b[0], power: p2, maxAge: f2.maxAge, vigor: f2.vigor },
  winner: fwd.winner.name,
  forward: fwd.winnerIsFirst ? "a" : "b",
  reverseConsistent: rev.winnerIsFirst ? "b" : "a",
  canonNote: fwd.canon,
  why: fwd.why,
}, null, 2));
