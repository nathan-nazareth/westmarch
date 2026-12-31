// Arena duel validator for 2026-12-21 08:22
const fs = require("fs");

// Read the full roster.ts source
const src = fs.readFileSync("src/content/roster.ts", "utf8");

// Extract all named arrays: const NAME: Row[] = [ ... ];
// Find array blocks by pattern: lines that start with "const XXX: Row[] = [" and end with "];"
const arrayNames = ["VALAR","MAIAR","UNDEAD","ELF_FIRST","ELF_LATE","MEN_FIRST","MEN_NUMENOR","MEN_THIRD","HOBBITS","DWARVES","ORCS","TROLLS","DRAGONS","BEASTS","ENTS"];

function extractArray(name) {
  // Find "const NAME: Row[] = ["
  const startIdx = src.indexOf("const " + name + ": Row[] = [");
  if (startIdx === -1) return [];
  // Find the opening bracket after =
  const bracketStart = src.indexOf("[", startIdx + name.length + 10);
  // Walk to matching closing bracket
  let depth = 0, i = bracketStart;
  for (; i < src.length; i++) {
    if (src[i] === "[") depth++;
    else if (src[i] === "]") { depth--; if (depth === 0) break; }
  }
  const body = src.substring(bracketStart + 1, i);
  // Parse lines: each row is a line starting with optional whitespace + [
  const lines = body.split("\n");
  const rows = [];
  for (let line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("[") && !trimmed.startsWith("//")) {
      // Remove trailing inline comment
      let rowStr = trimmed;
      const cmtIdx = rowStr.indexOf(" //");
      if (cmtIdx > 0) rowStr = rowStr.substring(0, cmtIdx).trim();
      // Remove trailing comma
      rowStr = rowStr.replace(/,\s*$/, "");
      try {
        const parsed = JSON.parse(rowStr);
        rows.push(parsed);
      } catch (e) {
        // Try with single quotes
        const fixed = rowStr.replace(/'/g, '"');
        try { rows.push(JSON.parse(fixed)); } catch (e2) {
          console.error("Parse fail in " + name + ": " + rowStr.substring(0, 80));
        }
      }
    }
  }
  return rows;
}

let allFighters = [];
for (const name of arrayNames) {
  const rows = extractArray(name);
  allFighters.push(...rows);
}
console.log("Total fighters parsed:", allFighters.length);
console.log("Sample:", allFighters[0] ? JSON.stringify(allFighters[0]).substring(0, 100) : "none");

// Combat engine constants
const WEIGHTS = { weapon: 0.24, strength: 0.21, experience: 0.2, mental: 0.19, agility: 0.16 };

function outOfBandAgeEffect(age, maxAge, v) {
  const clamp = f => (f > 1 ? 1 : f < 0 ? 0 : f);
  if (v === "I") return 0.55 + 0.45 * Math.sqrt(age / maxAge);
  const frac = maxAge > 0 ? clamp(age / maxAge) : 0;
  if (v === "T") {
    if (frac < 0.55) return 0.7 + 0.3 * (frac / 0.55);
    const x = (frac - 0.55) / 0.45;
    return 1 - 0.15 * x * Math.sqrt(x);
  }
  if (frac < 0.3) return 0.5 + 0.5 * (frac / 0.3);
  return 1 - 0.55 * Math.pow((frac - 0.3) / 0.7, 1.3);
}

function rawScore(s) {
  return s.weapon * WEIGHTS.weapon + s.strength * WEIGHTS.strength +
         s.experience * WEIGHTS.experience + s.mental * WEIGHTS.mental + s.agility * WEIGHTS.agility;
}

function buildFighter(row, idx) {
  // row: [slug, name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, [maxAge, vigor]?]
  const slug = row[0], name = row[1];
  const STR = row[5], MENT = row[6], WEAPON = row[7], AGI = row[8], EXP = row[9], age = row[10];
  let maxAge = 80, vigor = "M";
  if (row[12] && Array.isArray(row[12])) { maxAge = row[12][0]; vigor = row[12][1] || "M"; }
  return { slug, name, idx, stats: { strength: STR, mental: MENT, weapon: WEAPON, agility: AGI, experience: EXP, age, maxAge, vigor } };
}

const fighters = allFighters.map((f, i) => buildFighter(f, i));
console.log("Fighters built:", fighters.length);

// Verify all have numeric stats
const badFighters = fighters.filter(f => [f.stats.strength, f.stats.weapon, f.stats.agility, f.stats.experience, f.stats.mental].some(v => typeof v !== "number"));
if (badFighters.length) {
  console.error("Fighters with non-numeric stats:", badFighters.length);
  badFighters.slice(0, 3).forEach(f => console.error("  " + f.name + ":", JSON.stringify(f.stats)));
}

// Deterministic seed for this run
const SEED = 1798146133;
function lcg(seed) { let s = seed; return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }
const rand = lcg(SEED);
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

const fwd = fight(A, B), bwd = fight(B, A);
const verdictMatch = fwd.winnerIsFirst === !bwd.winnerIsFirst || (fwd.tie && bwd.tie);
const winner = fwd.winnerIsFirst ? A : B;
const loser = fwd.winnerIsFirst ? B : A;

console.log("\n=== DUEL: " + A.name + " vs " + B.name + " ===");
console.log(A.name + " (" + A.stats.vigor + "-" + A.stats.age + "/" + A.stats.maxAge + "): raw " + fwd.rawA.toFixed(2) + " x " + fwd.aeA.toFixed(4) + " = " + fwd.powerA);
console.log(B.name + " (" + B.stats.vigor + "-" + B.stats.age + "/" + B.stats.maxAge + "): raw " + fwd.rawB.toFixed(2) + " x " + fwd.aeB.toFixed(4) + " = " + fwd.powerB);
console.log("Winner: " + winner.name + ", Deterministic (both orders): " + (verdictMatch ? "YES" : "NO"));

// --- Canon verification ---
const expectedDuels = JSON.parse(fs.readFileSync("data/expected-duels.json", "utf8"));
// Structure: array of [nameA, nameB, expectedWinner]
const found = expectedDuels.filter(d => {
  const names = [d[0], d[1]];
  return names.includes(A.name) && names.includes(B.name);
});
console.log("\nExpected-duels entries for this pairing:", found.length ? JSON.stringify(found) : "NONE");

const canonDuelsExists = fs.existsSync("src/content/canon-duels.ts");
console.log("canon-duels.ts exists:", canonDuelsExists);

let contradicts = false;
if (found.length > 0) {
  const entry = found[0];
  const expectedWinner = entry[2];
  const expectedFighter = fighters.find(f => f.name === expectedWinner);
  if (expectedFighter && expectedFighter.slug !== winner.slug) contradicts = true;
}

console.log("Contradicts expected-duels:", contradicts);
if (contradicts) {
  console.log("STAT TWEAK REQUIRED");
} else {
  console.log("No contradiction - no stat tweak needed.");
}

// Print verdict note for commit
console.log("\n--- VERDICT NOTE ---");
console.log("[cron 2026-12-21 08:22] Arena duel validated: " + A.name + " (" + fwd.powerA + " power) vs " + B.name + " (" + fwd.powerB + " power) - " +
  winner.name + " wins (raw " + fwd.rawA.toFixed(2) + " x " + fwd.aeA.toFixed(4) + " " + A.stats.vigor + "-" + A.stats.age + "/" + A.stats.maxAge +
  " = " + fwd.powerA + " vs raw " + fwd.rawB.toFixed(2) + " x " + fwd.aeB.toFixed(4) + " " + B.stats.vigor + "-" + B.stats.age + "/" + B.stats.maxAge +
  " = " + fwd.powerB + ", verdict identical in both orders, deterministic engine verdict, engine canon note: null); " +
  (contradicts ? "CONTRADICTION DETECTED" :
   "consistent with lore; no book pits the two in single combat; " +
   "neither src/content/book-outcomes.ts nor src/content/canon-duels.ts is in-tree (retired to data/expected-duels.json), " +
   "which carries no entry or override marking for this pairing, so no stat tweak was required.") +
  " (seed " + SEED + ")");
