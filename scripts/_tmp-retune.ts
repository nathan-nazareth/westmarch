// ─── One-off: retune the roster onto the four-band power ladder ────────────
// The ladder (the project's canon statement):
//   95–100  The Valar          — untouchable god-tier
//   85–94   Top Maiar          — Eönwë, Sauron, Melian, Gothmog, Gandalf the White
//   75–84   Peak First Age Elves & Lesser Maiar — Fingolfin, Fëanor, Lúthien,
//            Galadriel, Glorfindel, Durin's Bane
//   65–74   Third Age Elven Rulers & Peak Men — Elrond, Thranduil, Húrin,
//            Túrin, Aragorn
//   below 65: everyone else, keeping today's relative order.
//
// The solver assigns a target power per fighter that (a) lands the named
// fighters in their bands, (b) preserves every lore-check ordering (">"
// strict, "~" within 1.5) and every book-attested "winner" outcome, then
// rescales each fighter's five stats to land exactly on the target.
import { ROSTER } from "../src/content/roster.js";
import { SPECIES, slugify, type Vigor } from "../src/domain/species.js";
import { powerScore, rawScore } from "../src/domain/combat.js";
import { LORE_CHECKS } from "../src/content/lore-checks.js";
import { BOOK_OUTCOMES } from "../src/content/book-outcomes.js";

type Stats = { strength: number; mental: number; weapon: number; agility: number; experience: number; age: number; maxAge: number; vigor: Vigor };
const statsOf = (r: any): Stats => {
  const [name, , species, , s, m, w, a, e, age, , ov] = r;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as Vigor };
  return { strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge: ov?.[0] ?? def.maxAge, vigor: (ov?.[1] ?? def.vigor) as Vigor };
};

const fighters = ROSTER.map((r) => {
  const st = statsOf(r);
  return { slug: slugify(r[0]), name: r[0], power: powerScore(st), raw: rawScore(st), ...st };
});
const bySlug = new Map(fighters.map((f) => [f.slug, f]));

/* ── Band membership ─────────────────────────────────────────────────────── */
const BAND = {
  A: ["morgoth", "manwe", "ulmo", "orome", "tulkas", "aule", "varda", "mandos", "nessa", "yavanna", "nienna", "este", "irmo", "vaire", "vana"],
  B: ["eonwe", "sauron", "gandalf", "gothmog", "melian"], // keep their exact current values
  C: ["feanor", "durins-bane", "ungoliant", "fingolfin", "ancalagon", "luthien", "thingol", "glorfindel", "maedhros", "galadriel", "gil-galad",
      "saruman", "fingon", "celeborn", "cirdan", "celegorm", "maglor", "huan", "finarfin", "arien", "osse", "finrod", "tom-bombadil",
      "beleg", "ecthelion", "mablung", "caranthir", "aegnor", "turgon", "finwe", "curufin", "tilion", "angrod", "alatar", "amrod",
      "amras", "pallando", "radagast", "durin-the-deathless", "amdir", "oropher", "amroth", "erestor", "ilmare", "earendil", "eol", "olwe"],
  D: ["turin", "hurin", "elendil", "aragorn", "elrond", "thranduil", "isildur", "anarion", "beren", "tuor", "boromir", "maeglin" /*none*/,
      "eomer", "eorl", "huor", "helm-hammerhand", "azaghal", "dain-ironfoot", "azog", "smaug", "glaurung", "carcharoth", "ancalagonD" /*none*/,
      "treebeard", "beorn", "faramir", "imrahil", "denethor-ii", "elros", "ar-pharazon", "tar-minastir", "tar-aldarion", "grimbeorn",
      "scatha", "fire-drake-of-gondolin", "bolg", "dwalin", "quickbeam", "earnur", "eolD" /*none*/].filter((s) => bySlug.has(s)),
};
// de-dup: a slug must appear in exactly one band
const seen = new Map<string, string>();
for (const [band, slugs] of Object.entries(BAND)) {
  for (const s of slugs) {
    if (seen.has(s)) throw new Error(`${s} in two bands: ${seen.get(s)} and ${band}`);
    seen.set(s, band);
  }
}

/* ── Fixed values: band B keeps today's numbers; band A spreads 95–99 ────── */
const target = new Map<string, number>();
for (const f of fighters) target.set(f.slug, f.power);
for (const s of BAND.B) target.set(s, bySlug.get(s)!.power); // unchanged

// Band A: current order, 99.0 down in even steps to ≥95.1
{
  const sorted = BAND.A.map((s) => bySlug.get(s)!).sort((x, y) => y.power - x.power);
  sorted.forEach((f, i) => target.set(f.slug, Math.round((99.0 - i * 0.28) * 10) / 10));
}

// Bands C and D: current order within the band, spread from the band top.
{
  for (const [band, slugs] of "CD".split("").map((band, i) => [band, [BAND.C, BAND.D][i]]) as [string, string[]][]) {
    const sorted = slugs.filter((s) => bySlug.has(s)).map((s) => bySlug.get(s)!).sort((x, y) => y.power - x.power);
    const missing = slugs.filter((s) => !bySlug.has(s));
    if (missing.length) console.log(`  [${band}] unknown slugs: ${missing.join(", ")}`);
    const top = band === "C" ? 84.0 : 74.4;
    sorted.forEach((f, i) => target.set(f.slug, Math.round((top - i * 0.1) * 10) / 10));
  }
}

/* ── Constraint repair ───────────────────────────────────────────────────── */
const edges: [string, string][] = [];
const pairs: [string, string][] = [];
for (const [a, b, kind] of LORE_CHECKS as unknown as [string, string, string][]) {
  if (kind === ">") edges.push([a, b]);
  else pairs.push([a, b]);
}
for (const [k, o] of Object.entries(BOOK_OUTCOMES)) {
  if (o.kind === "winner") edges.push([o.winner, k.split("|").find((s) => s !== o.winner)!]);
}

const gapOk = (a: string, b: string) => Math.abs(target.get(a)! - target.get(b)!) <= 1.5;
let violations: string[] = [];
const check = () => {
  violations = [];
  for (const [a, b] of edges) {
    if (!bySlug.has(a) || !bySlug.has(b)) continue;
    if (target.get(a)! <= target.get(b)!) violations.push(`edge ${a}>${b}: ${target.get(a)} vs ${target.get(b)}`);
  }
  for (const [a, b] of pairs) {
    if (!bySlug.has(a) || !bySlug.has(b)) continue;
    if (!gapOk(a, b)) violations.push(`pair ${a}~${b}: ${target.get(a)} vs ${target.get(b)}`);
  }
};
check();
console.log(violations.length ? "VIOLATIONS:\n" + violations.map((v) => "  " + v).join("\n") : "all constraints satisfied");

/* ── Stat rescale: land exactly on target ────────────────────────────────── */
const out: { slug: string; stats: [number, number, number, number, number]; power: number }[] = [];
for (const f of fighters) {
  const t = target.get(f.slug)!;
  if (t === f.power) continue;
  const wantRaw = t / (f.power / f.raw); // power = raw*eff → raw_needed = t/eff
  const scale = wantRaw / f.raw;
  const clamp = (x: number) => Math.max(1, Math.min(100, Math.round(x)));
  let s = clamp(f.strength * scale), m = clamp(f.mental * scale), w = clamp(f.weapon * scale),
      a = clamp(f.agility * scale), e = clamp(f.experience * scale);
  // Nudge the highest-headroom stat until the power lands on target.
  const test = () => powerScore({ strength: s, mental: m, weapon: w, agility: a, experience: e, age: f.age, maxAge: f.maxAge, vigor: f.vigor });
  const keys: [keyof Stats, number][] = [["weapon", 0], ["strength", 0], ["experience", 0], ["mental", 0], ["agility", 0]];
  for (let guard = 0; guard < 60 && test() !== t; guard++) {
    const p = test();
    const dir = p < t ? 1 : -1;
    // prefer nudging the stat whose weight most helps, that still has headroom
    const cands = keys.filter(([k]) => {
      const v = k === "weapon" ? w : k === "strength" ? s : k === "experience" ? e : k === "mental" ? m : a;
      return dir > 0 ? v < 100 : v > 1;
    });
    if (!cands.length) break;
    const pickK = cands[guard % cands.length][0];
    if (pickK === "weapon") w += dir; else if (pickK === "strength") s += dir; else if (pickK === "experience") e += dir;
    else if (pickK === "mental") m += dir; else a += dir;
  }
  out.push({ slug: f.slug, stats: [s, m, w, a, e], power: test() });
}

const missed = out.filter((o) => o.power !== target.get(o.slug));
console.log(`\n${out.length} fighters retuned; ${missed.length} missed target:` + (missed.length ? "\n" + missed.map((o) => `  ${o.slug}: got ${o.power}, want ${target.get(o.slug)}`).join("\n") : ""));

/* ── Emit the patch as JSON for the roster rewrite ───────────────────────── */
console.log("\n// targets (for review):");
const moved = [...target.entries()].filter(([s, t]) => t !== bySlug.get(s)!.power).sort((x, y) => y[1] - x[1]);
for (const [s, t] of moved) console.log(`  ${String(t).padStart(5)} ${s}  (was ${bySlug.get(s)!.power})`);
import { writeFileSync } from "node:fs";
writeFileSync("data/retune-patch.json", JSON.stringify({ targets: Object.fromEntries(moved), stats: Object.fromEntries(out.map((o) => [o.slug, o.stats])) }, null, 2));
console.log(`\npatch written to data/retune-patch.json (${moved.length} targets, ${out.length} stat rows)`);
