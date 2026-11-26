// ─── Balance soak harness ────────────────────────────────────────────────────
// Randomly matches fighters in duels and checks each outcome against "who
// should win" — a canon lore-tier hierarchy. Any duel where a fighter two or
// more tiers below beats a higher-tier fighter is an upset and must be fixed
// in the roster. The 55-check lore suite (`bun run lore`) remains the primary
// hard gate; this harness extends that canon to the whole roster.
//
// Run: `bun run balance [rounds] [duelsPerRound]`
import { Database } from "bun:sqlite";
import { join } from "node:path";

const db = new Database(join(import.meta.dir, "..", "..", "db", "duels.db"), { readonly: true });
// The arena server writes fight rows continuously; a read-only handle would
// otherwise fail with SQLITE_BUSY the moment it wanted the lock. Wait it out.
db.exec("PRAGMA busy_timeout = 30000;");

interface Fighter { slug: string; name: string; species: string; power: number }

const FIGHTERS = db
  .query("SELECT slug, name, species, power FROM characters")
  .all() as Fighter[];
const BY_SLUG = new Map(FIGHTERS.map((f) => [f.slug, f]));

// ── Lore tiers: "who should win" ───────────────────────────────────────────
// A fighter two or more tiers above another should win the duel. Within
// 1.5 tiers the duel is "too close to call" — either may win.
const SPECIES_TIER: Record<string, number> = {
  Vala: 9, Maia: 7.5, Spirit: 7, "Half-Maia": 7, Dragon: 7.5, Ent: 6.5,
  Hound: 6.5, Elf: 5.5, "Half-elf": 5.5, Man: 5, Dúnedan: 5.5,
  Númenórean: 5.5, "Skin-changer": 6, Nazgûl: 6, Undead: 5, Dwarf: 5,
  Orc: 4.5, Uruk: 5, Troll: 4.5, Olog: 5, Wolf: 5.5, Warg: 4.5,
  Spider: 5.5, Eagle: 5.5, Huorn: 5.5, Creature: 5.5, "Fell beast": 5,
  Hobbit: 4.25, "Petty-dwarf": 4.5, Drúedain: 5, Mearas: 4.25, Raven: 4.25, Pony: 2,
};

// Per-fighter overrides: legends raised, non-warriors lowered.
const TIER_OVERRIDES: Record<string, number> = {
  // Great powers of Arda
  sauron: 8.5, eonwe: 8.5, gandalf: 8.5, gothmog: 8.5, "durins-bane": 8.5,
  melian: 7.5, ancalagon: 8.5,
  // The two forms of the First Dark Lord
  "melkor-prime": 10, "morgoth-diminished": 8.5,
  // The two forms of Ungoliant
  "ungoliant-hungry": 8.5, "ungoliant-unlight": 8,
  // Gentle Valar: powers of Arda, but not duelists — may lose to champion arms
  nienna: 8.5, vaire: 8.5, este: 8.5, vana: 8.5, nessa: 8.5, irmo: 8.5,
  yavanna: 8.5,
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
  // Sons of Fëanor & elder kings
  celegorm: 6.5, maglor: 6.5, caranthir: 6.5, curufin: 6.5, turgon: 6.5,
  finwe: 6.5, celeborn: 6.5, "durin-the-deathless": 6,
  // Dior Eluchíl, Thingol's heir: slew Celegorm, Curufin and Caranthir
  // in the Thousand Caves (Silmarillion Ch. 22) — a king and a warrior of
  // the first rank, though no match for the Valar or for Fëanor himself.
  "dior-eluchil": 7,
  isildur: 6, anarion: 6, boromir: 6, faramir: 6, eomer: 6, gimli: 6,
  "bard-the-bowman": 6, "denethor-ii": 6, imrahil: 6, "ar-pharazon": 6,
  "tar-minastir": 6,
  azog: 5.5, "mouth-of-sauron": 5.5, eowyn: 5.5,
  // Lesser Ents and the long-worm (died to a Man's blade)
  quickbeam: 5.75, leaflock: 5.75, skinbark: 5.75, scatha: 6.75,
  // Non-warriors (gentle or gentle-ish spirits, messengers, healers)
  goldberry: 4.25, thuringwethil: 5.5, uinen: 5.5, salmar: 5.5, ilmare: 6,
  // Hobbit exceptions: those who actually fought
  "samwise-gamgee": 4.75, "bandobras-took": 4.75, "bilbo-baggins": 4.75,
  gollum: 4.75,
};

function tierOf(f: Fighter): number | null {
  // Relics are heirlooms, not combatants. They carry a page in the Red Book
  // and no place in the arena, so no tier is expected of them.
  if (f.species === "Relic") return null;
  return TIER_OVERRIDES[f.slug] ?? SPECIES_TIER[f.species] ?? 5;
}

const GAP = 1.5; // tier separation required for an enforced expectation

/** Expected winner of a duel, or null if too close to call. */
function shouldWin(a: Fighter, b: Fighter): Fighter | null {
  const ta = tierOf(a), tb = tierOf(b);
  if (ta === null || tb === null) return null;
  if (ta - tb >= GAP) return a;
  if (tb - ta >= GAP) return b;
  return null;
}

/** Deterministic duel (the combat model: higher power always wins).
 * Mirrors resolveFight's tie-breaks: equal display power defers to the
 * higher raw talent — approximated deterministically by slug so both
 * argument orders agree. */
function resolveDuel(a: Fighter, b: Fighter): Fighter {
  if (a.power !== b.power) return a.power > b.power ? a : b;
  return a.slug < b.slug ? a : b;
}

// ── Full pairwise audit: every enforced pair across the roster ─────────────
function audit(): { a: Fighter; b: Fighter; expected: Fighter; actual: Fighter; delta: number }[] {
  const upsets = [];
  for (let i = 0; i < FIGHTERS.length; i++) {
    for (let j = i + 1; j < FIGHTERS.length; j++) {
      const a = FIGHTERS[i], b = FIGHTERS[j];
      const expected = shouldWin(a, b);
      if (!expected) continue;
      const actual = resolveDuel(a, b);
      if (actual.slug !== expected.slug) {
        upsets.push({
          a: expected, b: actual,
          expected, actual,
          delta: +(actual.power - expected.power).toFixed(1),
        });
      }
    }
  }
  return upsets;
}

// ── Random duel sampling ────────────────────────────────────────────────────
const rounds = Number(process.argv[2] ?? 1);
const duelsPerRound = Number(process.argv[3] ?? 500);
let seed = Number(process.env.BALANCE_SEED ?? Date.now() % 2147483647);
function rand(): number { // LCG for reproducible sampling
  seed = (seed * 48271) % 2147483647;
  return seed / 2147483647;
}

console.log("── Balance soak: random duels vs lore expectation ──\n");

// Relics are heirlooms, not combatants: they never appear in a sampled duel.
const COMBATANTS = FIGHTERS.filter((f) => f.species !== "Relic");

let totalDuels = 0, totalUpsets = 0;
for (let round = 1; round <= rounds; round++) {
  let upsets = 0;
  const samples: string[] = [];
  for (let d = 0; d < duelsPerRound; d++) {
    const a = COMBATANTS[Math.floor(rand() * COMBATANTS.length)];
    let b = COMBATANTS[Math.floor(rand() * COMBATANTS.length)];
    if (b.slug === a.slug) continue;
    totalDuels++;
    const winner = resolveDuel(a, b);
    const expected = shouldWin(a, b);
    const bad = expected && expected.slug !== winner.slug;
    if (bad) { upsets++; totalUpsets++; }
    if (samples.length < 6 && (bad || d % Math.floor(duelsPerRound / 6 || 1) === 0)) {
      const loser = winner.slug === a.slug ? b : a;
      samples.push(
        `  ${winner.name} (⚡${winner.power}) def. ${loser.name} (⚡${loser.power})` +
        (bad ? `  ✗ UPSET — lore says ${expected!.name}` : expected ? "  ✓ as expected" : "  ~ toss-up")
      );
    }
  }
  console.log(`Round ${round}/${rounds}: ${duelsPerRound} duels, ${upsets} upsets`);
  for (const s of samples) console.log(s);
}
console.log(`\nSampled ${totalDuels} random duels — ${totalUpsets} upsets.\n`);

// ── Full audit ──────────────────────────────────────────────────────────────
const upsets = audit();

// Bounds report: for each fighter, the power window canon allows.
//   must beat every fighter with tier >= own + GAP  → power > mustBeatMax
//   must lose to every fighter with tier >= own + GAP → power < mustLoseMin
const bounds = new Map<string, { f: Fighter; beatMax: number; loseMin: number }>();
for (const f of COMBATANTS) bounds.set(f.slug, { f, beatMax: -Infinity, loseMin: Infinity });
for (let i = 0; i < COMBATANTS.length; i++) {
  for (let j = i + 1; j < COMBATANTS.length; j++) {
    const a = COMBATANTS[i], b = COMBATANTS[j];
    const ta = tierOf(a), tb = tierOf(b);
    if (ta === null || tb === null) continue;
    if (ta - tb >= GAP) {
      const w = bounds.get(a.slug)!; w.beatMax = Math.max(w.beatMax, b.power);
    } else if (tb - ta >= GAP) {
      const w = bounds.get(b.slug)!; w.beatMax = Math.max(w.beatMax, a.power);
    }
  }
}

if (upsets.length === 0) {
  console.log("Full roster audit: every enforced duel matches lore. ✓");
  process.exit(0);
}
console.log(`Full roster audit: ${upsets.length} canon violations — by fighter:`);
const byFighter = new Map<string, { name: string; power: number; need: number; count: number }>();
for (const u of upsets) {
  const e = byFighter.get(u.expected.slug) ?? { name: u.expected.name, power: u.expected.power, need: -Infinity, count: 0 };
  e.need = Math.max(e.need, u.actual.power + 0.1);
  e.count++;
  byFighter.set(u.expected.slug, e);
}
for (const [slug, e] of [...byFighter.entries()].sort((x, y) => y[1].need - x[1].need)) {
  const win = bounds.get(slug)!;
  console.log(
    `  ${e.name} ⚡${e.power} → must be ⚡${e.need.toFixed(1)}+` +
    (win.loseMin < e.need ? ` (conflicts with cap ⚡${win.loseMin.toFixed(1)})` : ``) +
    `  [${e.count} duels]`
  );
}
process.exit(1);
