import { resolveFight, powerScore } from './src/domain/combat.ts';
import { ROSTER } from './src/content/roster.ts';
import { SPECIES } from './src/domain/species.ts';
import { BOOK_OUTCOMES } from './src/content/book-outcomes.ts';

function getStats(name) {
  let r = ROSTER.find(r => r[0] === name);
  if (!r) r = ROSTER.find(r => r[0].toLowerCase() === name.toLowerCase());
  if (!r) r = ROSTER.find(r => r[0].toLowerCase().replace(/[^a-z0-9]/g, '-') === name.toLowerCase().replace(/[^a-z0-9]/g, '-'));
  if (!r) return null;
  const species = r[2];
  const sp = SPECIES[species] || {maxAge: 4000, vigor: 'M'};
  return {
    slug: r[0].toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, ''),
    name: r[0],
    strength: r[4],
    mental: r[5],
    weapon: r[6],
    agility: r[7],
    experience: r[8],
    age: r[9],
    maxAge: r[11]?.[0] || sp.maxAge,
    vigor: r[11]?.[1] || sp.vigor,
  };
}

console.log("Checking for mismatches in BOOK_OUTCOMES keys:");
for (const key of Object.keys(BOOK_OUTCOMES)) {
  const [s1, s2] = key.split("|");
  const r1 = ROSTER.find(r => r[0].toLowerCase().replace(/[^a-z0-9]/g, '-') === s1);
  const r2 = ROSTER.find(r => r[0].toLowerCase().replace(/[^a-z0-9]/g, '-') === s2);
  if (!r1 || !r2) {
    console.log(`Key ${key} has UNKNOWN slug: ${!r1 ? s1 : ''} ${!r2 ? s2 : ''}`);
  }
}
