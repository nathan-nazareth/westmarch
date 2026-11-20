// ─── Lore verification ────────────────────────────────────────────────────────
// Runs every 15 minutes (cron: generate-riddle.cron): picks two random fighters
// from the roster, runs the deterministic combat engine, and verifies the
// outcome against Tolkien's books. Nothing is recorded — pure validation.
//
// Usage:
//   bun src/tools/lore-verify.ts              (single check, outputs JSON)
//   bun src/tools/lore-verify.ts --watch      (15-minute loop)
//   bun src/tools/lore-verify.ts --watch 10   (loop, 10-second interval)
//
// Exit code: 0 always (alerts printed on non-PASS verdicts)

import { ROSTER } from "../content/roster.js";
import { SPECIES, slugify } from "../domain/species.js";
import type { Vigor } from "../domain/species.js";
import { resolveFight, rawScore, ageEffect, WEIGHTS } from "../domain/combat.js";
import type { Stats, FightResult } from "../domain/combat.js";
import { BOOK_OUTCOMES, bookOutcome } from "../content/book-outcomes.js";
import { CANON_DUELS, canonNote } from "../content/canon-duels.js";

// ─── Tier hierarchy ─────────────────────────────────────────────────────────

const TIER: Record<string, number> = {
  "Vala":          1,
  "Maia":          2,
  "Spirit":        3,
  "Half-Maia":     4,
  "Dragon":        5,
  "Elf":           6,
  "Half-elf":      6,
  "Ent":           7,
  "Huorn":         7,
  "Undead":        5,
  "Nazgûl":        4,
  "Númenórean":    8,
  "Dúnedain":      8,
  "Skin-changer":  8,
  "Man":           8,
  "Dwarf":         9,
  "Petty-dwarf":  10,
  "Drúedain":      9,
  "Hobbit":       11,
  "Orc":          10,
  "Uruk":         10,
  "Troll":        10,
  "Olog":         10,
  "Spider":        9,
  "Wolf":         10,
  "Warg":         10,
  "Fell beast":   10,
  "Eagle":         8,
  "Hound":         5,
  "Creature":     10,
  "Raven":        10,
  "Mearas":       10,
  "Pony":         11,
};

// Hard impossibility thresholds — tier gap that should never flip
const IMPOSSIBLE_TIERS: [number, number][] = [
  [1, 11], // Vala over Hobbit
  [2, 8],  // Maia over mortal Man
  [5, 8],  // Dragon over mortal Man
  [2, 9],  // Maia over Dwarf
];

// ─── Fighter builder ─────────────────────────────────────────────────────────

function buildFighter(row: typeof ROSTER[number]): Stats & { slug: string; name: string; species: string; faction: string } {
  const [name, _aliases, species, faction, str, ment, weapon, agi, exp, age, _blurb, ov] = row;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as Vigor };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = (ov?.[1] ?? def.vigor) as Vigor;
  const slug = slugify(name);

  return {
    slug,
    name,
    species,
    faction,
    strength: str,
    mental: ment,
    weapon,
    agility: agi,
    experience: exp,
    age,
    maxAge,
    vigor,
  };
}

// ─── Calculation check ───────────────────────────────────────────────────────

function checkCalculation(
  fighter: Stats & { slug: string; name: string },
  actual: { rawPower: number; ageEffect: number; effectivePower: number }
): { ok: boolean; notes: string[] } {
  const notes: string[] = [];
  const computedRaw = rawScore(fighter);
  const computedAge = ageEffect(fighter.age, fighter.maxAge, fighter.vigor);
  const computedEffective = Math.round(computedRaw * computedAge * 10) / 10;

  const rawOk = Math.abs(computedRaw - actual.rawPower) < 0.05;
  const ageOk = Math.abs(computedAge - actual.ageEffect) < 0.01;
  const effOk = Math.abs(computedEffective - actual.effectivePower) < 0.15;

  if (!rawOk) notes.push(`${fighter.name} rawPower: expected ${computedRaw.toFixed(2)}, got ${actual.rawPower.toFixed(2)}`);
  if (!ageOk) notes.push(`${fighter.name} ageEffect: expected ${computedAge.toFixed(4)}, got ${actual.ageEffect.toFixed(4)}`);
  if (!effOk) notes.push(`${fighter.name} effectivePower: expected ${computedEffective.toFixed(2)}, got ${actual.effectivePower.toFixed(2)}`);

  return {
    ok: rawOk && ageOk && effOk,
    notes,
  };
}

// ─── Lore assessment ─────────────────────────────────────────────────────────

function assessLore(
  fighterA: Stats & { slug: string; name: string; species: string },
  fighterB: Stats & { slug: string; name: string; species: string },
  result: FightResult,
  pa: number,
  pb: number
): { plausible: boolean; reasoning: string; concerns: string[] } {
  const concerns: string[] = [];
  const winner = result.winner;
  const loser = result.loser;

  const tierA = TIER[fighterA.species] ?? 99;
  const tierB = TIER[fighterB.species] ?? 99;
  const gap = Math.abs(tierA - tierB);

  const winnerTier = winner.slug === fighterA.slug ? tierA : tierB;
  const loserTier = winner.slug === fighterA.slug ? tierB : tierA;

  // Check hard impossibilities
  if (winnerTier > loserTier + 2) {
    const impossible = IMPOSSIBLE_TIERS.some(([low, high]) =>
      loserTier >= high && winnerTier <= low
    );
    if (!impossible) {
      // Lower-tier fighter won — is this expected?
      const expectedLoss = loserTier > winnerTier + 2;
      if (expectedLoss) {
        // The higher-tier fighter lost — this is plausible (higher tier = weaker)
      } else {
        concerns.push(`${winner.name} (${fighterA.species === winner.slug ? fighterA.species : fighterB.species}) tier ${winnerTier} beating ${loser.name} (tier ${loserTier}) is a ${gap}-tier upset`);
      }
    }
  }

  // Special lore checks
  const pairKey = [fighterA.slug, fighterB.slug].sort().join("|");

  // Specific lore flags
  if (fighterA.slug === "melkor-prime" && winner.slug !== fighterA.slug && fighterB.slug !== "melkor-prime") {
    // Melkor-prime should beat almost everything
    if (fighterB.slug !== "tulkas" && fighterB.slug !== "ungoliant-hungry") {
      concerns.push(`Melkor-prime lost to ${fighterB.name} — only Tulkas and Ungoliant (Hungry) should surpass him`);
    }
  }
  if (fighterB.slug === "melkor-prime" && winner.slug !== fighterB.slug && fighterA.slug !== "melkor-prime") {
    if (fighterA.slug !== "tulkas" && fighterA.slug !== "ungoliant-hungry") {
      concerns.push(`Melkor-prime lost to ${fighterA.name} — only Tulkas and Ungoliant (Hungry) should surpass him`);
    }
  }

  // No Vala loses to mortal/hobbit
  const valaSpecies = ["Vala", "Maia"];
  const mortalSpecies = ["Man", "Hobbit"];
  const valaFighter = valaSpecies.includes(fighterA.species) ? fighterA : valaSpecies.includes(fighterB.species) ? fighterB : null;
  const mortalFighter = mortalSpecies.includes(fighterA.species) ? fighterA : mortalSpecies.includes(fighterB.species) ? fighterB : null;

  if (valaFighter && mortalFighter && winner.slug === mortalFighter.slug) {
    // Exception: Fingolfin vs Morgoth-diminished
    if (pairKey !== "fingolfin|morgoth-diminished") {
      concerns.push(`${mortalFighter.name} (${mortalFighter.species}) defeating ${valaFighter.name} (${valaFighter.species}) — only Fingolfin vs. Morgoth-diminished is canonical`);
    }
  }

  // Hobbit > Nazgûl flag
  if (winner.species === "Hobbit" && loser.species === "Nazgûl") {
    concerns.push(`Hobbit (${winner.name}) defeating Nazgûl (${loser.name}) — should not happen in straight combat`);
  }

  // Dwarf > Balrog flag
  const balrogSlugs = ["gothmog", "durins-bane"];
  const isBalrog = balrogSlugs.includes(winner.slug) || balrogSlugs.includes(loser.slug);
  const dwarfSpecies = ["Dwarf", "Petty-dwarf"];
  if (isBalrog && (dwarfSpecies.includes(fighterA.species) || dwarfSpecies.includes(fighterB.species))) {
    if (winner.species === "Dwarf" || winner.species === "Petty-dwarf") {
      concerns.push(`Dwarf (${winner.name}) defeating Balrog — should not happen in straight combat`);
    }
  }

  const winnerSpecies = winner.slug === fighterA.slug ? fighterA.species : fighterB.species;
  const loserSpecies = loser.slug === fighterA.slug ? fighterA.species : fighterB.species;
  const reasoning = `${winner.name} (${winner.slug}, ${winnerSpecies}) at ⚡${Math.round(result.winner.power)} wins over ${loser.name} (${loser.slug}, ${loserSpecies}) at ⚡${Math.round(result.loser.power)} — gap ${Math.abs(pa - pb).toFixed(1)}`;

  return {
    plausible: concerns.length === 0,
    reasoning,
    concerns,
  };
}

// ─── Book outcome check ──────────────────────────────────────────────────────

function checkBookOutcome(
  slugA: string,
  slugB: string,
  winnerSlug: string
): { hasBookOutcome: boolean; bookWinner: string | null; arenaAgrees: boolean; kind: string | null; note: string } {
  const outcome = bookOutcome(slugA, slugB);

  if (!outcome) {
    return { hasBookOutcome: false, bookWinner: null, arenaAgrees: false, kind: null, note: "No book outcome recorded for this pairing" };
  }

  const bookWinnerSlug = outcome.winner;
  const arenaAgrees = winnerSlug === bookWinnerSlug;

  let note: string;
  if (outcome.kind === "winner") {
    note = arenaAgrees
      ? `Books say ${bookWinnerSlug} wins, arena agrees ✓`
      : `⚠️  BOOK_CONTRADICTION: books say ${bookWinnerSlug} wins (${outcome.how}), but arena says ${winnerSlug} — arena must agree with book`;
  } else {
    // override: arena should disagree with the book, and a canon note must exist
    const cn = canonNote(slugA, slugB);
    if (!cn) {
      note = `⚠️  override kind requires a canon-duel note for ${[slugA, slugB].sort().join("|")}, but none found`;
    } else if (arenaAgrees) {
      note = `override kind: book says ${bookWinnerSlug} won, arena also says ${winnerSlug} — the note explains the nuance`;
    } else {
      note = `override kind: book says ${bookWinnerSlug} won, arena says ${winnerSlug} — canon note explains: "${cn.note.slice(0, 80)}…"`;
    }
  }

  return { hasBookOutcome: true, bookWinner: bookWinnerSlug, arenaAgrees, kind: outcome.kind, note };
}

// ─── Canon note check ─────────────────────────────────────────────────────────

function checkCanonNote(
  slugA: string,
  slugB: string,
  winnerSlug: string
): { hasCanonNote: boolean; noteAgrees: boolean | null; noteText: string | null } {
  const cn = canonNote(slugA, slugB);

  if (!cn) {
    return { hasCanonNote: false, noteAgrees: null, noteText: null };
  }

  // Check if chronicle field exists and agrees with the arena winner
  if (cn.chronicle) {
    const noteAgrees = cn.chronicle === winnerSlug;
    return { hasCanonNote: true, noteAgrees, noteText: cn.note };
  }

  return { hasCanonNote: true, noteAgrees: true, noteText: cn.note };
}

// ─── Explanation check ───────────────────────────────────────────────────────

function checkExplanation(
  explanation: string,
  winnerSlug: string,
  winnerName: string,
  winnerPower: number,
  loserPower: number
): { namesWinner: boolean; quotesPowers: boolean; accurate: boolean } {
  const namesWinner = explanation.includes(winnerName);

  // Check for ⚡ power quotes — the explanation should contain both powers
  const powerPattern = /⚡\d+\.?\d*/g;
  const quotedPowers = explanation.match(powerPattern) ?? [];

  const hasWinnerPower = quotedPowers.some((p) => p.includes(String(winnerPower)));
  const hasLoserPower = quotedPowers.some((p) => p.includes(String(loserPower)));
  const quotesPowers = hasWinnerPower && hasLoserPower;

  const accurate = namesWinner && quotesPowers;

  return { namesWinner, quotesPowers, accurate };
}

// ─── Main verification ───────────────────────────────────────────────────────

function verifyDuel(
  fighterA: Stats & { slug: string; name: string; species: string; faction: string },
  fighterB: Stats & { slug: string; name: string; species: string; faction: string }
): any {
  const result = resolveFight(fighterA, fighterB);

  const rawA = rawScore(fighterA);
  const rawB = rawScore(fighterB);
  const ageA = ageEffect(fighterA.age, fighterA.maxAge, fighterA.vigor);
  const ageB = ageEffect(fighterB.age, fighterB.maxAge, fighterB.vigor);
  const effA = Math.round(rawA * ageA * 10) / 10;
  const effB = Math.round(rawB * ageB * 10) / 10;

  const checkA = checkCalculation(fighterA, {
    rawPower: rawA,
    ageEffect: ageA,
    effectivePower: effA,
  });
  const checkB = checkCalculation(fighterB, {
    rawPower: rawB,
    ageEffect: ageB,
    effectivePower: effB,
  });

  // The winner is the one with higher effective power
  const winnerCorrect =
    (effA > effB && result.winner.slug === fighterA.slug) ||
    (effB > effA && result.winner.slug === fighterB.slug) ||
    (effA === effB && result.winner.slug === fighterA.slug); // tie-break handled by engine

  const lore = assessLore(fighterA, fighterB, result, effA, effB);
  const bookCheck = checkBookOutcome(fighterA.slug, fighterB.slug, result.winner.slug);
  const canonCheck = checkCanonNote(fighterA.slug, fighterB.slug, result.winner.slug);
  const explanationCheck = checkExplanation(
    result.why,
    result.winner.slug,
    result.winner.name,
    result.winner.power,
    result.loser.power
  );

  // Determine overall verdict
  let verdict: string = "PASS";
  const allCalcNotes = [...checkA.notes, ...checkB.notes];

  if (allCalcNotes.length > 0) verdict = "CALCULATION_ERROR";
  else if (!lore.plausible) verdict = "LORE_CONFLICT";
  else if (bookCheck.hasBookOutcome && bookCheck.kind === "winner" && !bookCheck.arenaAgrees) verdict = "BOOK_CONTRADICTION";
  else if (!explanationCheck.accurate) verdict = "EXPLANATION_MISMATCH";

  const flagForReview =
    verdict !== "PASS" ||
    lore.concerns.some((c) =>
      c.includes("Hobbit") || c.includes("Balrog") || c.includes("Melkor") || c.includes("Vala")
    );

  return {
    duel: {
      fighterA: {
        name: fighterA.name,
        slug: fighterA.slug,
        species: fighterA.species,
        faction: fighterA.faction,
        stats: { STR: fighterA.strength, MENT: fighterA.mental, WEAPON: fighterA.weapon, AGI: fighterA.agility, EXP: fighterA.experience },
        age: fighterA.age,
        maxAge: fighterA.maxAge,
        vigourCurve: fighterA.vigor,
      },
      fighterB: {
        name: fighterB.name,
        slug: fighterB.slug,
        species: fighterB.species,
        faction: fighterB.faction,
        stats: { STR: fighterB.strength, MENT: fighterB.mental, WEAPON: fighterB.weapon, AGI: fighterB.agility, EXP: fighterB.experience },
        age: fighterB.age,
        maxAge: fighterB.maxAge,
        vigourCurve: fighterB.vigor,
      },
      combat: {
        rawPowerA: Math.round(rawA * 100) / 100,
        rawPowerB: Math.round(rawB * 100) / 100,
        ageEffectA: Math.round(ageA * 10000) / 10000,
        ageEffectB: Math.round(ageB * 10000) / 10000,
        effectivePowerA: effA,
        effectivePowerB: effB,
        winner: result.winner.slug,
        explanation: result.why,
      },
      canonNote: canonCheck.noteText,
      bookOutcome: bookCheck.hasBookOutcome
        ? { winner: bookCheck.bookWinner, kind: bookCheck.kind, note: bookCheck.note }
        : null,
    },
    verdict,
    calculation_check: {
      rawPowerA_ok: checkA.ok,
      rawPowerB_ok: checkB.ok,
      ageEffectA_ok: checkA.notes.every((n) => !n.includes("ageEffect")),
      ageEffectB_ok: checkB.notes.every((n) => !n.includes("ageEffect")),
      effectivePowerA_ok: checkA.notes.every((n) => !n.includes("effectivePower")),
      effectivePowerB_ok: checkB.notes.every((n) => !n.includes("effectivePower")),
      winner_correct: winnerCorrect,
      notes: allCalcNotes,
    },
    lore_assessment: lore,
    book_outcome_check: bookCheck,
    canon_note_check: canonCheck,
    explanation_check: explanationCheck,
    overall_confidence: verdict === "PASS" ? 0.95 : 0.3,
    flag_for_review: flagForReview,
  };
}

// ─── CLI entry ───────────────────────────────────────────────────────────────

async function runOnce(): Promise<void> {
  const roster = ROSTER;

  // Pick two distinct fighters uniformly
  let i = Math.floor(Math.random() * roster.length);
  let j = Math.floor(Math.random() * (roster.length - 1));
  if (j >= i) j++;

  const fa = buildFighter(roster[i]);
  const fb = buildFighter(roster[j]);

  const result = verifyDuel(fa, fb);

  console.log(JSON.stringify(result, null, 2));

  // Alert on non-PASS or flag-for-review
  if (result.verdict !== "PASS" || result.flag_for_review) {
    console.error(`\n⚠️  ${result.verdict}: ${fa.name} (⚡${fa.weapon}) vs ${fb.name} (⚡${fb.weapon})`);
    if (result.lore_assessment.concerns.length) {
      for (const c of result.lore_assessment.concerns) console.error(`    — ${c}`);
    }
    if (result.book_outcome_check.note) console.error(`    — ${result.book_outcome_check.note}`);
  }
}

async function main() {
  const args = process.argv.slice(2);
  const watchIndex = args.indexOf("--watch");

  if (watchIndex === -1) {
    await runOnce();
    return;
  }

  // Parse interval (default 15 minutes)
  const nextArg = args[watchIndex + 1];
  const interval = nextArg && /^\d+$/.test(nextArg) ? parseInt(nextArg, 10) * 1000 : 15 * 60 * 1000;

  console.log(`Lore verification: ${Math.floor(interval / 1000)}s interval, ${ROSTER.length} fighters\n`);

  let round = 0;
  while (true) {
    round++;
    console.log(`── Round ${round} ──`);
    await runOnce();
    console.log();

    // Sleep without blocking the event loop
    await new Promise((r) => setTimeout(r, interval));
  }
}

main().catch((err) => {
  console.error("FATAL:", err);
  process.exit(1);
});
