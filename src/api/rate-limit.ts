// A fixed-window counter for the routes that cost the site something in the
// outside world — a reader request sends a mail, and a mail cannot be taken
// back. One window per key: the count resets when the window closes, so a
// burst is bounded and the memory holds one entry per key seen recently.
//
// The limiter lives in the process, so it is a courtesy rather than a wall:
// it stops a bored reader from emptying the inbox, not a determined one.

export interface RateLimiter {
  /** Record a hit for `key` and say whether it is allowed through. */
  allow(key: string, now?: number): boolean;
}

/** A limiter that lets `limit` hits through per `windowMs`. */
export function createRateLimiter(limit: number, windowMs: number): RateLimiter {
  const buckets = new Map<string, { start: number; count: number }>();
  let swept = 0;

  return {
    allow(key, now = Date.now()) {
      // Drop the windows that closed since the last sweep, so a key that
      // never comes back does not stay in the map for ever.
      if (now - swept >= windowMs) {
        swept = now;
        for (const [k, b] of buckets) if (now - b.start >= windowMs) buckets.delete(k);
      }

      const bucket = buckets.get(key);
      if (!bucket) {
        buckets.set(key, { start: now, count: 1 });
        return true;
      }
      if (now - bucket.start >= windowMs) {
        bucket.start = now;
        bucket.count = 1;
        return true;
      }
      bucket.count += 1;
      return bucket.count <= limit;
    },
  };
}

/**
 * The caller's address, when the deployment can be trusted to tell us.
 *
 * Cloudflare sets `cf-connecting-ip` itself, so it names the reader. Behind
 * a proxy `x-forwarded-for` names the first hop, which is the reader unless
 * the proxy sits in front of other proxies. When neither is there the
 * address is unknown, and the caller is better served by the deployment-wide
 * limit than by a shared per-address one.
 */
export function clientAddress(headers: Record<string, string | undefined>): string {
  const cf = headers["cf-connecting-ip"];
  if (cf) return cf.trim();
  const forwarded = headers["x-forwarded-for"];
  if (forwarded) {
    const comma = forwarded.indexOf(",");
    return (comma === -1 ? forwarded : forwarded.slice(0, comma)).trim();
  }
  return (headers["x-real-ip"] || "").trim();
}
