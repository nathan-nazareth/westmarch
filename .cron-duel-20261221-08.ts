// cron 2026-12-21 08:22 arena duel
const fs = require("fs");
const path = require("path");

// --- Parse roster rows ---
const rosterRaw = fs.readFileSync("src/content/roster.ts", "utf8");
// Roster rows are lines like:
//   [ "name", "aliases...", "species", "faction", STR, MENT, WEAPON, AGI, EXP, age, blurb, [maxAge, vigor] ],
// or the two-form Melkor rows etc.
// Find all [ "..." , ... ] entries. Use a heuristic: split on "],\n" style separators.
// Simpler: look for lines starting with a space and containing quotes
// Actually let's just eval the roster array in a sandboxed way — extract the array literal.
// The roster file has: export const roster: RosterEntry[] = [ ... ];
// Let's extract between first [ after roster: and the last ];
const arrStart = rosterRaw.indexOf("[", rosterRaw.indexOf("roster"));
// Find the matching ] — count brackets
let depth = 0, arrEnd = -1;
for (let i = arrStart; i < rosterRaw.length; i++) {
  if (rosterRaw[i] === "[") depth++;
  else if (rosterRaw[i] === "]") { depth--; if (depth === 0) { arrEnd = i; break; } }
}
const arrLiteral = rosterRaw.substring(arrStart, arrEnd + 1);
// Convert to JS: replace "as const" if present, handle imports
// Roster entries use a specific structure. Let's just try to eval them.
// The array uses strings, numbers, and nested arrays. Should be valid JS.
// But it may reference species/vigor enums as strings, which is fine.
let roster;
try {
  roster = eval(arrLiteral);
} catch (e) {
  console.error("Failed to parse roster:", e.message);
  process.exit(1);
}
console.log("Roster size:", roster.length);

// Roster row shape: [slug, name, aliases[], species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, [maxAge, vigor]?]
// Let's inspect first few
roster.slice(0, 3).forEach((r, i) => {
  console.log(`Row ${i}:`, JSON.stringify(r).substring(0, 200));
});

// Build fighters with Stats
const WEIGHTS = { weapon: 0.24, strength: 0.21, experience: 0.20, mental: 0.19, agility: 0.16 };

// Age effect: match the engine's logic (out-of-band fallback, since roster ages may be > 10)
function outOfBandAgeEffect(age, maxAge, v) {
  const clamp = f => (f > 1 ? 1 : f < 0 ? 0 : f);
  if (v === "I") {
    return 0.55 + 0.45 * Math.sqrt(age / maxAge);
  }
  const frac = maxAge > 0 ? clamp(age / maxAge) : 0;
  if (v === "T") {
    if (frac < 0.55) return 0.7 + 0.3 * (frac / 0.55);
    const x = (frac - 0.55) / 0.45;
    return 1 - 0.15 * x * Math.sqrt(x);
  }
  // M
  if (frac < 0.3) return 0.5 + 0.5 * (frac / 0.3);
  return 1 - 0.55 * Math.pow((frac - 0.3) / 0.7, 1.3);
}

function rawScore(s) {
  return s.weapon * WEIGHTS.weapon + s.strength * WEIGHTS.strength + s.experience * WEIGHTS.experience + s.mental * WEIGHTS.mental + s.agility * WEIGHTS.agility;
}

function buildFighter(row) {
  // row: [slug, name, aliases[], species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, [maxAge, vigor]?]
  const slug = row[0];
  const name = row[1];
  const species = row[2] || "";
  // Indices: 0=slug, 1=name, 2=aliases, 3=species, 4=faction, 5=STR, 6=MENT, 7=WEAPON, 8=AGI, 9=EXP, 10=age, 11=blurb, 12=[maxAge, vigor]
  const STR = row[5], MENT = row[6], WEAPON = row[7], AGI = row[8], EXP = row[9], age = row[10];
  let maxAge = 80, vigor = "M";
  if (row[12] && Array.isArray(row[12])) {
    maxAge = row[12][0];
    vigor = row[12][1] || "M";
  }
  return { slug, name, stats: { strength: STR, mental: MENT, weapon: WEAPON, agility: AGI, experience: EXP, age, maxAge, vigor } };
}

const fighters = roster.map(buildFighter);
console.log("Fighters:", fighters.length);

// Deterministic seed for this run
const SEED = 1798146133000; // fixed seed for 2026-12-21 08:22 run
// Simple LCG
function lcg(seed) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}
const rand = lcg(SEED);

// Pick two distinct random fighters
const i = Math.floor(rand() * fighters.length);
let j = Math.floor(rand() * fighters.length);
while (j === i) j = Math.floor(rand() * fighters.length);

const A = fighters[i], B = fighters[j];

function fight(a, b) {
  const sa = a.stats, sb = b.stats;
  const rawA = rawScore(sa), rawB = rawScore(sb);
  const aeA = outOfBandAgeEffect(sa.age, sa.maxAge, sa.vigor);
  const aeB = outOfBandAgeEffect(sb.age, sb.maxAge, sb.vigor);
  const powerA = Math.round(rawA * aeA * 10) / 10;
  const powerB = Math.round(rawB * aeB * 10) / 10;
  return { rawA, rawB, aeA, aeB, powerA, powerB, winnerIsFirst: powerA > powerB, tie: powerA === powerB };
}

const fwd = fight(A, B);
const bwd = fight(B, A);
// Verify determinism: same verdict in both orders
const verdictMatch = fwd.winnerIsFirst === !bwd.winnerIsFirst || fwd.tie && bwd.tie;
const winner = fwd.winnerIsFirst ? A : B;
const loser = fwd.winnerIsFirst ? B : A;

console.log(`\n=== DUEL: ${A.name} vs ${B.name} ===`);
console.log(`${A.name}: raw ${fwd.rawA.toFixed(2)} x ${fwd.aeA.toFixed(4)} (${A.stats.vigor}-${A.stats.age}/${A.stats.maxAge}) = ${fwd.powerA}`);
console.log(`${B.name}: raw ${fwd.rawB.toFixed(2)} x ${fwd.aeB.toFixed(4)} (${B.stats.vigor}-${B.stats.age}/${B.stats.maxAge}) = ${fwd.powerB}`);
console.log(`Winner: ${winner.name}, Deterministic (both orders): ${verdictMatch ? "YES" : "NO"}`);

// Check expected-duels.json for this pairing
const expectedDuels = JSON.parse(fs.readFileSync("data/expected-duels.json", "utf8"));
// expectedDuels: array of [nameA, nameB, expectedWinner]
const pairing = expectedDuels.find(d => {
  const a = d[0], b = d[1];
  return (a === winner.name || a === loser.name || a.includes(winner.name) || a.includes(loser.name)) &&
         (b === winner.name || b === loser.name || b.includes(winner.name) || b.includes(loser.name));
});
// More precise: check both orders
const found = expectedDuels.filter(d => {
  const names = [d[0], d[1]];
  return names.some(n => n === A.name || n === B.name) && names.every(n => n === A.name || n === B.name || roster.some(r => r[1] === n && (r[0] === A.slug || r[0] === B.slug)));
});
console.log("Expected-duels entries matching this pairing:", found.length ? JSON.stringify(found) : "NONE");

// Check canon-duels.ts if it exists (it doesn't per earlier check)
const canonDuelsExists = fs.existsSync("src/content/canon-duels.ts");
console.log("canon-duels.ts exists:", canonDuelsExists);

// Contradiction check
let contradicts = false;
if (found.length > 0) {
  const entry = found[0];
  const expectedWinner = entry[2];
  if (expectedWinner !== winner.name && expectedWinner !== loser.name) {
    // Check if expected winner matches by slug
    const expFighter = fighters.find(f => f.name === expectedWinner);
    if (expFighter && expFighter.slug !== winner.slug) contradicts = true;
  }
}

console.log("Contradicts expected-duels:", contradicts);
if (contradicts) {
  console.log("STAT TWEAK REQUIRED: engine verdict contradicts books without canon-duels note");
} else {
  console.log("No contradiction — no stat tweak needed.");
}
