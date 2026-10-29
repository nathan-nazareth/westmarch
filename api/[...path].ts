// ── Vercel serverless handler (Node runtime, read-only SQLite) ──────────────
// All API routes in one catch-all function. The database ships pre-seeded in
// the repo (db/duels.db) and is opened read-only; duel history lives in the
// visitor's browser (localStorage), since serverless has no writable disk.
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { DatabaseSync } from "node:sqlite";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
// ESM (the emitted function has "type": "module") has no __dirname, so derive
// it from the module URL. On Vercel this resolves to <func>/api.
const __dirname = fileURLToPath(new URL(".", import.meta.url));
import { resolveFight, WEIGHTS } from "../src/combat.js";
import { normalize } from "../src/species.js";
import { scoreMatch } from "../src/matcher.js";
import { canonNote } from "../src/canon-duels.js";
import { deliverRequest, mailtoLink, type RequestPayload } from "../src/request-mail.js";
import { placeJoin, topNotables } from "../src/places.js";
import { makeLinker, BOOK_NAMES } from "../src/linker.js";
import { PLACE_LINK_ALIASES } from "../src/guide-world.js";
import { relationsFor as relationsForRows, type RelationRow } from "../src/relations.js";
import { buildGlossary, searchGlossary, type GlossaryEntry } from "../src/glossary.js";
import { kindOf } from "../src/gender.js";
import { readVerseDocs } from "../src/verse.js";
import type { Vigor } from "../src/species.js";

// ── cold-start singletons ──
let db: any = null;
let linkify: (t: string, selfSlug?: string) => string;
let portraitMap: Record<string, string> = {};
let relRows: RelationRow[] = [];
let pjData: { home: Map<string, string>; notables: Map<string, any[]>; names: Map<string, string> } | null = null;
// In-memory cache for generated SVG portraits (Vercel is single-process per
// instance, so a warm instance serves these in O(1) — no DB hit, re-render).
const svgCache = new Map<string, string>();

function init() {
  if (db) return;
  // Look in several locations for the pre-seeded DB. On Vercel the function
  // runs from a read-only mount, so the DB must be in DELETE (rollback
  // journal) mode — WAL needs write access to the directory. We PREFER the
  // build-verified snapshot at api/db/duels.db (scripts/prepare-vercel.mjs
  // seals it with VACUUM INTO); the repo's db/duels.db is only a fallback,
  // since a dev server may have committed it in WAL mode.
  for (const p of [
    join(process.cwd(), "api", "db", "duels.db"),
    join(__dirname, "db", "duels.db"),
    join(process.cwd(), "db", "duels.db"),
    join(__dirname, "..", "db", "duels.db"),
  ]) {
    if (!existsSync(p)) continue;
    // A WAL-mode file cannot open read-only (no -wal/-shm sidecars on the
    // read-only mount) — fall through to the next candidate (api/db ships in
    // DELETE mode from the build) instead of taking the whole function down.
    try {
      db = new DatabaseSync(p, { readOnly: true });
      break;
    } catch (err) {
      console.error(`could not open ${p}:`, err instanceof Error ? err.message : err);
    }
  }
  if (!db) throw new Error("duels.db not found in deployment");

  const entities: { slug: string; kind: "character" | "place"; phrase: string }[] = [];
  // Raw (capitalised) names & aliases — the linker matches case-sensitively.
  for (const c of db.prepare("SELECT slug, name, aliases FROM characters").all() as any[]) {
    entities.push({ slug: c.slug, kind: "character", phrase: c.name });
    for (const a of (c.aliases || "").split(",")) {
      const t = a.trim();
      if (t.length >= 6) entities.push({ slug: c.slug, kind: "character", phrase: t });
    }
  }
  for (const p of db.prepare("SELECT slug, name FROM places").all() as any[]) {
    entities.push({ slug: p.slug, kind: "place", phrase: p.name });
    for (const t of PLACE_LINK_ALIASES[p.slug] || []) {
      entities.push({ slug: p.slug, kind: "place", phrase: t });
    }
  }
  linkify = makeLinker(entities);

  const manifest = [join(process.cwd(), "data/images.json"), join(__dirname, "..", "data/images.json")]
    .find((p) => existsSync(p));
  if (manifest) portraitMap = JSON.parse(readFileSync(manifest, "utf-8"));

  relRows = db.prepare("SELECT owner, other, relation, note FROM relations").all() as RelationRow[];

  // Place ↔ faction join (lazy, shared logic in src/places.ts)
  const places = db.prepare("SELECT slug, name FROM places").all() as any[];
  const chars = db.prepare("SELECT slug, name, species, faction, power FROM characters").all() as any[];
  const j = placeJoin(places, chars);
  pjData = { home: j.homeByChar, notables: j.notablesByPlace, names: new Map(places.map((p: any) => [p.slug, p.name])) };
}

const nameOf = (slug: string) => (db.prepare("SELECT name FROM characters WHERE slug = ?").get(slug) as any)?.name ?? null;

// ── Glossary of Middle-earth (one index of everything worth looking up) ────
// Built once per warm instance from the read-only tables.
let glossaryCache: GlossaryEntry[] | null = null;
function glossary(): GlossaryEntry[] {
  if (!glossaryCache) {
    glossaryCache = buildGlossary({
      characters: db.prepare("SELECT slug, name, aliases, species, faction, guide_desc, blurb, books FROM characters").all() as any[],
      places: db.prepare("SELECT slug, name, type, region, description, deep, books FROM places").all() as any[],
      words: db.prepare("SELECT word, gloss, origin, books, source FROM dictionary").all() as any[],
      articles: db.prepare("SELECT slug, title, kicker, body FROM articles").all() as any[],
    });
  }
  return glossaryCache;
}

// ── /api/roster: the whole arena in one ETag-cached payload ──
// Read-only DB, so the payload is stable per deployment; the ETag is a
// content hash and repeat visits revalidate for free (304).
const rosterHash = (s: string): string => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
};
let rosterCache: { etag: string; body: string } | null = null;

function rosterPayload(): { etag: string; body: string } {
  if (rosterCache) return rosterCache;
  const characters = (
    db.prepare(`SELECT slug, name, aliases, species, faction, strength, mental, weapon, agility,
                      experience, age, max_age, vigor, power, blurb FROM characters ORDER BY name_norm`)
      .all() as any[]
  ).map((c) => ({
    slug: c.slug, name: c.name, aliases: c.aliases, species: c.species, faction: c.faction,
    kind: kindOf(c.slug, c.species),
    strength: c.strength, mental: c.mental, weapon: c.weapon, agility: c.agility,
    experience: c.experience, age: c.age, maxAge: c.max_age, vigor: c.vigor,
    power: c.power, blurb: c.blurb,
  }));
  const body = JSON.stringify({ v: rosterHash(`${characters.length}:${characters.map((c) => c.power).join(",")}`), weights: WEIGHTS, characters, fights: [], fights_total: 0, readonly: true });
  const etag = `"${rosterHash(body)}"`;
  rosterCache = { etag, body };
  return rosterCache;
}

const IMG_MIME: Record<string, string> = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
  ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml",
};

const SVG_PALETTES: Record<string, [string, string]> = {
  Vala: ["#2c1e4a", "#7c6bd9"], Maia: ["#2f2b14", "#d9c76b"], Spirit: ["#123a35", "#6bd9b3"],
  "Half-Maia": ["#3a1e33", "#d96bab"], Elf: ["#0f3a26", "#6bd996"], "Half-elf": ["#1c3a4a", "#6bcfd9"],
  Dwarf: ["#3a2410", "#d9a06b"], Man: ["#3a2410", "#d9836b"], Dúnedan: ["#2c2433", "#9a7bd9"],
  Númenórean: ["#24304a", "#6b9dd9"], Hobbit: ["#38300f", "#d9c46b"], Orc: ["#26301a", "#8fb34d"],
  Uruk: ["#1f2a12", "#7a9a3d"], Troll: ["#2b2b2b", "#8a8a5a"], Olog: ["#22261a", "#6b7a3d"],
  Dragon: ["#3d1206", "#e07b3a"], Spider: ["#1c1226", "#7a5a9a"], Wolf: ["#33302c", "#a89c8a"],
  Warg: ["#2c2320", "#9a6b5a"], "Fell beast": ["#1a1420", "#6b4a7a"], Ent: ["#1e3018", "#7ab34d"],
  Huorn: ["#1a2812", "#5f8a3d"], Eagle: ["#3a2e14", "#d9b96b"], Undead: ["#16262e", "#5a9ab0"],
  Nazgûl: ["#14141a", "#4a4a6b"], "Skin-changer": ["#3a2c1a", "#b3894a"], Mearas: ["#2e2e38", "#c9c9d9"],
  Pony: ["#3a3026", "#c9a76b"], Raven: ["#1c1c22", "#5a5a7a"], Creature: ["#12242e", "#4a8a9a"],
  Hound: ["#33261a", "#c9986b"], "Petty-dwarf": ["#33261a", "#b3894a"], "Drúedain": ["#2c3320", "#7a9a5a"],
};

function hashCode(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function portraitSVG(c: any): string {
  const [dark, light] = SVG_PALETTES[c.species] ?? ["#222", "#999"];
  const hue = hashCode(c.slug) % 36 - 18;
  const initials = c.name.split(/[\s-]+/).filter((w: string) => !["of", "the"].includes(w.toLowerCase())).map((w: string) => w[0]).slice(0, 2).join("").toUpperCase();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="480" viewBox="0 0 400 480">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${dark}"/><stop offset="1" stop-color="${light}" stop-opacity="0.55"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.38" r="0.5">
      <stop offset="0" stop-color="${light}" stop-opacity="0.35"/><stop offset="1" stop-color="${light}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="400" height="480" fill="#0d0b08"/>
  <rect width="400" height="480" fill="url(#g)" transform="rotate(${hue} 200 240) scale(1.4)" transform-origin="200 240"/>
  <rect width="400" height="480" fill="url(#glow)"/>
  <circle cx="200" cy="210" r="105" fill="none" stroke="${light}" stroke-opacity="0.5" stroke-width="3"/>
  <text x="200" y="252" text-anchor="middle" font-family="Georgia, serif" font-size="120" fill="${light}" fill-opacity="0.9">${initials}</text>
  <text x="200" y="392" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="#f0e6d2">${c.name}</text>
  <text x="200" y="424" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${light}" fill-opacity="0.8">${kindOf(c.slug, c.species)} · ${c.faction}</text>
</svg>`;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    init();
    const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
    const path = url.pathname;

    const json = (data: unknown, status = 200) => res.status(status).json(data);

    if (path === "/api/roster") {
      const { etag, body } = rosterPayload();
      if (req.headers["if-none-match"] === etag) { res.setHeader("etag", etag); return res.status(304).end(); }
      res.setHeader("content-type", "application/json; charset=utf-8");
      res.setHeader("cache-control", "public, max-age=300");
      res.setHeader("etag", etag);
      return res.end(body);
    }

    if (path === "/api/search") {
      const nq = normalize((url.searchParams.get("q") ?? "").trim());
      if (!nq) return json([]);
      const all = db.prepare("SELECT name, slug, species, faction, power, name_norm, aliases_norm FROM characters").all();
      const rows = all.map((c: any) => ({ c, score: scoreMatch(c, nq) }))
        .filter((x: any) => x.score > 0)
        .sort((a: any, b: any) => b.score - a.score || b.c.power - a.c.power)
        .slice(0, 8).map(({ c }: any) => ({ name: c.name, slug: c.slug, species: c.species, faction: c.faction, power: c.power }));
      return json(rows);
    }

    if (path.startsWith("/api/character/")) {
      const c = db.prepare("SELECT * FROM characters WHERE slug = ?").get(decodeURIComponent(path.slice("/api/character/".length)));
      return c ? json(c) : json({ error: "No such warrior." }, 404);
    }

    if (path.startsWith("/api/portrait/")) {
      const slug = decodeURIComponent(path.slice("/api/portrait/".length));
      const c = db.prepare("SELECT * FROM characters WHERE slug = ?").get(slug) as any;
      if (!c) return res.status(404).end("Not found");
      const file = portraitMap[slug];
      if (file) return res.redirect(308, `/images/${encodeURIComponent(file)}`);
      // Serve cached SVG if we already rendered this one this instance.
      if (svgCache.has(slug)) {
        res.setHeader("content-type", "image/svg+xml; charset=utf-8");
        res.setHeader("cache-control", "public, max-age=31536000"); // cached forever: slug+seed are stable
        return res.end(svgCache.get(slug));
      }
      const svg = portraitSVG(c);
      svgCache.set(slug, svg);
      res.setHeader("content-type", "image/svg+xml; charset=utf-8");
      res.setHeader("cache-control", "public, max-age=86400");
      return res.end(svg);
    }

    if (path === "/api/fight" && req.method === "POST") {
      const body = typeof req.body === "object" && req.body ? req.body : JSON.parse(req.body || "{}");
      if (!body?.a || !body?.b) return json({ error: "Provide two fighters." }, 400);
      if (body.a === body.b) return json({ error: "A warrior cannot duel himself." }, 400);
      const a = db.prepare("SELECT * FROM characters WHERE slug = ?").get(body.a) as any;
      const b = db.prepare("SELECT * FROM characters WHERE slug = ?").get(body.b) as any;
      if (!a || !b) return json({ error: "Unknown fighter." }, 404);
      const toStats = (c: any) => ({
        slug: c.slug, name: c.name, strength: c.strength, mental: c.mental, weapon: c.weapon,
        agility: c.agility, experience: c.experience, age: c.age, maxAge: c.max_age, vigor: c.vigor as Vigor,
      });
      const result = resolveFight(toStats(a), toStats(b));
      const canon = canonNote(a.slug, b.slug);
      return json(canon ? { ...result, canon } : result);
    }

    if (path === "/api/fights") return json([]); // history is client-side on serverless
    if (path === "/api/stats") {
      const n = (db.prepare("SELECT COUNT(*) AS n FROM characters").get() as any).n;
      // Deterministic read-only payloads cache safely at the edge.
      res.setHeader("cache-control", "public, max-age=120, s-maxage=600, stale-while-revalidate=86400");
      return json({ characters: n, fights: 0, weights: WEIGHTS, readonly: true });
    }

    // ── Guide ──
    // ── Reader addition requests (no DB on serverless: email or mailto) ──
    if (path === "/api/request" && req.method === "POST") {
      const body: Partial<RequestPayload> = typeof req.body === "object" && req.body ? req.body : JSON.parse(req.body || "{}");
      const p: RequestPayload = {
        kind: String(body.kind ?? "other").trim().slice(0, 20) || "other",
        name: String(body.name ?? "").trim().replace(/\s+/g, " "),
        meaning: String(body.meaning ?? "").trim(),
        book: String(body.book ?? "").trim(),
        email: String(body.email ?? "").trim(),
      };
      if (!p.name || p.name.length > 80) return json({ error: "A name of 1–80 letters, if you please." }, 400);
      if (!p.meaning || p.meaning.length > 1200) return json({ error: "Say a little about it — up to 1200 letters." }, 400);
      if (p.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email)) return json({ error: "That reply address doesn't look right." }, 400);
      const how = await deliverRequest(p);
      if (!how && !process.env.REQUEST_EMAIL)
        return json({ error: "The post is not running yet — no email is configured on this deployment." }, 503);
      return json({ ok: true, delivered: !!how, how, mailto: mailtoLink(p, process.env.REQUEST_EMAIL || "") }, 201);
    }

    if (path.startsWith("/api/guide/")) {
      res.setHeader("cache-control", "public, max-age=120, s-maxage=600, stale-while-revalidate=86400");
      const rest = path.slice("/api/guide/".length);
      if (rest.startsWith("character/")) {
        const c = db.prepare("SELECT slug, name, species, faction, aliases, guide_desc, guide_deep, blurb, books FROM characters WHERE slug = ?")
          .get(decodeURIComponent(rest.slice("character/".length))) as any;
        if (!c) return json({ error: "Unknown character." }, 404);
        return json({
          slug: c.slug, name: c.name, species: c.species, faction: c.faction,
          kind: kindOf(c.slug, c.species),
          aliases: (c.aliases || "").split(",").map((a: string) => a.trim()).filter(Boolean),
          books: (c.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean),
          desc_html: linkify(c.guide_desc || c.blurb, c.slug),
          deep_html: c.guide_deep ? linkify(c.guide_deep, c.slug) : "",
          relations: relationsForRows(c.slug, relRows, nameOf),
          home: (() => { const s = pjData?.home.get(c.slug); return s ? { slug: s, name: pjData?.names.get(s) ?? s } : null; })(),
        });
      }
      if (rest.startsWith("place/")) {
        const p = db.prepare("SELECT slug, name, type, region, books, description, deep FROM places WHERE slug = ?")
          .get(decodeURIComponent(rest.slice("place/".length))) as any;
        if (!p) return json({ error: "Unknown place." }, 404);
        return json({ ...p, desc_html: linkify(p.description, p.slug), deep_html: p.deep ? linkify(p.deep, p.slug) : "",
          books: (p.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean),
          notables: topNotables(pjData?.notables.get(p.slug) ?? []).map((c: any) => ({ slug: c.slug, name: c.name, species: c.species, power: c.power })) });
      }
      if (rest.startsWith("article/")) {
        const a = db.prepare("SELECT slug, title, kicker, body FROM articles WHERE slug = ?")
          .get(decodeURIComponent(rest.slice("article/".length))) as any;
        if (!a) return json({ error: "Unknown article." }, 404);
        const html = linkify(a.body)
          .split(/\n\n+/).map((p: string) => `<p>${p.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>")}</p>`).join("");
        return json({ slug: a.slug, title: a.title, kicker: a.kicker, html });
      }
      if (rest === "dictionary") {
        // Read-only deployment: GET only — the client keeps reader-added words
        // in localStorage when the server answers anything but a fresh entry.
        if (req.method !== "GET") return json({ error: "The library is locked — additions are kept in your browser." }, 405);
        return json((db.prepare("SELECT word, gloss, origin, books, source FROM dictionary ORDER BY word_norm").all() as any[])
          .map((d) => ({ ...d, books: (d.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean) })));
      }
      if (rest === "index") {
        // One call to build the contents page: every person, place, article.
        return json({
          characters: db.prepare("SELECT slug, name, species FROM characters ORDER BY name").all(),
          places: db.prepare("SELECT slug, name, type, region FROM places ORDER BY name").all(),
          articles: db.prepare("SELECT slug, title, kicker FROM articles ORDER BY id").all(),
        });
      }
      if (rest === "glossary") {
        // The whole index in one call: every person, place, word and article.
        // The search haystack stays on the server — the client filters on
        // name, aliases and gloss alone, so shipping it would double the payload.
        return json(glossary().map(({ text, ...e }) => e));
      }
      if (rest === "verse") {
        // The book's growing pages: riddles, chronicles, anthology, almanac.
        return json(readVerseDocs([join(process.cwd(), "data"), join(__dirname, "..", "data")]));
      }
      if (rest.startsWith("search")) {
        // One search over the whole glossary — names, aliases and glosses.
        const raw = (url.searchParams.get("q") ?? "").trim();
        if (!raw) return json([]);
        const hits = searchGlossary(glossary(), raw, 14);
        return json(hits.map((h) => ({
          kind: h.kind === "word" ? "dictionary" : h.kind,
          name: h.name,
          slug: h.slug,
          sub: h.sub,
          via: h.via,
        })));
      }
    }

    return json({ error: "Not found" }, 404);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "The Eye is watching. Try again." });
  }
}
