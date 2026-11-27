// ДДД Portrait-file matching - the single canonical rule ДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДДД
// Plain JavaScript on purpose: this one rule is needed by the Bun server, the
// Cloudflare Worker AND the build scripts, which run under both runtimes.
// Every consumer resolves portraits through these two functions, so a change
// here (like the Mablung alias collision) is a change everywhere at once.
//
// A character's portrait is images/<file> when the file's stem normalizes to
// the character's slug, full name, or any alias - case, accents, spaces and
// apostrophes are all ignored.

/**
 * @param {unknown} s
 * @returns {string}
 */
const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/**
 * @param {string} s
 * @returns {string}
 */
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

/**
 * Every normalized key a portrait file may be named after for `char`.
 * Accepts the alias list under either `aliasesNorm` or the database's
 * `aliases_norm` column name, so callers can pass a raw row straight through.
 * Also accepts array format from src/content/roster.ts: [name, aliases, ...]
 *
 * @param {{ slug?: string, name?: string, aliasesNorm?: string, aliases_norm?: string } | [string, string, ...]} char
 * @returns {Set<string>}
 */
export function portraitKeys(char) {
  let slug, name, aliasList;
  if (typeof char === "object" && !Array.isArray(char)) {
    // Object format: { slug, name, aliasesNorm | aliases_norm }
    slug = char.slug;
    name = char.name;
    aliasList = char.aliasesNorm ?? char.aliases_norm ?? "";
  } else if (Array.isArray(char)) {
    // Array format: [name, aliases, species, faction, ...]
    name = char[0];
    aliasList = char[1] ?? "";
    // Derive slug from name: normalize accents, lowercase, replace non-alphanumeric with -
    slug = normalize(name).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  } else {
    slug = String(char);
    name = String(char);
    aliasList = "";
  }
  const keys = new Set([clean(normalize(slug)), clean(normalize(name))]);
  for (const a of String(aliasList).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  return keys;
}

const PORTRAIT_EXTENSION = /\.(png|jpe?g|webp|gif|svg)$/i;
const PORTRAIT_INDEX_CACHE = new WeakMap();

/**
 * Index an immutable image-file snapshot by normalized stem. The original
 * matching rule scans every file for every fighter; sharing this index means
 * each filename is normalized once even when the roster contains many
 * fighters and aliases.
 *
 * @param {string[]} files
 * @returns {Map<string, { file: string, order: number }>}
 */
function portraitIndex(files) {
  const cached = PORTRAIT_INDEX_CACHE.get(files);
  if (cached) return cached;

  const index = new Map();
  for (let order = 0; order < files.length; order++) {
    const file = files[order];
    if (!PORTRAIT_EXTENSION.test(file)) continue;
    const stem = clean(normalize(file.replace(/\.[^.]+$/, "")));
    // Preserve the old first-file-wins behavior for duplicate stems.
    if (!index.has(stem)) index.set(stem, { file, order });
  }
  PORTRAIT_INDEX_CACHE.set(files, index);
  return index;
}

/**
 * The first of `files` (image filenames) that matches one of `keys`, or null.
 * The selected file retains directory order, so alias collisions behave exactly
 * as they did when the list was scanned directly.
 *
 * @param {string[]} files
 * @param {Set<string>} keys
 * @returns {string | null}
 */
export function matchPortraitFile(files, keys) {
  const index = portraitIndex(files);
  let match = null;
  for (const key of keys) {
    const candidate = index.get(key);
    if (candidate && (!match || candidate.order < match.order)) match = candidate;
  }
  return match?.file ?? null;
}

export const IMG_MIME = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
  ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml",
};