// ─── Canonical portrait matching ───────────────────────────────────────────
// Single rule shared by the server, manifest generator, and Cloudflare prep:
// match a filename in images/ against a character's slug, name, or aliases,
// ignoring case, accents, spaces, and punctuation.

/** @type {Record<string, string>} */
export const IMG_MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

const norm = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

const clean = (s) => norm(s).replace(/[^a-z0-9]+/g, "");

/** Every normalized stem key that can claim a portrait for `c`. */
export function portraitKeys(c) {
  const keys = new Set();
  if (!c) return keys;
  if (c.slug) keys.add(clean(c.slug));
  if (c.name) keys.add(clean(c.name));
  const rawAliases = c.aliases_norm || c.aliases || "";
  for (const a of String(rawAliases).split(",")) {
    const k = clean(a);
    if (k) keys.add(k);
  }
  return keys;
}

const EXT_ORDER = new Map([
  [".png", 0],
  [".jpg", 1],
  [".jpeg", 2],
  [".webp", 3],
  [".gif", 4],
  [".svg", 5],
]);

/** Pick the matching image filename from `files` for `keys`, or null. */
export function matchPortraitFile(files, keys) {
  if (!files || !keys || keys.size === 0) return null;
  let best = null;
  let bestRank = Infinity;
  for (const f of files) {
    const dot = f.lastIndexOf(".");
    if (dot <= 0) continue;
    const ext = f.slice(dot).toLowerCase();
    const rank = EXT_ORDER.get(ext);
    if (rank === undefined) continue;
    const stem = clean(f.slice(0, dot));
    if (!stem || !keys.has(stem)) continue;
    if (rank < bestRank || (rank === bestRank && f < best)) {
      best = f;
      bestRank = rank;
    }
  }
  return best;
}
