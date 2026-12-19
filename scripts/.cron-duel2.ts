import { readFileSync } from 'node:fs';
import { resolveFight, rawScore, ageEffect } from '../src/domain/combat.ts';
import { BASE_ROSTER } from '../src/content/roster.ts';

function toFighter(r: any) {
  const life = r[11];
  return {
    slug: String(r[0]).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name: r[0],
    strength: r[4],
    mental: r[5],
    weapon: r[6],
    agility: r[7],
    experience: r[8],
    age: r[9],
    maxAge: life ? life[0] : 0,
    vigor: life ? life[1] : 'M',
  };
}
const roster = BASE_ROSTER.filter((r: any) => !String(r[0]).includes('Tom Bombadil')).map(toFighter);
const seed = Math.floor(Date.now() / 1000);
let x = seed;
const rnd = () => { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; };
const i = Math.floor(rnd() * roster.length);
let j;
do { j = Math.floor(rnd() * roster.length); } while (j === i);
const A = roster[i], B = roster[j];
console.log('seed', seed);
console.log('pair', JSON.stringify(A.name), 'vs', JSON.stringify(B.name));
console.log('A', JSON.stringify({ raw: rawScore(A), age: ageEffect(A.age, A.maxAge, A.vigor), power: rawScore(A) * ageEffect(A.age, A.maxAge, A.vigor), stats: { s: A.strength, m: A.mental, w: A.weapon, a: A.agility, e: A.experience, age: A.age, maxAge: A.maxAge, vigor: A.vigor } }));
console.log('B', JSON.stringify({ raw: rawScore(B), age: ageEffect(B.age, B.maxAge, B.vigor), power: rawScore(B) * ageEffect(B.age, B.maxAge, B.vigor), stats: { s: B.strength, m: B.mental, w: B.weapon, a: B.agility, e: B.experience, age: B.age, maxAge: B.maxAge, vigor: B.vigor } }));
const fwd = resolveFight(A, B);
const rev = resolveFight(B, A);
console.log('fwd', JSON.stringify(fwd, null, 1));
console.log('reverse winner', JSON.stringify(rev.winner.name), 'consistent:', fwd.winner.name === rev.winner.name);
for (const f of ['src/content/book-outcomes.ts', 'src/content/canon-duels.ts']) {
  try { readFileSync(f); console.log(f, 'EXISTS'); } catch { console.log(f, 'ABSENT'); }
}
try {
  const exp = JSON.parse(readFileSync('data/expected-duels.json', 'utf8'));
  const pairKey = [A.slug, B.slug].sort().join('|');
  console.log('expected-duels hit:', JSON.stringify(Object.values(exp).some((v: any) => String(v).includes(pairKey) || (v && (v.pairing === pairKey || v.pair === pairKey))) ? pairKey : 'none'));
} catch { console.log('expected-duels.json ABSENT'); }
