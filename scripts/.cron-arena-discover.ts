import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const out: string[] = [];
const log = (s: string) => out.push(s);
const domainFiles = readdirSync('src/domain').filter((f) => f.endsWith('.ts'));
for (const f of domainFiles) {
  const mod: any = await import(`../src/domain/${f}`);
  log(`== ${f} :: ${Object.keys(mod).join(', ')}`);
}
for (const f of domainFiles) {
  const mod: any = await import(`../src/domain/${f}`);
  for (const k of Object.keys(mod)) {
    if (typeof mod[k] === 'function') {
      const src = mod[k].toString();
      if (/(score|power|fight|duel|winner|verdict|effective|age|vigour|raw)/i.test(src) && src.length < 4000) {
        log(`FUNC ${f}::${k}::\n${src.slice(0, 2500)}`);
      }
    }
  }
}
const r: any = await import('../src/content/roster.ts');
log(`== roster keys: ${Object.keys(r).join(', ')}`);
const key = Object.keys(r).find((k) => Array.isArray(r[k]) && r[k].length > 20) || Object.keys(r)[0];
const roster: any[] = r[key];
log(`roster key=${key} count=${roster.length}`);
for (let i = 0; i < Math.min(3, roster.length); i++) log(`sample[${i}]: ${JSON.stringify(roster[i]).slice(0, 600)}`);
for (const cf of ['src/content/book-outcomes.ts', 'src/content/canon-duels.ts']) {
  try {
    log(`===== ${cf} =====`);
    log(readFileSync(cf, 'utf8').slice(0, 8000));
  } catch (e: any) { log(`${cf}: NOT FOUND (${e.message})`); }
}
writeFileSync('scripts/.cron-discover-out.txt', out.join('\n\n'));
console.log('written', out.length, 'blocks');
