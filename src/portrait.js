// ─── Portrait-file matching — the single canonical rule ────────────────────
// Plain JavaScript on purpose: this one rule is needed by the Bun server, the
// Cloudflare Worker AND the build scripts, which run under both runtimes.
// Every consumer resolves portraits through these two functions, so a change
// here (like the Mablung alias collision) is a change everywhere at once.
//
// A character's portrait is images/<file> when the file's stem normalizes to
// the character's slug, full name, or any alias — case, accents, spaces and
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
 *
 * @param {{ slug?: string, name?: string, aliasesNorm?: string, aliases_norm?: string }} char
 * @returns {Set<string>}
 */
export function portraitKeys(char) {
  const { slug, name } = char;
  const aliasList = char.aliasesNorm ?? char.aliases_norm ?? "";
  const keys = new Set([clean(normalize(slug)), clean(normalize(name))]);
  for (const a of String(aliasList).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  return keys;
}

/**
 * The first of `files` (image filenames) that matches one of `keys`, or null.
 *
 * @param {string[]} files
 * @param {Set<string>} keys
 * @returns {string | null}
 */
export function matchPortraitFile(files, keys) {
  for (const f of files) {
    if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (keys.has(stem)) return f;
  }
  return null;
}

export const IMG_MIME = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png",
  ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml",
};
