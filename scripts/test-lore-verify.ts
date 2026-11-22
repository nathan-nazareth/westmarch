// Test script to run specific known pairings through the verifier
import { ROSTER } from "../src/content/roster.js";
import { SPECIES, slugify } from "../src/domain/species.js";
import type { Vigor } from "../src/domain/species.js";
import { resolveFight, rawScore, ageEffect } from "../src/domain/combat.js";
import type { Stats } from "../src/domain/combat.js";
import { bookOutcome } from "../src/content/book-outcomes.js";
import { canonNote } from "../src/content/canon-duels.js";

function buildFighter(row: typeof ROSTER[number]): Stats & { slug: string; name: string; species: string; faction: string } {
  const [name, _aliases, species, faction, str, ment, weapon, agi, exp, age, _blurb, ov] = row;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as Vigor };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = (ov?.[1] ?? def.vigor) as Vigor;
  const slug = slugify(name);
  return { slug, name, species, faction, strength: str, mental: ment, weapon, agility: agi, experience: exp, age, maxAge, vigor };
}

const bySlug = new Map(ROSTER.map((r) => [slugify(r[0]), r]));

// Test known problematic/interesting pairings
const testPairs = [
  // Book outcomes - should be tested
  ["fingolfin", "morgoth-diminished"],
  ["gandalf", "durins-bane"],
  ["eowyn", "witch-king-of-angmar"],
  ["huan", "sauron"],
  ["luthien", "morgoth-diminished"],
  ["turin", "glaurung"],
  ["bard-the-bowman", "smaug"],
  ["samwise-gamgee", "shelob"],
  ["bilbo-baggins", "gollum"],
  ["gimli", "legolas"],
  ["azog", "dain-ironfoot"],
  ["tulkas", "melkor-prime"],
  // Lore tier conflicts to check
  ["melkor-prime", "frodo-baggins"],
  ["sauron", "samwise-gamgee"],
  ["gothmog", "gimli"],
  ["witch-king-of-angmar", "peregrin-took"],
  // Canon notes
  ["feanor", "gothmog"],
  ["elendil", "sauron"],
];

console.log("Testing specific pairings:\n");
for (const [slugA, slugB] of testPairs) {
  const rowA = bySlug.get(slugA);
  const rowB = bySlug.get(slugB);
  if (!rowA || !rowB) {
    console.log(`SKIP: ${slugA} vs ${slugB} — missing`);
    continue;
  }

  const fa = buildFighter(rowA);
  const fb = buildFighter(rowB);
  const result = resolveFight(fa, fb);

  const pa = Math.round(rawScore(fa) * ageEffect(fa.age, fa.maxAge, fa.vigor) * 10) / 10;
  const pb = Math.round(rawScore(fb) * ageEffect(fb.age, fb.maxAge, fb.vigor) * 10) / 10;

  const book = bookOutcome(slugA, slugB);
  const canon = canonNote(slugA, slugB);

  console.log(`${fa.name} (${fa.species}, ⚡${pa}) vs ${fb.name} (${fb.species}, ⚡${pb})`);
  console.log(`  Winner: ${result.winner.name} (⚡${result.winner.power})`);
  console.log(`  Explanation: ${result.why}`);
  if (book) console.log(`  Book: ${book.winner} (${book.kind}) — ${book.how}`);
  if (canon) console.log(`  Canon: ${canon.note.slice(0, 100)}…`);
  console.log();
}