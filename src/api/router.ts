// ─── The API — one implementation of every route ───────────────────────────
// The Bun dev server and the Cloudflare Worker both dispatch requests
// through createRouter(). The routes know nothing about Response objects or
// request objects; they return ApiResult values and the adapters translate.
// All behavioural differences between the deployments are expressed through
// the Platform's `writable` flag and portrait/image hooks.
//
// Response shapes here are a public contract — the clients in public/
// depend on them, so change them deliberately.

import { resolveFight, WEIGHTS } from "../domain/combat.js";
import { normalize } from "../domain/species.js";
import { scoreMatch, clampQuery } from "../domain/matcher.js";
||||||| c6c48c4
import { scoreMatch } from "../domain/matcher.js";
import { scoreMatch, buildSearchIndex, fastSearchCandidates } from "../domain/matcher.js";
import { canonNote } from "../content/canon-duels.js";
import { BOOK_OUTCOMES, bookOutcome, BOOK_OUTCOME_LOOKUP } from "../content/book-outcomes.js";
import { placeJoin, topNotables } from "../domain/places.js";
import { FIGHT_CAP, FIGHT_SLACK, fightTotal, trimFights } from "../db/chronicle.js";
import { makeLinker, BOOK_NAMES } from "../domain/linker.js";
import { relationsFor as relationsForRows, type RelationRow } from "../domain/relations.js";
import { buildGlossary, searchGlossary, type GlossaryEntry } from "../domain/glossary.js";
import { kindOf } from "../domain/gender.js";
import { readVerseDocs } from "../domain/verse.js";
import { shiftWindow, readNightShift } from "../domain/nightshift.js";
import { deliverRequest, mailtoLink, type RequestPayload } from "../domain/request-mail.js";
import { PLACE_LINK_ALIASES } from "../content/guide/world.js";
import { portraitKeys, matchPortraitFile, IMG_MIME } from "../portrait.js";
import { portraitSVG } from "./portrait.js";
import type { Platform, ApiRequest, ApiResult, Db } from "./platform.js";
import type { Vigor } from "../domain/species.js";

const GUIDE_CACHE = "public, max-age=120, s-maxage=600, stale-while-revalidate=86400";

// ── Path parameters ───────────────────────────────────────────────────────
// Every /api/…/<slug> route takes its slug straight out of the URL, so that
// segment is attacker-controlled input. It is decoded exactly once, and only
// if the escape sequence is well formed: decodeURIComponent throws a URIError
// on "%", "%zz" or a truncated UTF-8 sequence, and an uncaught throw becomes a
// 500 with a stack trace in the log — a reader's typo reported as our fault,
// one log line per request, from anyone with a loop.
//
// The decoded value must then look like a slug. Every slug in the book is
// lowercase ASCII words joined by hyphens (the seed's own slugs pass this
// check), so anything else can never name a row: it is a 404, not a lookup.
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;

/** A decoded slug, or the error (and status) the route should answer with. */
type SlugResult = { slug: string } | { error: string; status: number };

/**
 * Read one path segment as a slug.
 * `unknown` is the route's own "no such thing" message, so an ill-shaped name
 * is refused with the same 404 the route already gives a missing one.
 */
export function readSlug(raw: string, unknown: string): SlugResult {
  let decoded: string;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return { error: "Malformed name.", status: 400 };
  }
  if (!SLUG_RE.test(decoded)) return { error: unknown, status: 404 };
  return { slug: decoded };
}

||||||| 8f85c97
// ── Route parameters ───────────────────────────────────────────────────────
// Every slug route takes its id straight out of the path, and a path is
// attacker-controlled. Two things went wrong before this guard existed:
//
//   - `decodeURIComponent("%")` (or a truncated UTF-8 escape) throws a
//     URIError. The throw escaped the router and the adapter turned it into a
//     500 — a malformed URL could make the book report an internal fault.
//   - nothing bounded the segment, so an arbitrarily long id was decoded and
//     handed to SQLite.
//
// A slug in this database is lowercase ASCII, digits and hyphens (checked
// against every character, place and article at seed time), so anything else
// names nothing at all. Each route answers with its own 404, which is also
// what the clients already understand.
const SLUG_PATTERN = /^[a-z0-9][a-z0-9-]{0,79}$/;

/** True when a value is a well-formed slug — no decoding, for JSON bodies. */
export const isSlug = (value: unknown): value is string =>
  typeof value === "string" && SLUG_PATTERN.test(value);

/**
 * Decode one path segment into a slug, or null when it is not one.
 * Never throws: malformed percent-encoding is simply not a resource.
 */
export function slugParam(raw: string): string | null {
  let decoded: string;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return null;
  }
  return SLUG_PATTERN.test(decoded) ? decoded : null;
}

// Guide pages for fighters that were later split into two forms. The old
// links are still in the wild, so they resolve to the nearer of the two.
const LEGACY_CHARACTER_SLUGS: Record<string, string> = {
  morgoth: "morgoth-diminished",
  ungoliant: "ungoliant-hungry",
};

// ── Untrusted input ────────────────────────────────────────────────────────
// Every route below is reachable by anyone, and every string on a request is
// untrusted until it has been through one of these. Two rules hold:
//
//   1. Reader text carries no control characters. A CR/LF in an email Subject
//      is header injection; NUL and ANSI escapes poison logs, the stored
//      dictionary, and the keeper's inbox.
//   2. A path segment that does not decode is a 404, never a 500 — a
//      malformed %-escape must not throw out of a route.
const CONTROL_CHARS = /[\u0000-\u001f\u007f-\u009f]/g;

/** One line of reader text: control characters and runs of space collapsed. */
function oneLine(value: unknown): string {
  return String(value ?? "").replace(CONTROL_CHARS, " ").replace(/\s+/g, " ").trim();
}

/** Prose (a request's body): newlines are kept, every other control char is not. */
function prose(value: unknown): string {
  return String(value ?? "")
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f]/g, " ")
    .replace(/[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** The kinds of reader request the guide can send (public/js/guide/request.js). */
const REQUEST_KINDS = new Set(["person", "place", "word", "other"]);

/** Longest slug or path segment a route will accept. */
const SLUG_MAX = 120;

/**
 * Decode one user-supplied path segment. Returns null for a malformed escape,
 * an over-long segment or an embedded control character, so the caller can
 * answer 404 instead of throwing.
 */
function decodeSegment(raw: string): string | null {
  if (raw.length > SLUG_MAX) return null;
  try {
    const decoded = decodeURIComponent(raw);
    if (!decoded || decoded.length > SLUG_MAX || /[\u0000-\u001f\u007f]/.test(decoded)) return null;
    return decoded;
  } catch {
    return null;
  }
}

export function createRouter(platform: Platform) {
  const db: Db = platform.db;
  const q = (sql: string) => db.prepare(sql);

  const json = (data: unknown, status = 200, headers?: Record<string, string>): ApiResult =>
    ({ type: "json", status, data, headers });

  // ── Lazily-built caches: linker, glossary, place join, roster payload ──
  let linkifyFn: ((t: string, selfSlug?: string) => string) | null = null;
  function linkify(text: string, selfSlug?: string): string {
    if (!linkifyFn) {
      const entities: { slug: string; kind: "character" | "place"; phrase: string }[] = [];
      for (const c of q("SELECT slug, name, aliases FROM characters").all()) {
        entities.push({ slug: c.slug, kind: "character", phrase: c.name });
        for (const a of (c.aliases || "").split(",")) {
          const t = a.trim();
          if (t.length >= 3) entities.push({ slug: c.slug, kind: "character", phrase: t });
        }
      }
      for (const p of q("SELECT slug, name FROM places").all()) {
        entities.push({ slug: p.slug, kind: "place", phrase: p.name });
        for (const t of PLACE_LINK_ALIASES[p.slug] || []) {
          entities.push({ slug: p.slug, kind: "place", phrase: t });
        }
      }
      linkifyFn = makeLinker(entities);
    }
    return linkifyFn(text, selfSlug);
  }

  const nameOf = (slug: string) => q("SELECT name FROM characters WHERE slug = ?").get(slug)?.name ?? null;

  // Duel counter since the last trim — the chronicle is trimmed in batches.
  let fightsSinceTrim = 0;

  // Lazy-initialized caches for places, glossary, search index, book duels
  let placesData: { home: Map<string, string>; notables: Map<string, any[]> } | null = null;
  function placeData() {
    if (!placesData) {
      const places = q("SELECT slug, name FROM places").all();
      const chars = q("SELECT slug, name, species, faction, power FROM characters").all();
      const j = placeJoin(places, chars);
      placesData = { home: j.homeByChar, notables: j.notablesByPlace };
    }
    return placesData;
  }
  const placeNameOf = (slug: string) => q("SELECT name FROM places WHERE slug = ?").get(slug)?.name ?? null;

  let glossaryCache: GlossaryEntry[] | null = null;
  function glossary(): GlossaryEntry[] {
    if (!glossaryCache) {
      glossaryCache = buildGlossary({
        characters: q("SELECT slug, name, aliases, species, faction, guide_desc, blurb, books FROM characters").all(),
        places: q("SELECT slug, name, type, region, description, deep, books FROM places").all(),
        words: q("SELECT word, gloss, origin, books, source FROM dictionary").all(),
        articles: q("SELECT slug, title, kicker, body FROM articles").all(),
      });
    }
    return glossaryCache;
  }

  // ETag helper for conditional requests on large payloads
  function etagOf(s: string): string {
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return `"${(h >>> 0).toString(36)}"`;
  }
  function conditional(req: ApiRequest, etag: string, body: string): ApiResult | null {
    const headers = { "content-type": "application/json; charset=utf-8", "cache-control": GUIDE_CACHE, etag };
    if (req.headers["if-none-match"] === etag) return { type: "body", status: 304, body: "", mime: "text/plain", headers };
    return { type: "body", status: 200, body, mime: "application/json; charset=utf-8", headers };
  }

  // Cached payload builders for large endpoints
  let dictionaryCache: { etag: string; body: string } | null = null;
  function dictionaryPayload(): { etag: string; body: string } {
    const rows = q("SELECT word, gloss, origin, books, source FROM dictionary ORDER BY word_norm").all()
      .map((d: any) => ({ ...d, books: (d.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean) }));
    const body = JSON.stringify(rows);
    const etag = etagOf(body);
    if (!dictionaryCache || dictionaryCache.etag !== etag) dictionaryCache = { etag, body };
    return dictionaryCache;
  }

  let verseCache: { etag: string; body: string } | null = null;
  function versePayload(dataFs: DataFs): { etag: string; body: string } {
    const docs = readVerseDocs(dataFs);
    const body = JSON.stringify(docs);
    const etag = etagOf(body);
    if (!verseCache || verseCache.etag !== etag) verseCache = { etag, body };
    return verseCache;
  }

  let glossaryPayloadCache: { etag: string; body: string } | null = null;
  function glossaryPayload(): { etag: string; body: string } {
    const entries = glossary().map(({ text, ...e }) => e);
    const body = JSON.stringify(entries);
    const etag = etagOf(body);
    if (!glossaryPayloadCache || glossaryPayloadCache.etag !== etag) glossaryPayloadCache = { etag, body };
    return glossaryPayloadCache;
  }

||||||| c6c48c4
  let searchIndexBuilt = false;
  function ensureSearchIndex() {
    if (searchIndexBuilt) return;
    const searchIndexEntries = q("SELECT name_norm, slug, aliases_norm, power FROM characters").all() as { name_norm: string; slug: string; aliases_norm: string; power: number }[];
    buildSearchIndex(searchIndexEntries);
    searchIndexBuilt = true;
  }

  let charMap: Map<string, any> | null = null;
  function ensureCharMap() {
    if (charMap) return;
    charMap = new Map();
    for (const c of q("SELECT name, slug, species, faction, power, name_norm FROM characters").all()) {
      charMap.set(c.name_norm, c);
    }
  }

  let bookDuelsByChar: Map<string, { opponent: string; winner: string; how: string; src: string; kind: string }[]> | null = null;
  function ensureBookDuelsByChar() {
    if (bookDuelsByChar) return;
    bookDuelsByChar = new Map();
    for (const [key, outcome] of BOOK_OUTCOME_LOOKUP) {
      const [a, b] = key.split("|");
      for (const slug of [a, b]) {
        if (!bookDuelsByChar.has(slug)) bookDuelsByChar.set(slug, []);
        bookDuelsByChar.get(slug)!.push({
          opponent: a === slug ? b : a,
          winner: outcome.winner,
          how: outcome.how,
          src: outcome.src,
          kind: outcome.kind,
        });
      }
    }
  }

||||||| e2331f5
  // Pre-built index: slug → book-settled duels that involve it.
  // The naive loop walked every book outcome (135) per character page;
  // an index answers in O(1) regardless of how many pairings the books settle.
  let bookDuelsIndex: Map<string, { opponent: string; winner: string; how: string; src: string; kind: string }[]> | null = null;
  function bookDuelsFor(slug: string) {
    if (!bookDuelsIndex) {
      bookDuelsIndex = new Map();
      for (const [key, outcome] of BOOK_OUTCOME_LOOKUP) {
        const [a, b] = key.split("|");
        // Push to both sides — a duel involves two fighters, so each
        // side gets its own entry naming the other as the opponent.
        const ea = bookDuelsIndex.get(a) || [];
        const eb = bookDuelsIndex.get(b) || [];
        ea.push({ opponent: b, winner: outcome.winner, how: outcome.how, src: outcome.src, kind: outcome.kind });
        eb.push({ opponent: a, winner: outcome.winner, how: outcome.how, src: outcome.src, kind: outcome.kind });
        bookDuelsIndex.set(a, ea);
        bookDuelsIndex.set(b, eb);
      }
    }
    return bookDuelsIndex.get(slug) || [];
  }

  // ── /api/roster: the whole arena in one ETag-cached payload ──
  const rosterHash = (s: string): string => {
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  };
  let rosterCache: { etag: string; body: string } | null = null;
  function rosterPayload(): { etag: string; body: string } {
    // The read-only deployment's payload is stable per build, so a warm cache
    // is always right. The writable one re-checks the ETag to stay fresh.
    const characters = q(`SELECT slug, name, aliases, species, faction, strength, mental, weapon, agility,
                          experience, age, max_age, vigor, power, blurb FROM characters ORDER BY name_norm`)
      .all()
      .map((c: any) => ({
        slug: c.slug, name: c.name, aliases: c.aliases, species: c.species, faction: c.faction,
        kind: kindOf(c.slug, c.species),
        strength: c.strength, mental: c.mental, weapon: c.weapon, agility: c.agility,
        experience: c.experience, age: c.age, maxAge: c.max_age, vigor: c.vigor,
        power: c.power, blurb: c.blurb,
      }));
    const payload = {
      v: rosterHash(`${characters.length}:${characters.map((c: any) => c.power).join(",")}`),
      weights: WEIGHTS,
      characters,
      // On serverless the chronicle lives in the visitor's browser; the two
      // extra keys let the client know that without a second request.
      ...(platform.writable ? {} : { fights: [], fights_total: 0 }),
      readonly: !platform.writable,
    };
    const body = JSON.stringify(payload);
    const etag = `"${rosterHash(body)}"`;
    if (platform.writable || !rosterCache || rosterCache.etag !== etag) rosterCache = { etag, body };
    return rosterCache;
  }

  return async function handle(req: ApiRequest): Promise<ApiResult> {
    const { path } = req;

    // ── Arena ──
    if (path === "/api/roster") {
      const { etag, body } = rosterPayload();
      const headers = { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=300", etag };
      if (req.headers["if-none-match"] === etag) return { type: "body", status: 304, body: "", mime: "text/plain", headers };
      return { type: "body", status: 200, body, mime: "application/json; charset=utf-8", headers };
    }

    if (path === "/api/search") {
      // A query is cut at the door. Scoring a search costs O(length of query),
      // and anyone may send one: an 8 KB `q` is six seconds of CPU for a single
      // request. QUERY_MAX is longer than any name in the book (matcher.ts).
      const qn = normalize(clampQuery((req.query.get("q") ?? "").trim()));
      if (!qn) return json([]);

      ensureSearchIndex();
      ensureCharMap();

      // Fast path: exact/prefix matches from pre-built index
      const fastCandidates = fastSearchCandidates(qn, 8);
      if (fastCandidates.length) {
        return json(fastCandidates.map(c => {
          const full = charMap!.get(c.name_norm);
          return full ? { name: full.name, slug: full.slug, species: full.species, faction: full.faction, power: full.power }
                       : { name: c.name_norm, slug: c.slug, species: "", faction: "", power: c.power };
        }));
      }

      // Slow path: full fuzzy search for complex queries
      const all = q("SELECT name, slug, species, faction, power, name_norm, aliases_norm FROM characters").all();
      const scored = [];
      for (const c of all) {
        const score = scoreMatch(c, qn);
        if (score > 0) scored.push({ c, score });
      }
      scored.sort((a: any, b: any) => b.score - a.score || b.c.power - a.c.power);
      return json(scored.slice(0, 8).map(({ c }: any) => ({
        name: c.name, slug: c.slug, species: c.species, faction: c.faction, power: c.power,
      })));
    }

    if (path.startsWith("/api/character/")) {
      const s = readSlug(path.slice("/api/character/".length), "No such warrior.");
      if ("error" in s) return json({ error: s.error }, s.status);
      const c = q("SELECT * FROM characters WHERE slug = ?").get(s.slug);
||||||| 883dc17
      const slug = decodeURIComponent(path.slice("/api/character/".length));
||||||| 8f85c97
      const slug = decodeURIComponent(path.slice("/api/character/".length));
      const slug = slugParam(path.slice("/api/character/".length));
      if (!slug) return json({ error: "No such warrior." }, 404);
      const c = q("SELECT * FROM characters WHERE slug = ?").get(slug);
      const slug = decodeSegment(path.slice("/api/character/".length));
      const c = slug ? q("SELECT * FROM characters WHERE slug = ?").get(slug) : undefined;
      return c ? json(c) : json({ error: "No such warrior." }, 404);
    }

    if (path.startsWith("/api/portrait/")) {
      const s = readSlug(path.slice("/api/portrait/".length), "Not found");
      if ("error" in s) return { type: "body", status: s.status, body: s.error, mime: "text/plain" };
      const c = q("SELECT * FROM characters WHERE slug = ?").get(s.slug);
||||||| 883dc17
      const slug = decodeURIComponent(path.slice("/api/portrait/".length));
||||||| 8f85c97
      const slug = decodeURIComponent(path.slice("/api/portrait/".length));
      const slug = slugParam(path.slice("/api/portrait/".length));
      if (!slug) return { type: "body", status: 404, body: "Not found", mime: "text/plain" };
      const c = q("SELECT * FROM characters WHERE slug = ?").get(slug);
      const slug = decodeSegment(path.slice("/api/portrait/".length));
      const c = slug ? q("SELECT * FROM characters WHERE slug = ?").get(slug) : undefined;
      if (!c) return { type: "body", status: 404, body: "Not found", mime: "text/plain" };
      // The single canonical matching rule (src/portrait.js) decides which
      // picture belongs to whom — the same rule the manifest is built with.
      const file = matchPortraitFile(platform.imageFiles(), portraitKeys(c));
      if (file) {
        const ext = "." + (file.split(".").pop() ?? "").toLowerCase();
        return {
          type: "portrait", status: 200, file, mime: IMG_MIME[ext] ?? "application/octet-stream",
          headers: { "cache-control": "public, max-age=86400" },
        };
      }
      return {
        type: "body", status: 200, body: portraitSVG(c), mime: "image/svg+xml; charset=utf-8",
        headers: { "cache-control": "public, max-age=86400" },
      };
    }

    if (path === "/api/fight" && req.method === "POST") {
      const body = req.body as { a?: unknown; b?: unknown } | null;
      if (typeof body?.a !== "string" || typeof body?.b !== "string") return json({ error: "Provide two fighters." }, 400);
      const aSlug = oneLine(body.a);
      const bSlug = oneLine(body.b);
      if (!aSlug || !bSlug || aSlug.length > SLUG_MAX || bSlug.length > SLUG_MAX)
        return json({ error: "Provide two fighters." }, 400);
      if (aSlug === bSlug) return json({ error: "A warrior cannot duel himself." }, 400);
      const a = q("SELECT * FROM characters WHERE slug = ?").get(aSlug);
      const b = q("SELECT * FROM characters WHERE slug = ?").get(bSlug);
||||||| 8f85c97
      const body = req.body as { a?: string; b?: string } | null;
      if (!body?.a || !body?.b) return json({ error: "Provide two fighters." }, 400);
      if (body.a === body.b) return json({ error: "A warrior cannot duel himself." }, 400);
      const a = q("SELECT * FROM characters WHERE slug = ?").get(body.a);
      const b = q("SELECT * FROM characters WHERE slug = ?").get(body.b);
      const body = req.body as { a?: unknown; b?: unknown } | null;
      // Both ids must be strings that could name a fighter. An object, a
      // number or a 5,000-character string is a malformed request, not a
      // lookup — refuse it before it reaches SQLite.
      if (!isSlug(body?.a) || !isSlug(body?.b)) return json({ error: "Provide two fighters." }, 400);
      if (body.a === body.b) return json({ error: "A warrior cannot duel himself." }, 400);
      const a = q("SELECT * FROM characters WHERE slug = ?").get(body.a);
      const b = q("SELECT * FROM characters WHERE slug = ?").get(body.b);
      if (!a || !b) return json({ error: "Unknown fighter." }, 404);

      const toStats = (c: any) => ({
        slug: c.slug, name: c.name, strength: c.strength, mental: c.mental, weapon: c.weapon,
        agility: c.agility, experience: c.experience, age: c.age, maxAge: c.max_age, vigor: c.vigor as Vigor,
      });
      const result = resolveFight(toStats(a), toStats(b));
      const canon = canonNote(a.slug, b.slug);

      if (platform.writable) {
        q("INSERT INTO fights (winner_id, loser_id, winner_power, loser_power) VALUES (?,?,?,?)").run(
          result.winner.slug === a.slug ? a.id : b.id,
          result.winner.slug === a.slug ? b.id : a.id,
          result.winner.power, result.loser.power,
        );
        // The chronicle is bounded: db/duels.db is committed and bundled into
        // the Worker, so it cannot carry every duel ever fought. Trim in
        // batches so the duel path stays cheap. MAX(id) still counts them all.
        fightsSinceTrim++;
        if (fightsSinceTrim >= FIGHT_SLACK) {
          fightsSinceTrim = 0;
          trimFights(db);
        }
      }
      return json(canon ? { ...result, canon } : result);
    }

    if (path === "/api/fights") {
      if (!platform.writable) return json([]); // history is client-side on serverless
      const rows = q(`SELECT w.name AS winner, l.name AS loser, f.fought_at
                      FROM fights f
                      JOIN characters w ON w.id = f.winner_id
                      JOIN characters l ON l.id = f.loser_id
                      ORDER BY f.id DESC LIMIT 8`).all();
      return json(rows);
    }

    if (path === "/api/nightshift") {
      // Read the shift window and all session reports from data/nightshift/.
      // dataFs is the platform's view of the data/ directory.
      const window = shiftWindow(platform.dataFs);
      const shift = readNightShift(platform.dataFs, window);
      return json(shift, 200, { "cache-control": "public, max-age=5" });
    }

    if (path === "/api/stats") {
      const n = q("SELECT COUNT(*) AS n FROM characters").get().n;
      if (platform.writable) {
        // MAX(id), not COUNT(*): the rows are trimmed to keep the table
        // bounded, but the highest id still counts every duel ever judged.
        const f = fightTotal(db);
        return json({ characters: n, fights: f, weights: WEIGHTS });
      }
      // Deterministic read-only payloads cache safely at the edge.
      return json({ characters: n, fights: 0, weights: WEIGHTS, readonly: true },
        200, { "cache-control": GUIDE_CACHE });
    }

    // ── Reader addition requests ──
    if (path === "/api/request" && req.method === "POST") {
      const raw = req.body as Partial<RequestPayload> | null;
      const kind = oneLine(raw?.kind).slice(0, 20);
      const p: Required<RequestPayload> = {
        kind: REQUEST_KINDS.has(kind) ? kind : "other",
        name: oneLine(raw?.name),
        meaning: prose(raw?.meaning),
        book: oneLine(raw?.book),
        email: oneLine(raw?.email),
      };
      if (!p.name || p.name.length > 80) return json({ error: "A name of 1–80 letters, if you please." }, 400);
      if (!p.meaning || p.meaning.length > 1200) return json({ error: "Say a little about it — up to 1200 letters." }, 400);
      if (p.book.length > 120) return json({ error: "Where it appears is too long to carry." }, 400);
      if (p.email.length > 80) return json({ error: "That reply address is too long to carry." }, 400);
      if (p.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email)) return json({ error: "That reply address doesn't look right." }, 400);
      const how = await deliverRequest(p);
      // The local book keeps a log of every request, sent or not. A read-only
      // deployment with no delivery configured must refuse instead of losing it.
      if (platform.writable) {
        q("INSERT INTO requests (kind, name, meaning, book, email, delivered) VALUES (?,?,?,?,?,?)")
          .run(p.kind, p.name, p.meaning, p.book, p.email, how ?? "");
      } else if (!how && !platform.requestEmail) {
        return json({ error: "The post is not running yet — no email is configured on this deployment." }, 503);
      }
      return json({ ok: true, delivered: !!how, how, mailto: mailtoLink(p, platform.requestEmail || "") }, 201);
    }

    // ── Guide ──
    if (path.startsWith("/api/guide/")) {
      const rest = path.slice("/api/guide/".length);
      const cache = { "cache-control": GUIDE_CACHE };

      if (rest.startsWith("character/")) {
        const s = readSlug(rest.slice("character/".length), "Unknown character.");
        if ("error" in s) return json({ error: s.error }, s.status);
        const slug = s.slug;
||||||| 883dc17
        const slug = decodeURIComponent(rest.slice("character/".length));
        const slug = decodeSegment(rest.slice("character/".length));
        if (!slug) return json({ error: "Unknown character." }, 404);
||||||| 8f85c97
        const slug = decodeURIComponent(rest.slice("character/".length));
        const slug = slugParam(rest.slice("character/".length));
        if (!slug) return json({ error: "Unknown character." }, 404);
        // Old guide links for the fighters that were split into two forms.
        // They still name a real being, so they resolve to the nearer of the
        // two rather than 404. hasOwn keeps a prototype key ("constructor",
        // "__proto__") out of the redirect.
        const moved = Object.hasOwn(LEGACY_CHARACTER_SLUGS, slug) ? LEGACY_CHARACTER_SLUGS[slug] : undefined;
        if (moved) return { type: "redirect", status: 308, location: `/api/guide/character/${moved}`, headers: cache };
        const c = q(`SELECT slug, name, species, faction, aliases, guide_desc, guide_deep, blurb, power, books
                     FROM characters WHERE slug = ?`).get(slug);
        if (!c) return json({ error: "Unknown character." }, 404);
        const home = (() => { const s = placeData().home.get(c.slug); return s ? { slug: s, name: placeNameOf(s) } : null; })();
        // Book-settled duels this character is in - O(1) lookup from pre-built map
        ensureBookDuelsByChar();
        const bookDuels = bookDuelsByChar!.get(c.slug) ?? [];
||||||| e2331f5
        // Book-settled duels this character is in
        const bookDuels: { opponent: string; winner: string; how: string; src: string; kind: string }[] = [];
        for (const [key, outcome] of BOOK_OUTCOME_LOOKUP) {
          const [a, b] = key.split("|");
          if (a === c.slug || b === c.slug) {
            bookDuels.push({
              opponent: a === c.slug ? b : a,
              winner: outcome.winner,
              how: outcome.how,
              src: outcome.src,
              kind: outcome.kind,
            });
          }
        }
        const bookDuels = bookDuelsFor(c.slug);
        return json({
          slug: c.slug, name: c.name, species: c.species, faction: c.faction, power: c.power,
          kind: kindOf(c.slug, c.species),
          aliases: (c.aliases || "").split(",").map((a: string) => a.trim()).filter(Boolean),
          books: (c.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean),
          desc_html: linkify(c.guide_desc || c.blurb, c.slug),
          deep_html: c.guide_deep ? linkify(c.guide_deep, c.slug) : "",
          relations: relationsForRows(c.slug, q("SELECT owner, other, relation, note FROM relations").all() as RelationRow[], nameOf),
          home,
          bookDuels,
        }, 200, cache);
      }

      if (rest.startsWith("place/")) {
        const s = readSlug(rest.slice("place/".length), "Unknown place.");
        if ("error" in s) return json({ error: s.error }, s.status);
        const p = q(`SELECT slug, name, type, region, books, description, deep FROM places WHERE slug = ?`).get(s.slug);
||||||| 883dc17
        const slug = decodeURIComponent(rest.slice("place/".length));
||||||| 8f85c97
        const slug = decodeURIComponent(rest.slice("place/".length));
        const slug = slugParam(rest.slice("place/".length));
        if (!slug) return json({ error: "Unknown place." }, 404);
        const p = q(`SELECT slug, name, type, region, books, description, deep FROM places WHERE slug = ?`).get(slug);
        const slug = decodeSegment(rest.slice("place/".length));
        if (!slug) return json({ error: "Unknown place." }, 404);
        const p = q(`SELECT slug, name, type, region, books, description, deep FROM places WHERE slug = ?`).get(slug);
        if (!p) return json({ error: "Unknown place." }, 404);
        return json({
          ...p,
          desc_html: linkify(p.description, p.slug),
          deep_html: p.deep ? linkify(p.deep, p.slug) : "",
          books: (p.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean),
          notables: topNotables(placeData().notables.get(slug) ?? []).map((c: any) => ({
            slug: c.slug, name: c.name, species: c.species, power: c.power,
          })),
        }, 200, cache);
      }

      if (rest.startsWith("article/")) {
        const s = readSlug(rest.slice("article/".length), "Unknown article.");
        if ("error" in s) return json({ error: s.error }, s.status);
        const a = q("SELECT slug, title, kicker, body FROM articles WHERE slug = ?").get(s.slug);
||||||| 883dc17
        const slug = decodeURIComponent(rest.slice("article/".length));
||||||| 8f85c97
        const slug = decodeURIComponent(rest.slice("article/".length));
        const slug = slugParam(rest.slice("article/".length));
        if (!slug) return json({ error: "Unknown article." }, 404);
        const a = q("SELECT slug, title, kicker, body FROM articles WHERE slug = ?").get(slug);
        const slug = decodeSegment(rest.slice("article/".length));
        const a = slug ? q("SELECT slug, title, kicker, body FROM articles WHERE slug = ?").get(slug) : undefined;
        if (!a) return json({ error: "Unknown article." }, 404);
        const html = linkify(a.body)
          .split(/\n\n+/).map((p: string) => `<p>${p.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>")}</p>`).join("");
        return json({ slug: a.slug, title: a.title, kicker: a.kicker, html }, 200, cache);
      }

      if (rest === "dictionary") {
        if (req.method === "POST") {
          // A reader adds a word to the book. The local server keeps it in the
          // dictionary; the read-only deployment answers 405 and the client
          // keeps the entry in its localStorage instead.
          if (!platform.writable)
            return json({ error: "The library is locked — additions are kept in your browser." }, 405);
          const raw = req.body as { word?: unknown; gloss?: unknown; origin?: unknown } | null;
          const word = oneLine(raw?.word);
          const gloss = oneLine(raw?.gloss);
          const origin = oneLine(raw?.origin);
          if (!word || word.length > 60) return json({ error: "A word of 1–60 letters, if you please." }, 400);
          if (!gloss || gloss.length > 400) return json({ error: "A meaning of 1–400 letters, if you please." }, 400);
          if (origin.length > 40) return json({ error: "The origin label is too long." }, 400);
          const norm = normalize(word).replace(/[^a-z0-9]/g, "");
          if (!norm) return json({ error: "A word needs letters of the alphabet, if you please." }, 400);
          if (q("SELECT 1 FROM dictionary WHERE word_norm = ?").get(norm))
            return json({ error: "That word is already in the dictionary." }, 409);
          q("INSERT INTO dictionary (word, word_norm, gloss, origin, books, source) VALUES (?,?,?,?,?,'reader')")
            .run(word, norm, gloss, origin, "");
          glossaryCache = null; // a new word is searchable at once
          dictionaryCache = null; // invalidate cached payload
||||||| c6c48c4
          glossaryCache = null; // a new word is searchable at once
          // Note: glossaryCache would need rebuild, but this is reader-added
          return json({ word, gloss, origin, books: [], source: "reader" }, 201);
        }
        const { etag, body } = dictionaryPayload();
        const res = conditional(req, etag, body);
        if (res) return res;
        return json(JSON.parse(body), 200, cache);
||||||| c6c48c4
        return json(
          q("SELECT word, gloss, origin, books, source FROM dictionary ORDER BY word_norm").all()
            .map((d: any) => ({ ...d, books: (d.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean) })),
          200, cache,
        );
        // Optional query param for server-side filtering (reduces payload when searching)
        const filterQ = (req.query.get("q") ?? "").trim();
        if (filterQ) {
          const qnorm = normalize(filterQ).replace(/[^a-z0-9]/g, "");
          // Search word, gloss, and origin
          const rows = q("SELECT word, gloss, origin, books, source FROM dictionary").all();
          const filtered = rows
            .map((d: any) => ({ ...d, books: (d.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean) }))
            .filter((d: any) =>
              normalize(d.word).replace(/[^a-z0-9]/g, "").includes(qnorm) ||
              normalize(d.gloss).replace(/[^a-z0-9]/g, "").includes(qnorm) ||
              normalize(d.origin).replace(/[^a-z0-9]/g, "").includes(qnorm)
            );
          return json(filtered, 200, cache);
        }
        return json(
          q("SELECT word, gloss, origin, books, source FROM dictionary ORDER BY word_norm").all()
            .map((d: any) => ({ ...d, books: (d.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean) })),
          200, cache,
        );
      }

      if (rest === "index") {
        // One call to build the contents page: every person, place, article.
        return json({
          characters: q("SELECT slug, name, species FROM characters ORDER BY name").all(),
          places: q("SELECT slug, name, type, region FROM places ORDER BY name").all(),
          articles: q("SELECT slug, title, kicker FROM articles ORDER BY id").all(),
        }, 200, cache);
      }

      if (rest === "glossary") {
        // The whole index in one call: every person, place, word and article.
        // The search haystack stays on the server — the client filters on
        // name, aliases and gloss alone, so shipping it would double the payload.
        const { etag, body } = glossaryPayload();
        const res = conditional(req, etag, body);
        if (res) return res;
        return json(JSON.parse(body), 200, cache);
      }

      if (rest === "verse") {
        // The book's growing pages: riddles, chronicles, anthology, almanac.
        // Read fresh each time, so a new entry shows without a restart.
        const { etag, body } = versePayload(platform.dataFs);
        const res = conditional(req, etag, body);
        if (res) return res;
        return json(JSON.parse(body), 200, cache);
      }

      if (rest.startsWith("search")) {
        // One search over the whole glossary — names, aliases and glosses.
        // Cut at the door, exactly as /api/search is (see matcher.ts).
        const raw = clampQuery((req.query.get("q") ?? "").trim());
        if (!raw) return json([]);
        const hits = searchGlossary(glossary(), raw, 14);
        return json(hits.map((h) => ({
          kind: h.kind === "word" ? "dictionary" : h.kind,
          name: h.name, slug: h.slug, sub: h.sub, via: h.via,
        })), 200, cache);
      }
    }

    return json({ error: "Not found." }, 404);
  };
}