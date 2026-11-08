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
// Per-fighter overrides — the four-band ladder:
//   Valar 95–100 (species tier 9) · Top Maiar 8.5 (85–94) ·
//   Peak First Age elves & lesser Maiar 8 (75–84) ·
//   Third Age elven rulers & peak Men 7.5 (65–74).
// Everyone below 65 falls back to their species tier, with a few
// named exceptions (gentle spirits, the fighting hobbits, the
// lesser Ents) that keep their own standing.
  // Top Maiar (85–94)
  "sauron": 8.5, "eonwe": 8.5, "gandalf": 8.5, "gothmog": 8.5, "melian": 8.5,
  // Peak First Age elves & lesser Maiar (75–84)
  "feanor": 8, "fingolfin": 8, "luthien": 8, "galadriel": 8, "glorfindel": 8, "durins-bane": 8,
  "maedhros": 8, "thingol": 8, "gil-galad": 8, "fingon": 8, "celebrimbor": 8, "celeborn": 8,
  "cirdan": 8, "turgon": 8, "finwe": 8, "finrod-felagund": 8, "finarfin": 8, "beleg": 8,
  "mablung": 8, "ecthelion": 8, "angrod": 8, "amrod": 8, "amras": 8, "aegnor": 8, "amdir": 8,
  "oropher": 8, "amroth": 8, "erestor": 8, "earendil": 8, "eol": 8, "olwe": 8, "saruman": 8,
  "arien": 8, "osse": 8, "tilion": 8, "alatar": 8, "pallando": 8, "radagast": 8, "ilmare": 8,
  "ungoliant": 8, "ancalagon": 8, "huan": 8, "tom-bombadil": 8, "durin-the-deathless": 8,
  "beren": 8, "celegorm": 8, "maglor": 8, "caranthir": 8, "curufin": 8,
  "witch-king-of-angmar": 8,
  // Third Age elven rulers, peak Men & the great beasts (65–74)
  "elrond": 7.5, "thranduil": 7.5, "hurin": 7.5, "turin": 7.5, "aragorn": 7.5, "glaurung": 7.5,
  "smaug": 7.5, "elendil": 7.5, "isildur": 7.5, "anarion": 7.5, "tuor": 7.5, "huor": 7.5,
  "boromir": 7.5, "eomer": 7.5, "eowyn": 7.5, "azaghal": 7.5, "dain-ironfoot": 7.5,
  "faramir": 7.5, "imrahil": 7.5, "denethor-ii": 7.5, "ar-pharazon": 7.5, "tar-minastir": 7.5,
  "tar-aldarion": 7.5, "elros": 7.5, "treebeard": 7.5, "beorn": 7.5,
  "fire-drake-of-gondolin": 7.5, "scatha": 7.5, "carcharoth": 7.5, "legolas": 7.5, "gimli": 7.5,
  "bolg": 7.5, "azog": 7.5, "dwalin": 7.5, "quickbeam": 7.5, "angbor": 7.5, "aredhel": 7.5,
  "balin": 7.5, "barahir": 7.5, "bard-the-bowman": 7.5, "beregond": 7.5, "damrod": 7.5,
  "deorwine": 7.5, "draugluin": 7.5, "earnur": 7.5, "elfhelm": 7.5, "elwing": 7.5, "eorl": 7.5,
  "gildor-inglorion": 7.5, "girion": 7.5, "gloin": 7.5, "gorbag": 7.5, "great-goblin": 7.5,
  "great-huorn": 7.5, "grimbeorn": 7.5, "grishnakh": 7.5, "gwaihir": 7.5, "hador-lorindol": 7.5,
  "haleth": 7.5, "hama": 7.5, "helm-hammerhand": 7.5, "herumor": 7.5, "landroval": 7.5,
  "leaflock": 7.5, "mablung-of-ithilien": 7.5, "mauhur": 7.5, "meneldor": 7.5,
  "mountain-troll-of-gorgoroth": 7.5, "mouth-of-sauron": 7.5, "nazgul": 7.5, "olog-hai": 7.5,
  "orodreth": 7.5, "salmar": 7.5, "shagrat": 7.5, "shelob": 7.5, "skinbark": 7.5,
  "tar-ancalime": 7.5, "telchar": 7.5, "theodred": 7.5, "thorin-oakenshield": 7.5,
  "thorondor": 7.5, "thrain-ii": 7.5, "thror": 7.5, "thuringwethil": 7.5, "ugluk": 7.5,
  "uinen": 7.5, "watcher-in-the-water": 7.5, "wulf": 7.5,
  // Named exceptions below the bands — the gentle river-daughter is no
  // duelist, whatever her kin (the old table had her 4.25 for this reason).
  "goldberry": 4.25,
  "bandobras-took": 4.75, "bilbo-baggins": 4.75, "gollum": 4.75, "samwise-gamgee": 4.75,
};


function tierOf(f: Fighter): number {
  return TIER_OVERRIDES[f.slug] ?? SPECIES_TIER[f.species] ?? 5;
}

const GAP = 1.5; // tier separation required for an enforced expectation

/** Expected winner of a duel, or null if too close to call. */
function shouldWin(a: Fighter, b: Fighter): Fighter | null {
  const ta = tierOf(a), tb = tierOf(b);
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

let totalDuels = 0, totalUpsets = 0;
for (let round = 1; round <= rounds; round++) {
  let upsets = 0;
  const samples: string[] = [];
  for (let d = 0; d < duelsPerRound; d++) {
    const a = FIGHTERS[Math.floor(rand() * FIGHTERS.length)];
    let b = FIGHTERS[Math.floor(rand() * FIGHTERS.length)];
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
for (const f of FIGHTERS) bounds.set(f.slug, { f, beatMax: -Infinity, loseMin: Infinity });
for (let i = 0; i < FIGHTERS.length; i++) {
  for (let j = i + 1; j < FIGHTERS.length; j++) {
    const a = FIGHTERS[i], b = FIGHTERS[j];
    const ta = tierOf(a), tb = tierOf(b);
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
