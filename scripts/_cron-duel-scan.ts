// ─── Cron duel scan ─────────────────────────────────────────────────────────
// Scans every book-attested pairing through the deterministic combat engine
// and reports the ones where the arena's verdict contradicts the books
// without a canon-duel note or an override marking.
// Temporary helper for the 15-minute arena duel validation routine.
import { ROSTER, type Row } from "../src/content/roster.js";
import { SPECIES, slugify, normalize } from "../src/domain/species.js";
import { resolveFight, rawScore, ageEffect, powerScore } from "../src/domain/combat.ts";
import { canonNote } from "../src/content/canon-duels.js";
import { bookOutcome, BOOK_OUTCOME_KEYS } from "../src/content/book-outcomes.js";
import type { Vigor } from "../src/domain/species.js";

interface Fighter {
  slug: string;
  name: string;
  aliases: string[];
  strength: number;
  mental: number;
  weapon: number;
  agility: number;
  experience: number;
  age: number;
  maxAge: number;
  vigor: Vigor;
  stats: any;
}

const fighters: Fighter[] = ROSTER.map((r: Row) => {
  const [name, aliases, species, , str, ment, weap, agi, exp, age, , over] = r;
  const maxAge = over?.[0] ?? SPECIES[species]?.maxAge ?? 90;
  const vigor = (over?.[1] ?? SPECIES[species]?.vigor ?? "M") as Vigor;
  const slug = slugify(name);
  return {
    slug, name,
    aliases: Array.isArray(aliases) ? aliases : [],
    strength: str, mental: ment, weapon: weap, agility: agi, experience: exp,
    age, maxAge, vigor,
    stats: {
      slug, name, strength: str, mental: ment, weapon: weap,
      agility: agi, experience: exp, age, maxAge, vigor,
    },
  };
});

// Resolve a book-outcome slug to a roster fighter (name or any alias).
function find(slug: string): Fighter | undefined {
  const want = normalize(slug).replace(/[^a-z0-9]+/g, "");
  return fighters.find((f) => {
    const cands = [f.name, ...f.aliases].map((s) => normalize(s).replace(/[^a-z0-9]+/g, ""));
    return cands.includes(want);
  });
}

const problems: string[] = [];
let checked = 0;
for (const key of BOOK_OUTCOME_KEYS) {
  const [sa, sb] = key.split("|");
  const a = find(sa);
  const b = find(sb);
  if (!a || !b) {
    problems.push(`MISSING FIGHTER: ${key} (${!a ? sa : ""} ${!b ? sb : ""})`);
    continue;
  }
  checked++;
  const res = resolveFight(a.stats, b.stats);
  const arenaWinner = res.winner.slug;
  const arenaName = res.winner.name;
  const book = bookOutcome(a.slug, b.slug) ?? bookOutcome(sa, sb);
  if (!book) continue;
  const note = canonNote(a.slug, b.slug) ?? canonNote(sa, sb);
  const bookWinner = find(book.winner);
  const bookName = bookWinner?.name ?? book.winner;
  const agrees = arenaWinner === book.winner || arenaName === bookWinner?.name;
  const noteMarksArena = note?.chronicle === arenaWinner || note?.chronicle === arenaName;
  if (agrees) continue;
  // Arena disagrees with the books.
  if (noteMarksArena) continue;                     // override marking: fine
  if (book.kind === "override" && note) continue;  // book override with a note: fine
  problems.push(
    `CONTRADICTION ${key}: arena=${arenaName} (${arenaWinner}) book=${bookName} (${book.winner}) kind=${book.kind} ` +
    `note=${note ? (note.chronicle ? "chronicle:" + note.chronicle : "no-chronicle") : "NONE"} ` +
    `| raw ${rawScore(a.stats).toFixed(2)}/${rawScore(b.stats).toFixed(2)} ` +
    `age ${ageEffect(a.age, a.maxAge, a.vigor).toFixed(3)}/${ageEffect(b.age, b.maxAge, b.vigor).toFixed(3)} ` +
    `power ${powerScore(a.stats)}/${powerScore(b.stats)}`
  );
}

console.log(`checked ${checked} book-attested pairings`);
if (problems.length === 0) console.log("NO CONTRADICTIONS");
else problems.forEach((p) => console.log(p));
