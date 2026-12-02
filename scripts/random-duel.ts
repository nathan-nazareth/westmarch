// Random duel runner
import { resolveFight, type Stats } from '../src/domain/combat.js';
import { SPECIES } from '../src/domain/species.js';
import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const rosterPath = join(root, 'src', 'content', 'roster.ts');
if (!existsSync(rosterPath)) {
  console.error('roster.ts not found at', rosterPath);
  process.exit(1);
}

const txt = readFileSync(rosterPath, 'utf8');
const lines = txt.split('\n').filter(l => l.trimStart().startsWith('[') && !l.includes('//'));

interface Fighter {
  name: string;
  species: string;
  str: number; ment: number; weapon: number; agi: number; exp: number; age: number;
}

const fighters: Fighter[] = [];
for (const line of lines) {
  const parts = line.match(/\[\s*"([^"]*)"\s*,\s*"([^"]*)"\s*,\s*"([^"]+)"\s*,\s*"([^"]*)"\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (parts) {
    const [, name, , species, , str, ment, weapon, agi, exp, age] = parts as any;
    fighters.push({ name, species, str: +str, ment: +ment, weapon: +weapon, agi: +agi, exp: +exp, age: +age });
  }
}

console.log(`Total fighters found: ${fighters.length}`);

let i = Math.floor(Math.random() * fighters.length);
let j = Math.floor(Math.random() * fighters.length);
while (j === i) j = Math.floor(Math.random() * fighters.length);
const a = fighters[i];
const b = fighters[j];

const statsA: Stats & { slug: string; name: string } = {
  slug: a.name,
  name: a.name,
  strength: a.str, mental: a.ment, weapon: a.weapon,
  agility: a.agi, experience: a.exp, age: a.age,
  maxAge: SPECIES[a.species]?.maxAge ?? 1000,
  vigor: SPECIES[a.species]?.vigor ?? 'M'
};
const statsB: Stats & { slug: string; name: string } = {
  slug: b.name,
  name: b.name,
  strength: b.str, mental: b.ment, weapon: b.weapon,
  agility: b.agi, experience: b.exp, age: b.age,
  maxAge: SPECIES[b.species]?.maxAge ?? 1000,
  vigor: SPECIES[b.species]?.vigor ?? 'M'
};

// Quick power display without importing getFighterProfile
import { rawScore, ageEffect } from '../src/domain/combat.js';
const powerA = (rawScore(statsA) * ageEffect(statsA.age, statsA.maxAge, statsA.vigor)).toFixed(1);
const powerB = (rawScore(statsB) * ageEffect(statsB.age, statsB.maxAge, statsB.vigor)).toFixed(1);

const result = resolveFight(statsA, statsB);

console.log(`\n=== RANDOM DUEL ===`);
console.log(`${a.name} (${a.species}, age=${a.age})`);
console.log(`  STR=${a.str} MENT=${a.ment} WP=${a.weapon} AGI=${a.agi} EXP=${a.exp}`);
console.log(`  Effective Power: ⚡${powerA}`);
console.log(`vs`);
console.log(`${b.name} (${b.species}, age=${b.age})`);
console.log(`  STR=${b.str} MENT=${b.ment} WP=${b.weapon} AGI=${b.agi} EXP=${b.exp}`);
console.log(`  Effective Power: ⚡${powerB}`);
console.log(`\nRESULT: ${result.winner.name} defeats ${result.loser.name}`);
console.log(`Why: ${result.why}`);
