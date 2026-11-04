// ─── Production parity: the deployed site vs. the repo ─────────────────────
// Compares the deployed /api/roster payload against the ROSTER array in
// src/content/roster.ts (recomputed with the same seed math), and the
// deployed place/article pages against the local DB and world.ts.
//
// Usage:  bun run scripts/production-parity.ts [baseUrl]
//
// The site's home is the Cloudflare Worker. The base URL is taken from, in
// order: the argument, WESTMATCH_PROD_BASE, the live host recorded in
// .westmarch-prod-host (first line), and only then the Vercel URL the repo
// retired in "Move the deployment from Vercel to Cloudflare Workers" — its
// API answers 500 on every route, so it is a last resort, not a default.
import { ROSTER } from "../src/content/roster.ts";
import { EXTRA_ALIASES } from "../src/content/aliases.ts";
import { PLACES, ARTICLES } from "../src/content/guide/world.ts";
import { SPECIES, slugify, type Vigor } from "../src/domain/species.ts";
import { powerScore } from "../src/domain/combat.ts";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { makeLinker } from "../src/domain/linker.ts";
import { PLACE_LINK_ALIASES } from "../src/content/guide/world.ts";

// Mirror the server's linker exactly: same entity set, same alias rule.
const _linkDb = new DatabaseSync("db/duels.db", { readOnly: true });
const _entities: { slug: string; kind: "character" | "place"; phrase: string }[] = [];
for (const c of _linkDb.prepare("SELECT slug, name, aliases FROM characters").all() as any[]) {
  _entities.push({ slug: c.slug, kind: "character", phrase: c.name });
  for (const a of (c.aliases || "").split(",")) {
    const t = a.trim();
    if (t.length >= 6) _entities.push({ slug: c.slug, kind: "character", phrase: t });
  }
}
for (const p of _linkDb.prepare("SELECT slug, name FROM places").all() as any[]) {
  _entities.push({ slug: p.slug, kind: "place", phrase: p.name });
  for (const t of (PLACE_LINK_ALIASES as any)[p.slug] || []) {
    _entities.push({ slug: p.slug, kind: "place", phrase: t });
  }
}
const linkify = makeLinker(_entities);

// The live host lives in .westmarch-prod-host (untracked, first line). It
// changes every time the temporary Cloudflare account is rotated, so read it
// at run time instead of hard-coding a hostname.
function readRecordedHost(): string | undefined {
  try {
    const line = readFileSync(".westmarch-prod-host", "utf8")
      .split("\n")
      .map((l) => l.trim())
      .find((l) => l && !l.startsWith("#"));
    return line ? `https://${line}` : undefined;
  } catch {
    return undefined;
  }
}

const BASE = (
  process.argv[2] ??
  process.env.WESTMATCH_PROD_BASE ??
  readRecordedHost() ??
  "https://westmarch.vercel.app"
).replace(/\/$/, "");
const out: string[] = [];
const log = (s = "") => { out.push(s); console.log(s); };

const mismatches: string[] = [];
const flag = (s: string) => { mismatches.push(s); log("  ✗ " + s); };

async function get(path: string): Promise<{ status: number; body: any; raw: string }> {
  const res = await fetch(`${BASE}${path}`, { headers: { "user-agent": "westmarch-parity/1.0" } });
  const raw = await res.text();
  let body: any = null;
  try { body = JSON.parse(raw); } catch { /* non-JSON */ }
  return { status: res.status, body, raw };
}

// ─── 1. Roster parity ───────────────────────────────────────────────────────
log("═══ 1. ROSTER ═══");
const rosterRes = await get("/api/roster");
log(`GET ${BASE}/api/roster → HTTP ${rosterRes.status}`);
if (rosterRes.status !== 200) {
  flag(`/api/roster returned HTTP ${rosterRes.status} — FAILURE`);
} else {
  const prod: any[] = rosterRes.body.characters ?? [];
  const prodBy = new Map(prod.map((c) => [c.slug, c]));
  log(`local ROSTER rows: ${ROSTER.length}   prod characters: ${prod.length}`);
  if (ROSTER.length !== prod.length)
    flag(`roster count differs: local ${ROSTER.length} vs prod ${prod.length}`);

  const localRows = ROSTER.map((r) => {
    const [name, aliases, species, faction, s, m, w, a, e, age, blurb, ov] = r;
    const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as Vigor };
    const maxAge = ov?.[0] ?? def.maxAge;
    const vigor = (ov?.[1] ?? def.vigor) as Vigor;
    const power = powerScore({ strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor });
    const slug = slugify(name);
    const all = [aliases, EXTRA_ALIASES[slug] ?? ""].filter(Boolean).join(",");
    const seen = new Set<string>();
    const aliasList = all.split(",").map((t) => t.trim()).filter((t) => {
      const k = t.toLowerCase();
      if (seen.has(k) || !t) return false;
      seen.add(k); return true;
    });
    return {
      slug, name, species, faction, age, maxAge, vigor, power, blurb, aliasList,
      strength: s, mental: m, weapon: w, agility: a, experience: e,
    };
  });
  const localBy = new Map(localRows.map((r) => [r.slug, r]));

  const missing = localRows.filter((r) => !prodBy.has(r.slug)).map((r) => r.slug);
  const extra = prod.filter((c) => !localBy.has(c.slug)).map((c) => c.slug);
  if (missing.length) flag(`${missing.length} fighter(s) missing from prod: ${missing.slice(0, 20).join(", ")}`);
  if (extra.length) flag(`${extra.length} fighter(s) on prod but not in roster.ts: ${extra.slice(0, 20).join(", ")}`);

  // Field-level drift on the fighters present in both.
  const statDrift: string[] = [];
  const aliasDrift: string[] = [];
  const textDrift: string[] = [];
  for (const L of localRows) {
    const P: any = prodBy.get(L.slug);
    if (!P) continue;
    if (P.name !== L.name) textDrift.push(`${L.slug}: name ${JSON.stringify(L.name)} → ${JSON.stringify(P.name)}`);
    if (P.species !== L.species) textDrift.push(`${L.slug}: species ${L.species} → ${P.species}`);
    if (P.faction !== L.faction) textDrift.push(`${L.slug}: faction ${L.faction} → ${P.faction}`);
    if (Number(P.power) !== L.power) statDrift.push(`${L.slug} (${L.name}): power ${L.power} → ${P.power}`);
    for (const k of ["strength", "mental", "weapon", "agility", "experience", "age"] as const) {
      if (Number(P[k]) !== Number((L as any)[k]))
        statDrift.push(`${L.slug} (${L.name}): ${k} ${(L as any)[k]} → ${P[k]}`);
    }
    if (Number(P.maxAge) !== Number(L.maxAge)) statDrift.push(`${L.slug} (${L.name}): maxAge ${L.maxAge} → ${P.maxAge}`);
    if ((P.vigor ?? "") !== (L.vigor ?? "")) statDrift.push(`${L.slug} (${L.name}): vigor ${L.vigor} → ${P.vigor}`);
    if ((P.blurb ?? "") !== L.blurb) textDrift.push(`${L.slug}: blurb differs`);
    const prodAliases = String(P.aliases ?? "").split(",").map((t) => t.trim()).filter(Boolean);
    if (prodAliases.join("|") !== L.aliasList.join("|"))
      aliasDrift.push(`${L.slug} (${L.name}): local [${L.aliasList.join(", ")}] vs prod [${prodAliases.join(", ")}]`);
  }
  if (statDrift.length) { log(`  stat drift: ${statDrift.length}`); flag(`stat drift on ${statDrift.length} fighter(s):\n      ` + statDrift.slice(0, 25).join("\n      ")); }
  if (textDrift.length) { log(`  text drift: ${textDrift.length}`); flag(`text drift on ${textDrift.length} fighter(s):\n      ` + textDrift.slice(0, 25).join("\n      ")); }
  if (aliasDrift.length) { log(`  alias drift: ${aliasDrift.length}`); flag(`alias drift on ${aliasDrift.length} fighter(s):\n      ` + aliasDrift.slice(0, 25).join("\n      ")); }
  if (!missing.length && !extra.length && !statDrift.length && !textDrift.length && !aliasDrift.length)
    log("  ✓ every fighter matches on name/species/faction/stats/power/aliases/blurb");
  log(`  prod payload version tag: ${rosterRes.body.v}`);

  // 1b. prod roster vs the local characters table (the deploy's real source).
  const db1 = new DatabaseSync("db/duels.db", { readOnly: true });
  const dbChars: any[] = db1.prepare("SELECT slug, name, aliases, species, faction, strength, mental, weapon, agility, experience, age, max_age, vigor, power, blurb FROM characters").all();
  const prodBy2 = new Map(prod.map((c) => [c.slug, c]));
  const dbDrift: string[] = [];
  for (const D of dbChars) {
    const P: any = prodBy2.get(D.slug);
    if (!P) { dbDrift.push(`${D.slug}: in local db but not on prod`); continue; }
    for (const [dk, pk] of [["name","name"],["aliases","aliases"],["species","species"],["faction","faction"],["blurb","blurb"],["vigor","vigor"]] as const) {
      if ((D[dk] ?? "") !== (P[pk] ?? "")) dbDrift.push(`${D.slug}: ${dk} local ${JSON.stringify(D[dk])} vs prod ${JSON.stringify(P[pk])}`);
    }
    for (const k of ["strength","mental","weapon","agility","experience","age","max_age","power"] as const) {
      if (Number(D[k]) !== Number(P[k === "max_age" ? "maxAge" : k])) dbDrift.push(`${D.slug}: ${k} local ${D[k]} vs prod ${P[k === "max_age" ? "maxAge" : k]}`);
    }
  }
  for (const P of prod) if (!dbChars.some((d) => d.slug === P.slug)) dbDrift.push(`${P.slug}: on prod but not in local db`);
  if (dbDrift.length) {
    log(`  local-db drift: ${dbDrift.length}`);
    flag(`prod roster differs from local db/duels.db characters:\n      ` + dbDrift.join("\n      "));
  } else {
    log("  ✓ prod roster matches local db/duels.db characters row-for-row");
  }
  db1.close();
}

// ─── 2. Places parity (world.ts PLACES → prod /api/guide/index) ─────────────
log("\n═══ 2. PLACES ═══");
const indexRes = await get("/api/guide/index");
if (indexRes.status !== 200) {
  flag(`/api/guide/index returned HTTP ${indexRes.status}`);
} else {
  const prodPlaces: any[] = indexRes.body.places ?? [];
  const prodArticles: any[] = indexRes.body.articles ?? [];
  const localPlaceSlugs = PLACES.map((p) => p[0]);
  log(`local PLACES (world.ts): ${localPlaceSlugs.length}   prod places: ${prodPlaces.length}`);
  const prodPlaceSlugs = new Set(prodPlaces.map((p) => p.slug));
  const missP = localPlaceSlugs.filter((s) => !prodPlaceSlugs.has(s));
  const extraP = prodPlaces.filter((p) => !localPlaceSlugs.includes(p.slug)).map((p) => p.slug);
  if (missP.length) flag(`${missP.length} place(s) in world.ts missing from prod: ${missP.join(", ")}`);
  if (extraP.length) flag(`${extraP.length} place(s) on prod missing from world.ts: ${extraP.join(", ")}`);
  // name/type/region drift
  const localBySlug = new Map(PLACES.map((p) => [p[0], p]));
  const placeDrift: string[] = [];
  for (const P of prodPlaces) {
    const L: any = localBySlug.get(P.slug);
    if (!L) continue;
    if (L[1] !== P.name) placeDrift.push(`${P.slug}: name ${L[1]} → ${P.name}`);
  }
  if (placeDrift.length) flag(`place name drift: ${placeDrift.join("; ")}`);
  if (!missP.length && !extraP.length && !placeDrift.length)
    log("  ✓ every place slug and name matches");

  // ─── 3. Articles parity (local db articles table → prod) ──────────────────
  log("\n═══ 3. ARTICLES ═══");
  const db = new DatabaseSync("db/duels.db", { readOnly: true });
  const localArticles: any[] = db.prepare("SELECT slug, title, kicker, body FROM articles ORDER BY id").all();
  log(`local articles (db/duels.db): ${localArticles.length}   prod articles: ${prodArticles.length}`);
  const prodArtSlugs = new Set(prodArticles.map((a) => a.slug));
  const missA = localArticles.filter((a) => !prodArtSlugs.has(a.slug)).map((a) => a.slug);
  const extraA = prodArticles.filter((a) => !localArticles.some((l) => l.slug === a.slug)).map((a) => a.slug);
  if (missA.length) flag(`${missA.length} article(s) in local db missing from prod: ${missA.join(", ")}`);
  if (extraA.length) flag(`${extraA.length} article(s) on prod missing from local db: ${extraA.join(", ")}`);
  const artDrift: string[] = [];
  for (const L of localArticles) {
    const P: any = prodArticles.find((a) => a.slug === L.slug);
    if (!P) continue;
    if (P.title !== L.title) artDrift.push(`${L.slug}: title differs`);
    if ((P.kicker ?? "") !== (L.kicker ?? "")) artDrift.push(`${L.slug}: kicker differs`);
  }
  if (artDrift.length) flag(`article metadata drift: ${artDrift.join("; ")}`);
  if (!missA.length && !extraA.length && !artDrift.length) log("  ✓ every article slug/title/kicker matches");

  // Full body comparison for every article, via the article endpoint.
  const bodyDrift: string[] = [];
  for (const L of localArticles) {
    const r = await get(`/api/guide/article/${encodeURIComponent(L.slug)}`);
    if (r.status !== 200) { bodyDrift.push(`${L.slug}: HTTP ${r.status}`); continue; }
    // Mirror the server's renderer exactly: linkify(body) → paragraph split → <p>/<strong>/<br>.
    const localHtml = linkify(L.body)
      .split(new RegExp("\n\n+")).map((p: string) => `<p>${p.replace(new RegExp("\\*\\*(.+?)\\*\\*", "g"), "<strong>$1</strong>").replace(/\n/g, "<br>")}</p>`).join("");
    const prodHtml = r.body.html ?? "";
    if (localHtml !== prodHtml) {
      const firstDiff = [...localHtml].findIndex((ch, i) => ch !== prodHtml[i]);
      bodyDrift.push(`${L.slug}: body differs (local ${localHtml.length} chars vs prod ${prodHtml.length}; first diff @ ${firstDiff})\n        local: ...${localHtml.slice(Math.max(0, firstDiff - 60), firstDiff + 90)}\n        prod : ...${prodHtml.slice(Math.max(0, firstDiff - 60), firstDiff + 90)}`);
    }
  }
  if (bodyDrift.length) flag(`article body drift:\n      ` + bodyDrift.join("\n      "));
  else log(`  ✓ all ${localArticles.length} article bodies render identically to local db (after linkify)`);

  // ─── 4. One place page, in depth ──────────────────────────────────────────
  log("\n═══ 4. PLACE PAGE DRIFT ═══");
  const placeSlug = localPlaceSlugs.includes("gondor") ? "gondor" : localPlaceSlugs[0];
  const lp: any = db.prepare("SELECT slug, name, type, region, books, description, deep FROM places WHERE slug = ?").get(placeSlug);
  const pr = await get(`/api/guide/place/${placeSlug}`);
  log(`GET /api/guide/place/${placeSlug} → HTTP ${pr.status}`);
  if (pr.status !== 200) flag(`/api/guide/place/${placeSlug} returned HTTP ${pr.status}`);
  else {
    const d: string[] = [];
    if (pr.body.name !== lp.name) d.push(`name ${lp.name} → ${pr.body.name}`);
    if (pr.body.type !== lp.type) d.push(`type ${lp.type} → ${pr.body.type}`);
    if (pr.body.region !== lp.region) d.push(`region ${lp.region} → ${pr.body.region}`);
    if ((pr.body.description ?? "") !== (lp.description ?? "")) d.push("description differs");
    if ((pr.body.deep ?? "") !== (lp.deep ?? "")) d.push("deep text differs");
    if (d.length) flag(`place "${placeSlug}" drift: ${d.join("; ")}`);
    else log(`  ✓ "${placeSlug}" matches local db on name/type/region/description/deep (${(lp.description ?? "").length} + ${(lp.deep ?? "").length} chars)`);
    log(`  notables returned: ${(pr.body.notables ?? []).length}`);
  }

  // ─── 5. Deployed data vs db/duels.db ───────────────────────────────────
  // The Worker bundles db/duels.db into the script and serves it through the
  // API; there is no /api/db/duels.db endpoint. So check the tables through
  // the routes production actually answers: the roster, the guide index and
  // the dictionary. Each row in the local database must be reachable in the
  // deployed copy.
  log("\n═══ 5. DEPLOYED DATA vs db/duels.db ═══");
  {
    const rosterRows = db.prepare("SELECT slug, name, power FROM characters ORDER BY slug").all() as any[];
    const placesRows = db.prepare("SELECT slug, name, type, region, books, description, deep FROM places ORDER BY slug").all() as any[];
    const articlesRows = db.prepare("SELECT slug, title, kicker, body FROM articles ORDER BY slug").all() as any[];
    const dictRows = db.prepare("SELECT word, gloss, origin, books FROM dictionary ORDER BY word").all() as any[];

    const placeRes = await get("/api/guide/index");
    const dictRes = await get("/api/guide/dictionary");

    // Characters — the roster payload is the characters table, by slug.
    const prodChars = new Map<string, any>(((rosterRes.body?.characters ?? []) as any[]).map((c) => [c.slug, c]));
    const charDiff = rosterRows.filter((r) => {
      const p = prodChars.get(r.slug);
      return !p || p.name !== r.name || Number(p.power) !== Number(r.power);
    }).map((r) => r.slug);
    if (charDiff.length) flag(`${charDiff.length} character(s) differ between db/duels.db and the deployed roster: ${charDiff.slice(0, 20).join(", ")}`);
    else log(`  ✓ all ${rosterRows.length} character rows in db/duels.db match the deployed roster`);

    // Places — the guide index carries every place row.
    if (placeRes.status !== 200) {
      flag(`/api/guide/index returned HTTP ${placeRes.status}`);
    } else {
      const prodPlaces = new Map<string, any>(((placeRes.body?.places ?? []) as any[]).map((p) => [p.slug, p]));
      const placeDiff = placesRows.filter((r) => {
        const p = prodPlaces.get(r.slug);
        return !p || p.name !== r.name || p.type !== r.type || p.region !== r.region;
      }).map((r) => r.slug);
      if (placeDiff.length) flag(`${placeDiff.length} place(s) differ between db/duels.db and the deployed guide index: ${placeDiff.slice(0, 20).join(", ")}`);
      else log(`  ✓ all ${placesRows.length} place rows in db/duels.db match the deployed guide index`);
    }

    // Articles — the guide index carries the titles; the bodies are checked
    // in section 3 against the same table.
    const prodArticleSlugs = new Set(((placeRes.body?.articles ?? []) as any[]).map((a) => a.slug));
    const missingArticles = articlesRows.filter((a) => !prodArticleSlugs.has(a.slug)).map((a) => a.slug);
    if (missingArticles.length) flag(`${missingArticles.length} article(s) missing from the deployed guide index: ${missingArticles.join(", ")}`);
    else log(`  ✓ all ${articlesRows.length} article rows in db/duels.db appear in the deployed guide index`);

    // Dictionary — every word in the local table must be served.
    if (dictRes.status !== 200) {
      flag(`/api/guide/dictionary returned HTTP ${dictRes.status}`);
    } else {
      const prodDict = new Map<string, any>(((dictRes.body ?? []) as any[]).map((d) => [d.word, d]));
      const dictDiff = dictRows.filter((r) => {
        const p = prodDict.get(r.word);
        return !p || p.gloss !== r.gloss || (p.origin || "") !== (r.origin || "");
      }).map((r) => r.word);
      if (dictDiff.length) flag(`${dictDiff.length} dictionary word(s) differ between db/duels.db and the deployed dictionary: ${dictDiff.slice(0, 10).join(", ")}`);
      else log(`  ✓ all ${dictRows.length} dictionary rows in db/duels.db match the deployed dictionary`);
    }
  }
  db.close();
}

// ─── 6. Verse docs (data/*.md) — deployed vs committed vs working tree ─────
log("\n═══ 6. VERSE DOCS (data/*.md) ═══");
const verseRes = await get("/api/guide/verse");
if (verseRes.status !== 200) {
  flag(`/api/guide/verse returned HTTP ${verseRes.status}`);
} else {
  const { execSync } = await import("node:child_process");
  for (const doc of verseRes.body as any[]) {
    const prod = doc.body ?? "";
    let head = "";
    try { head = execSync(`git show HEAD:data/${doc.file}`, { encoding: "utf8" }); } catch { head = ""; }
    const local = readFileSync(`data/${doc.file}`, "utf8");
    const vsHead = prod === head;
    const vsLocal = prod === local;
    // The chronicle writers (riddles, almanac, place-chronicles) append to
    // these files on their own schedule, so prod legitimately trails the repo
    // by the newest entry. A trailing doc is still in sync if prod is a
    // prefix of the local file — it is the same document, minus the last
    // entry. Only a doc that diverges from both is real drift.
    const behindHead = head.startsWith(prod);
    const behindLocal = local.startsWith(prod);
    const mark = vsHead ? "✓" : (vsLocal ? "~" : (behindHead || behindLocal ? "~" : "✗"));
    log(`  ${mark} ${doc.file.padEnd(20)} prod=${String(prod.length).padEnd(6)} HEAD=${String(head.length).padEnd(6)} working=${String(local.length).padEnd(6)}  prod==HEAD:${vsHead} prod==working:${vsLocal}`);
    if (vsHead) {
      // prod is exactly HEAD — nothing to report.
    } else if (!vsHead && !vsLocal && !behindHead && !behindLocal)
      flag(`${doc.file}: prod matches neither HEAD nor the working tree`);
    else if (vsLocal)
      log(`      → prod matches the working tree, which is ${local.length - head.length} char(s) ahead of HEAD (uncommitted)`);
    else {
      const newest = behindLocal ? local : head;
      const missing = newest.slice(prod.length).trim();
      const entries = missing ? missing.split("\n").filter((l: string) => l.startsWith("## ")).length : 0;
      log(`      → prod trails ${behindLocal ? "the working tree" : "HEAD"} on ${doc.file} by ${newest.length - prod.length} char(s)` +
        (entries ? ` — ${entries} entry/entries not yet deployed` : ""));
    }
  }
}

log("\n═══ VERDICT ═══");
if (mismatches.length === 0) {
  log("PRODUCTION IN SYNC");
} else {
  log(`${mismatches.length} mismatch group(s):`);
  mismatches.forEach((m, i) => log(`  ${i + 1}. ${m}`));
}
