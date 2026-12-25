import { PLACE_LINK_ALIASES } from "../content/guide/world.js";
import { normalize } from "./species.js";

export interface PlaceRef {
  slug: string;
  name: string;
}

export interface PlaceChar {
  slug: string;
  name: string;
  species: string;
  faction: string;
  power: number;
}

// Factions that map to a canon home place even when the faction name is a
// people, house, or alternate place spelling.
const FACTION_PLACE_SLUGS: Record<string, string> = {
  "moria": "khazad-dum",
  "khazad dum": "khazad-dum",
  "lonely mountain": "erebor",
  "house of hador": "dor-lomin",
  "house of beor": "dorthonion",
  "haladin": "brethil",
  "gaurwaith": "amon-rudh",
  "beornings": "beorn-house",
  "eotheod": "framsburg",
  "easterlings": "rhun",
  "heavens": "valinor",
  "noldor": "tirion",
  "dunedain": "rivendell",
  "istari": "valinor",
  "fellowship": "rivendell",
  "wild wood": "nan-elmoth",
};

function normKey(s: string): string {
  return normalize(s).replace(/['’`-]+/g, " ").replace(/\s+/g, " ").trim();
}

function stripLeadingThe(s: string): string {
  return s.replace(/^the\s+/, "");
}

export function placeJoin(places: PlaceRef[], chars: PlaceChar[]): {
  homeByChar: Map<string, string>;
  notablesByPlace: Map<string, PlaceChar[]>;
} {
  const byKey = new Map<string, string>();
  const validSlugs = new Set<string>();

  const register = (phrase: string, slug: string) => {
    const k = normKey(phrase);
    if (k && !byKey.has(k)) byKey.set(k, slug);
    const bare = stripLeadingThe(k);
    if (bare && !byKey.has(bare)) byKey.set(bare, slug);
  };

  for (const p of places) {
    validSlugs.add(p.slug);
    register(p.slug.replace(/-/g, " "), p.slug);
    register(p.name, p.slug);
    // Names like "The Grey Havens (Mithlond)" — index both parts separately.
    const paren = p.name.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
    if (paren) {
      register(paren[1], p.slug);
      register(paren[2], p.slug);
    }
    for (const alias of PLACE_LINK_ALIASES[p.slug] ?? []) {
      register(alias, p.slug);
    }
  }

  for (const [k, slug] of Object.entries(FACTION_PLACE_SLUGS)) {
    if (validSlugs.has(slug) && !byKey.has(k)) {
      byKey.set(k, slug);
    }
  }

  const homeByChar = new Map<string, string>();
  const notablesByPlace = new Map<string, PlaceChar[]>();

  for (const c of chars) {
    const fKey = normKey(c.faction || "");
    if (!fKey) continue;
    const placeSlug = byKey.get(fKey) ?? byKey.get(stripLeadingThe(fKey));
    if (!placeSlug) continue;
    homeByChar.set(c.slug, placeSlug);
    let list = notablesByPlace.get(placeSlug);
    if (!list) {
      list = [];
      notablesByPlace.set(placeSlug, list);
    }
    list.push(c);
  }

  return { homeByChar, notablesByPlace };
}

export function topNotables<T extends { power: number }>(list: T[], limit = 12): T[] {
  // Bounded top-k selection instead of copy + full sort + slice: one pass over
  // the cast with a sorted buffer of at most `limit` entries, so a place page
  // no longer copies and sorts every fighter of a large faction just to show
  // the strongest dozen. Most cast members fail the "weaker than the current
  // worst kept entry" test in a single comparison. Equal powers keep their
  // original order (the old comparator sort was stable and the buffer inserts
  // after ties), so the output is identical to sort+slice.
  if (limit <= 0) return [];
  const top: T[] = [];
  for (const item of list) {
    const p = item.power;
    const n = top.length;
    // Full buffer: anything not strictly stronger than the weakest kept entry
    // is dropped, which is exactly what stable sort + slice would have done.
    if (n === limit && p <= top[n - 1].power) continue;
    // Full buffer: the weakest entry is overwritten by the first shift.
    let i = n < limit ? n : n - 1;
    while (i > 0 && top[i - 1].power < p) {
      top[i] = top[i - 1];
      i--;
    }
    top[i] = item;
  }
  return top;
}
