// One-shot cron duel: pick two random roster fighters, resolve with the deterministic engine,
// verify against data/expected-duels.json (the retired book-outcomes/canon-duels list).
import { ROSTER } from './src/content/roster.js';
import { resolveFight, rawScore, powerScore, ageEffect } from './src/domain/combat.js';
import { slugify } from './src/domain/species.js';
import * as fs from 'fs';

const EXPECTED: Array<[string, string, string]> = JSON.parse(
  fs.readFileSync('data/expected-duels.json', 'utf8')
);

function fighter(entry: any) {
  const [name, , species, , str, ment, wep, agi, exp, age, , ...rest] = entry;
  let maxAge: any = 0;
  let vigor: any = 'M';
  const t = rest[0];
  if (Array.isArray(t)) { maxAge = t[0]; vigor = t[1]; }
  else if (typeof t === 'number') { maxAge = t; vigor = rest[1]; }
  return {
    name,
    slug: slugify(name),
    species,
    strength: str,
    mental: ment,
    weapon: wep,
    agility: agi,
    experience: exp,
    age,
    maxAge,
    vigor,
  };
}

const seed = Date.now();
let s = seed >>> 0;
function rnd() {
  s = (s * 1664525 + 1013904223) >>> 0;
  return s / 4294967296;
}
const i = Math.floor(rnd() * ROSTER.length);
let j = Math.floor(rnd() * ROSTER.length);
while (j === i) j = Math.floor(rnd() * ROSTER.length);

const fa = fighter(ROSTER[i]);
const fb = fighter(ROSTER[j]);

const r1: any = resolveFight(fa, fb);
const r2: any = resolveFight(fb, fa);
const r3: any = resolveFight(fa, fb);

const show = (f: any) =>
  `${f.name} [${f.species}] str=${f.strength} ment=${f.mental} wep=${f.weapon} agi=${f.agility} exp=${f.experience} age=${f.age} maxAge=${f.maxAge} vigor=${f.vigor}`;

console.log('seed', seed);
console.log('A:', show(fa));
console.log('B:', show(fb));

for (const [label, f] of [['A', fa], ['B', fb]] as const) {
  try { console.log(`${label} raw`, rawScore(f as any)); } catch (e) { console.log(`${label} raw err`, String(e)); }
  try { console.log(`${label} power`, powerScore(f as any)); } catch (e) { console.log(`${label} power err`, String(e)); }
  try { console.log(`${label} ageEffect(f)`, ageEffect(f as any)); } catch (e) {
    try { console.log(`${label} ageEffect(a,m,v)`, ageEffect(f.age, f.maxAge, f.vigor)); } catch (e2) { console.log(`${label} ageEffect err`, String(e2)); }
  }
}

console.log('winner A-vs-B:', r1?.winner?.name, r1?.winner?.slug);
console.log('winner B-vs-A:', r2?.winner?.name, r2?.winner?.slug);
console.log('same both orders:', r1?.winner?.slug === r2?.winner?.slug);
console.log('deterministic on repeat:', JSON.stringify(r1) === JSON.stringify(r3));
console.log('result keys:', Object.keys(r1 ?? {}).join(','));
console.log('result json:', JSON.stringify(r1).slice(0, 1800));

const hits = EXPECTED.filter(
  ([x, y]) =>
    (slugify(x) === fa.slug && slugify(y) === fb.slug) ||
    (slugify(x) === fb.slug && slugify(y) === fa.slug)
);
console.log('expected-duels entries for pairing:', hits.length, JSON.stringify(hits));

// any expected-duels entry mentioning either fighter (context for override markings)
const mentions = EXPECTED.filter(([x, y, w]) =>
  [x, y, w].some((n) => slugify(n) === fa.slug || slugify(n) === fb.slug)
);
console.log('expected-duels entries mentioning either fighter:', mentions.length, JSON.stringify(mentions.slice(0, 12)));
console.log('roster size', ROSTER.length);
