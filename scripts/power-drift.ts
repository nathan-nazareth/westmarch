// ─── Power drift detector ────────────────────────────────────────────────────
// Computes effective power (⚡) for every fighter and compares against saved snapshot.
// Flags any fighter whose power shifted more than 0.5%, plus new or missing entries.

import { ROSTER } from "../src/content/roster.js";
import { SPECIES, slugify, normalize, type Vigor } from "../src/domain/species.js";
import { powerScore, rawScore, type Stats } from "../src/domain/combat.js";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PROJECT_ROOT = join(__dirname, "..");
const SNAPSHOT_PATH = join(PROJECT_ROOT, "data", "roster-power-snapshot.json");

interface SnapshotFighter {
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
  // Older snapshots stored the five stats at the top level instead of
  // nesting them under `stats`. Both shapes are still on disk, so the
  // fallback in determineChangeType() reads them from here.
  strength?: number;
  mental?: number;
  weapon?: number;
  agility?: number;
  experience?: number;
  age: number;
  maxAge: number;
  vigor: Vigor;
  rawScore: number;
  ageMultiplier: number;
  power: number;
}

interface Snapshot {
  generated: string;
  weights: Record<string, number>;
  fighters: Record<string, SnapshotFighter>;
}

function computePowerForRoster(): Map<string, SnapshotFighter> {
  const fighters = new Map<string, SnapshotFighter>();

  for (const r of ROSTER) {
    const [name, aliases, species, faction, s, m, w, a, e, age, blurb, ov] = r;
    const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as Vigor };
    const maxAge = ov?.[0] ?? def.maxAge;
    const vigor = (ov?.[1] ?? def.vigor) as Vigor;

    // Validate age for non-immortals
    if (vigor !== "I" && age > maxAge) {
      console.error(`⚠️  ${name}: age ${age} exceeds maxAge ${maxAge}`);
    }

    const stats: Stats = { strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor };
    const raw = rawScore(stats);
    const ageMult = Math.round(ageEffect(age, maxAge, vigor) * 100) / 100;
    const power = powerScore(stats);
    const slug = slugify(name);

    fighters.set(slug, {
      name,
      slug,
      species,
      faction,
      stats: { strength: s, mental: m, weapon: w, agility: a, experience: e },
      age,
      maxAge,
      vigor,
      rawScore: Math.round(raw * 10) / 10,
      ageMultiplier: ageMult,
      power,
    });
  }

  return fighters;
}

// Copy of ageEffect from combat.ts to avoid circular import issues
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

function determineChangeType(
  oldF: SnapshotFighter,
  newF: SnapshotFighter
): "stat edit" | "species/vigor change" | "new fighter" | "removed fighter" {
  // Check if species or vigor changed
  if (oldF.species !== newF.species || oldF.vigor !== newF.vigor) {
    return "species/vigor change";
  }
  // Check if any stat changed — stats may be nested under .stats or at top level
  const oldStats = oldF.stats
    ? oldF.stats
    : ({ strength: oldF.strength, mental: oldF.mental, weapon: oldF.weapon, agility: oldF.agility, experience: oldF.experience } as const);
  const newStats = newF.stats
    ? newF.stats
    : ({ strength: newF.strength, mental: newF.mental, weapon: newF.weapon, agility: newF.agility, experience: newF.experience } as const);
  if (
    oldStats.strength !== newStats.strength ||
    oldStats.mental !== newStats.mental ||
    oldStats.weapon !== newStats.weapon ||
    oldStats.agility !== newStats.agility ||
    oldStats.experience !== newStats.experience
  ) {
    return "stat edit";
  }
  // Check if age or maxAge changed (these affect power but not "stats")
  if (oldF.age !== newF.age || oldF.maxAge !== newF.maxAge) {
    return "stat edit"; // age/maxAge changes are stat edits
  }
  return "stat edit"; // fallback
}

function main() {
  console.log("⚡ Computing effective power for all fighters...\n");

  const currentFighters = computePowerForRoster();
  console.log(`  Found ${currentFighters.size} fighters in roster`);

  // Load previous snapshot
  let previousSnapshot: Snapshot | null = null;
  if (existsSync(SNAPSHOT_PATH)) {
    const content = readFileSync(SNAPSHOT_PATH, "utf-8");
    const parsed: Snapshot = JSON.parse(content);
    previousSnapshot = parsed;
    console.log(`  Loaded previous snapshot from ${new Date(parsed.generated).toISOString()}`);
    console.log(`  Previous snapshot had ${Object.keys(parsed.fighters).length} fighters`);
  } else {
    console.log("  No previous snapshot found (first run)");
  }

  const previousFighters = previousSnapshot?.fighters ?? {};
  const allSlugs = new Set([...currentFighters.keys(), ...Object.keys(previousFighters)]);

  // Compare
  const changes: Array<{
    name: string;
    slug: string;
    oldPower: number | null;
    newPower: number | null;
    pctChange: number | null;
    changeType: "stat edit" | "species/vigor change" | "new fighter" | "removed fighter";
    flagged: boolean;
  }> = [];

  for (const slug of allSlugs) {
    const oldF = previousFighters[slug];
    const newF = currentFighters.get(slug);

    if (!oldF && newF) {
      // New fighter
      changes.push({
        name: newF.name,
        slug,
        oldPower: null,
        newPower: newF.power,
        pctChange: null,
        changeType: "new fighter",
        flagged: true,
      });
    } else if (oldF && !newF) {
      // Removed fighter
      changes.push({
        name: oldF.name,
        slug,
        oldPower: oldF.power,
        newPower: null,
        pctChange: null,
        changeType: "removed fighter",
        flagged: true,
      });
    } else if (oldF && newF) {
      const oldPower = oldF.power;
      const newPower = newF.power;
      const pctChange = ((newPower - oldPower) / oldPower) * 100;
      const flagged = Math.abs(pctChange) > 0.5;

      if (flagged || newF.name !== oldF.name) {
        const changeType = determineChangeType(oldF, newF);
        changes.push({
          name: newF.name,
          slug,
          oldPower,
          newPower,
          pctChange: Math.round(pctChange * 100) / 100,
          changeType,
          flagged,
        });
      }
    }
  }

  // Sort: flagged first, then by absolute % change descending
  changes.sort((a, b) => {
    if (a.flagged !== b.flagged) return b.flagged ? -1 : 1;
    const aAbs = a.pctChange !== null ? Math.abs(a.pctChange) : 0;
    const bAbs = b.pctChange !== null ? Math.abs(b.pctChange) : 0;
    return bAbs - aAbs;
  });

  // Output results
  if (changes.length === 0) {
    console.log("\n✅ No drift detected — all fighters stable.");
  } else {
    console.log(`\n⚠️  ${changes.length} fighter(s) flagged:\n`);

    // Print table header
    console.log(
      "Name".padEnd(30) +
      "Old ⚡".padStart(10) +
      "New ⚡".padStart(10) +
      "% Change".padStart(12) +
      "Type"
    );
    console.log("─".repeat(75));

    for (const c of changes) {
      const oldStr = c.oldPower !== null ? c.oldPower.toFixed(1) : "—";
      const newStr = c.newPower !== null ? c.newPower.toFixed(1) : "—";
      const pctStr = c.pctChange !== null ? `${c.pctChange > 0 ? "+" : ""}${c.pctChange.toFixed(2)}%` : "new/removed";
      const flag = c.flagged ? " 🚩" : "";

      console.log(
        c.name.padEnd(30) +
        oldStr.padStart(10) +
        newStr.padStart(10) +
        pctStr.padStart(12) +
        ` ${c.changeType}${flag}`
      );
    }
  }

  // Write new snapshot
  const newSnapshot: Snapshot = {
    generated: new Date().toISOString(),
    weights: {
      weapon: 0.24,
      strength: 0.21,
      experience: 0.20,
      mental: 0.19,
      agility: 0.16,
    },
    // Write fighters slug-sorted (matching the committed snapshot format) so a
    // no-drift run only changes the `generated` timestamp, not key order.
    fighters: Object.fromEntries(
      [...currentFighters.entries()].sort(([a], [b]) => a.localeCompare(b))
    ),
  };

  writeFileSync(SNAPSHOT_PATH, JSON.stringify(newSnapshot, null, 2) + "\n");
  console.log(`\n💾 Snapshot written to data/roster-power-snapshot.json (${currentFighters.size} fighters)`);

  // Exit with non-zero if any flagged changes
  const flaggedCount = changes.filter((c) => c.flagged).length;
  if (flaggedCount > 0) {
    console.log(`\n⚠️  ${flaggedCount} fighter(s) exceeded 0.5% power drift threshold`);
    process.exit(1);
  }
}

main();