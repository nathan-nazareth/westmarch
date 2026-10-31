// ─── Place ↔ faction join (runtime-agnostic: Bun & Node) ───────────────────
// Which fighters "belong" to which place page, derived from the roster's
// faction field — no new data. A faction joins a place when its normalized
// form matches the place's display name (parentheticals stripped), the
// parenthetical itself, the place's slug, or one of its curated common names
// (PLACE_LINK_ALIASES). Covers ~172 of 235 fighters; the rest belong to
// peoples and houses with no single place (the Fellowship, the Noldor…)
// and simply get no homeland link.

import { PLACE_LINK_ALIASES } from "../content/guide/world.js";

export interface PlaceLite { slug: string; name: string }
export interface CharLite { slug: string; name: string; species: string; faction: string; power: number }

// Normalize a display name to a join key: strip diacritics, lowercase,
// drop parentheticals, drop a leading "the", keep [a-z0-9].
export function factionKey(f: string): string {
  return f
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s*\([^)]*\)\s*/g, " ")
    .replace(/^the\s+/, "")
    .replace(/[^a-z0-9]+/g, "");
}

export interface PlaceJoin {
  homeByChar: Map<string, string>;               // char slug -> place slug
  notablesByPlace: Map<string, CharLite[]>;      // place slug -> fighters
}

export function placeJoin(places: PlaceLite[], chars: CharLite[]): PlaceJoin {
  const byKey = new Map<string, string>();
  const add = (raw: string, slug: string) => {
    const k = factionKey(raw);
    if (k && !byKey.has(k)) byKey.set(k, slug);
  };
  for (const p of places) {
    add(p.name, p.slug);
    const paren = p.name.match(/\(([^)]+)\)/);
    if (paren) add(paren[1], p.slug);
    add(p.slug, p.slug);
    for (const alias of PLACE_LINK_ALIASES[p.slug] || []) add(alias, p.slug);
  }

  const homeByChar = new Map<string, string>();
  const notablesByPlace = new Map<string, CharLite[]>();
  for (const c of chars) {
    const slug = byKey.get(factionKey(c.faction));
    if (!slug) continue;
    homeByChar.set(c.slug, slug);
    let list = notablesByPlace.get(slug);
    if (!list) notablesByPlace.set(slug, (list = []));
    list.push(c);
  }
  return { homeByChar, notablesByPlace };
}

/** The place page's cast: strongest first, capped. */
export function topNotables(list: CharLite[], n = 12): CharLite[] {
  return [...list].sort((a, b) => b.power - a.power).slice(0, n);
}
