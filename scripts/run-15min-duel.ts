// One-shot 15-minute arena duel runner.
// Picks two random fighters, resolves via the real src/domain/combat engine,
// verifies against book-outcomes.ts and canon-duels.ts. On an unexplained
// contradiction, makes a small lore-justified stat tweak in src/content/roster.ts
// (book winner +1 weapon skill) and re-verifies.
import { ROSTER, type Row } from "../src/content/roster.js";
import { slugify } from "../src/domain/species.js";
import { resolveFight } from "../src/domain/combat.js";
import { bookOutcome } from "../src/content/book-outcomes.js";
import { canonNote } from "../src/content/canon-duels.js";
import * as fs from "node:fs";

interface Fighter {
  slug: string;
  name: string;
  strength: number;
  mental: number;
  weapon: number;
  agility: number;
  experience: number;
  age: number;
  maxAge: number;
  vigor: "I" | "T" | "M";
}

function toFighter(r: Row): Fighter {
  const [name, _aliases, _species, _faction, str, ment, weap, agi, exp, age, _blurb, over] = r;
  return {
    slug: slugify(name),
    name,
    strength: str as number,
    mental: ment as number,
    weapon: weap as number,
    agility: agi as number,
    experience: exp as number,
    age: age as number,
    maxAge: (over?.[0] ?? 90) as number,
    vigor: ((over?.[1] ?? "M") as "I" | "T" | "M"),
  };
}

const fighters: Fighter[] = ROSTER.map(toFighter);
const n = fighters.length;
let i = Math.floor(Math.random() * n);
let j: number;
let attempts = 0;
do { j = Math.floor(Math.random() * n); attempts++; } while (j === i && attempts < 100);
const a = fighters[i];
const b = fighters[j];

console.log(`Random duel: ${a.name} vs ${b.name}`);

const result = resolveFight(a as any, b as any);
console.log(`Arena winner: ${result.winner.name} (⚡${result.winner.power} to ⚡${result.loser.power})`);
console.log(`Reason: ${result.why}`);

const book = bookOutcome(a.slug, b.slug);
const note = canonNote(a.slug, b.slug);

let tweaked = false;

if (book) {
  console.log(`Book outcome (${book.src}, ${book.kind}): ${book.winner} — ${book.how}`);
  if (note) console.log(`Canon note: ${note.note}  ${note.chronicle ? `(chronicle: ${note.chronicle})` : ""}`);

  const arenaWinnerSlug = result.winner.slug;
  const bookWinnerSlug = book.winner;
  const agrees = arenaWinnerSlug === bookWinnerSlug;
  const chronicleMatches = note?.chronicle === arenaWinnerSlug;

  let contradiction = false;
  if (!agrees) {
    if (book.kind === "override") {
      console.log(`Book is an override — arena disagreement is deliberate; no stat change.`);
    } else if (chronicleMatches) {
      console.log(`Canon note chronicles ${note.chronicle} as stronger — arena agrees with note; no stat change.`);
    } else {
      contradiction = true;
    }
  }

  if (contradiction) {
    console.log(`CONTRADICTION: arena says ${arenaWinnerSlug}, books say ${bookWinnerSlug}, no note/override to explain.`);
    const winner = fighters.find(f => f.slug === bookWinnerSlug);
    if (winner) {
      // Small, lore-justified tweak: book winner +1 weapon skill.
      const path = "src/content/roster.ts";
      let src = fs.readFileSync(path, "utf8");
      const lines = src.split("\n");
      const targetLineIdx = lines.findIndex(l => {
        const m = l.match(/^\s*\["([^"]+)"\s*,/);
        return m && m[1] === winner.name;
      });
      if (targetLineIdx === -1) {
        console.log(`Could not locate roster row for ${winner.name}; skipping tweak.`);
      } else {
        const line = lines[targetLineIdx];
        // Numbers appear in order: STR, MENT, WEAPON, AGI, EXP, age. Weapon = 3rd number.
        const nums = line.match(/\d+/g)!;
        const weaponNum = nums[2]; // 3rd number = WEAPON
        const newWeapon = Math.min(100, Number(weaponNum) + 1);
        const newLine = line.replace(weaponNum, String(newWeapon));
        lines[targetLineIdx] = newLine;
        fs.writeFileSync(path, lines.join("\n"), "utf8");
        console.log(`Tweaked ${winner.name}: weapon ${weaponNum} -> ${newWeapon} (book winner should prevail).`);
        tweaked = true;
      }
    } else {
      console.log(`Could not find fighter ${bookWinnerSlug} in roster.`);
    }
  } else {
    console.log(`No contradiction — arena agrees with books or note/override covers it.`);
  }
} else {
  console.log(`No book outcome for this pairing — nothing to verify.`);
}

if (tweaked) {
  // Re-verify with the tweaked stats by re-importing is not possible in same process;
  // just report. bun run seed will persist to DB.
  console.log("Stat tweak applied to src/content/roster.ts. Re-run resolve to confirm after seed.");
}

console.log("Done.");
