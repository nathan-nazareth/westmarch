// ─── Middle-earth Duels server (Bun, zero dependencies) ────────────────────
import { join, extname } from "node:path";
import { existsSync, readdirSync } from "node:fs";
import { db, ensureSeeded } from "./src/db";
import { resolveFight, powerScore, ageEffect, WEIGHTS } from "./src/combat";
import { normalize } from "./src/species";
import type { Vigor } from "./src/species";

ensureSeeded();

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

// ── Guide: auto-linker ──
// Every known name (and long alias) in a description becomes a link to its
// guide page. Built once at startup; first occurrence per entity per text.
type Entity = { slug: string; kind: "character" | "place" };
let linkRe: RegExp | null = null;
let linkMap: Map<string, Entity> | null = null;

function buildLinker() {
  linkMap = new Map();
  const add = (phrase: string, e: Entity) => {
    const p = phrase.trim();
    if (p.length < 3) return;
    if (!linkMap!.has(p)) linkMap!.set(p, e);
  };
  for (const c of db.query("SELECT slug, name, aliases_norm FROM characters").all() as any[]) {
    add(c.name, { slug: c.slug, kind: "character" });
    for (const a of (c.aliases_norm || "").split(",")) {
      const t = a.trim();
      if (t.length >= 6) add(t, { slug: c.slug, kind: "character" }); // skip nicknames like 'sam', 'tom'
    }
  }
  for (const p of db.query("SELECT slug, name FROM places").all() as any[]) {
    add(p.name, { slug: p.slug, kind: "place" });
  }
  const phrases = [...linkMap.keys()].sort((a, b) => b.length - a.length);
  linkRe = new RegExp("(" + phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "g");
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m] as string));
}

function linkify(text: string): string {
  if (!linkRe || !linkMap) buildLinker();
  const seen = new Set<string>();
  return esc(text).replace(linkRe!, (m) => {
    const e = linkMap!.get(m);
    if (!e || seen.has(e.slug)) return m;
    seen.add(e.slug);
    return `<a href="/guide/${e.kind}/${e.slug}">${m}</a>`;
  });
}

const BOOK_NAMES: Record<string, string> = { h: "The Hobbit", l: "The Lord of the Rings", s: "The Silmarillion" };

// ── Guide: relations graph ──
const REVERSE: Record<string, string> = {
  father: "child", mother: "child", child: "parent", ancestor: "kin", uncle: "kin",
  nephew: "kin", grandfather: "kin", spouse: "spouse", sibling: "sibling", cousin: "kin",
  kin: "kin", mentor: "student", student: "mentor", servant: "master", master: "servant",
  companion: "companion", ally: "ally", enemy: "enemy", slayer: "slain-by",
};

function relationsFor(slug: string) {
  const rows = db.query("SELECT owner, other, relation, note FROM relations").all() as any[];
  const parents = (s: string) => new Set(rows.filter((r) => r.owner === s && (r.relation === "father" || r.relation === "mother")).map((r) => r.other));
  const out: { other: string; name: string; relation: string; note: string }[] = [];
  const push = (other: string, relation: string, note: string) => {
    const c = db.query("SELECT name FROM characters WHERE slug = ?").get(other) as any;
    if (c) out.push({ other, name: c.name, relation, note });
  };
  for (const r of rows) {
    if (r.owner === slug) push(r.other, r.relation, r.note);
    else if (r.other === slug) push(r.owner, REVERSE[r.relation] ?? r.relation, r.note);
  }
  // auto siblings: anyone sharing a parent with slug
  const mine = parents(slug);
  for (const r of rows) {
    if (r.owner !== slug && (r.relation === "father" || r.relation === "mother") && mine.has(r.other)
        && parents(r.owner).size && !out.some((o) => o.other === r.owner)) {
      push(r.owner, "sibling", "");
    }
  }
  return out;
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

// ── Fuzzy search scoring ──
// Ranks each fighter's name/alias tokens against the query: exact > prefix >
// word match > substring > Levenshtein similarity (typo tolerance).
function lev(a: string, b: string): number {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

function scoreMatch(c: { name_norm: string; aliases_norm: string }, qn: string): number {
  const clean = (s: string) => s.replace(/[^a-z0-9]+/g, "");
  const qc = clean(qn);
  const tokens = [c.name_norm, ...(c.aliases_norm || "").split(",")]
    .map((t) => t.trim()).filter(Boolean);
  let best = 0;
  for (const t of tokens) {
    const tc = clean(t);
    if (!tc || !qc) continue;
    let s = 0;
    if (tc === qc) s = 100;
    else if (tc.startsWith(qc)) s = 85;
    else if (t.split(/[^a-z0-9]+/).includes(qn)) s = 80;
    else if (tc.includes(qc)) s = 70;
    else if (qc.length >= 3) {
      const sim = 1 - lev(qc, tc) / Math.max(qc.length, tc.length);
      if (sim >= 0.55) s = Math.round(sim * 60);
    }
    if (s > best) best = s;
  }
  return best;
}

Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const path = url.pathname;

    try {
      // ── API ──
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
              headers: { "content-type": IMG_MIME[extname(f).toLowerCase()] },
            });
            break;
          }
        }
        if (served) return served;
        return new Response(portraitSVG(c), {
          headers: { "content-type": "image/svg+xml; charset=utf-8", "cache-control": "public, max-age=60" },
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

        db.query(
          "INSERT INTO fights (winner_id, loser_id, winner_power, loser_power) VALUES (?,?,?,?)"
        ).run(
          result.winner.slug === a.slug ? a.id : b.id,
          result.winner.slug === a.slug ? b.id : a.id,
          result.winner.power, result.loser.power
        );

        return json(result);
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

      if (path.startsWith("/api/guide/")) {
        const rest = path.slice("/api/guide/".length);
        if (rest.startsWith("character/")) {
          const slug = decodeURIComponent(rest.slice("character/".length));
          const c = db.query("SELECT slug, name, species, faction, guide_desc, books FROM characters WHERE slug = ?").get(slug) as any;
          if (!c) return json({ error: "Unknown character." }, 404);
          return json({
            slug: c.slug, name: c.name, species: c.species, faction: c.faction,
            books: (c.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean),
            desc_html: linkify(c.guide_desc || c.blurb),
            relations: relationsFor(c.slug),
          });
        }
        if (rest.startsWith("place/")) {
          const slug = decodeURIComponent(rest.slice("place/".length));
          const p = db.query("SELECT slug, name, type, books, description FROM places WHERE slug = ?").get(slug) as any;
          if (!p) return json({ error: "Unknown place." }, 404);
          return json({ ...p, desc_html: linkify(p.description), books: (p.books || "").split(",").filter(Boolean).map((b: string) => BOOK_NAMES[b]).filter(Boolean) });
        }
        if (rest.startsWith("article/")) {
          const slug = decodeURIComponent(rest.slice("article/".length));
          const a = db.query("SELECT slug, title, body FROM articles WHERE slug = ?").get(slug) as any;
          if (!a) return json({ error: "Unknown article." }, 404);
          const html = linkify(a.body)
            .split(/\n\n+/).map((p: string) => `<p>${p.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>")}</p>`).join("");
          return json({ slug: a.slug, title: a.title, html });
        }
        if (rest.startsWith("search")) {
          const raw = (url.searchParams.get("q") ?? "").trim();
          const nq = normalize(raw);
          if (!nq) return json([]);
          const chars = (db.query("SELECT name, slug, species, name_norm, aliases_norm FROM characters").all() as any[])
            .map((c) => ({ c, score: scoreMatch(c, nq) })).filter((x) => x.score > 0)
            .sort((a, b) => b.score - a.score).slice(0, 8)
            .map(({ c }) => ({ kind: "character", name: c.name, slug: c.slug, sub: c.species }));
          const places = (db.query("SELECT slug, name, type FROM places").all() as any[])
            .filter((p) => normalize(p.name).includes(nq) || nq.includes(normalize(p.name)))
            .slice(0, 6).map((p) => ({ kind: "place", name: p.name, slug: p.slug, sub: p.type }));
          return json([...chars, ...places]);
        }
      }

      // Guide SPA — every /guide path serves the same shell
      // ── Static files ──
      if (path === "/guide" || path.startsWith("/guide/")) {
        return new Response(Bun.file(join(PUBLIC, "guide.html")));
      }
      const safe = path === "/" ? "/index.html" : path;
      const file = join(PUBLIC, safe);
      if (file.startsWith(PUBLIC) && existsSync(file)) return new Response(Bun.file(file));

      return new Response("Not found", { status: 404 });
    } catch (err) {
      console.error(err);
      return json({ error: "The Eye is watching. Try again." }, 500);
    }
  },
});

console.log(`⚔️  Middle-earth Duels — http://localhost:${PORT}`);
console.log(`   Drop fighter pictures into images/ (e.g. images/gandalf.jpg)`);
