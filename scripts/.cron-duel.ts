import { readFileSync } from 'node:fs';
import { resolveFight, rawScore, powerOf, ageEffect, WEIGHTS, UNWEIGHABLE } from '../src/domain/combat.ts';
import { BASE_ROSTER } from '../src/content/roster.ts';

const nienna = BASE_ROSTER.find((r: any) => r[0].includes('Nienna')) as any;
const irmo = BASE_ROSTER.find((r: any) => r[0].includes('Irmo')) as any;
console.log('WEIGHTS', JSON.stringify(WEIGHTS));
console.log('UNWEIGHABLE', JSON.stringify(UNWEIGHABLE));
console.log('Nienna', JSON.stringify(nienna));
console.log('Irmo', JSON.stringify(irmo));
console.log('rawScore A', rawScore(nienna), 'B', rawScore(irmo));
console.log('ageEffect A', ageEffect(nienna), 'B', ageEffect(irmo));
console.log('powerOf A', powerOf(nienna), 'B', powerOf(irmo));
const res = resolveFight(nienna, irmo);
console.log('resolveFight ->', JSON.stringify(res, null, 1));
const res2 = resolveFight(irmo, nienna);
console.log('reverse order ->', JSON.stringify(res2, null, 1));
// sanity: check both expected-verification files are truly absent
for (const f of ['src/content/book-outcomes.ts', 'src/content/canon-duels.ts']) {
  try { readFileSync(f); console.log(f, 'EXISTS'); } catch { console.log(f, 'ABSENT'); }
}
// locate Nienna's roster line for the tweak
const lines = readFileSync('src/content/roster.ts', 'utf8').split('\n');
lines.forEach((l, i) => { if (l.includes('Nienna')) console.log(`roster.ts line ${i + 1}: ${l}`); });
