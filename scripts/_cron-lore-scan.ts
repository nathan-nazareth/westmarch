// ─── Cron lore-check scan (temporary) ───────────────────────────────────────
// Checks every strict (">") lore-check pairing through the deterministic
// combat engine: the books settle these orderings, so the arena must agree.
import { ROSTER, type Row } from "../src/content/roster.js";
import { SPECIES, slugify, normalize } from "../src/domain/species.js";
import { resolveFight, rawScore, ageEffect, powerScore } from "../src/domain/combat.ts";
import { canonNote } from "../src/content/canon-duels.js";
import { LORE_CHECKS } from "../src/content/lore-checks.ts";
import type { Vigor } from "../src/domain/species.js";

const fighters = ROSTER.map((r: Row) => {
  const [name, aliases, species, , str, ment, weap, agi, exp, age, , over] = r;
  const maxAge = over?.[0] ?? SPECIES[species]?.maxAge ?? 90;
  const vigor = (over?.[1] ?? SPECIES[species]?.vigor ?? "M") as Vigor;
  const slug = slugify(name);
  return {
    slug, name,
    aliases: (Array.isArray(aliases) ? aliases : []).map((s: string) => s),
    strength: str, mental: ment, weapon: weap, agility: agi, experience: exp,
    age, maxAge, vigor,
    stats: { slug, name, strength: str, mental: ment, weapon: weap, agility: agi, experience: exp, age, maxAge, vigor },
  };
});

const key = (s: string) => normalize(s).replace(/[^a-z0-9]+/g, "");
function find(slug: string) {
  const want = key(slug);
  return fighters.find((f) =>
    [f.name, ...f.aliases].some((s) => key(s) === want) || key(f.slug) === want
  );
}

let checked = 0;
const problems: string[] = [];
for (const [sa, sb, kind] of LORE_CHECKS) {
  if (kind !== ">") continue;
  const a = find(sa);
  const b = find(sb);
  if (!a || !b) { problems.push(`MISSING ${sa} | ${sb}`); continue; }
  checked++;
  const res = resolveFight(a.stats, b.stats);
  const winnerSlug = res.winner.slug;
  const winnerName = res.winner.name;
  const aWins = winnerName === a.name;
  if (aWins) continue;
  const note = canonNote(a.slug, b.slug);
  const noteMarksB = note?.chronicle === b.slug || note?.chronicle === b.name;
  if (noteMarksB) continue;
  problems.push(
    `CONTRADICTION ${sa}>${sb}: arena winner=${winnerName} (${winnerSlug}) ` +
    `| raw ${rawScore(a.stats).toFixed(2)} vs ${rawScore(b.stats).toFixed(2)} ` +
    `age ${ageEffect(a.age, a.maxAge, a.vigor).toFixed(3)} vs ${ageEffect(b.age, b.maxAge, b.vigor).toFixed(3)} ` +
    `power ${powerScore(a.stats)} vs ${powerScore(b.stats)} ` +
    `note=${note ? (note.chronicle ?? "no-chronicle") : "NONE"}`
  );
}

console.log(`checked ${checked} strict lore-check pairings`);
if (!problems.length) console.log("NO CONTRADICTIONS");
else problems.forEach((p) => console.log(p));
