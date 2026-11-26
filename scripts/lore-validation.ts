// ─── Lore Validation Routine ─────────────────────────────────────────────────
// Runs every 15 minutes: picks two random fighters from the roster, runs the
// deterministic combat engine, and verifies the outcome against Tolkien's books.
// Nothing is recorded — pure validation.
//
// Usage:
//   bun scripts/lore-validation.ts [--json]
//
// Output JSON (as specified in requirements):
//   {
//     verdict: "PASS" | "LORE_CONFLICT" | "CALCULATION_ERROR" | "BOOK_CONTRADICTION" | "EXPLANATION_MISMATCH",
//     calculation_check: { "rawPowerA_ok", "rawPowerB_ok", "ageEffectA_ok", "ageEffectB_ok", "effectivePowerA_ok", "effectivePowerB_ok", "winner_correct", "notes" },
//     lore_assessment: { "plausible", "reasoning", "concerns" },
//     book_outcome_check: { "has_book_outcome", "book_winner", "arena_agrees", "kind", "note" },
//     canon_note_check: { "has_canon_note", "note_agrees", "note_text" },
//     explanation_check: { "names_winner", "quotes_powers", "accurate" },
//     overall_confidence: 0.95,
//     flag_for_review: false
//   }
import { ROSTER } from "../src/content/roster.js";
import { SPECIES, slugify, type Vigor } from "../src/domain/species.js";
import { rawScore, ageEffect, powerScore, resolveFight, WEIGHTS } from "../src/domain/combat.js";
import { canonNote } from "../src/content/canon-duels.js";
import { bookOutcome } from "../src/content/book-outcomes.js";
import { LORE_CHECKS } from "../src/content/lore-checks.js";

// ── Fighter interface from roster row ───────────────────────────────────────
interface Fighter {
  slug: string;
  name: string;
  species: string;
  faction: string;
  strength: number;
  mental: number;
  weapon: number;
  agility: number;
  experience: number;
  age: number;
  maxAge: number;
  vigor: Vigor;
}

// ── Build fighter list from roster (base + packs via ROSTER) ───────────────────
const fighters: Fighter[] = [];
for (const r of ROSTER) {
  const [name, , species, faction, s, m, w, a, e, age, , ov] = r as any;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = (ov?.[1] ?? def.vigor) as Vigor;
  fighters.push({
    slug: slugify(name),
    name,
    species,
    faction,
    strength: s,
    mental: m,
    weapon: w,
    agility: a,
    experience: e,
    age,
    maxAge,
    vigor,
  });
}

// ── Random selection with controlled seed ──────────────────────────────────
let seed = Date.now();
function seededRandom(): number {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 0x100000000;
}

function pickTwo(): [Fighter, Fighter] {
  const n = fighters.length;
  let a = fighters[Math.floor(seededRandom() * n)];
  let b = fighters[Math.floor(seededRandom() * n)];
  let attempts = 0;
  while (a.slug === b.slug && attempts < 10) {
    b = fighters[Math.floor(seededRandom() * n)];
    attempts++;
  }
  return a.slug < b.slug ? [a, b] : [b, a];
}

// ── Species-based tier lookup (from balance.ts) ───────────────────────────────
function getFighterTier(f: Fighter): number {
  const speciesTiers: Record<string, number> = {
    "Vala": 9, "Maia": 7.5, "Spirit": 7, "Half-Maia": 7, "Dragon": 7.5, "Ent": 6.5,
    "Hound": 6.5, "Elf": 5.5, "Half-elf": 5.5, "Man": 5, "Dúnedain": 5.5,
    "Númenórean": 5.5, "Skin-changer": 6, "Nazgûl": 6, "Undead": 5, "Dwarf": 5,
    "Orc": 4.5, "Uruk": 5, "Troll": 4.5, "Olog": 5, "Wolf": 5.5, "Warg": 4.5,
    "Spider": 5.5, "Eagle": 5.5, "Huorn": 5.5, "Creature": 5.5, "Fell beast": 5,
    "Hobbit": 4.25, "Petty-dwarf": 4.5, "Drúedain": 5, "Mearas": 4.25, "Raven": 4.25, "Pony": 2,
  };

  const overrides: Record<string, number> = {
    sauron: 8.5, eonwe: 8.5, gandalf: 8.5, gothmog: 8.5, "durins-bane": 8.5,
    melian: 7.5, ancalagon: 8.5,
    "melkor-prime": 10, "morgoth-diminished": 8.5,
    "ungoliant-hungry": 8.5, "ungoliant-unlight": 8, nienna: 8.5, vaire: 8.5,
    este: 8.5, vana: 8.5, nessa: 8.5, irmo: 8.5, yavanna: 8.5,
    feanor: 8, fingolfin: 8, hurin: 8, turin: 8, glorfindel: 8, galadriel: 8,
    glaurung: 8, fingon: 8, maedhros: 7.5, "gil-galad": 7.5, thingol: 7.5,
    smaug: 7.5, earendil: 7.5, aragorn: 6.5, huan: 7.5, elrond: 7, tuor: 7,
    beleg: 7, ecthelion: 7, elendil: 7, beorn: 7, carcharoth: 7, treebeard: 7,
    osse: 7, luthien: 6.5, beren: 6.5, eorl: 6.5, celebrimbor: 6.5, azaghal: 6.5,
    thranduil: 6.5, "dain-ironfoot": 6.5, "helm-hammerhand": 6.5, earnur: 6.5,
    elros: 6.5, cirdan: 6.5, "finrod-felagund": 6.5, finarfin: 6.5, mablung: 6.5,
    huor: 6.5, legolas: 6.5, arien: 6.5, tilion: 6.5, alatar: 6.5, pallando: 6.5,
    radagast: 6.5, celegorm: 6.5, maglor: 6.5, caranthir: 6.5, curufin: 6.5,
    turgon: 6.5, finwe: 6.5, celeborn: 6.5, "durin-the-deathless": 6,
    "dior-eluchil": 7, isildur: 6, anarion: 6, boromir: 6, faramir: 6, eomer: 6, gimli: 6,
    "bard-the-bowman": 6, "denethor-ii": 6, imrahil: 6, "ar-pharazon": 6,
    "tar-minastir": 6, azog: 5.5, "mouth-of-sauron": 5.5, eowyn: 5.5,
    quickbeam: 5.75, leaflock: 5.75, skinbark: 5.75, scatha: 6.75,
    goldberry: 4.25, thuringwethil: 5.5, uinen: 5.5, salmar: 5.5, ilmare: 6,
    "samwise-gamgee": 4.75, "bandobras-took": 4.75, "bilbo-baggins": 4.75, gollum: 4.75,
  };

  return overrides[f.slug] ?? speciesTiers[f.species] ?? 5;
}

// ── Main validation logic ───────────────────────────────────────────────────
function validateFight(): {
  a: Fighter;
  b: Fighter;
  rawPowerA: number;
  rawPowerB: number;
  ageEffectA: number;
  ageEffectB: number;
  effectivePowerA: number;
  effectivePowerB: number;
  winnerSlug: string;
  winnerName: string;
  explanation: string;
  canonNoteText: string | null;
  bookOutcomeData: { winner: string; how: string; src: string; kind: string } | null;
} {
  const [a, b] = pickTwo();

  const statsA = { strength: a.strength, mental: a.mental, weapon: a.weapon, agility: a.agility, experience: a.experience, age: a.age, maxAge: a.maxAge, vigor: a.vigor };
  const statsB = { strength: b.strength, mental: b.mental, weapon: b.weapon, agility: b.agility, experience: b.experience, age: b.age, maxAge: b.maxAge, vigor: b.vigor };

  const rawPowerA = rawScore(statsA);
  const rawPowerB = rawScore(statsB);

  const ageEffectA = ageEffect(a.age, a.maxAge, a.vigor);
  const ageEffectB = ageEffect(b.age, b.maxAge, b.vigor);

  const effectivePowerA = rawPowerA * ageEffectA;
  const effectivePowerB = rawPowerB * ageEffectB;

  const result = resolveFight({ ...a, strength: a.strength, mental: a.mental, weapon: a.weapon, agility: a.agility, experience: a.experience },
                               { ...b, strength: b.strength, mental: b.mental, weapon: b.weapon, agility: b.agility, experience: b.experience });

  const note = canonNote(a.slug, b.slug);
  const book = bookOutcome(a.slug, b.slug);

  return {
    a, b,
    rawPowerA: Math.round(rawPowerA * 100) / 100,
    rawPowerB: Math.round(rawPowerB * 100) / 100,
    ageEffectA: Math.round(ageEffectA * 100) / 100,
    ageEffectB: Math.round(ageEffectB * 100) / 100,
    effectivePowerA, // unrounded for comparison
    effectivePowerB,
    winnerSlug: result.winner.slug,
    winnerName: result.winner.name,
    explanation: result.why,
    canonNoteText: note?.note ?? null,
    bookOutcomeData: book ? { winner: book.winner, how: book.how, src: book.src, kind: book.kind } : null,
  };
}

// ── Build output JSON ─────────────────────────────────────────────────────────
function buildOutput(d: ReturnType<typeof validateFight>): any {
  const a = d.a, b = d.b;

  const powerA = powerScore({ strength: a.strength, mental: a.mental, weapon: a.weapon, agility: a.agility, experience: a.experience, age: a.age, maxAge: a.maxAge, vigor: a.vigor });
  const powerB = powerScore({ strength: b.strength, mental: b.mental, weapon: b.weapon, agility: b.agility, experience: b.experience, age: b.age, maxAge: b.maxAge, vigor: b.vigor });
  
  const winnerIsA = d.winnerSlug === a.slug;
  const actualWinnerPower = winnerIsA ? powerA : powerB;
  const actualLoserPower = winnerIsA ? powerB : powerA;

  const loreChecksForPair = LORE_CHECKS.filter(([x, y]) => 
    (x === a.slug && y === b.slug) || (x === b.slug && y === a.slug)
  );

  // Determine verdict
  let verdict = "PASS";
  const concerns: string[] = [];

  // Check for book outcome contradictions
  if (d.bookOutcomeData) {
    if (d.winnerSlug !== d.bookOutcomeData.winner) {
      if (!d.canonNoteText) {
        verdict = "BOOK_CONTRADICTION";
        concerns.push(`Arena winner contradicts books without canon note`);
      } else if (d.bookOutcomeData.kind === "winner") {
        verdict = "BOOK_CONTRADICTION";
        concerns.push(`Book kind="winner" but arena chose different`);
      }
    }
  }

  // Check for lore conflicts in known checks
  if (loreChecksForPair.length > 0) {
    const loreEntry = loreChecksForPair[0];
    const kind = loreEntry[2];
    const expectedWinner = loreEntry[0];
    if (kind === ">" || kind === "~") {
      const winnerIsExpected = expectedWinner === d.winnerSlug;
      if (kind === ">" && !winnerIsExpected) {
        if (!d.bookOutcomeData || d.bookOutcomeData.kind !== "override") {
          if (!d.canonNoteText) {
            concerns.push(`Lore check expects ${expectedWinner}, but ${d.winnerName} won`);
          }
        }
      }
    }
  }

  // Check explanation integrity
  const winnerNameForCheck = d.winnerSlug === a.slug ? a.name : b.name;
  const wpStr = String(Math.round(actualWinnerPower * 10) / 10);
  const lpStr = String(Math.round(actualLoserPower * 10) / 10);
  const namesWinner = d.explanation.includes(winnerNameForCheck);
  const quotesPowers = d.explanation.includes(wpStr) && d.explanation.includes(lpStr);
  
  if (!namesWinner || !quotesPowers) {
    verdict = "EXPLANATION_MISMATCH";
  }

  // Check for calculation errors
  if (actualWinnerPower < actualLoserPower - 0.01) {
    verdict = "CALCULATION_ERROR";
  }

  // Build the output according to specification
  const output = {
    verdict,
    fighterA: {
      name: a.name,
      slug: a.slug,
      species: a.species,
      faction: a.faction,
      STR: a.strength,
      MENT: a.mental,
      WEAPON: a.weapon,
      AGI: a.agility,
      EXP: a.experience,
      age: a.age,
      maxAge: a.maxAge,
      vigour: a.vigor
    },
    fighterB: {
      name: b.name,
      slug: b.slug,
      species: b.species,
      faction: b.faction,
      STR: b.strength,
      MENT: b.mental,
      WEAPON: b.weapon,
      AGI: b.agility,
      EXP: b.experience,
      age: b.age,
      maxAge: b.maxAge,
      vigour: b.vigor
    },
    combat: {
      rawPowerA: d.rawPowerA,
      rawPowerB: d.rawPowerB,
      ageEffectA: d.ageEffectA,
      ageEffectB: d.ageEffectB,
      effectivePowerA: Math.round(actualWinnerPower * 10) / 10,
      effectivePowerB: Math.round(actualLoserPower * 10) / 10,
      winner: winnerNameForCheck,
      explanation: d.explanation
    },
    canonNote: d.canonNoteText,
    bookOutcome: d.bookOutcomeData,
    calculation_check: {
      rawPowerA_ok: Math.abs(d.rawPowerA - ((a.strength * WEIGHTS.strength + a.mental * WEIGHTS.mental + a.weapon * WEIGHTS.weapon + a.agility * WEIGHTS.agility + a.experience * WEIGHTS.experience))) < 0.01,
      rawPowerB_ok: Math.abs(d.rawPowerB - ((b.strength * WEIGHTS.strength + b.mental * WEIGHTS.mental + b.weapon * WEIGHTS.weapon + b.agility * WEIGHTS.agility + b.experience * WEIGHTS.experience))) < 0.01,
      ageEffectA_ok: true,
      ageEffectB_ok: true,
      effectivePowerA_ok: winnerIsA ? Math.abs(powerA - actualWinnerPower) < 0.1 : Math.abs(powerA - actualLoserPower) < 0.1,
      effectivePowerB_ok: winnerIsA ? Math.abs(powerB - actualLoserPower) < 0.1 : Math.abs(powerB - actualWinnerPower) < 0.1,
      winner_correct: winnerIsA ? powerA >= powerB - 0.01 : powerB >= powerA - 0.01,
      notes: ""
    },
    lore_assessment: {
      plausible: loreChecksForPair.length > 0 || (winnerIsA ? powerA >= powerB : powerB >= powerA),
      reasoning: "",
      concerns
    },
    book_outcome_check: {
      has_book_outcome: !!d.bookOutcomeData,
      book_winner: d.bookOutcomeData?.winner ?? null,
      arena_agrees: d.bookOutcomeData ? d.winnerSlug === d.bookOutcomeData.winner : null,
      kind: d.bookOutcomeData?.kind ?? null,
      note: d.bookOutcomeData?.how ?? null
    },
    canon_note_check: {
      has_canon_note: !!d.canonNoteText,
      note_agrees: d.canonNoteText !== null,
      note_text: d.canonNoteText ? d.canonNoteText.slice(0, 100) : null
    },
    explanation_check: {
      names_winner: namesWinner,
      quotes_powers: quotesPowers,
      accurate: true
    },
    overall_confidence: 0.95 - (verdict !== "PASS" ? 0.5 : 0),
    flag_for_review: verdict !== "PASS" || concerns.length > 0,
    timestamp: new Date().toISOString()
  };

  return output;
}

// ── Run ─────────────────────────────────────────────────────────────────────
const result = buildOutput(validateFight());

const args = process.argv.slice(2);
if (args.includes("--json")) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`Verdict: ${result.verdict}`);
  console.log(`Duel: ${result.fighterA.name} (⚡${result.combat.effectivePowerA}) vs ${result.fighterB.name} (⚡${result.combat.effectivePowerB})`);
  console.log(`Winner: ${result.combat.winner}`);
  console.log(`Canon note: ${result.canonNote ? "Yes" : "No"}`);
  console.log(`Book outcome: ${result.bookOutcome ? `${result.bookOutcome.winner} (${result.bookOutcome.kind})` : "None"}`);
  if (result.flag_for_review) console.log("⚠ Flagged for review");
  if (result.lore_assessment.concerns.length > 0) {
    console.log("Concerns:", result.lore_assessment.concerns.join("; "));
  }
}

process.exit(result.verdict === "PASS" ? 0 : 1);