// ─── Westmarch — Node.js / Express dev server ────────────────────────────────
// A thin adapter over the shared API (src/api/router.ts). Everything the app
// actually does lives in one place; this file provides the platform bits:
// a writable database (via node:sqlite), image bytes off disk, and the
// static frontend. The Cloudflare Worker (worker/index.ts) is the other
// adapter for the same routes.
import { join } from "node:path";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
import express from "express";
import { db, ensureSeeded } from "./src/db/index.js";
import { createRouter } from "./src/api/router.js";
import { dbFromQuery, stmtFrom, type ApiRequest, type DataFs } from "./src/api/platform.js";
import { acceptsGzip, worthCompressing } from "./src/api/compress.js";

await ensureSeeded();

const PORT = Number(process.env.PORT || 3000);
const ROOT = import.meta.dirname ?? process.cwd();
const IMAGES = join(ROOT, "images");
const PUBLIC = join(ROOT, "public");
const DATA = join(ROOT, "data");

// Portrait matching needs the image directory's file names. Keep a short-lived
// snapshot so repeated portrait requests do not rescan the directory on disk;
// newly-dropped images still appear without requiring a server restart.
const IMAGE_FILES_TTL_MS = 30_000;
let imageFilesSnapshot: { at: number; files: string[]; names: Set<string> } | null = null;
function imageFiles(): string[] {
  const now = Date.now();
  if (!imageFilesSnapshot || now - imageFilesSnapshot.at >= IMAGE_FILES_TTL_MS) {
    const files = readdirSync(IMAGES);
    imageFilesSnapshot = { at: now, files, names: new Set(files) };
  }
  return imageFilesSnapshot.files;
}
// O(1) membership for the portrait hot path: the warm snapshot's Set answers
// "is this file present?" without an O(n) Array.includes() scan over the whole
// image directory on every portrait request.
function imageHas(file: string): boolean {
  imageFiles(); // refresh the snapshot if its TTL has expired
  return imageFilesSnapshot!.names.has(file);
}

/** The data/ directory, read live off disk. */
const CONTENT_TTL_MS = 60_000;
const contentCache = new Map<string, { at: number; text: string | null }>();
// Directory listings share the content cache's TTL: they are the same class
// of deployment-constant reads, so they get the same bounded LRU treatment.
const dirListCache = new Map<string, { at: number; files: string[] }>();
const dataFs: DataFs = {
  readText: (name) => {
    const hit = contentCache.get(name);
    if (hit && Date.now() - hit.at < CONTENT_TTL_MS) return hit.text;
    const p = join(DATA, name);
    // A single readFileSync is enough: a missing file throws and is caught
    // below, so the separate existsSync stat before the read was a redundant
    // syscall on every cache-miss. The read itself is the existence check.
    let text: string | null;
    try { text = readFileSync(p, "utf-8"); } catch { text = null; }
    // Re-set by delete+set so the Map's insertion order tracks recency:
    // the old set-in-place left hot files at their first-insertion slot, so
    // a size-capped evict would drop the hottest entries first. The cache is
    // purely a read accelerator — behaviour is unchanged, only the eviction
    // quality of the retained entries improves.
    contentCache.delete(name);
    contentCache.set(name, { at: Date.now(), text });
    if (contentCache.size > 1024) {
      // Evict the oldest half instead of clearing the whole map: a full
      // clear forced every hot data file (index.json, book bodies) to be
      // re-read from disk on the next request after each 1024-key burst,
      // which is pure read amplification on the data-serving hot path.
      // Map iteration order is insertion order, so dropping from the front
      // is cheap and keeps the 512 most-recent entries warm.
      for (let i = 0; i < 512; i++) {
        const key = contentCache.keys().next().value;
        if (key === undefined) break;
        contentCache.delete(key);
      }
    }
    return text;
  },
  listDir: (dir) => {
    // Same TTL-cached snapshot pattern as readText: directory listings are
    // deployment constants, so a fresh readdirSync (and its stat per entry)
    // on every guide-listing request is pure read amplification on the
    // asset-serving hot path. A failed read is cached as [] for one TTL
    // window, matching the original catch semantics for the next 60 s.
    const hit = dirListCache.get(dir);
    if (hit && Date.now() - hit.at < CONTENT_TTL_MS) return hit.files;
    let files: string[];
    try { files = readdirSync(join(DATA, dir)); } catch { files = []; }
    // delete+set as in readText: insertion order tracks recency, so the
    // eviction front below always drops the coldest entries.
    dirListCache.delete(dir);
    dirListCache.set(dir, { at: Date.now(), files });
    if (dirListCache.size > 128) {
      for (let i = 0; i < 64; i++) {
        const key = dirListCache.keys().next().value;
        if (key === undefined) break;
        dirListCache.delete(key);
      }
    }
    return files;
  },
};

const router = createRouter({
  db: dbFromQuery((sql) => stmtFrom(db.query(sql))),
  writable: true,
  imageFiles,
  dataFs,
  requestEmail: process.env.REQUEST_EMAIL || "",
});

// ── Gzip cache for the JSON hot path ───────────────────────────────────────
// The same deterministic payloads (roster listings, guide data) are re-
// gzipped on every request that advertises Accept-Encoding: gzip. A small
// LRU keyed by the exact JSON string skips the zlib work for recurring
// payloads; bounded in entry count and retained bytes so a burst of
// distinct (timestamped) responses can't grow it without bound.
const GZIP_CACHE_MAX_ENTRIES = 64;
const GZIP_CACHE_MAX_BYTES = 2 * 1024 * 1024;
const gzipCache = new Map<string, Buffer>();
let gzipCacheBytes = 0;
function gzipCached(jsonStr: string): Buffer {
  const hit = gzipCache.get(jsonStr);
  if (hit) {
    // Recency refresh only where eviction can reach it: an entry that is
    // not the current eviction front (the oldest key) already survives this
    // round of budget trimming, so paying two more Map operations to
    // reinsert it mid-list re-hashes the (often large) JSON key for no
    // ordering benefit. Only the oldest entry — the one eviction would hit
    // first — needs to be moved to the back on a hit.
    if (gzipCache.keys().next().value === jsonStr) {
      gzipCache.delete(jsonStr);
      gzipCache.set(jsonStr, hit);
    }
    return hit;
  }
  const gz = gzipSync(jsonStr, { level: 6 });
  gzipCache.set(jsonStr, gz);
  gzipCacheBytes += jsonStr.length + gz.length;
  while (
    gzipCache.size > GZIP_CACHE_MAX_ENTRIES ||
    gzipCacheBytes > GZIP_CACHE_MAX_BYTES
  ) {
    const oldest = gzipCache.keys().next().value as string | undefined;
    if (oldest === undefined) break;
    const buf = gzipCache.get(oldest);
    gzipCacheBytes -= oldest.length + (buf?.length ?? 0);
    gzipCache.delete(oldest);
  }
  return gz;
}

// ── Security headers ───────────────────────────────────────────────────────
const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "img-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self'",
  "connect-src 'self'",
  "font-src 'self'",
  "manifest-src 'self'",
].join("; ");

const SECURITY_HEADERS: Record<string, string> = {
  "content-security-policy": CSP,
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  "cross-origin-opener-policy": "same-origin",
  "vary": "Accept-Encoding",
};
// Pre-build the entries array once at module scope: the old middleware called
// Object.entries(SECURITY_HEADERS) on every single request, allocating a fresh
// array each time on the hottest per-request path. Iterating the retained
// array keeps the security-headers loop allocation-free.
const SECURITY_HEADER_ENTRIES: [string, string][] = Object.entries(SECURITY_HEADERS);

const app = express();

// Security headers middleware
app.use((_req, res, next) => {
  for (const [key, value] of SECURITY_HEADER_ENTRIES) {
    res.setHeader(key, value);
  }
  next();
});


// ── API Router ─────────────────────────────────────────────────────────────
// Body parsers for POST /api/*, mounted on the /api prefix only: the JSON
// and urlencoded parsers no longer run on every request — static assets, SPA
// shells and GET /api/* payloads skip the two parser middlewares entirely.
app.use("/api", express.json({ limit: "1mb" }), express.urlencoded({ extended: true, limit: "1mb" }));
app.use("/api", async (req, res) => {
  try {
    const host = req.headers.host || `localhost:${PORT}`;
    const url = new URL(req.originalUrl || req.url, `http://${host}`);
    const apiReq: ApiRequest = {
      method: req.method,
      path: url.pathname,
      query: url.searchParams,
      body: req.method === "POST" ? req.body : null,
      headers: req.headers as Record<string, string | undefined>,
      acceptEncoding: req.headers["accept-encoding"] as string | undefined,
    };
    const result = await router(apiReq);
    if (result.headers) {
      for (const [k, v] of Object.entries(result.headers)) {
        res.setHeader(k, v);
      }
    }
    switch (result.type) {
      case "json": {
        const jsonStr = JSON.stringify(result.data);
        // Reuse the accept-encoding value the router already captured into
        // apiReq: re-reading req.headers["accept-encoding"] through the live
        // headers object re-dispatches a property load on every JSON request
        // for a value held one scope up. The captured value is byte-for-byte
        // identical, so the compress/skip decision is unchanged.
        const acceptsGz = acceptsGzip(apiReq.acceptEncoding);
        if (acceptsGz && worthCompressing(jsonStr.length)) {
          const gz = gzipCached(jsonStr);
          res.setHeader("content-type", "application/json; charset=utf-8");
          res.setHeader("content-encoding", "gzip");
          res.status(result.status).send(gz);
        } else {
          res.setHeader("content-type", "application/json; charset=utf-8");
          res.status(result.status).send(jsonStr);
        }
        break;
      }
      case "body": {
        res.setHeader("content-type", result.mime);
        res.status(result.status).send(result.body);
        break;
      }
      case "portrait": {
        const filePath = join(IMAGES, result.file);
        // The warm imageFiles snapshot answers the common case without a stat
        // syscall on every portrait request; only a file dropped within the
        // snapshot window falls back to existsSync, and the sendFile callback
        // turns that stale-snapshot race (file deleted after the last scan)
        // into a clean 404 instead of a thrown 500.
        if (imageHas(result.file) || existsSync(filePath)) {
          res.setHeader("content-type", result.mime);
          res.status(result.status);
          res.sendFile(filePath, (err) => {
            if (err) res.status(404).send("Portrait not found");
          });
        } else {
          res.status(404).send("Portrait not found");
        }
        break;
      }
      case "redirect": {
        res.redirect(result.status, result.location);
        break;
      }
    }
  } catch (err) {
    console.error("API error:", err);
    res.status(500).json({ error: "The Eye is watching. Try again." });
  }
});

// ── SPA entry points ───────────────────────────────────────────────────────
// The shell bodies are small and only change on deploys: read each into
// memory once, re-stat for mtime, and let the ETag answer conditional
// loads. Every page load then pays a single stat + a Buffer copy instead of
// sendFile's open/read of the HTML file.
const shellCache = new Map<string, { mtimeMs: number; size: number; etag: string; buf: Buffer }>();
function serveShell(req: express.Request, res: express.Response, name: string) {
  let entry: { mtimeMs: number; size: number; etag: string; buf: Buffer } | undefined;
  try {
    const st = statSync(join(PUBLIC, name));
    entry = shellCache.get(name);
    if (!entry || st.mtimeMs !== entry.mtimeMs || st.size !== entry.size) {
      entry = {
        mtimeMs: st.mtimeMs,
        size: st.size,
        etag: `"${st.size}-${Math.round(st.mtimeMs)}"`,
        buf: readFileSync(join(PUBLIC, name)),
      };
      shellCache.set(name, entry);
    }
  } catch {
    res.status(404).send("Not found");
    return;
  }
  res.setHeader("content-type", "text/html; charset=utf-8");
  res.setHeader("content-length", entry.buf.length);
  res.setHeader("etag", entry.etag);
  res.setHeader("cache-control", "public, max-age=0, must-revalidate");
  if (req.headers["if-none-match"] === entry.etag) {
    res.status(304).end();
    return;
  }
  res.status(200).send(entry.buf);
}

app.get("/", (req, res) => serveShell(req, res, "guide.html"));
app.get(/^\/guide(?:\/.*)?$/, (req, res) => serveShell(req, res, "guide.html"));
app.get(/^\/arena\/?$/, (req, res) => serveShell(req, res, "arena.html"));
app.get(/^\/nightshift\/?$/, (req, res) => serveShell(req, res, "nightshift.html"));

// Static assets
// Cache by type on the hot browser path: HTML SPA shells revalidate on every
// load (a 24h max-age on the shells is what froze users on a stale entry file
// after a deploy), while plain assets and images ride a long-lived cache with
// the ETag from above still guarding against real content changes.
const setCacheHeaders = (res: Parameters<typeof express.static>[0] extends never ? never : any, path: string) => {
  const isHtml = path.endsWith(".html");
  res.setHeader(
    "cache-control",
    isHtml ? "public, max-age=0, must-revalidate" : "public, max-age=86400",
  );
};
app.use(express.static(PUBLIC, {
  etag: true,
  setHeaders: setCacheHeaders,
}));

app.use("/images", express.static(IMAGES, {
  etag: true,
  setHeaders: setCacheHeaders,
}));

// The 404 page's existence is a deployment constant: stat it once at
// construction instead of a filesystem syscall on every unmatched route.
const lostPage = join(PUBLIC, "404.html");
const has404Page = existsSync(lostPage);
app.use((_req, res) => {
  if (has404Page) {
    res.status(404).sendFile(lostPage);
  } else {
    res.status(404).send("Not found");
  }
});

const httpServer = app.listen(PORT, "0.0.0.0", () => {
  console.log(`⚔️📖 Westmarch — arena & Red Book — http://0.0.0.0:${PORT}`);
  console.log(`   Drop fighter pictures into images/ (e.g. images/gandalf.jpg)`);
});

const shutdown = () => {
  httpServer.closeAllConnections?.();
  httpServer.close(() => {
    try { db.close(); } catch {}
    process.exit(0);
  });
  setTimeout(() => process.exit(0), 500).unref();
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);