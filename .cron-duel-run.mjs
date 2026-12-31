import { ROSTER } from "./src/content/roster.ts";
import { SPECIES } from "./src/domain/species.ts";
import { resolveFight, powerScore } from "./src/domain/combat.ts";


function rowToFighter(r: any) {
  const [name, aliases, species, faction, str, ment, weap, agi, exp, age, blurb, ov] = r;
  const def = (SPECIES as any)[species] ?? { maxAge: 100, vigor: "M" };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = (ov?.[1] ?? def.vigor) as Vigor;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return { slug, name, strength: str, mental: ment, weapon: weap, agility: agi, experience: exp, age, maxAge, vigor };
}

const fighters = ROSTER.map(rowToFighter);
const i = Math.floor(Math.random() * fighters.length);
let j = Math.floor(Math.random() * fighters.length);
while (j === i) j = Math.floor(Math.random() * fighters.length);
const a = fighters[i], b = fighters[j];
const r = resolveFight(a as any, b as any);
console.log(JSON.stringify({
  a: a.name, ap: r.winnerIsFirst ? r.winner.power : r.loser.power,
  b: b.name, bp: r.winnerIsFirst ? r.loser.power : r.winner.power,
  winner: r.winner.name, canon: r.canon
}, null, 2));
