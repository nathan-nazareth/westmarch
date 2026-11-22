import { resolveFight, powerScore, ageEffect } from './src/domain/combat.ts';
import { ROSTER } from './src/content/roster.ts';

const g = ROSTER.find(r => r[0] === 'Glorfindel');
const wk = ROSTER.find(r => r[0] === 'Witch-king of Angmar');

console.log('Glorfindel stats:', g ? {name:g[0], STR:g[4], MENT:g[5], WEAPON:g[6], AGI:g[7], EXP:g[8], age:g[9], maxAge:g[11]?.[0], vigor:g[11]?.[1]} : 'NOT FOUND');
console.log('Witch-king stats:', wk ? {name:wk[0], STR:wk[4], MENT:wk[5], WEAPON:wk[6], AGI:wk[7], EXP:wk[8], age:wk[9], maxAge:wk[11]?.[0], vigor:wk[11]?.[1]} : 'NOT FOUND');

if (g && wk) {
  const gs = {slug: 'glorfindel', name: g[0], strength: g[4], mental: g[5], weapon: g[6], agility: g[7], experience: g[8], age: g[9], maxAge: g[11]?.[0] || 4500, vigor: g[11]?.[1] || 'I'};
  const wks = {slug: 'witch-king-of-angmar', name: wk[0], strength: wk[4], mental: wk[5], weapon: wk[6], agility: wk[7], experience: wk[8], age: wk[9], maxAge: wk[11]?.[0] || 4200, vigor: wk[11]?.[1] || 'T'};
  console.log('G power:', powerScore(gs));
  console.log('WK power:', powerScore(wks));
  const res = resolveFight(gs, wks);
  console.log('Result:', res);
}
