// ─── Roster Power Diff ──────────────────────────────────────────────────────
// Computes effective power (⚡) for every fighter in src/roster.ts and compares
// against the last saved snapshot in data/roster-power-snapshot.json.
// Flags any fighter whose power shifted more than 0.5%, plus any new or missing entries.
// Writes the new snapshot after each run.

import { ROSTER } from "../src/roster.js";
import { SPECIES, slugify, type Vigor } from "../src/species.js";
import { powerScore, rawScore, ageEffect, WEIGHTS } from "../src/combat.js";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const SNAPSHOT_PATH = join(__dirname, "..", "data", "roster-power-snapshot.json");

// Parse roster entry: [name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, [maxAgeOverride, vigorOverride]]
function computeFighter(r: typeof ROSTER[0]) {
  const [name, aliases, species, faction, s, m, w, a, e, age, blurb, ov] = r;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as Vigor };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = (ov?.[1] ?? def.vigor) as Vigor;

  const rs = rawScore({ strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor });
  const eff = ageEffect(age, maxAge, vigor);
  const power = powerScore({ strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor });

  return {
    name,
    slug: slugify(name),
    species,
    faction,
    stats: { strength: s, mental: m, weapon: w, agility: a, experience: e },
    age,
    maxAge,
    vigor,
    rawScore: Math.round(rs * 10) / 10,
    ageMultiplier: Math.round(eff * 10000) / 10000,
    power,
  };
}

// Determine change type
function getChangeType(oldEntry: any, newEntry: any): string {
  if (!oldEntry) return "new fighter";
  if (!newEntry) return "removed fighter";

  const oldStats = oldEntry.stats;
  const newStats = newEntry.stats;
  const statKeys = ["strength", "mental", "weapon", "agility", "experience"] as const;
  const statChanged = statKeys.some(k => oldStats[k] !== newStats[k]);

  const speciesChanged = oldEntry.species !== newEntry.species;
  const vigorChanged = oldEntry.vigor !== newEntry.vigor;
  const maxAgeChanged = oldEntry.maxAge !== newEntry.maxAge;

  if (statChanged) return "stat edit";
  if (speciesChanged || vigorChanged || maxAgeChanged) return "species/vigor change";

  // Check if age changed (which would change power without stat/species change)
  if (oldEntry.age !== newEntry.age) return "age change";

  return "unknown";
}

async function main() {
  // Load old snapshot
  let oldSnapshot: any = { fighters: {} };
  try {
    const content = readFileSync(SNAPSHOT_PATH, "utf-8");
    oldSnapshot = JSON.parse(content);
  } catch (e) {
    console.log("No existing snapshot found, creating new one.");
  }

  // Compute new powers
  const newFighters: Record<string, any> = {};
  for (const r of ROSTER) {
    const f = computeFighter(r);
    newFighters[f.slug] = f;
  }

  // Compare
  const oldFighters = oldSnapshot.fighters || {};
  const allSlugs = new Set([...Object.keys(oldFighters), ...Object.keys(newFighters)]);

  const diffs: any[] = [];
  let changesOverThreshold = 0;
  let newFighterCount = 0;
  let removedFighterCount = 0;

  for (const slug of allSlugs) {
    const oldF = oldFighters[slug];
    const newF = newFighters[slug];

    if (!oldF && newF) {
      diffs.push({
        name: newF.name,
        oldPower: null,
        newPower: newF.power,
        pctChange: null,
        type: "new fighter",
      });
      newFighterCount++;
      continue;
    }

    if (oldF && !newF) {
      diffs.push({
        name: oldF.name,
        oldPower: oldF.power,
        newPower: null,
        pctChange: null,
        type: "removed fighter",
      });
      removedFighterCount++;
      continue;
    }

    const oldPower = oldF.power;
    const newPower = newF.power;
    const pctChange = ((newPower - oldPower) / oldPower) * 100;
    const absPctChange = Math.abs(pctChange);

    if (absPctChange > 0.5) {
      changesOverThreshold++;
      diffs.push({
        name: newF.name,
        oldPower,
        newPower,
        pctChange: Math.round(pctChange * 100) / 100,
        type: getChangeType(oldF, newF),
      });
    }
  }

  // Sort diffs by absolute % change descending (new/removed at end)
  diffs.sort((a, b) => {
    if (a.type === "new fighter" || a.type === "removed fighter") return 1;
    if (b.type === "new fighter" || b.type === "removed fighter") return -1;
    return Math.abs(b.pctChange || 0) - Math.abs(a.pctChange || 0);
  });

  // Output results
  console.log(`\n📊 Roster Power Diff — ${new Date().toISOString()}`);
  console.log(`═══════════════════════════════════════════════════════════════`);
  console.log(`Fighters in roster:     ${Object.keys(newFighters).length}`);
  console.log(`Compared against snapshot: ${Object.keys(oldFighters).length}`);
  console.log(`Changes >0.5%:           ${changesOverThreshold}`);
  console.log(`New fighters:            ${newFighterCount}`);
  console.log(`Removed fighters:        ${removedFighterCount}`);

  if (diffs.length > 0) {
    console.log(`\n📋 Changes:`);
    console.log(`| Fighter | Old ⚡ | New ⚡ | Δ% | Type |`);
    console.log(`|---------|--------|--------|-----|------|`);
    for (const d of diffs) {
      const oldStr = d.oldPower !== null ? d.oldPower.toFixed(1) : "—";
      const newStr = d.newPower !== null ? d.newPower.toFixed(1) : "—";
      const pctStr = d.pctChange !== null ? `${d.pctChange > 0 ? "+" : ""}${d.pctChange.toFixed(2)}%` : "—";
      console.log(`| ${d.name.padEnd(25)} | ${oldStr.padStart(6)} | ${newStr.padStart(6)} | ${pctStr.padStart(6)} | ${d.type} |`);
    }
  } else {
    console.log(`\n✅ No power drift detected — all fighters stable.`);
  }

  // Write new snapshot
  const newSnapshot = {
    generated: new Date().toISOString(),
    weights: WEIGHTS,
    fighters: newFighters,
  };
  writeFileSync(SNAPSHOT_PATH, JSON.stringify(newSnapshot, null, 2));
  console.log(`\n💾 New snapshot written to data/roster-power-snapshot.json`);
}

main().catch((e) => {
  console.error("Error:", e);
  process.exit(1);
});