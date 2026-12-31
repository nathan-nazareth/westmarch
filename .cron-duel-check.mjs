import { ROSTER } from "./src/content/roster.ts";
import { SPECIES } from "./src/domain/species.ts";
import { resolveFight } from "./src/domain/combat.ts";

function rowToFighter(r: any) {
  const [name, aliases, species, faction, str, ment, weap, agi, exp, age, blurb, ov] = r;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = ov?.[1] ?? def.vigor;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return { slug, name, strength: str, mental: ment, weapon: weap, agility: agi, experience: exp, age, maxAge, vigor };
}

const fighters = ROSTER.map(rowToFighter);
const i = Math.floor(Math.random() * fighters.length);
let j = Math.floor(Math.random() * fighters.length);
while (j === i) j = Math.floor(Math.random() * fighters.length);
const a = fighters[i];
const b = fighters[j];
const r = resolveFight(a, b);
const print = (label, v) => console.log(label, JSON.stringify(v, null, 1));
print("FIGHT", {
  a: a.name, b: b.name,
  aRaw: a.strength + a.mental + a.agility + a.experience,
  bRaw: b.strength + b.mental + b.agility + b.experience,
  winner: r.winner.name,
  winnerPower: r.winner.power,
  loserPower: r.loser.power,
  canon: r.canon,
  detail: r,
});
