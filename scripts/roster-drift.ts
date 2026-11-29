// ─── Roster Power Drift Detector ────────────────────────────────────────────
// Computes effective power (⚡) for every fighter in src/roster.ts and compares
// against the last saved snapshot in data/roster-power-snapshot.json.
// Flags any fighter whose power shifted >0.5%, plus new/removed fighters.
// Writes the new snapshot after each run.

import { ROSTER } from "../src/content/roster.js";
import { SPECIES, slugify, type Vigor } from "../src/domain/species.js";
import { powerScore, rawScore, type Stats } from "../src/domain/combat.js";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const SNAPSHOT_PATH = join(import.meta.dir, "..", "data", "roster-power-snapshot.json");

interface FighterSnapshot {
  name: string;
  slug: string;
  species: string;
  faction: string;
  stats: {
    strength: number;
    mental: number;
    weapon: number;
    agility: number;
    experience: number;
  };
  age: number;
  maxAge: number;
  vigor: string;
  rawScore: number;
  ageMultiplier: number;
  power: number;
}

interface Snapshot {
  generated: string;
  weights: typeof import("../src/domain/combat.js").WEIGHTS;
  fighters: Record<string, FighterSnapshot>;
}

function computeFighter(row: any): FighterSnapshot {
  const [name, aliases, species, faction, strength, mental, weapon, agility, experience, age, blurb, ov] = row;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as Vigor };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = (ov?.[1] ?? def.vigor) as Vigor;

  const stats: Stats = { strength, mental, weapon, agility, experience, age, maxAge, vigor };
  const rs = rawScore(stats);
  const ageMult = Math.round(100 * (ageEffect(age, maxAge, vigor))) / 100;
  const power = powerScore(stats);

  return {
    name,
    slug: slugify(name),
    species,
    faction,
    stats: { strength, mental, weapon, agility, experience },
    age,
    maxAge,
    vigor,
    rawScore: Math.round(rs * 10) / 10,
    ageMultiplier: ageMult,
    power,
  };
}

// Copy ageEffect from combat.ts (inline to avoid circular)
function ageEffect(age: number, maxAge: number, vigor: Vigor): number {
  const frac = Math.max(0, Math.min(1, age / maxAge));
  if (vigor === "I") {
    return 0.55 + 0.45 * Math.sqrt(frac);
  }
  if (vigor === "T") {
    if (frac < 0.55) return 0.7 + 0.3 * (frac / 0.55);
    return 1 - 0.15 * Math.pow((frac - 0.55) / 0.45, 1.5);
  }
  if (frac < 0.3) return 0.5 + 0.5 * (frac / 0.3);
  return 1 - 0.55 * Math.pow((frac - 0.3) / 0.7, 1.3);
}

// Load previous snapshot
let previous: Snapshot | null = null;
if (existsSync(SNAPSHOT_PATH)) {
  previous = JSON.parse(readFileSync(SNAPSHOT_PATH, "utf-8"));
}

// Normalize snapshot fighter data: if stats are direct properties (old format),
// promote them to the nested .stats structure expected by computeFighter
function normalizeFighter(f: any): any {
  if (f && f.stats) return f; // already in new format
  if (f && f.strength !== undefined) {
    return {
      ...f,
      stats: {
        strength: f.strength,
        mental: f.mental,
        weapon: f.weapon,
        agility: f.agility,
        experience: f.experience,
      },
    };
  }
  return f;
}

// Compute current powers
const current: Record<string, FighterSnapshot> = {};
for (const row of ROSTER) {
  const f = computeFighter(row);
  current[f.slug] = f;
}

// Compare
const changes: Array<{
  name: string;
  oldPower: number | null;
  newPower: number;
  pctChange: number | null;
  reason: "stat edit" | "species/vigor change" | "new fighter" | "removed fighter";
}> = [];

const prevFighters = previous?.fighters ?? {};
// Normalize previous snapshot fighters to match current format
const normalizedPrevFighters: Record<string, any> = {};
for (const [slug, f] of Object.entries(prevFighters)) {
  normalizedPrevFighters[slug] = normalizeFighter(f);
}
const allSlugs = new Set([...Object.keys(current), ...Object.keys(normalizedPrevFighters)]);

for (const slug of allSlugs) {
  const now = current[slug];
  const before = normalizedPrevFighters[slug];

  if (!before) {
    changes.push({
      name: now!.name,
      oldPower: null,
      newPower: now!.power,
      pctChange: null,
      reason: "new fighter",
    });
    continue;
  }

  if (!now) {
    changes.push({
      name: before.name,
      oldPower: before.power,
      newPower: 0,
      pctChange: null,
      reason: "removed fighter",
    });
    continue;
  }

  const pct = ((now.power - before.power) / before.power) * 100;
  const absPct = Math.abs(pct);

  if (absPct > 0.5) {
    // Determine reason: stat edit vs species/vigor change
    const statsChanged =
      now.stats.strength !== before.stats.strength ||
      now.stats.mental !== before.stats.mental ||
      now.stats.weapon !== before.stats.weapon ||
      now.stats.agility !== before.stats.agility ||
      now.stats.experience !== before.stats.experience;

    const speciesVigorChanged =
      now.species !== before.species ||
      now.vigor !== before.vigor ||
      now.maxAge !== before.maxAge;

    let reason: "stat edit" | "species/vigor change";
    if (speciesVigorChanged) reason = "species/vigor change";
    else if (statsChanged) reason = "stat edit";
    else reason = "stat edit"; // fallback (age change only)

    changes.push({
      name: now.name,
      oldPower: before.power,
      newPower: now.power,
      pctChange: Math.round(pct * 100) / 100,
      reason,
    });
  }
}

// Sort: biggest % change first, then new/removed
changes.sort((a, b) => {
  if (a.reason !== b.reason) {
    const order = { "removed fighter": 0, "new fighter": 1, "species/vigor change": 2, "stat edit": 3 };
    return order[a.reason] - order[b.reason];
  }
  const pa = a.pctChange ?? 0;
  const pb = b.pctChange ?? 0;
  return Math.abs(pb) - Math.abs(pa);
});

// Output clean diff table
console.log("\n┌──────────────────────────────┬──────────┬──────────┬──────────┬──────────────────────┐");
console.log("│ Fighter                      │ Old ⚡   │ New ⚡   │ % Δ      │ Reason               │");
console.log("├──────────────────────────────┼──────────┼──────────┼──────────┼──────────────────────┤");

if (changes.length === 0) {
  console.log("│ (no drift — all 235 fighters stable)                                              │");
} else {
  for (const c of changes) {
    const name = c.name.padEnd(28);
    const oldP = c.oldPower !== null ? c.oldPower.toFixed(1).padStart(8) : "   NEW  ";
    const newP = c.newPower.toFixed(1).padStart(8);
    const pct = c.pctChange !== null ? (c.pctChange > 0 ? `+${c.pctChange.toFixed(2)}%` : `${c.pctChange.toFixed(2)}%`).padStart(8) : "   N/A  ";
    const reason = c.reason.padEnd(20);
    console.log(`│ ${name} │ ${oldP} │ ${newP} │ ${pct} │ ${reason} │`);
  }
}

console.log("└──────────────────────────────┴──────────┴──────────┴──────────┴──────────────────────┘\n");

// Summary
const newCount = changes.filter(c => c.reason === "new fighter").length;
const removedCount = changes.filter(c => c.reason === "removed fighter").length;
const driftCount = changes.filter(c => c.reason === "stat edit" || c.reason === "species/vigor change").length;

console.log(`Fighters in roster:     ${Object.keys(current).length}`);
console.log(`Compared against snapshot: ${Object.keys(prevFighters).length}`);
console.log(`Changes >0.5%:           ${driftCount}`);
console.log(`New fighters:            ${newCount}`);
console.log(`Removed fighters:        ${removedCount}`);

// Write new snapshot
// Write fighters slug-sorted (matching the committed snapshot format) so a
// no-drift run leaves the file byte for byte as it was: a snapshot that only
// changes its timestamp is noise in the diff, and it hides the one change
// that matters — a fighter's power moving.
const sortedCurrent = Object.fromEntries(
  Object.entries(current).sort(([a], [b]) => a.localeCompare(b))
);
const newSnapshot: Snapshot = {
  generated: new Date().toISOString(),
  weights: { weapon: 0.24, strength: 0.21, experience: 0.20, mental: 0.19, agility: 0.16 },
  fighters: sortedCurrent,
};
const savedSnapshot = existsSync(SNAPSHOT_PATH) ? JSON.parse(readFileSync(SNAPSHOT_PATH, "utf8")) : null;
const sameFighters =
  savedSnapshot &&
  JSON.stringify(savedSnapshot.fighters) === JSON.stringify(sortedCurrent) &&
  JSON.stringify(savedSnapshot.weights) === JSON.stringify(newSnapshot.weights);
if (sameFighters) {
  console.log("\n✅ No drift — the snapshot is unchanged, so it was left alone.");
} else {
  writeFileSync(SNAPSHOT_PATH, JSON.stringify(newSnapshot, null, 2) + "\n");
  console.log("\n✅ New snapshot written to data/roster-power-snapshot.json");
}

// Exit with code 1 if any drift found (for CI)
if (driftCount > 0 || newCount > 0 || removedCount > 0) {
  process.exit(1);
}