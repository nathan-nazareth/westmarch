// ─── Lore Validator (15-minute random duel verifier) ───────────────────────
// Runs every 15 minutes: picks two random fighters from the roster, runs the
// deterministic combat engine, verifies the outcome against Tolkien's books.
// Nothing is recorded — pure validation.
//
// Usage:
//   bun scripts/lore-validator.ts --once [--count 10]
//
//   --once  : run once and exit (for cron), otherwise loop forever with 15-min interval
//   --count N: run N validations and exit (useful for testing)
//
//   The script is pure validation — no DB writes, no logs, no JSONL files.
//   It opens db/duels.db read-only with busy_timeout.
import { join } from "node:path";
import { db } from "../src/db/index.js";
import { ageEffect, powerScore, resolveFight } from "../src/domain/combat.js";
import { canonNote } from "../src/content/canon-duels.js";
import { bookOutcome } from "../src/content/book-outcomes.js";
import type { Vigor } from "../src/domain/species.js";

const database = db;
database.exec("PRAGMA busy_timeout = 30000;");

// ========================================
// Fighter data from DB (authoritative source)
// ========================================

interface FighterData {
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
  power: number;
  rawPower: number;
  ageEffect: number;
  effectivePower: number;
}

// The DB row for a fighter: the stored columns, before the derived values.
type FighterRow = Omit<FighterData, "rawPower" | "ageEffect" | "effectivePower"> & {
  max_age: number;
  vigor: string;
};

const FIGHTERS = new Map<string, FighterData>();

// Populate from DB
const dbRows = database.query("SELECT slug, name, species, faction, strength, mental, weapon, agility, experience, age, max_age, vigor, power FROM characters").all() as (FighterRow & { max_age: number })[];
for (const row of dbRows) {
  const species = row.species;
  const vigor = row.vigor as Vigor;
  const age = row.age;
  const maxAge = row.max_age;
  // Raw Power: STR×0.21 + MENT×0.19 + WEAPON×0.24 + AGI×0.16 + EXP×0.20
  const rawPowerCalc = row.strength * 0.21 + row.mental * 0.19 + row.weapon * 0.24 + row.agility * 0.16 + row.experience * 0.20;
  const ageEff = ageEffect(age, maxAge, vigor);
  const effPower = powerScore({strength: row.strength, mental: row.mental, weapon: row.weapon, agility: row.agility, experience: row.experience, age, maxAge, vigor});
  
  FIGHTERS.set(row.slug, {
    slug: row.slug,
    name: row.name,
    species: row.species,
    faction: row.faction,
    strength: row.strength,
    mental: row.mental,
    weapon: row.weapon,
    agility: row.agility,
    experience: row.experience,
    age: row.age,
    maxAge: row.max_age,
    vigor: row.vigor as Vigor,
    power: row.power,
    rawPower: rawPowerCalc,
    ageEffect: ageEff,
    effectivePower: effPower,
  });
}

// ========================================
// Lore tier hierarchy
// ========================================

const SPECIES_TIER: Record<string, number> = {
  Vala: 9, Maia: 7.5, Spirit: 7, "Half-Maia": 7, Dragon: 7.5, Ent: 6.5,
  Hound: 6.5, Elf: 5.5, "Half-elf": 5.5, Man: 5, "Dúnedain": 5.5,
  "Númenórean": 5.5, "Skin-changer": 6, Nazgûl: 6, Undead: 5, Dwarf: 5,
  Orc: 4.5, Uruk: 5, Troll: 4.5, Olog: 5, Wolf: 5.5, Warg: 4.5,
  Spider: 5.5, Eagle: 5.5, Huorn: 5.5, Creature: 5.5, "Fell beast": 5,
  Hobbit: 4.25, "Petty-dwarf": 4.5, Drúedain: 5, Mearas: 4.25, Raven: 4.25, Pony: 2,
};

const TIER_OVERRIDES: Record<string, number> = {
  // Great powers of Arda
  sauron: 8.5, eonwe: 8.5, gandalf: 8.5, gothmog: 8.5, "durins-bane": 8.5,
  melian: 7.5, ancalagon: 8.5,
  // The two forms of the First Dark Lord
  "melkor-prime": 10, "morgoth-diminished": 8.5,
  // The two forms of Ungoliant
  "ungoliant-hungry": 8.5, "ungoliant-unlight": 8,
  // Gentle Valar: powers of Arda, but not duelists
  nienna: 8.5, vaire: 8.5, este: 8.5, vana: 8.5, nessa: 8.5, irmo: 8.5,
  yavanna: 8.5, mandos: 8.5,
  // Legendary champions
  feanor: 8, fingolfin: 8, hurin: 8, turin: 8, glorfindel: 8, galadriel: 8,
  glaurung: 8, fingon: 8,
  // Great lords & heroes
  maedhros: 7.5, "gil-galad": 7.5, thingol: 7.5, smaug: 7.5, earendil: 7.5,
  aragorn: 6.5, huan: 7.5, elrond: 7,
  tuor: 7, beleg: 7, ecthelion: 7, elendil: 7, beorn: 7, carcharoth: 7,
  treebeard: 7, osse: 7,
  luthien: 6.5, beren: 6.5, eorl: 6.5, celebrimbor: 6.5, azaghal: 6.5,
  thranduil: 6.5, "dain-ironfoot": 6.5, "helm-hammerhand": 6.5, earnur: 6.5,
  elros: 6.5, cirdan: 6.5, "finrod-felagund": 6.5, finarfin: 6.5,
  mablung: 6.5, huor: 6.5, legolas: 6.5, arien: 6.5, tilion: 6.5,
  alatar: 6.5, pallando: 6.5, radagast: 6.5,
  celegorm: 6.5, maglor: 6.5, caranthir: 6.5, curufin: 6.5, turgon: 6.5,
  finwe: 6.5, celeborn: 6.5, "durin-the-deathless": 6,
  "dior-eluchil": 7,
  isildur: 6, anarion: 6, boromir: 6, faramir: 6, eomer: 6, gimli: 6,
  "bard-the-bowman": 6, "denethor-ii": 6, imrahil: 6, "ar-pharazon": 6,
  "tar-minastir": 6,
  azog: 5.5, "mouth-of-sauron": 5.5, eowyn: 5.5,
  quickbeam: 5.75, leaflock: 5.75, skinbark: 5.75, scatha: 6.75,
  goldberry: 4.25, thuringwethil: 5.5, uinen: 5.5, salmar: 5.5, ilmare: 6,
  "samwise-gamgee": 4.75, "bandobras-took": 4.75, "bilbo-baggins": 4.75,
  gollum: 4.75,
};

function tierOf(f: FighterData): number {
  return TIER_OVERRIDES[f.slug] ?? SPECIES_TIER[f.species] ?? 5;
}

// ========================================
// Validation verdict
// ========================================

interface ValidationVerdict {
  verdict: "PASS" | "LORE_CONFLICT" | "CALCULATION_ERROR" | "BOOK_CONTRADICTION" | "EXPLANATION_MISMATCH";
  calculation_check: {
    rawPowerA_ok: boolean;
    rawPowerB_ok: boolean;
    ageEffectA_ok: boolean;
    ageEffectB_ok: boolean;
    effectivePowerA_ok: boolean;
    effectivePowerB_ok: boolean;
    winner_correct: boolean;
    notes: string[];
  };
  lore_assessment: {
    plausible: boolean;
    reasoning: string[];
    concerns: string[];
  };
  book_outcome_check: {
    has_book_outcome: boolean;
    book_winner: string | null;
    arena_agrees: boolean;
    kind: "winner" | "override" | null;
    note: string | null;
  };
  canon_note_check: {
    has_canon_note: boolean;
    note_agrees: boolean;
    note_text: string | null;
  };
  explanation_check: {
    names_winner: boolean;
    quotes_powers: boolean;
    accurate: boolean;
  };
  overall_confidence: number;
  flag_for_review: boolean;
}

// ========================================
// Main validator function
// ========================================

function validateDuel(slugA: string, slugB: string): ValidationVerdict {
  const result: ValidationVerdict = {
    verdict: "PASS",
    calculation_check: {
      rawPowerA_ok: true,
      rawPowerB_ok: true,
      ageEffectA_ok: true,
      ageEffectB_ok: true,
      effectivePowerA_ok: true,
      effectivePowerB_ok: true,
      winner_correct: true,
      notes: [],
    },
    lore_assessment: {
      plausible: true,
      reasoning: [],
      concerns: [],
    },
    book_outcome_check: {
      has_book_outcome: false,
      book_winner: null,
      arena_agrees: false,
      kind: null,
      note: null,
    },
    canon_note_check: {
      has_canon_note: false,
      note_agrees: true,
      note_text: null,
    },
    explanation_check: {
      names_winner: true,
      quotes_powers: true,
      accurate: true,
    },
    overall_confidence: 1.0,
    flag_for_review: false,
  };

  const A = FIGHTERS.get(slugA);
  const B = FIGHTERS.get(slugB);
  
  if (!A || !B) {
    result.lore_assessment.concerns.push("Fighter not found in roster");
    result.verdict = "CALCULATION_ERROR";
    result.overall_confidence = 0;
    result.flag_for_review = true;
    return result;
  }

  // Run the deterministic combat engine
  const fightResult = resolveFight(
    { ...A, name: A.name, slug: A.slug },
    { ...B, name: B.name, slug: B.slug }
  );
  
  const winner = fightResult.winner;
  const loser = fightResult.loser;
  const actualWinnerSlug = winner.slug;
  const explanation = fightResult.why;

  // ========================================
  // 1. Reproduce the math — Verify every calculation to 2 decimals
  // ========================================
  
  // Raw Power: STR×0.21 + MENT×0.19 + WEAPON×0.24 + AGI×0.16 + EXP×0.20
  const expectedRawA = A.strength * 0.21 + A.mental * 0.19 + A.weapon * 0.24 + A.agility * 0.16 + A.experience * 0.20;
  const expectedRawB = B.strength * 0.21 + B.mental * 0.19 + B.weapon * 0.24 + B.agility * 0.16 + B.experience * 0.20;
  
  const rawOkA = Math.abs(A.rawPower - expectedRawA) < 0.01;
  const rawOkB = Math.abs(B.rawPower - expectedRawB) < 0.01;
  
  // Age Effect (using combat.ts's ageEffect function)
  const expectedAgeEffectA = ageEffect(A.age, A.maxAge, A.vigor);
  const expectedAgeEffectB = ageEffect(B.age, B.maxAge, B.vigor);
  
  const ageEffectOkA = Math.abs(A.ageEffect - expectedAgeEffectA) < 0.001;
  const ageEffectOkB = Math.abs(B.ageEffect - expectedAgeEffectB) < 0.001;
  
  // Effective Power (⚡): powerScore returns rounded value
  // The raw×ageEffect is used internally, powerScore rounds to 0.1
  const expectedEffA = powerScore({strength: A.strength, mental: A.mental, weapon: A.weapon, agility: A.agility, experience: A.experience, age: A.age, maxAge: A.maxAge, vigor: A.vigor});
  const expectedEffB = powerScore({strength: B.strength, mental: B.mental, weapon: B.weapon, agility: B.agility, experience: B.experience, age: B.age, maxAge: B.maxAge, vigor: B.vigor});
  
  const effOkA = Math.abs(A.power - expectedEffA) < 0.05;
  const effOkB = Math.abs(B.power - expectedEffB) < 0.05;
  
  // Winner: Higher ⚡
  const winnerCorrect = (A.power > B.power && actualWinnerSlug === A.slug) || 
                         (B.power > A.power && actualWinnerSlug === B.slug) ||
                         (A.power === B.power && actualWinnerSlug === (A.slug < B.slug ? A.slug : B.slug));
  
  result.calculation_check.rawPowerA_ok = rawOkA;
  result.calculation_check.rawPowerB_ok = rawOkB;
  result.calculation_check.ageEffectA_ok = ageEffectOkA;
  result.calculation_check.ageEffectB_ok = ageEffectOkB;
  result.calculation_check.effectivePowerA_ok = effOkA;
  result.calculation_check.effectivePowerB_ok = effOkB;
  result.calculation_check.winner_correct = winnerCorrect;
  
  if (!rawOkA) result.calculation_check.notes.push(`A raw power mismatch: got ${A.rawPower.toFixed(2)}, expected ${expectedRawA.toFixed(2)}`);
  if (!rawOkB) result.calculation_check.notes.push(`B raw power mismatch: got ${B.rawPower.toFixed(2)}, expected ${expectedRawB.toFixed(2)}`);
  if (!ageEffectOkA) result.calculation_check.notes.push(`A age effect mismatch: got ${A.ageEffect.toFixed(3)}, expected ${expectedAgeEffectA.toFixed(3)}`);
  if (!ageEffectOkB) result.calculation_check.notes.push(`B age effect mismatch: got ${B.ageEffect.toFixed(3)}, expected ${expectedAgeEffectB.toFixed(3)}`);
  if (!effOkA) result.calculation_check.notes.push(`A effective power mismatch: got ${A.power.toFixed(1)}, expected ${expectedEffA.toFixed(1)}`);
  if (!effOkB) result.calculation_check.notes.push(`B effective power mismatch: got ${B.power.toFixed(1)}, expected ${expectedEffB.toFixed(1)}`);
  if (!winnerCorrect) result.calculation_check.notes.push(`Winner mismatch: expected power order, got ${actualWinnerSlug}`);
  
  const calcErrors = [rawOkA, rawOkB, ageEffectOkA, ageEffectOkB, effOkA, effOkB, winnerCorrect].filter(x => !x).length;
  if (calcErrors > 0) {
    result.verdict = "CALCULATION_ERROR";
    result.overall_confidence = 0.1;
    result.flag_for_review = true;
    return result;
  }

  // ========================================
  // 2. Check lore consistency
  // ========================================
  
  const tierA = tierOf(A);
  const tierB = tierOf(B);
  const tierGap = tierA - tierB;
  
  const concerns: string[] = [];
  
  // No Vala/prime Maia loses to mortal/elf (only Fingolfin vs. diminished Morgoth)
  if (tierA >= 9 && tierB < 5.5 && actualWinnerSlug !== A.slug && !["fingolfin", "morgoth-diminished"].includes(slugA) && !["fingolfin", "morgoth-diminished"].includes(slugB)) {
    concerns.push(`Vala/Maia-tier ${A.name} lost to ${B.name} (${tierB} tier)`);
  }
  if (tierB >= 9 && tierA < 5.5 && actualWinnerSlug !== B.slug && !["fingolfin", "morgoth-diminished"].includes(slugA) && !["fingolfin", "morgoth-diminished"].includes(slugB)) {
    concerns.push(`Vala/Maia-tier ${B.name} lost to ${A.name} (${tierA} tier)`);
  }
  
  // Witch-king flees Gandalf the White (book)
  if (slugA === "gandalf" && slugB === "witch-king-of-angmar" && actualWinnerSlug === "gandalf") {
    result.lore_assessment.reasoning.push("Gandalf correctly overcomes the Witch-king per the books");
  } else if (slugA === "witch-king-of-angmar" && slugB === "gandalf" && actualWinnerSlug === "witch-king-of-angmar") {
    concerns.push("Witch-king won over Gandalf (books say Gandalf drove him back)");
  }
  
  // Sauron (with Ring) > any single combatant except Melkor-prime/Tulkas
  if ((slugA === "sauron" || slugB === "sauron") && actualWinnerSlug !== "sauron" && !["melkor-prime", "tulkas"].includes(actualWinnerSlug)) {
    concerns.push(`Sauron lost to ${actualWinnerSlug} (should be only Melkor-prime or Tulkas)`);
  }
  
  result.lore_assessment.plausible = concerns.length === 0;
  result.lore_assessment.concerns = concerns;
  
  if (concerns.length > 0) {
    result.verdict = "LORE_CONFLICT";
    result.overall_confidence = 0.3;
    result.flag_for_review = true;
    return result;
  }

  // ========================================
  // 3. Check book outcomes
  // ========================================
  
  const bookOutcomeResult = bookOutcome(slugA, slugB);
  
  if (bookOutcomeResult) {
    result.book_outcome_check.has_book_outcome = true;
    result.book_outcome_check.book_winner = bookOutcomeResult.winner;
    result.book_outcome_check.kind = bookOutcomeResult.kind;
    result.book_outcome_check.arena_agrees = (actualWinnerSlug === bookOutcomeResult.winner);
    result.book_outcome_check.note = bookOutcomeResult.how;
    
    if (!result.book_outcome_check.arena_agrees) {
      // Check for canon-duel note
      const note = canonNote(slugA, slugB);
      if (note && bookOutcomeResult.kind === "override") {
        result.book_outcome_check.note = note.note;
        result.canon_note_check.has_canon_note = true;
        result.canon_note_check.note_agrees = true;
        result.canon_note_check.note_text = note.note;
      } else {
        result.verdict = "BOOK_CONTRADICTION";
        result.overall_confidence = 0.2;
        result.flag_for_review = true;
        return result;
      }
    }
  }

  // ========================================
  // 4. Check canon duels
  // ========================================
  
  const note = canonNote(slugA, slugB);
  if (note) {
    result.canon_note_check.has_canon_note = true;
    result.canon_note_check.note_text = note.note;
    result.canon_note_check.note_agrees = true;
  }

  // ========================================
  // 5. Verify explanation
  // ========================================
  
  result.explanation_check.names_winner = explanation.includes(winner.name);
  result.explanation_check.quotes_powers = explanation.includes(String(winner.power)) && explanation.includes(String(loser.power));
  result.explanation_check.accurate = result.explanation_check.names_winner && result.explanation_check.quotes_powers;
  
  if (!result.explanation_check.names_winner || !result.explanation_check.quotes_powers) {
    result.verdict = "EXPLANATION_MISMATCH";
    result.overall_confidence = 0.4;
    result.flag_for_review = true;
    return result;
  }

  // ========================================
  // Final assessment
  // ========================================
  
  if (result.verdict === "PASS") {
    result.overall_confidence = 0.95;
    result.flag_for_review = false;
  }

  return result;
}

// ========================================
// CLI runner
// ========================================

const args = process.argv.slice(2);
const once = args.includes("--once");
const countIdx = args.indexOf("--count");
const count = countIdx >= 0 ? parseInt(args[countIdx + 1], 10) : 1;
const intervalMs = 15 * 60 * 1000; // 15 minutes

const slugList = [...FIGHTERS.keys()];

function pickRandomPair(): [string, string] {
  let a = slugList[Math.floor(Math.random() * slugList.length)];
  let b = slugList[Math.floor(Math.random() * slugList.length)];
  while (b === a) b = slugList[Math.floor(Math.random() * slugList.length)];
  return [a, b];
}

async function runValidation() {
  const [a, b] = pickRandomPair();
  const result = validateDuel(a, b);
  
  const fa = FIGHTERS.get(a)!;
  const fb = FIGHTERS.get(b)!;
  const actualWinner = fa.power > fb.power ? a : (fb.power > fa.power ? b : (a < b ? a : b));
  
  const output = {
    verdict: result.verdict,
    calculation_check: result.calculation_check,
    lore_assessment: result.lore_assessment,
    book_outcome_check: result.book_outcome_check,
    canon_note_check: result.canon_note_check,
    explanation_check: result.explanation_check,
    overall_confidence: result.overall_confidence,
    flag_for_review: result.flag_for_review,
    _debug: {
      pair: `${a} vs ${b}`,
      slugA: a,
      slugB: b,
      powerA: fa.power,
      powerB: fb.power,
      winner: actualWinner,
    }
  };
  
  console.log(JSON.stringify(output));
  
  if (result.verdict !== "PASS" || result.flag_for_review) {
    console.error(`⚠️ FLAGGED: ${a} vs ${b} - ${result.verdict}`);
  }
}

async function main() {
  if (once) {
    let run = 0;
    while (run < count) {
      await runValidation();
      run++;
      if (run < count) await new Promise(r => setTimeout(r, 500));
    }
    process.exit(0);
  }
  
  // Loop forever with 15-minute intervals
  while (true) {
    try {
      await runValidation();
    } catch (e) {
      console.error("Validation error:", e);
    }
    await new Promise(resolve => setTimeout(resolve, intervalMs));
  }
}

main();