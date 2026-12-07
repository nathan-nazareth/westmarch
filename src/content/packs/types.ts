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

/** A Red-Book character who never duels: [name, aliases, species, faction, books, blurb, guide desc, ending] */
export type FolkRow = [string, string, string, string, string, string, string, string];

/** A long-form article. */
export interface ArticleRow { slug: string; title: string; kicker?: string; body: string }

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
  /** Red-Book characters with no duel record — searchable, never duellable. */
  folk?: FolkRow[];

  dictionary?: DictionaryRow[];
  articles?: ArticleRow[];
  roster?: Row[];
  /** slug → extra search aliases (comma-separated), as in EXTRA_ALIASES. */
  aliases?: Record<string, string>;
  /** Slugs of women of Men, so their pages read "Woman". */
  females?: string[];
  relations?: RelationRow[];
  groups?: GroupRow[];
  /** Book-attested duel notes from the maintenance-era packs; the orphan
     canon-duels module was deleted but the data stays for a future reader. */
  canonDuels?: Record<string, { note: string; src: "h" | "l" | "s"; chronicle?: string }>;
  loreChecks?: unknown[];
}
