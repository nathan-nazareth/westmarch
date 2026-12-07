// ── Compression policy, shared by the adapters ─────────────────────────────
// The JSON answers are the heavy ones — the arena's roster alone runs to a
// hundred kilobytes — and both servers promise to negotiate an encoding by
// sending `vary: Accept-Encoding`, but neither used to compress a thing.
// The rule lives here so the two adapters cannot drift apart: a body over
// COMPRESS_MIN_BYTES goes out gzipped when the visitor accepts gzip.
//
// The deployed Worker leaves the compression to Cloudflare's edge, which does
// it for free and in every PoP; the local Bun server has no such edge, so it
// gzips the body itself.

/** Bodies under this size are not worth a gzip round. */
export const COMPRESS_MIN_BYTES = 1024;

/**
 * Does the visitor accept gzip? "gzip;q=0" is a refusal, not an offer, and
 * "br" alone means there is nothing to give it.
 *
 * The answer is memoized on the exact header string: real browsers send a
 * very small set of distinct Accept-Encoding values, so the parse loop above
 * runs only once per value and every later request returns in a single Map
 * hit instead of re-splitting and re-scanning the string on the hot JSON
 * path. The cache is capped so an unbounded flood of crafted headers can't
 * grow it; a cap miss just clears and relearns.
 */
const ACCEPTS_GZIP_CACHE_MAX = 256;
const acceptsGzipCache = new Map<string, boolean>();
export function acceptsGzip(acceptEncoding: string | null | undefined): boolean {
  if (!acceptEncoding) return false;
  const cached = acceptsGzipCache.get(acceptEncoding);
  if (cached !== undefined) return cached;
  let result = false;
  for (const part of acceptEncoding.split(",")) {
    const [rawEncoding, ...params] = part.split(";");
    if (rawEncoding.trim().toLowerCase() !== "gzip") continue;
    const q = params
      .map((p) => p.trim().toLowerCase())
      .find((p) => p.startsWith("q="));
    if (q && Number.parseFloat(q.slice(2)) === 0) continue;
    result = true;
    break;
  }
  if (acceptsGzipCache.size >= ACCEPTS_GZIP_CACHE_MAX) acceptsGzipCache.clear();
  acceptsGzipCache.set(acceptEncoding, result);
  return result;
}

/** Is a body of this size worth compressing? */
export function worthCompressing(byteLength: number): boolean {
  return byteLength >= COMPRESS_MIN_BYTES;
}
