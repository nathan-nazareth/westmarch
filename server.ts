// ─── Westmarch server (Bun, zero dependencies) ─────────────────────────────
import { join, extname } from "node:path";
import { existsSync, readdirSync } from "node:fs";
import { db, ensureSeeded } from "./src/db.js";
import { resolveFight, WEIGHTS } from "./src/combat.js";
import { normalize } from "./src/species.js";
import { scoreMatch } from "./src/matcher.js";
import { canonNote } from "./src/canon-duels.js";
import { placeJoin, topNotables } from "./src/places.js";
import { makeLinker, BOOK_NAMES } from "./src/linker.js";
import { PLACE_LINK_ALIASES } from "./src/guide-world.js";
import { deliverRequest, mailtoLink, type RequestPayload } from "./src/request-mail.js";
import { relationsFor as relationsForRows, type RelationRow } from "./src/relations.js";
import { buildGlossary, searchGlossary, type GlossaryEntry } from "./src/glossary.js";
import { kindOf } from "./src/gender.js";
import { readVerseDocs } from "./src/verse.js";
import type { Vigor } from "./src/species.js";

await ensureSeeded();

const PORT = Number(process.env.PORT ?? 3000);
const ROOT = import.meta.dir;
const IMAGES = join(ROOT, "images");
const PUBLIC = join(ROOT, "public");

type Char = {
  id: number; name: string; slug: string; aliases: string; species: string; faction: string;
  strength: number; mental: number; weapon: number; agility: number; experience: number;
  age: number; max_age: number; vigor: string; power: number; blurb: string;
};

// ── Portrait: real image if the user dropped one in images/, else a generated SVG ──
const IMG_EXTS = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"];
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
  "Petty-dwarf": ["#33261a", "#b3894a"], "Drúedain": ["#2c3320", "#7a9a5a"],
  Hound: ["#33261a", "#c9986b"],
};

function hashCode(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

// ── Guide glue: DB-backed linker & relations (shared logic in src/) ──
// Link phrases use the RAW (properly capitalised) name and aliases — the
// linker matches case-sensitively, so "Mithrandir" in text must be a phrase.
let linkifyFn: ((t: string, selfSlug?: string) => string) | null = null;
function linkify(text: string, selfSlug?: string): string {
  if (!linkifyFn) {
    const entities: { slug: string; kind: "character" | "place"; phrase: string }[] = [];
    for (const c of db.query("SELECT slug, name, aliases FROM characters").all() as any[]) {
      entities.push({ slug: c.slug, kind: "character", phrase: c.name });
      for (const a of (c.aliases || "").split(",")) {
        const t = a.trim();
        if (t.length >= 6) entities.push({ slug: c.slug, kind: "character", phrase: t });
      }
    }
    for (const p of db.query("SELECT slug, name FROM places").all() as any[]) {
      entities.push({ slug: p.slug, kind: "place", phrase: p.name });
      for (const t of PLACE_LINK_ALIASES[p.slug] || []) {
        entities.push({ slug: p.slug, kind: "place", phrase: t });
      }
    }
    linkifyFn = makeLinker(entities);
  }
  return linkifyFn(text, selfSlug);
}

const nameOf = (slug: string) =>
  (db.query("SELECT name FROM characters WHERE slug = ?").get(slug) as any)?.name ?? null;
function relationsFor(slug: string) {
  const rows = db.query("SELECT owner, other, relation, note FROM relations").all() as RelationRow[];
  return relationsForRows(slug, rows, nameOf);
}

// ── Place ↔ faction join (lazy, shared logic in src/places.ts) ──
let placesData: { home: Map<string, string>; notables: Map<string, any[]> } | null = null;
function placeData() {
  if (!placesData) {
    const places = db.query("SELECT slug, name FROM places").all() as any[];
    const chars = db.query("SELECT slug, name, species, faction, power FROM characters").all() as any[];
    const j = placeJoin(places, chars);
    placesData = { home: j.homeByChar, notables: j.notablesByPlace };
  }
  return placesData;
}
const placeNameOf = (slug: string) =>
  (db.query("SELECT name FROM places WHERE slug = ?").get(slug) as any)?.name ?? null;

// ── Glossary of Middle-earth (one index of everything worth looking up) ────
// Built once from the live tables and cached; the reader-added words from the
// dictionary are folded in too, so a word inked in tonight is searchable now.
let glossaryCache: GlossaryEntry[] | null = null;
function glossary(): GlossaryEntry[] {
  if (!glossaryCache) {
    glossaryCache = buildGlossary({
      characters: db.query("SELECT slug, name, aliases, species, faction, guide_desc, blurb, books FROM characters").all() as any[],
      places: db.query("SELECT slug, name, type, region, description, deep, books FROM places").all() as any[],
      words: db.query("SELECT word, gloss, origin, books, source FROM dictionary").all() as any[],
      articles: db.query("SELECT slug, title, kicker, body FROM articles").all() as any[],
    });
  }
  return glossaryCache;
}

function portraitSVG(c: Char): string {
  const [dark, light] = SVG_PALETTES[c.species] ?? ["#222", "#999"];
  const hue = hashCode(c.slug) % 36 - 18; // slight per-character variation
  const initials = c.name.split(/[\s-]+/).filter((w) => !["of", "the"].includes(w.toLowerCase())).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="480" viewBox="0 0 400 480">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${dark}"/>
      <stop offset="1" stop-color="${light}" stop-opacity="0.55"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.38" r="0.5">
      <stop offset="0" stop-color="${light}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${light}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="400" height="480" fill="#0d0b08"/>
  <rect width="400" height="480" fill="url(#g)" transform="rotate(${hue} 200 240) scale(1.4)" transform-origin="200 240"/>
  <rect width="400" height="480" fill="url(#glow)"/>
  <circle cx="200" cy="210" r="105" fill="none" stroke="${light}" stroke-opacity="0.5" stroke-width="3"/>
  <text x="200" y="252" text-anchor="middle" font-family="Georgia, serif" font-size="120" fill="${light}" fill-opacity="0.9">${initials}</text>
  <text x="200" y="392" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="#f0e6d2">${c.name}</text>
  <text x="200" y="424" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-style="italic" fill="${light}" fill-opacity="0.8">${c.species} · ${c.faction}</text>
</svg>`;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8" } });

// ── /api/roster: the whole arena in one ETag-cached payload ──
// The client bootstraps from this single request (further session loads come
// from sessionStorage) so every search, pick and stat render is instant.
const rosterHash = (s: string): string => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
};
let rosterCache: { etag: string; body: string } | null = null;

function rosterPayload(): { etag: string; body: string } {
  const characters = (
    db.query(`SELECT slug, name, aliases, species, faction, strength, mental, weapon, agility,
                     experience, age, max_age, vigor, power, blurb FROM characters ORDER BY name_norm`)
      .all() as any[]
  ).map((c) => ({
    slug: c.slug, name: c.name, aliases: c.aliases, species: c.species, faction: c.faction,
    kind: kindOf(c.slug, c.species),
    strength: c.strength, mental: c.mental, weapon: c.weapon, agility: c.agility,
    experience: c.experience, age: c.age, maxAge: c.max_age, vigor: c.vigor,
    power: c.power, blurb: c.blurb,
  }));
  const body = JSON.stringify({
    v: rosterHash(`${characters.length}:${characters.map((c) => c.power).join(",")}`),
    weights: WEIGHTS,
    characters,
    readonly: false,
  });
  const etag = `"${rosterHash(body)}"`;
  if (!rosterCache || rosterCache.etag !== etag) rosterCache = { etag, body };
  return rosterCache;
}

// ── Fuzzy search scoring lives in src/matcher.ts (shared with the Vercel handler) ──

Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const path = url.pathname;

    try {
      // ── API ──
      if (path === "/api/roster") {
        const { etag, body } = rosterPayload();
        if (req.headers.get("if-none-match") === etag) return new Response(null, { status: 304, headers: { etag } });
        return new Response(body, {
          headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=300", etag },
        });
      }

      if (path === "/api/search") {
        const raw = (url.searchParams.get("q") ?? "").trim();
        const qn = normalize(raw);
        if (!qn) return json([]);
        const all = db.query(
          "SELECT name, slug, species, faction, power, name_norm, aliases_norm FROM characters"
        ).all() as any[];

        const scored = all.map((c) => ({ c, score: scoreMatch(c, qn) }))
          .filter((x) => x.score > 0)
          .sort((a, b) => b.score - a.score || b.c.power - a.c.power);

        return json(scored.slice(0, 8).map(({ c }) => ({
          name: c.name, slug: c.slug, species: c.species, faction: c.faction, power: c.power,
        })));
      }

      if (path.startsWith("/api/character/")) {
        const slug = decodeURIComponent(path.slice("/api/character/".length));
        const c = db.query("SELECT * FROM characters WHERE slug = ?").get(slug);
        if (!c) return json({ error: "No such warrior." }, 404);
        return json(c);
      }

      if (path.startsWith("/api/portrait/")) {
        const slug = decodeURIComponent(path.slice("/api/portrait/".length));
        const c = db.query("SELECT * FROM characters WHERE slug = ?").get(slug) as Char | undefined;
        if (!c) return new Response("Not found", { status: 404 });
        // Match images by slug, full name, or any alias — case/space/apostrophe insensitive.
        const clean = (s: string) => s.replace(/[^a-z0-9]+/g, "");
        const variants = new Set<string>([clean(c.slug), clean(normalize(c.name))]);
        for (const a of (c.aliases_norm ?? "").split(",")) {
          const t = clean(a.trim());
          if (t) variants.add(t);
        }
        let served: Response | null = null;
        for (const f of readdirSync(IMAGES)) {
          if (!IMG_EXTS.includes(extname(f).toLowerCase())) continue;
          const stem = normalize(f.replace(/\.[^.]+$/, "")).replace(/[^a-z0-9]+/g, "");
          if (variants.has(stem)) {
            served = new Response(Bun.file(join(IMAGES, f)), {
              headers: { "content-type": IMG_MIME[extname(f).toLowerCase()], "cache-control": "public, max-age=86400" },
            });
            break;
          }
        }
        if (served) return served;
        return new Response(portraitSVG(c), {
          headers: { "content-type": "image/svg+xml; charset=utf-8", "cache-control": "public, max-age=86400" },
        });
      }

      if (path === "/api/fight" && req.method === "POST") {
        const body = (await req.json().catch(() => null)) as { a?: string; b?: string } | null;
        if (!body?.a || !body?.b) return json({ error: "Provide two fighters." }, 400);
        if (body.a === body.b) return json({ error: "A warrior cannot duel himself." }, 400);
        const a = db.query("SELECT * FROM characters WHERE slug = ?").get(body.a) as Char | undefined;
        const b = db.query("SELECT * FROM characters WHERE slug = ?").get(body.b) as Char | undefined;
        if (!a || !b) return json({ error: "Unknown fighter." }, 404);

        const toStats = (c: Char) => ({
          slug: c.slug, name: c.name, strength: c.strength, mental: c.mental, weapon: c.weapon,
          agility: c.agility, experience: c.experience, age: c.age, maxAge: c.max_age, vigor: c.vigor as Vigor,
        });
        const result = resolveFight(toStats(a), toStats(b));
        const canon = canonNote(a.slug, b.slug);

        db.query(
          "INSERT INTO fights (winner_id, loser_id, winner_power, loser_power) VALUES (?,?,?,?)"
        ).run(
          result.winner.slug === a.slug ? a.id : b.id,
          result.winner.slug === a.slug ? b.id : a.id,
          result.winner.power, result.loser.power
        );

        return json(canon ? { ...result, canon } : result);
      }

      if (path === "/api/fights") {
        const rows = db.query(`
          SELECT w.name AS winner, l.name AS loser, f.fought_at
          FROM fights f
          JOIN characters w ON w.id = f.winner_id
          JOIN characters l ON l.id = f.loser_id
          ORDER BY f.id DESC LIMIT 8`).all();
        return json(rows);
      }

      if (path === "/api/stats") {
        const n = (db.query("SELECT COUNT(*) AS n FROM characters").get() as { n: number }).n;
        const f = (db.query("SELECT COUNT(*) AS n FROM fights").get() as { n: number }).n;
        return json({ characters: n, fights: f, weights: WEIGHTS });
      }

      // ── Reader addition requests ──
      if (path === "/api/request" && req.method === "POST") {
        const body = (await req.json().catch(() => null)) as Partial<RequestPayload> | null;
        const p: RequestPayload = {
          kind: (body?.kind ?? "other").trim().slice(0, 20) || "other",
          name: (body?.name ?? "").trim().replace(/\s+/g, " "),
          meaning: (body?.meaning ?? "").trim(),
          book: (body?.book ?? "").trim(),
          email: (body?.email ?? "").trim(),
        };
        if (!p.name || p.name.length > 80) return json({ error: "A name of 1–80 letters, if you please." }, 400);
        if (!p.meaning || p.meaning.length > 1200) return json({ error: "Say a little about it — up to 1200 letters." }, 400);
        if (p.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email)) return json({ error: "That reply address doesn't look right." }, 400);
        const how = await deliverRequest(p);
        // The local book keeps a log of every request, sent or not.
        db.query("INSERT INTO requests (kind, name, meaning, book, email, delivered) VALUES (?,?,?,?,?,?)")
          .run(p.kind, p.name, p.meaning, p.book, p.email, how ?? "");
        return json({ ok: true, delivered: !!how, how, mailto: mailtoLink(p, process.env.REQUEST_EMAIL || "") }, 201);
      }

      if (path.startsWith("/api/guide/")) {
        const rest = path.slice("/api/guide/".length);
        if (rest.startsWith("character/")) {
          const slug = decodeURIComponent(rest.slice("character/".length));
          const c = db.query("SELECT slug, name, species, faction, aliases, guide_desc, guide_deep, books FROM characters WHERE slug = ?").get(slug) as any;
          if (!c) return json({ error: "Unknown character." }, 404);
          return json({
            slug: c.slug, name: c.name, species: c.species, faction: c.faction,
            kind: kindOf(c.slug, c.species),
            aliases: (c.aliases || "").split(",").map((a: string) => a.trim()).filter(Boolean),
            books: (c.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean),
            desc_html: linkify(c.guide_desc || c.blurb, c.slug),
            deep_html: c.guide_deep ? linkify(c.guide_deep, c.slug) : "",
            relations: relationsFor(c.slug),
            home: (() => { const s = placeData().home.get(c.slug); return s ? { slug: s, name: placeNameOf(s) } : null; })(),
          });
        }
        if (rest.startsWith("place/")) {
          const slug = decodeURIComponent(rest.slice("place/".length));
          const p = db.query("SELECT slug, name, type, region, books, description, deep FROM places WHERE slug = ?").get(slug) as any;
          if (!p) return json({ error: "Unknown place." }, 404);
          return json({ ...p, desc_html: linkify(p.description, p.slug), deep_html: p.deep ? linkify(p.deep, p.slug) : "", books: (p.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean),
            notables: topNotables(placeData().notables.get(slug) ?? []).map((c: any) => ({ slug: c.slug, name: c.name, species: c.species, power: c.power })) });
        }
        if (rest.startsWith("article/")) {
          const slug = decodeURIComponent(rest.slice("article/".length));
          const a = db.query("SELECT slug, title, kicker, body FROM articles WHERE slug = ?").get(slug) as any;
          if (!a) return json({ error: "Unknown article." }, 404);
          const html = linkify(a.body)
            .split(/\n\n+/).map((p: string) => `<p>${p.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>")}</p>`).join("");
          return json({ slug: a.slug, title: a.title, kicker: a.kicker, html });
        }
        if (rest === "dictionary") {
          if (req.method === "POST") {
            // A reader adds a word to the book. Local server only — the
            // read-only serverless build answers 405 and the client keeps
            // the entry in localStorage instead.
            const body = (await req.json().catch(() => null)) as { word?: string; gloss?: string; origin?: string } | null;
            const word = (body?.word ?? "").trim().replace(/\s+/g, " ");
            const gloss = (body?.gloss ?? "").trim();
            const origin = (body?.origin ?? "").trim();
            if (!word || word.length > 60) return json({ error: "A word of 1–60 letters, if you please." }, 400);
            if (!gloss || gloss.length > 400) return json({ error: "A meaning of 1–400 letters, if you please." }, 400);
            if (origin.length > 40) return json({ error: "The origin label is too long." }, 400);
            const norm = normalize(word).replace(/[^a-z0-9]/g, "");
            if (db.query("SELECT 1 FROM dictionary WHERE word_norm = ?").get(norm))
              return json({ error: "That word is already in the dictionary." }, 409);
            db.query("INSERT INTO dictionary (word, word_norm, gloss, origin, books, source) VALUES (?,?,?,?,?,'reader')")
              .run(word, norm, gloss, origin, "");
            glossaryCache = null; // a new word is searchable at once
            return json({ word, gloss, origin, books: [], source: "reader" }, 201);
          }
          return json(
            (db.query("SELECT word, gloss, origin, books, source FROM dictionary ORDER BY word_norm").all() as any[])
              .map((d) => ({ ...d, books: (d.books || "").split(",").filter(Boolean).map((b) => BOOK_NAMES[b]).filter(Boolean) }))
          );
        }
        if (rest === "index") {
          // One call to build the contents page: every person, place, article.
          return json({
            characters: db.query("SELECT slug, name, species FROM characters ORDER BY name").all(),
            places: db.query("SELECT slug, name, type, region FROM places ORDER BY name").all(),
            articles: db.query("SELECT slug, title, kicker FROM articles ORDER BY id").all(),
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
          // Read fresh each time, so a new entry shows without a restart.
          return json(readVerseDocs([join(ROOT, "data")]));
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

      // Guide SPA — every /guide path serves the same shell
      // ── Static files ──
      if (path === "/guide" || path.startsWith("/guide/")) {
        return new Response(Bun.file(join(PUBLIC, "guide.html")));
      }
      if (path.startsWith("/api/")) return json({ error: "Not found." }, 404);
      // The Red Book is the front door; the arena lives one door down.
      if (path === "/") return new Response(Bun.file(join(PUBLIC, "guide.html")));
      if (path === "/arena" || path === "/arena/") return new Response(Bun.file(join(PUBLIC, "arena.html")));
      const safe = path;
      const file = join(PUBLIC, safe);
      if (file.startsWith(PUBLIC) && existsSync(file)) return new Response(Bun.file(file));

      return new Response("Not found", { status: 404 });
    } catch (err) {
      console.error(err);
      return json({ error: "The Eye is watching. Try again." }, 500);
    }
  },
});

console.log(`⚔️📖 Westmarch — arena & Red Book — http://localhost:${PORT}`);
console.log(`   Drop fighter pictures into images/ (e.g. images/gandalf.jpg)`);
