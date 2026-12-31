import { readFileSync } from "node:fs";
import * as combat from "./src/domain/combat.ts";
import * as rosterMod from "./src/content/roster.ts";

const roster = rosterMod.default ?? rosterMod.roster ?? Object.values(rosterMod).find(v => Array.isArray(v));
if (!roster || !Array.isArray(roster)) {
  console.log("ROSTER EXPORT KEYS:", Object.keys(rosterMod));
  console.log("SAMPLE:", JSON.stringify(Object.values(rosterMod).find(v => Array.isArray(v)?.[0])?.[0], null, 1).slice(0, 600));
  process.exit(0);
}
const entry = roster[0];
console.log("ROSTER LEN:", roster.length);
console.log("ENTRY SHAPE:", JSON.stringify(entry, null, 1).slice(0, 500));

// pick two distinct random fighters
function pick(rngSeed) { let s = rngSeed; const r = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; return r(); }
const i = Math.floor(Math.random() * roster.length);
let j = Math.floor(Math.random() * roster.length);
while (j === i) j = Math.floor(Math.random() * roster.length);
const [A, B] = [roster[i], roster[j]];

const nameOf = e => e.name ?? e[0];
const a = nameOf(A), b = nameOf(B);
console.log("DUELISTS:", a, "vs", b);

function stats(e) {
  if (Array.isArray(e)) {
    // [name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, (maxAge, vigour)?]
    return { STR: e[4], MENT: e[5], WEAPON: e[6], AGI: e[7], EXP: e[8], age: e[9], species: e[2], maxAge: e[11], vigour: e[12] };
  }
  return e;
}
const sA = stats(A), sB = stats(B);
function eff(name, s) {
  const raw = combat.rawScore ? combat.rawScore({ STR: s.STR, MENT: s.MENT, WEAPON: s.WEAPON, AGI: s.AGI, EXP: s.EXP }) : null;
  const age = combat.ageEffect ? combat.ageEffect(s, s.species) : null;
  return { raw, age, eff: raw != null && age != null ? raw * age : combat.powerOf ? combat.powerOf(name, s.species ?? s) : null };
}
const ea = eff(a, sA), eb = eff(b, sB);
console.log("A:", a, JSON.stringify(ea));
console.log("B:", b, JSON.stringify(eb));

// full verdict
let verdict = null;
try {
  verdict = combat.resolveFight ? combat.resolveFight(roster) : null;
} catch (err) { /* engine may want a specific signature */ }
try {
  const r = combat.resolveFight ? combat.resolveFight(A, B) : null;
  if (r) console.log("RESOLVE(A,B):", JSON.stringify(r).slice(0, 400));
} catch (e) { console.log("resolveFight direct sig failed:", e.message); }

// verify against expected-duels.json
const expected = JSON.parse(readFileSync("data/expected-duels.json", "utf8"));
const match = expected.find(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));
console.log("IN EXPECTED-DUELS:", !!match ? JSON.stringify(match) : "no (not a canon-validated pair — no note needed)");
if (match) {
  const winner = ea.eff >= eb.eff ? a : b;
  console.log("ENGINE WINNER:", winner, "| EXPECTED:", match[2], winner === match[2] ? "AGREES" : "CONTRADICTION");
}
console.log("ENGINE EXPORT KEYS:", Object.keys(combat).join(","));
