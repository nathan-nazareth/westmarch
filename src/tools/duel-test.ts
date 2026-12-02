// Quick duel validation
import { ROSTER } from "../content/roster.js";
import { SPECIES } from "../domain/species.js";
import { resolveFight } from "../domain/combat.js";

interface FighterDef {
  slug: string;
  name: string;
  species: string;
  weapon: number;
  strength: number;
  experience: number;
  mental: number;
  agility: number;
  age: number;
  maxAge: number;
  vigor: "I" | "T" | "M";
}

function build(slug: string, name: string): FighterDef | null {
  const r = ROSTER.find(r => r[0] === name || (r[1] && r[1].split(",").map(s=>s.trim()).includes(slug)));
  if (!r) return null;
  const s = SPECIES[r[2]];
  if (!s) return null;
  return {
    slug,
    name: r[0],
    species: r[2],
    weapon: r[6],
    strength: r[4],
    experience: r[8],
    mental: r[5],
    agility: r[7],
    age: r[9],
    maxAge: s.maxAge,
    vigor: s.vigor,
  };
}

const pairs: [string, string][] = [
  ["tulkas", "Tulkas"],
  ["morgoth-diminished", "Morgoth (Diminished)"],
  ["fingolfin", "Fingolfin"],
  ["gandalf-grey", "Gandalf the Grey"],
  ["durin-bane", "Durin's Bane"],
  ["saruman", "Saruman"],
  ["galadriel", "Galadriel"],
  ["witch-king", "Witch-king of Angmar"],
  ["eowyn", "Eowyn"],
  ["treebeard", "Treebeard"],
  ["samwise", "Samwise Gamgee"],
];

for (const [slug, name] of pairs) {
  const f = build(slug, name);
  console.log(`${name}: found=${!!f}, species=${f?.species ?? 'MISS'}`);
}

// Also print all roster names for reference
console.log("\n=== Full roster names ===");
ROSTER.forEach((r, i) => console.log(i + ": " + r[0] + " (" + r[2] + ")"));
