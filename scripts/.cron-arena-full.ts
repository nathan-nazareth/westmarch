import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const log: string[] = [];
const L = (s: string) => log.push(s);

// 1. Discover domain modules
const domainFiles = readdirSync('src/domain').filter((f) => f.endsWith('.ts'));
const mods: Record<string, any> = {};
for (const f of domainFiles) {
  const m: any = await import(`../src/domain/${f}`);
  mods[f] = m;
  L(`== ${f} :: ${Object.keys(m).join(', ')}`);
}

// 2. Find combat engine
let combatMod: any = null;
for (const f of domainFiles) {
  if (f.toLowerCase().includes('combat') || f.toLowerCase().includes('duel') || f.toLowerCase().includes('fight')) {
    combatMod = mods[f];
    break;
  }
}
if (!combatMod) {
  // search all for fightScore or similar
  for (const f of domainFiles) {
    for (const k of Object.keys(mods[f])) {
      if (/fight|duel|score|winner|verdict/i.test(k)) { combatMod = mods[f]; break; }
    }
    if (combatMod) break;
  }
}
L(`combat module: ${combatMod ? 'found' : 'NONE'} keys: ${combatMod ? Object.keys(combatMod).join(',') : ''}`);

// 3. Roster
const r: any = await import('../src/content/roster.ts');
const rkey = Object.keys(r).find((k) => Array.isArray(r[k]) && r[k].length > 20) || Object.keys(r)[0];
const roster: any[] = r[rkey];
L(`roster key=${rkey} count=${roster.length}`);
for (let i = 0; i < Math.min(4, roster.length); i++) L(`sample[${i}]: ${JSON.stringify(roster[i]).slice(0,700)}`);

// 4. Pick 2 random distinct fighters
const seed = Math.floor(Math.random()*99999);
const i1 = seed % roster.length;
const i2 = (seed + 1) % roster.length;
const a = roster[i1], b = roster[i2];
L(`seed=${seed} pick i1=${i1} i2=${i2}`);
L(`A: ${JSON.stringify(a)}`);
L(`B: ${JSON.stringify(b)}`);

// 5. Run combat
function runFight(fa: any, fb: any): any {
  if (combatMod && combatMod.fight) return combatMod.fight(fa, fb);
  if (combatMod && combatMod.duel) return combatMod.duel(fa, fb);
  if (combatMod && combatMod.runFight) return combatMod.runFight(fa, fb);
  if (combatMod && combatMod.runDuel) return combatMod.runDuel(fa, fb);
  if (combatMod && combatMod.computeFight) return combatMod.computeFight(fa, fb);
  // try every exported function
  for (const k of Object.keys(combatMod||{})) {
    if (typeof combatMod[k] === 'function') {
      try { return combatMod[k](fa, fb); } catch {}
    }
  }
  return null;
}
const result = runFight(a, b);
L(`FIGHT RESULT: ${JSON.stringify(result, null, 2)}`);

// 6. book-outcomes & canon-duels
for (const cf of ['src/content/book-outcomes.ts','src/content/canon-duels.ts']) {
  try { L(`===== ${cf} =====\n${readFileSync(cf,'utf8').slice(0,9000)}`); }
  catch (e:any) { L(`${cf}: NOT FOUND (${e.message})`); }
}

// 7. expected-duels
try { L(`===== data/expected-duels.json =====\n${readFileSync('data/expected-duels.json','utf8').slice(0,9000)}`); }
catch(e:any){ L(`expected-duels.json: ${e.message}`); }

writeFileSync('scripts/.cron-full-out.txt', log.join('\n\n'));
console.log('OK blocks='+log.length);
