// ─── Westmarch — Bun dev server ────────────────────────────────────────────
// A thin adapter over the shared API (src/api/router.ts). Everything the app
// actually does lives in one place; this file only supplies the platform
// bits Bun provides: a writable database, image bytes off disk, and the
// static frontend. The Cloudflare Worker (worker/index.ts) is the other
// adapter for the same routes.
import { join, sep } from "node:path";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { db, ensureSeeded } from "./src/db/index.js";
import { createRouter } from "./src/api/router.js";
import { dbFromQuery, stmtFrom, type ApiRequest, type ApiResult, type DataFs } from "./src/api/platform.js";
import { acceptsGzip, worthCompressing } from "./src/api/compress.js";

await ensureSeeded();

const PORT = Number(process.env.PORT ?? 3000);
const ROOT = import.meta.dir;
const IMAGES = join(ROOT, "images");
const PUBLIC = join(ROOT, "public");
const DATA = join(ROOT, "data");

// Portrait matching needs the image directory's file names. Keep a short-lived
// snapshot so repeated portrait requests do not rescan the directory on disk;
// newly-dropped images still appear without requiring a server restart.
const IMAGE_FILES_TTL_MS = 30_000;
let imageFilesSnapshot: { at: number; files: string[] } | null = null;
function imageFiles(): string[] {
  const now = Date.now();
  if (!imageFilesSnapshot || now - imageFilesSnapshot.at >= IMAGE_FILES_TTL_MS) {
    imageFilesSnapshot = { at: now, files: readdirSync(IMAGES) };
  }
  return imageFilesSnapshot.files;
}

/** The data/ directory, read live off disk. */
// Guide content files change only on a repo update, not between requests, so
// a short-lived read cache skips the existsSync + readFileSync syscall pair on
// every repeat guide-page load — the hottest content path on the dev server.
// A size cap keeps the cache from retaining an unbounded number of files.
const CONTENT_TTL_MS = 60_000;
const contentCache = new Map<string, { at: number; text: string | null }>();
const dataFs: DataFs = {
  readText: (name) => {
    const hit = contentCache.get(name);
    if (hit && Date.now() - hit.at < CONTENT_TTL_MS) return hit.text;
    const p = join(DATA, name);
    let text: string | null;
    try { text = existsSync(p) ? readFileSync(p, "utf-8") : null; } catch { text = null; }
    contentCache.set(name, { at: Date.now(), text });
    if (contentCache.size > 1024) contentCache.clear();
    return text;
  },
  listDir: (dir) => {
    try { return readdirSync(join(DATA, dir)); } catch { return []; }
  },
};

const router = createRouter({
  db: dbFromQuery((sql) => stmtFrom(db.query(sql))),
  writable: true,
  imageFiles,
  dataFs,
  requestEmail: process.env.REQUEST_EMAIL || "",
});

// Portrait responses repeatedly reference the same files. Cache the lazy file
// handles so the server does not recreate a filesystem-backed handle for every
// portrait request; the browser still handles cache validation via ETags.
const portraitAssets = new Map<string, ReturnType<typeof Bun.file>>();
function portraitAsset(file: string): ReturnType<typeof Bun.file> {
  let asset = portraitAssets.get(file);
  if (!asset) {
    asset = Bun.file(join(IMAGES, file));
    portraitAssets.set(file, asset);
  }
  return asset;
}

// ── Security headers ───────────────────────────────────────────────────────
// The same policy the Cloudflare Worker sends, so a
// Content-Security-Policy mistake shows up on localhost rather than in
// production. Kept in one place to keep the two in step.
const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data:",
  "style-src 'self'",
  "script-src 'self'",
  "connect-src 'self'",
  "font-src 'self'",
  "manifest-src 'self'",
].join("; ");

// Frontend modules and styles are stable URL-addressable assets, but the
// deployment does not fingerprint them. A short shared/browser cache avoids
// refetching them on every navigation, while stale-while-revalidate keeps a
// fresh copy ready without blocking the request on the origin.
const STATIC_ASSET_CACHE = "public, max-age=300, stale-while-revalidate=86400";

const SECURITY_HEADERS: Record<string, string> = {
  "content-security-policy": CSP,
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "cross-origin-opener-policy": "same-origin",
  "vary": "Accept-Encoding", // Enable compression negotiation
};
// Every response the server returns is secured, so flatten the policy to one
// module-level entries array: per-response Object.keys() used to allocate a
// fresh array on the hottest delivery path for the same fixed eight headers.
const SECURITY_HEADER_ENTRIES = Object.entries(SECURITY_HEADERS);

/** Attach the security headers to a response. */
function secure(res: Response): Response {
  // Headers on a Response created with `new Response` are mutable. Apply the
  // policy in place to avoid another Headers/Response allocation on every
  // request, while leaving file and body streams intact.
  for (const [key, value] of SECURITY_HEADER_ENTRIES) {
    res.headers.set(key, value);
  }
  return res;
}

// Cache static asset handles and their validators so repeat requests avoid a
// filesystem lookup, a fresh file handle, and a full response body. Public
// assets are stable for the lifetime of a build.
type StaticAsset = {
  file: ReturnType<typeof Bun.file>;
  etag: string;
  mime: string;
  size: number;
  mtimeMs: number;
  // Whether the gzip representation is worth building: the verdict depends
  // only on the asset's URL shape and on-disk size, both fixed per asset, so
  // it is paid once at creation instead of re-testing the regex per request.
  compressible: boolean;
  // Wall-clock at which the on-disk state was last validated. While this is
  // within the TTL, repeat requests serve the cached handle without any stat
  // syscall; a rebuild or edit beyond the TTL forces a fresh probe.
  statAt: number;
  gzip?: Uint8Array<ArrayBuffer>;
  headers: Record<string, string>;
  gzipHeaders?: Record<string, string>;
};
// How long a validated on-disk stat stays trusted before the next request
// re-probes. The browser keeps a fresh copy ready via stale-while-revalidate,
// so five seconds of on-disk staleness is invisible to users while repeat
// static requests avoid the existsSync + statSync syscalls five times less
// often than a one-second re-probe — the stat work on the hottest delivery
// path drops without ever serving a handle that does not match the file.
const STATIC_STAT_TTL_MS = 5000;
const staticFiles = new Map<string, StaticAsset>();
const COMPRESSIBLE_ASSET = /\.(?:css|html|js|json|map|svg|txt|wasm|webmanifest)$/i;

/** Compress only when a client asks for gzip, then retain the representation. */
function gzipAsset(asset: StaticAsset, path: string): Uint8Array<ArrayBuffer> | undefined {
  if (!asset.compressible) return undefined;
  if (!asset.gzip) asset.gzip = Bun.gzipSync(readFileSync(join(PUBLIC, path)));
  return asset.gzip;
}

function staticAsset(path: string): StaticAsset | null {
  const file = join(PUBLIC, path);
  // Separator-aware: a bare startsWith(PUBLIC) also admits sibling dirs
  // whose name merely begins with "public".
  if (file !== PUBLIC && !file.startsWith(PUBLIC + sep)) return null;

  // Within the stat TTL, trust the cached handle with no filesystem syscall;
  // a rebuild or edit beyond the TTL forces a fresh probe, and a handle that
  // no longer matches the file on disk (an edited module, a rebuilt bundle)
  // is dropped and rebuilt, so the dev server never hands out stale bytes.
  const cached = staticFiles.get(path);
  if (cached && Date.now() - cached.statAt < STATIC_STAT_TTL_MS) return cached;
  if (!existsSync(file)) return null;

  const stat = statSync(file);
  if (cached && cached.size === stat.size && cached.mtimeMs === stat.mtimeMs) {
    cached.statAt = Date.now();
    return cached;
  }

  const etag = `"static-${stat.size.toString(16)}-${Math.trunc(stat.mtimeMs).toString(16)}"`;
  const assetFile = Bun.file(file);
  const mime = assetFile.type || "application/octet-stream";
  const asset: StaticAsset = {
    file: assetFile,
    etag,
    mime,
    size: stat.size,
    mtimeMs: stat.mtimeMs,
    statAt: Date.now(),
    compressible: stat.size >= 1024 && COMPRESSIBLE_ASSET.test(path),
    // Reuse immutable header records across requests. Response constructors
    // copy them, so callers never mutate the cached representation.
    headers: {
      "cache-control": STATIC_ASSET_CACHE,
      "content-type": mime,
      "content-length": String(stat.size),
      vary: "Accept-Encoding",
      etag,
    },
  };
  staticFiles.set(path, asset);
  return asset;
}

// Browsers send one of a few well-known Accept-Encoding values. Remember the
// gzip test per distinct header value so the static-asset hot path pays the
// regex once per value instead of once per request.
const gzipAcceptance = new Map<string, boolean>();
function headerAcceptsGzip(value: string | null): boolean {
  if (!value) return false;
  let hit = gzipAcceptance.get(value);
  if (hit === undefined) {
    hit = /(?:^|,|\s)gzip(?:,|\s|$)/i.test(value);
    gzipAcceptance.set(value, hit);
  }
  return hit;
}

/** Serve a cached public asset, including a cheap 304 for repeat requests. */
function staticResponse(req: Request, path: string): Response | null {
  const asset = staticAsset(path);
  if (!asset) return null;

  const acceptsGzip = headerAcceptsGzip(req.headers.get("accept-encoding"));
  const gzip = acceptsGzip ? gzipAsset(asset, path) : undefined;
  const headers = gzip
    ? (asset.gzipHeaders ??= {
        ...asset.headers,
        "content-encoding": "gzip",
        "content-length": String(gzip.byteLength),
        etag: `${asset.etag}-gzip`,
      })
    : asset.headers;
  if (req.headers.get("if-none-match") === headers.etag) {
    return new Response(null, { status: 304, headers });
  }
  if (gzip) return new Response(gzip, { headers });
  return new Response(asset.file, { headers });
}

// Browsers send one of a few well-known Accept-Encoding values on every API
// request. Remember the shared compression verdict per value so the fight and
// guide hot paths pay acceptsGzip's split-and-loop once per value instead of
// once per request.
const apiGzipAcceptance = new Map<string, boolean>();
function apiAcceptsGzip(value: string | null | undefined): boolean {
  if (value == null) return false;
  let hit = apiGzipAcceptance.get(value);
  if (hit === undefined) {
    hit = acceptsGzip(value);
    apiGzipAcceptance.set(value, hit);
  }
  return hit;
}

// Most ApiResults carry no extra headers, so result.headers is undefined:
// fall back to one shared empty record instead of allocating a fresh {} on
// every API response on the hot path. The record is only ever spread into a
// Response header copy (never mutated), so sharing it is safe.
const EMPTY_API_HEADERS: Record<string, string> = {};

/** Translate a platform-neutral ApiResult into a Bun Response. */
function toResponse(result: ApiResult, acceptEncoding?: string | null): Response {
  const headers = result.headers ?? EMPTY_API_HEADERS;

  // The arena re-sends the same few Accept-Encoding values on every fight,
  // stats and guide response, so memoize the shared compression check per
  // distinct value: the API hot path pays the split-and-loop once instead of
  // once per request. The verdict (including the q=0 refusal) is unchanged.
  const send = (body: string, mime: string, status: number): Response => {
    if (apiAcceptsGzip(acceptEncoding) && worthCompressing(body.length)) {
      // Bun.gzipSync accepts a string directly; skipping Buffer.from() drops
      // one per-response UTF-8 buffer allocation from the API hot path.
      const gzipped = Bun.gzipSync(body);
      return new Response(gzipped, {
        status,
        headers: {
          "content-type": mime,
          "content-encoding": "gzip",
          "content-length": String(gzipped.byteLength),
          ...headers,
        },
      });
    }
    return new Response(body, { status, headers: { "content-type": mime, ...headers } });
  };

  switch (result.type) {
    case "json":
      return send(JSON.stringify(result.data), "application/json; charset=utf-8", result.status);
    case "body": {
      const body = result.body as BodyInit;
      if (typeof body === "string") return send(body, result.mime, result.status);
      return new Response(body, {
        status: result.status,
        headers: { "content-type": result.mime, ...headers },
      });
    }
    case "portrait":
      return new Response(portraitAsset(result.file), {
        status: result.status,
        headers: { "content-type": result.mime, ...headers },
      });
    case "redirect":
      return new Response(null, { status: result.status, headers: { location: result.location, ...headers } });
  }
}

Bun.serve({
  port: PORT,
  // Every POST the site accepts is a small JSON object — a duel, a word, a
  // reader's request. A megabyte is far more than any of them needs, and
  // the cap keeps a large body from being read into memory.
  maxRequestBodySize: 1_048_576,
  async fetch(req) {
    const url = new URL(req.url);
    const path = url.pathname;

    try {
      if (path.startsWith("/api/")) {
        const apiReq: ApiRequest = {
          method: req.method,
          path,
          query: url.searchParams,
          body: req.method === "POST" ? await req.json().catch(() => null) : null,
          headers: Object.fromEntries(req.headers),
          acceptEncoding: req.headers.get("accept-encoding"),
        };
        const res = await router(apiReq);
        const response = toResponse(res, apiReq.acceptEncoding);
        return secure(response);
      }

      // SPA shells use the same cached handle and validator as other public
      // assets, avoiding a full HTML transfer on repeat navigation.
      if (path === "/guide" || path.startsWith("/guide/")) {
        const shell = staticResponse(req, "guide.html");
        if (shell) return secure(shell);
      }
      // The Red Book is the front door; the arena lives one door down.
      if (path === "/") {
        const shell = staticResponse(req, "guide.html");
        if (shell) return secure(shell);
      }
      if (path === "/arena" || path === "/arena/") {
        const shell = staticResponse(req, "arena.html");
        if (shell) return secure(shell);
      }
      if (path === "/nightshift" || path === "/nightshift/") {
        const shell = staticResponse(req, "nightshift.html");
        if (shell) return secure(shell);
      }

      const asset = staticResponse(req, path);
      if (asset) return secure(asset);

      // A path the book does not hold gets the book's own lost page, with
      // the status a lost page should carry.
      const lost = staticAsset("404.html");
      if (lost) {
        return secure(new Response(lost.file, {
          status: 404,
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
        }));
      }

      return new Response("Not found", { status: 404 });
    } catch (err) {
      console.error(err);
      return new Response(JSON.stringify({ error: "The Eye is watching. Try again." }), {
        status: 500,
        headers: { "content-type": "application/json; charset=utf-8" },
      });
    }
  },
});

console.log(`⚔️📖 Westmarch — arena & Red Book — http://localhost:${PORT}`);
console.log(`   Drop fighter pictures into images/ (e.g. images/gandalf.jpg)`);