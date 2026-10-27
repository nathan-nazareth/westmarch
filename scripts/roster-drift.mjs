// Roster Drift Detector — compares effective power (⚡) of every fighter in
// src/roster.ts against data/roster-power-snapshot.json. Flags shifts >0.5%
// plus new/removed fighters, then writes the fresh snapshot.
// Run: node scripts/roster-drift.mjs   (or bun scripts/roster-drift.mjs)

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SNAPSHOT = join(ROOT, "data", "roster-power-snapshot.json");

// ── Mirror of src/species.ts + src/combat.ts (kept in sync by drift checks) ──
const SPECIES = {
  "Vala": [60000, "I"], "Maia": [50000, "I"], "Spirit": [40000, "I"],
  "Half-Maia": [12000, "I"], "Elf": [4500, "I"], "Half-elf": [12000, "I"],
  "Undead": [15000, "I"], "Nazgûl": [15000, "I"], "Ent": [14000, "I"],
  "Huorn": [13000, "I"], "Dragon": [3000, "I"], "Hound": [3000, "I"],
  "Petty-dwarf": [250, "T"], "Drúedain": [80, "T"], "Dwarf": [700, "T"],
  "Orc": [200, "T"], "Uruk": [200, "T"], "Troll": [400, "T"], "Olog": [450, "T"],
  "Spider": [8000, "T"], "Wolf": [600, "T"], "Warg": [400, "T"],
  "Fell beast": [500, "T"], "Eagle": [8000, "T"], "Creature": [8000, "T"],
  "Raven": [200, "T"], "Mearas": [90, "T"], "Man": [90, "M"],
  "Dúnedan": [220, "M"], "Númenórean": [500, "T"], "Skin-changer": [140, "T"],
  "Hobbit": [130, "M"], "Pony": [30, "M"],
};

const WEIGHTS = { weapon: 0.24, strength: 0.21, experience: 0.20, mental: 0.19, agility: 0.16 };

function ageEffect(age, maxAge, vigor) {
  const frac = Math.max(0, Math.min(1, age / maxAge));
  if (vigor === "I") return 0.55 + 0.45 * Math.sqrt(frac);
  if (vigor === "T") {
    if (frac < 0.55) return 0.7 + 0.3 * (frac / 0.55);
    return 1 - 0.15 * Math.pow((frac - 0.55) / 0.45, 1.5);
  }
  if (frac < 0.3) return 0.5 + 0.5 * (frac / 0.3);
  return 1 - 0.55 * Math.pow((frac - 0.3) / 0.7, 1.3);
}

function normalize(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
function slugify(name) {
  return normalize(name).replace(/['’.]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// ── Parse src/roster.ts rows ──
const src = readFileSync(join(ROOT, "src", "roster.ts"), "utf8");
const rowRe = /^\s*\[(?="(?:[^"\\]|\\.)*")/gm;
const rows = [];
let m;
const arrayRe = /\[\s*"(?:[^"\\]|\\.)*"\s*(?:,\s*"(?:[^"\\]|\\.)*"\s*)*,\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*"(?:[^"\\]|\\.)*"\s*(?:,\s*\[\s*\d+\s*,\s*"(?:[^"\\]|\\.)*"\s*\]\s*)?\s*\]/g;

function parseStr(s) { return JSON.parse(s); } // token already includes quotes

// Split the roster file at the export, take everything before, find top-level rows
for (const match of src.matchAll(arrayRe)) {
  const text = match[0];
  // Parse the row: strings then numbers. Use a tokenizer.
  const tokens = [];
  const tokRe = /"(?:[^"\\]|\\.)*"|\d+/g;
  let t;
  while ((t = tokRe.exec(text))) tokens.push(t[0]);
  // tokens: name, aliases, species, faction, s, m, w, a, e, age, blurb, [maxAge, vigor]
  if (tokens.length < 11) continue;
  const [name, aliases, species, faction, s, m, w, a, e, age] = tokens;
  const blurb = tokens[10];
  const hasOverride = tokens.length >= 13;
  rows.push({
    name: parseStr(name), aliases: parseStr(aliases), species: parseStr(species),
    faction: parseStr(faction),
    stats: { strength: +s, mental: +m, weapon: +w, agility: +a, experience: +e },
    age: +age, blurb: parseStr(blurb),
    override: hasOverride ? [+tokens[11], parseStr(tokens[12])] : null,
  });
}

// ── Compute power for each fighter ──
const fighters = {};
for (const r of rows) {
  const def = SPECIES[r.species] ?? [100, "M"];
  const maxAge = r.override ? r.override[0] : def[0];
  const vigor = r.override ? r.override[1] : def[1];
  const raw =
    r.stats.strength * WEIGHTS.strength +
    r.stats.mental * WEIGHTS.mental +
    r.stats.weapon * WEIGHTS.weapon +
    r.stats.agility * WEIGHTS.agility +
    r.stats.experience * WEIGHTS.experience;
  const effect = ageEffect(r.age, maxAge, vigor);
  const power = Math.round(raw * effect * 10) / 10;
  const slug = slugify(r.name);
  fighters[slug] = {
    name: r.name, slug, species: r.species, faction: r.faction,
    stats: r.stats, age: r.age, maxAge, vigor,
    rawScore: Math.round(raw * 10) / 10,
    ageMultiplier: Math.round(effect * 10000) / 10000,
    power,
  };
}

// ── Compare with snapshot ──
const old = existsSync(SNAPSHOT) ? JSON.parse(readFileSync(SNAPSHOT, "utf8")) : null;
const oldF = old?.fighters ?? {};
const changes = [], added = [], removed = [];

for (const [slug, f] of Object.entries(fighters)) {
  const o = oldF[slug];
  if (!o) { added.push(f); continue; }
  const pct = o.power === 0 ? Infinity : ((f.power - o.power) / o.power) * 100;
  if (Math.abs(pct) > 0.5) {
    let cause = "stat edit";
    const statChanged = JSON.stringify(f.stats) !== JSON.stringify(o.stats);
    const speciesChanged = f.species !== o.species;
    const vigorChanged = f.vigor !== o.vigor || f.maxAge !== o.maxAge || f.age !== o.age;
    if (speciesChanged || (vigorChanged && !statChanged)) cause = speciesChanged ? "species change" : "vigor/age change";
    else if (statChanged && vigorChanged) cause = "stat + vigor/age change";
    else if (!statChanged && !vigorChanged) cause = "unexplained (no input change — check formulas)";
    changes.push({ name: f.name, old: o.power, new: f.power, pct, cause });
  }
}
for (const [slug, o] of Object.entries(oldF)) {
  if (!fighters[slug]) removed.push(o);
}

// ── Write the new snapshot ──
const snap = {
  generated: new Date().toISOString(),
  weights: WEIGHTS,
  fighters,
};
writeFileSync(SNAPSHOT, JSON.stringify(snap, null, 2) + "\n");

// ── Report ──
const summary = {
  roster: Object.keys(fighters).length,
  compared: Object.keys(oldF).length,
  changed: changes.length,
  added: added.length,
  removed: removed.length,
};
console.log(JSON.stringify(summary));
if (changes.length) {
  console.log("\nCHANGED (>0.5%):");
  for (const c of changes) console.log(`  ${c.name}: ${c.old} -> ${c.new} (${c.pct >= 0 ? "+" : ""}${c.pct.toFixed(2)}%) [${c.cause}]`);
}
if (added.length) {
  console.log("\nNEW:");
  for (const a of added) console.log(`  ${a.name} (${a.species}) power ${a.power}`);
}
if (removed.length) {
  console.log("\nREMOVED:");
  for (const r of removed) console.log(`  ${r.name} (was ${r.power})`);
}
if (!changes.length && !added.length && !removed.length) console.log("\nNo drift detected.");
