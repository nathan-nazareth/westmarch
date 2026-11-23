import { Database } from "bun:sqlite";
import { join } from "node:path";
import { resolveFight, powerScore } from "./src/domain/combat.ts";

const db = new Database(join("db","duels.db"), { readonly: true });
const chars = db.prepare("SELECT slug, name, strength, mental, weapon, agility, experience, age, max_age as maxAge, vigor FROM characters").all();
const bySlug = new Map(chars.map(c => [c.slug, c]));
db.close();

const fighter = (c) => ({
  slug: c.slug, name: c.name, strength: c.strength, mental: c.mental,
  weapon: c.weapon, agility: c.agility, experience: c.experience,
  age: c.age, maxAge: c.maxAge, vigor: c.vigor,
});

const pairs = [
  ["glorfindel","witch-king-of-angmar"],
  ["bandobras-took","golfimbul"],
  ["glaurung","smaug"],
  ["shelob","gollum"],
  ["huan","draugluin"],
  ["gandalf","witch-king-of-angmar"],
];

for (const [a,b] of pairs) {
  const A = bySlug.get(a), B = bySlug.get(b);
  if (!A || !B) { console.log(a+' vs '+b+': MISSING FROM ROSTER'); continue; }
  const r1 = resolveFight(fighter(A), fighter(B));
  const r2 = resolveFight(fighter(B), fighter(A));
  console.log(a+' ⚡'+powerScore(fighter(A))+' vs '+b+' ⚡'+powerScore(fighter(B)));
  console.log('  arena: '+r1.winner.slug+' beats '+r2.winner.slug+' (reverse: '+r2.winner.slug+' beats '+r1.winner.slug+')');
  console.log('  why: '+r1.why);
}
