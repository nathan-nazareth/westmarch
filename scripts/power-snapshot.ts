#!/usr/bin/env bun
// ─── Roster Power Snapshot ─────────────────────────────────────────────────
// Computes effective power (⚡) for every fighter in src/roster.ts and compares
// against the last saved snapshot in data/roster-power-snapshot.json.
// Flags any fighter whose power shifted more than 0.5%, plus any new or missing
// entries. Writes the new snapshot after each run.
// Output: name, old power, new power, % change, change type.

import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { SPECIES, slugify, Vigor } from "../src/species.js";
import { powerScore, WEIGHTS, rawScore, ageEffect } from "../src/combat.js";
import { ROSTER } from "../src/roster.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const snapshotPath = join(__dirname, "..", "data", "roster-power-snapshot.json");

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
  vigor: Vigor;
  rawScore: number;
  ageMultiplier: number;
  power: number;
}

interface SnapshotFile {
  generated: string;
  weights: typeof WEIGHTS;
  fighters: Record<string, FighterSnapshot>; // keyed by slug
}

// Parse roster row into a fighter stats object
function parseRow(row: typeof ROSTER[0]): FighterSnapshot | null {
  const [
    name,
    _aliases,
    species,
    faction,
    strength,
    mental,
    weapon,
    agility,
    experience,
    age,
    _blurb,
    override,
  ] = row;

  const speciesDef = SPECIES[species];
  if (!speciesDef) {
    console.error(`Unknown species: ${species} for ${name}`);
    return null;
  }

  const maxAge = override?.[0] ?? speciesDef.maxAge;
  const vigor: Vigor = (override?.[1] as Vigor) ?? speciesDef.vigor;

  const stats = {
    strength,
    mental,
    weapon,
    agility,
    experience,
    age,
    maxAge,
    vigor,
  };

  const rScore = rawScore(stats);
  const aEffect = ageEffect(age, maxAge, vigor);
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
    rawScore: Math.round(rScore * 10) / 10,
    ageMultiplier: Math.round(aEffect * 10000) / 10000,
    power,
  };
}

// Load previous snapshot
async function loadSnapshot(path: string): Promise<Record<string, FighterSnapshot>> {
  try {
    const file = Bun.file(path);
    if (await file.exists()) {
      const data = await file.json() as SnapshotFile;
      return data.fighters;
    }
  } catch {
    // ignore
  }
  return {};
}

// Save new snapshot
async function saveSnapshot(path: string, fighters: Record<string, FighterSnapshot>) {
  const snapshot: SnapshotFile = {
    generated: new Date().toISOString(),
    weights: WEIGHTS,
    fighters,
  };
  await Bun.write(path, JSON.stringify(snapshot, null, 2));
}

// Main
async function main() {
  const oldSnapshots = await loadSnapshot(snapshotPath);

  const newSnapshots: Record<string, FighterSnapshot> = {};
  const diffs: Array<{
    name: string;
    slug: string;
    oldPower: number | null;
    newPower: number;
    pctChange: number | null;
    changeType: "stat edit" | "species/vigor change" | "new fighter" | "removed fighter";
  }> = [];

  // Process all current roster entries
  for (const row of ROSTER) {
    const fighter = parseRow(row);
    if (!fighter) continue;

    newSnapshots[fighter.slug] = fighter;

    const old = oldSnapshots[fighter.slug];
    if (!old) {
      diffs.push({
        name: fighter.name,
        slug: fighter.slug,
        oldPower: null,
        newPower: fighter.power,
        pctChange: null,
        changeType: "new fighter",
      });
    } else {
      const pctChange = ((fighter.power - old.power) / old.power) * 100;
      if (Math.abs(pctChange) > 0.5) {
        // Determine change type by comparing raw components
        let changeType: "stat edit" | "species/vigor change" = "stat edit";
        if (
          old.maxAge !== fighter.maxAge ||
          old.vigor !== fighter.vigor ||
          old.species !== fighter.species
        ) {
          changeType = "species/vigor change";
        }
        diffs.push({
          name: fighter.name,
          slug: fighter.slug,
          oldPower: old.power,
          newPower: fighter.power,
          pctChange: Math.round(pctChange * 100) / 100,
          changeType,
        });
      }
    }
  }

  // Check for removed fighters
  for (const [slug, old] of Object.entries(oldSnapshots)) {
    if (!newSnapshots[slug]) {
      diffs.push({
        name: old.name,
        slug,
        oldPower: old.power,
        newPower: 0,
        pctChange: -100,
        changeType: "removed fighter",
      });
    }
  }

  // Sort diffs by absolute % change descending, then by name
  diffs.sort((a, b) => {
    const aPct = Math.abs(a.pctChange ?? 0);
    const bPct = Math.abs(b.pctChange ?? 0);
    if (aPct !== bPct) return bPct - aPct;
    return a.name.localeCompare(b.name);
  });

  // Output clean diff table
  console.log("\n═══════════════════════════════════════════════════════════════════════════════");
  console.log("  ROSTER POWER DRIFT REPORT");
  console.log("═══════════════════════════════════════════════════════════════════════════════");
  console.log(`  Fighters in roster: ${Object.keys(newSnapshots).length}`);
  console.log(`  Fighters in old snapshot: ${Object.keys(oldSnapshots).length}`);
  console.log(`  Changes detected (>0.5%): ${diffs.filter(d => d.changeType !== "new fighter" && d.changeType !== "removed fighter").length}`);
  console.log(`  New fighters: ${diffs.filter(d => d.changeType === "new fighter").length}`);
  console.log(`  Removed fighters: ${diffs.filter(d => d.changeType === "removed fighter").length}`);
  console.log("═══════════════════════════════════════════════════════════════════════════════\n");

  if (diffs.length === 0) {
    console.log("  ✅ No power drift detected (>0.5% threshold). All fighters stable.\n");
  } else {
    console.log("  Name                           | Old ⚡  | New ⚡  | Δ%      | Type");
    console.log("  ──────────────────────────────|────────|────────|─────────|──────────────────");
    for (const d of diffs) {
      const oldStr = d.oldPower !== null ? d.oldPower.toFixed(1).padStart(6) : "  NEW ";
      const newStr = d.newPower.toFixed(1).padStart(6);
      const pctStr = d.pctChange !== null ? (d.pctChange > 0 ? "+" : "") + d.pctChange.toFixed(2).padStart(6) + "%" : "  NEW  ";
      const typeStr = d.changeType.padEnd(18);
      console.log(`  ${d.name.padEnd(30)} | ${oldStr} | ${newStr} | ${pctStr} | ${typeStr}`);
    }
    console.log();
  }

  // Save new snapshot
  await saveSnapshot(snapshotPath, newSnapshots);
  console.log(`  💾 Snapshot saved to ${snapshotPath}\n`);
}

main().catch((e) => {
  console.error("Error:", e);
  process.exit(1);
});