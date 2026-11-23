import { ROSTER } from "./src/content/roster.ts";
import { powerScore } from "./src/domain/combat.ts";

const rosterMap = new Map();
for (const row of ROSTER) {
  rosterMap.set(row[0], row);
}

function rowToStats(row, name) {
  return {
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, ''),
    name: row[0],
    strength: row[4],
    mental: row[5],
    weapon: row[6],
    agility: row[7],
    experience: row[8],
    age: row[9],
    maxAge: row[11]?.[0] ?? 40000,
    vigor: row[11]?.[1] ?? "I",
  };
}

const pairs = [
  ['Bandobras Took', 'Golfimbul'],
  ['Aredhel', 'Eöl'],
  ['Azog', 'Thorin Oakenshield'],
];

for (const [a, b] of pairs) {
  const ra = rosterMap.get(a);
  const rb = rosterMap.get(b);
  if (!ra || !rb) { console.log(`Missing: ${a} or ${b}`); continue; }
  const sa = rowToStats(ra, a);
  const sb = rowToStats(rb, b);
  const pa = powerScore(sa);
  const pb = powerScore(sb);
  console.log(`${a} (⚡${pa}) vs ${b} (⚡${pb}) -> ${pa > pb ? a : b} wins`);
}
