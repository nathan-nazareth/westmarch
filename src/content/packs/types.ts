// ─── Content-pack types — the shape every night-shift session fills in ─────
// One file per session (session-01.ts … session-10.ts), one interface for
// all of them, merged in index.ts. Pure types — no runtime imports — so the
// packs can never form an import cycle with the content modules that read
// them.

/** A fighter: [name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, [maxAgeOverride?, vigourOverride?]] */
export type Row =
  | [string, string, string, string, number, number, number, number, number, number, string]
  | [string, string, string, string, number, number, number, number, number, number, string, [number, string]];

/** A place: [slug, name, type, books, description] */
export type PlaceRow = [string, string, string, string, string];

/** A dictionary word: [word, gloss, origin ("" or a language), books] */
export type DictionaryRow = [string, string, string, string];

/** A character's guide entry: [books, safe description, ending behind the lamp] */
export type GuideRow = [string, string, string];

/** A long-form article. */
export interface ArticleRow { slug: string; title: string; kicker?: string; body: string }

/** A book-attested duel note; src is the book it comes from.
 *  `chronicle` names the fighter the chronicle scores the stronger, when the
 *  note says so; the unit tests hold it to the arena's own order. */
export interface CanonDuelRow { note: string; src: "h" | "l" | "s"; chronicle?: string }

/** A canonical outcome the lore suite must keep green. */
export type LoreCheckRow = [string, string, ">" | "~", string];

/** [viewer, other, relation, note?] — "other is viewer's {relation}". */
export type RelationRow = [string, string, string, string?];

/** A named band of companions (edges are symmetric). */
export interface GroupRow { name: string; members: string[] }

/**
 * Everything a session may add, in one file. Fill in only the fields your
 * brief calls for; leave the rest empty. The merge in index.ts handles the
 * rest, and the seed's fail-fast checks reject anything that doesn't resolve.
 */
export interface Pack {
  id: string;
  title: string;
  /** One line: what this session is for. */
  scope: string;

  places?: PlaceRow[];
  /** Contents-page region → the slugs filed under it. */
  placeRegions?: Record<string, string[]>;
  /** The ending behind the lamp — required for every place you add. */
  placeDeep?: Record<string, string>;
  /** Other common names a place is called (used for search and auto-links). */
  placeAliases?: Record<string, string[]>;

  /** slug → guide entry. Merged OVER the base entries, so this is also how
   *  a session deepens an existing character's page. */
  characters?: Record<string, GuideRow>;

  dictionary?: DictionaryRow[];
  articles?: ArticleRow[];
  roster?: Row[];
  /** slug → extra search aliases (comma-separated), as in EXTRA_ALIASES. */
  aliases?: Record<string, string>;
  /** Slugs of women of Men, so their pages read "Woman". */
  females?: string[];
  relations?: RelationRow[];
  groups?: GroupRow[];
  /** key "slug-a|slug-b", both fighters already in the roster. */
  canonDuels?: Record<string, CanonDuelRow>;
  /** Both fighters must already be in the roster. */
  loreChecks?: LoreCheckRow[];
}
