// ─── Power diff tool ──────────────────────────────────────────────────────────
// Computes effective power (⚡) for every fighter in roster.ts and compares
// against the last saved snapshot in data/roster-power-snapshot.json.

import { WEIGHTS, ageEffect, powerScore, rawScore } from "../domain/combat.js";
import { SPECIES } from "../domain/species.js";

// ─── Parse roster.ts ──────────────────────────────────────────────────────────

const rosterContent = await Bun.file(new URL("../content/roster.ts", import.meta.url)).text();

// Extract all fighter rows from the roster file
// Each row looks like: ["Name", "aliases", "species", "faction", STR, MENT, WEAPON, AGI, EXP, age, "blurb", [maxAge, vigor]]
const rowRegex = /\[\s*"([^"]+)"\s*,\s*"([^"]*)"\s*,\s*"([^"]+)"\s*,\s*"([^"]+)"\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*"[^"]*"\s*(?:,\s*\[\s*(\d+)\s*,\s*"([ITM])"\s*\])?\s*\]/g;

interface Fighter {
  name: string;
  slug: string;
  aliases: string;
  species: string;
  faction: string;
  strength: number;
  mental: number;
  weapon: number;
  agility: number;
  experience: number;
  age: number;
  maxAge: number;
  vigor: "I" | "T" | "M";
  rawScore: number;
  ageMultiplier: number;
  power: number;
}

const fighters: Fighter[] = [];
let match;
while ((match = rowRegex.exec(rosterContent)) !== null) {
  const [, name, aliases, species, faction, str, men, wep, agi, exp, age, maxAgeOverride, vigorOverride] = match;
  
  const speciesDef = SPECIES[species];
  if (!speciesDef) {
    console.error(`Unknown species: ${species} for ${name}`);
    continue;
  }
  
  const maxAge = maxAgeOverride ? parseInt(maxAgeOverride) : speciesDef.maxAge;
  const vigor = (vigorOverride as "I" | "T" | "M") || speciesDef.vigor;
  
  const strength = parseInt(str);
  const mental = parseInt(men);
  const weapon = parseInt(wep);
  const agility = parseInt(agi);
  const experience = parseInt(exp);
  const ageNum = parseInt(age);
  
  const stats = { strength, mental, weapon, agility, experience, age: ageNum, maxAge, vigor };
  const rScore = rawScore(stats);
  const aEffect = ageEffect(ageNum, maxAge, vigor);
  const power = powerScore(stats);
  
  const slug = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[''.]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  
  fighters.push({
    name,
    slug,
    aliases,
    species,
    faction,
    strength,
    mental,
    weapon,
    agility,
    experience,
    age: ageNum,
    maxAge,
    vigor,
    rawScore: Math.round(rScore * 10) / 10,
    ageMultiplier: Math.round(aEffect * 100) / 100,
    power,
  });
}

console.log(`Parsed ${fighters.length} fighters from roster.ts`);

// ─── Load snapshot ────────────────────────────────────────────────────────────

const snapshotContent = await Bun.file(new URL("../../data/roster-power-snapshot.json", import.meta.url)).text();
const snapshot = JSON.parse(snapshotContent);
const oldFighters = snapshot.fighters as Record<string, any>;

console.log(`Loaded ${Object.keys(oldFighters).length} fighters from snapshot`);

// ─── Compare ──────────────────────────────────────────────────────────────────

interface DiffEntry {
  name: string;
  slug: string;
  oldPower: number | null;
  newPower: number | null;
  pctChange: number | null;
  changeType: "stat edit" | "species/vigor change" | "new fighter" | "removed fighter" | "stable";
}

const diffs: DiffEntry[] = [];
const newFightersMap = new Map<string, Fighter>();

for (const f of fighters) {
  newFightersMap.set(f.slug, f);
}

const oldSlugs = new Set(Object.keys(oldFighters));
const newSlugs = new Set(newFightersMap.keys());

// Check for new and changed fighters
for (const f of fighters) {
  const old = oldFighters[f.slug];
  if (!old) {
    diffs.push({
      name: f.name,
      slug: f.slug,
      oldPower: null,
      newPower: f.power,
      pctChange: null,
      changeType: "new fighter",
    });
    continue;
  }
  
  const oldPower = old.power;
  const newPower = f.power;
  const pctChange = ((newPower - oldPower) / oldPower) * 100;
  
  if (Math.abs(pctChange) > 0.5) {
    // Determine change type
    let changeType: "stat edit" | "species/vigor change" = "stat edit";
    if (old.species !== f.species || old.vigor !== f.vigor || old.maxAge !== f.maxAge) {
      changeType = "species/vigor change";
    }
    diffs.push({
      name: f.name,
      slug: f.slug,
      oldPower,
      newPower,
      pctChange: Math.round(pctChange * 100) / 100,
      changeType,
    });
  }
}

// Check for removed fighters
for (const slug of oldSlugs) {
  if (!newSlugs.has(slug)) {
    const old = oldFighters[slug];
    diffs.push({
      name: old.name,
      slug,
      oldPower: old.power,
      newPower: null,
      pctChange: null,
      changeType: "removed fighter",
    });
  }
}

// ─── Output results ───────────────────────────────────────────────────────────

if (diffs.length === 0) {
  console.log(`\nAll ${fighters.length} fighters stable — no drift over 0.5%, no new or removed fighters.`);
} else {
  console.log(`\nFound ${diffs.length} changes:`);
  console.log("\n| Name | Old Power | New Power | % Change | Type |");
  console.log("|------|-----------|-----------|----------|------|");
  for (const d of diffs) {
    const oldP = d.oldPower !== null ? d.oldPower.toFixed(1) : "—";
    const newP = d.newPower !== null ? d.newPower.toFixed(1) : "—";
    const pct = d.pctChange !== null ? `${d.pctChange > 0 ? "+" : ""}${d.pctChange.toFixed(2)}%` : "—";
    console.log(`| ${d.name} | ${oldP} | ${newP} | ${pct} | ${d.changeType} |`);
  }
}

// ─── Write new snapshot ───────────────────────────────────────────────────────

const newSnapshot = {
  generated: new Date().toISOString(),
  weights: WEIGHTS,
  fighters: Object.fromEntries(fighters.map(f => [f.slug, f])),
};

await Bun.write(new URL("../../data/roster-power-snapshot.json", import.meta.url), JSON.stringify(newSnapshot, null, 2));
console.log(`\nSnapshot rewritten at data/roster-power-snapshot.json`);