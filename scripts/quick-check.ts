// Quick check: compare expected duels against combat engine
import { ROSTER } from '../src/content/roster.js';
import { slugify, SPECIES } from '../src/domain/species.js';
import { resolveFight } from '../src/domain/combat.js';
import type { Vigor } from '../src/domain/species.js';

interface Fighter {
  slug: string; name: string;
  strength: number; mental: number; weapon: number; agility: number; experience: number;
  age: number; maxAge: number; vigor: 'I'|'T'|'M';
}

const fighters: Fighter[] = [];
for (const r of ROSTER) {
  const [name] = r;
  const species = r[2];
  const def = SPECIES[species] ?? { maxAge: 100, vigor: 'M' as const };
  const ov = r[11] as [number, string] | undefined;
  fighters.push({
    slug: slugify(name), name,
    strength: r[4], mental: r[5], weapon: r[6], agility: r[7], experience: r[8],
    age: r[9],
    maxAge: ov?.[0] ?? def.maxAge,
    vigor: (ov?.[1] ?? def.vigor) as 'I'|'T'|'M',
  });
}

type NameEntry = { slug: string; name: string; aliases: string };
type NameIndex = Map<string, string>;
function buildNameIndex(entries: NameEntry[]): NameIndex {
  const m = new Map<string,string>();
  for (const e of entries) {
    const list = [e.name, ...(e.aliases ? e.aliases.split(',') : [])].map((s: string) => s.trim()).filter(Boolean);
    for (const n of list) m.set(n.toLowerCase(), e.slug);
  }
  return m;
}
const rosterForIndex = fighters.map(f => ({ slug: f.slug, name: f.name, aliases: '' }));
const nameIndex = buildNameIndex(rosterForIndex);
function resolve(name: string): Fighter | null {
  const slug = nameIndex.get(name.toLowerCase().trim());
  return fighters.find(f => f.slug === slug) ?? null;
}

const data: [string, string, string][] = JSON.parse(await Bun.file('data/expected-duels.json').text());
const wrong: string[] = [];
const skipped: string[] = [];
let agree = 0;
for (const [aName, bName, winnerName] of data) {
  const A = resolve(aName), B = resolve(bName), W = resolve(winnerName);
  if (!A || !B || !W) {
    const missing = [...new Set([!A && aName, !B && bName, !W && winnerName].filter(Boolean))];
    skipped.push(`${aName} vs ${bName} — fighter not on the roster: ${missing.join(', ')}`);
    continue;
  }
  const r = resolveFight(A, B);
  if (r.winner.slug === W.slug) agree++;
  else wrong.push(`${A.name} vs ${B.name}: arena=${r.winner.name} ⚡${r.winner.power}, expected=${W.name}`);
}

console.log(`Agreed: ${agree}/${data.length}, Skipped: ${skipped.length}, Wrong: ${wrong.length}`);
for (const w of wrong) console.log('  WRONG:', w);
for (const s of skipped) console.log('  SKIP:', s);
if (wrong.length === 0) console.log('All expected duels pass.');
