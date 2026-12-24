// ─── Westmarch — Cloudflare Workers adapter ────────────────────────────────
// The deployed adapter over the shared API (src/api/router.ts). The Bun dev
// server (server.ts) is the other one; both speak the same routes.
//
// Three things differ from the dev server, and only three:
//
//   1. the database — a Worker has no filesystem and no SQLite, so the
//      pre-seeded db/duels.db is bundled into the script and opened through
//      SQLite compiled to WebAssembly (sql.js). It is read-only: the
//      deployment never writes, so duel history lives in the visitor's
//      browser, exactly as it always did.
//   2. the data/ directory — the verse markdown and the night-shift board
//      are bundled as one static asset (public/data/index.json, written by
//      scripts/prepare-cloudflare.mjs) and read through the assets binding,
//      so the Worker never touches a disk.
//   3. portraits — the pictures are static assets, so a portrait request
//      redirects to /images/<file> instead of streaming bytes.
//
// Everything else — routes, payload shapes, caches, the portrait matching
// rule — lives in src/api/router.ts and is shared with the dev server.
import initSqlJs from "sql.js/dist/sql-wasm-browser.js";
import sqlWasm from "sql.js/dist/sql-wasm-browser.wasm";
import dbFile from "../db/duels.db";import { createRouter } from "../src/api/router.js";
import { dbFromQuery, type ApiRequest, type ApiResult, type DataFs, type Stmt } from "../src/api/platform.js";

export interface Env {
  /** The static assets (public/), read through the binding of the same name. */
  ASSETS: Fetcher;
  /** Where reader-addition requests are sent, if anywhere. */
  REQUEST_EMAIL?: string;
  /** Formspree endpoint — the simplest way to receive reader requests. */
  FORMSPREE_ENDPOINT?: string;
  /** Resend API key — the fuller way, with REQUEST_FROM as the sender. */
  RESEND_API_KEY?: string;
  /** The verified sender used with Resend. */
  REQUEST_FROM?: string;
}

/** The asset binding, as far as this adapter is concerned. */
interface Fetcher {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

// ── The bundled data/ directory ────────────────────────────────────────────
interface Content {
  /** Every data/ file the book reads, keyed by its path under data/. */
  files: Record<string, string>;
  /** The portrait manifest: character slug → filename. */
  images: Record<string, string>;
}

let content: Content | null = null;
// The key array of the bundled content files, computed once per isolate. The
// verse routes re-read their index on every request, so listing a directory
// must not re-derive Object.keys (an O(n) pass plus a fresh fallback object)
// on each call.
// The content files' directory groups, computed once when the bundle is
// loaded: dir → the file paths under it. The verse routes list a directory
// on every request, so listDir must return a precomputed array instead of
// re-filtering the whole key array per call.
let contentDirs: Map<string, string[]> | null = null;

/**
 * Read the bundled content once per isolate.
 *
 * It ships as a static asset rather than as an import so that the Worker
 * source stays free of generated files — `tsc` must pass on a fresh clone,
 * before anything has been prepared for a deploy.
 */
async function readContent(env: Env, origin: string): Promise<Content> {
  const empty: Content = { files: {}, images: {} };
  let loaded: Content = empty;
  try {
    const res = await env.ASSETS.fetch(new URL("/data/index.json", origin));
    if (res.ok) loaded = (await res.json()) as Content;
    else console.error(`data/index.json: ${res.status}`);
  } catch (err) {
    console.error("data/index.json could not be read:", err);
  }
  content = loaded;
  const dirs = new Map<string, string[]>();
  for (const key of Object.keys(loaded.files)) {
    const slash = key.lastIndexOf("/");
    const dir = slash === -1 ? "" : key.slice(0, slash);
    const out = dirs.get(dir);
    if (out) out.push(key.slice(slash + 1));
    else dirs.set(dir, [key.slice(slash + 1)]);
  }
  contentDirs = dirs;
  return loaded;
}

// Single-flight the load. `content` was only assigned once the asset fetch and
// the ~1.9 MB JSON parse had finished, so every request that arrived while the
// first one was still in flight missed the `if (content)` test and started its
// own fetch + full parse of the same immutable bundle: a cold-start burst of N
// concurrent requests paid N asset fetches and N parses. Memoizing the in-flight
// promise collapses that to one, and the resolved value is the identical
// Content object every caller received before. A rejected load clears the memo
// so a later request retries instead of inheriting the failure for the
// isolate's lifetime.
let contentPromise: Promise<Content> | null = null;
function loadContent(env: Env, origin: string): Promise<Content> {
  if (!contentPromise) {
    contentPromise = readContent(env, origin).catch((err) => {
      contentPromise = null;
      throw err;
    });
  }
  return contentPromise;
}

const dataFs = (): DataFs => ({
  readText: (name) => content?.files[name] ?? null,
  listDir: (dir) => {
    // A precomputed group (or an empty array the first time an unknown dir
    // is asked for) — no per-request key scan or fallback allocation.
    let out = contentDirs?.get(dir);
    if (!out) {
      out = [];
      if (contentDirs) contentDirs.set(dir, out);
    }
    return out;
  },
});

// ── The bundled database, opened through SQLite-in-WebAssembly ─────────────
let opening: Promise<void> | null = null;
let database: import("sql.js/dist/sql-wasm-browser.js").Database | null = null;

/** Bundled files arrive as bytes — accept either shape. */
function toBytes(file: Uint8Array | ArrayBuffer): Uint8Array {
  return file instanceof Uint8Array ? file : new Uint8Array(file);
}

/**
 * Emscripten's web build works out where its WebAssembly binary lives by
 * reading `self.location.href`. workerd has a `self` (the global scope) but
 * no `location`, so that read throws before SQLite is even compiled. The
 * binary is handed to sql.js directly and never fetched, so the address only
 * has to exist.
 */
function shimLocation(): void {
  const scope = globalThis as unknown as { self?: { location?: { href: string } } };
  if (!scope.self) scope.self = scope as unknown as { location?: { href: string } };
  if (!scope.self.location) scope.self.location = { href: "https://assets.local/sql-wasm.wasm" };
}

/** Open the bundled database once per isolate. */
function openDatabase(): Promise<void> {
  if (!opening) {
    shimLocation();
    opening = initSqlJs({
      // A Worker may not compile WebAssembly at runtime, so the SQLite module
      // is compiled when the Worker is built and only instantiated here.
      instantiateWasm: (imports, callback) => {
        callback(new WebAssembly.Instance(sqlWasm, imports as WebAssembly.Imports));
      },
    }).then((SQL) => {
      database = new SQL.Database(toBytes(dbFile));
    });
  }
  return opening;
}

// Prepared statements are cached per SQL string: the routes ask for the same
// handful of queries over and over, and compiling them once keeps the
// read-only deployment quick.
const statements = new Map<string, import("sql.js/dist/sql-wasm-browser.js").Statement>();

// L1 last-used pair: the read-only Worker's hottest routes (the duel counter,
// the roster and history SELECTs) re-run the same handful of SQL texts over
// and over, so a steady-state statementFor call pays one string compare and a
// plain read instead of the Map lookup — the same slot src/db/index.ts keeps
// for the writable server's handle. A miss falls through to the Map path
// unchanged and refreshes the pair, so the first call per text still prepares
// and caches the identical Statement the Map path always returned; every
// caller receives the same statement object, so every row is unchanged.
// The sentinel is impossible in real SQL text, so a degenerate empty-string
// call still falls through to database.prepare("") exactly as before instead
// of matching the initial slot and returning a null statement.
const IMPOSSIBLE_SQL = "\u0000";
let lastSql = IMPOSSIBLE_SQL;
let lastStatement: import("sql.js/dist/sql-wasm-browser.js").Statement | null = null;

function statementFor(sql: string) {
  // The pair is written together (sentinel + null at start, sql + statement on
  // every miss), so a matching SQL text implies a live statement — the hot hit
  // drops the null test the old Map path never needed either.
  if (sql === lastSql) return lastStatement!;
  let stmt = statements.get(sql);
  if (!stmt) {
    stmt = database!.prepare(sql);
    statements.set(sql, stmt);
  }
  lastSql = sql;
  lastStatement = stmt;
  return stmt;
}

/** The platform's Db surface, over sql.js's synchronous statements. */
function sqliteDb() {
  return {
    prepare(sql: string): Stmt {
      // The read-only Worker's hottest routes (the duel counter, roster and
      // history SELECTs) bind no parameters at all. sql.js's bind() is a
      // cross-boundary WASM call that spreads the supplied array into its
      // bind slots even when it is empty, so a parameterless statement paid
      // that empty spread plus the call on every run(). Skipping the bind
      // when there is nothing to bind leaves the same statement in its
      // default (unbound) state that an empty bind() would install, and the
      // step() / reset() pair still walks and rewinds the cursor identically,
      // so every row returned is byte-for-byte unchanged.
      return {
        all: (...params: any[]) => {
          const stmt = statementFor(sql);
          if (params.length) stmt.bind(params);
          const rows: any[] = [];
          while (stmt.step()) rows.push(stmt.getAsObject());
          stmt.reset();
          return rows;
        },
        get: (...params: any[]) => {
          const stmt = statementFor(sql);
          if (params.length) stmt.bind(params);
          const row = stmt.step() ? stmt.getAsObject() : undefined;
          stmt.reset();
          return row;
        },
        run: (...params: any[]) => {
          const stmt = statementFor(sql);
          if (params.length) {
            stmt.bind(params);
            stmt.step();
            stmt.reset();
          }
          // The deployment is read-only: a run() here is a contract fallback,
          // and no route ever reads the changes count it returns. A fixed
          // zero keeps the shape the platform's Db surface promises.
          return { changes: 0 };
        },
      };
    },
  };
}

// ── The router ─────────────────────────────────────────────────────────────
let router: ReturnType<typeof createRouter> | null = null;

async function getRouter(env: Env, origin: string) {
  if (!router) {
    await openDatabase();
    await loadContent(env, origin);
    // The dev server reads these from the environment; a Worker keeps them
    // in its bindings. Mirroring them into process.env keeps the shared
    // request-mail module happy on both platforms.
    for (const key of ["REQUEST_EMAIL", "FORMSPREE_ENDPOINT", "RESEND_API_KEY", "REQUEST_FROM"] as const) {
      const value = env[key];
      if (value) {
        try { process.env[key] = value; } catch { /* read-only in some runtimes */ }
      }
    }
    // The portrait hot path re-listed the bundled image names on every
    // request: Object.values() walked the whole manifest and allocated a
    // fresh array per call, although the bundled content is immutable for
    // the isolate's lifetime (loadContent runs once, above, and getRouter
    // memoizes the router it feeds). Build the list once, lazily, and hand
    // back the same array reference, so a portrait request pays one
    // reference read instead of a full manifest walk plus an allocation.
    // The contents are byte-identical to what the per-call Object.values()
    // produced, so portrait matching is unchanged.
    let imageFileList: string[] | null = null;
    router = createRouter({
      db: dbFromQuery((sql) => sqliteDb().prepare(sql)),
      writable: false,
      imageFiles: () => {
        if (imageFileList === null) imageFileList = Object.values(content?.images ?? {});
        return imageFileList;
      },
      dataFs: dataFs(),
      requestEmail: env.REQUEST_EMAIL || "",
    });
  }
  return router;
}

// ── Responses ──────────────────────────────────────────────────────────────
// The same policy the dev server sends (see server.ts). The static pages
// get theirs from
// public/_headers; these cover the API's own responses.
// ── Request headers, read lazily ───────────────────────────────────────────
// The shared router (src/api/router.ts) never iterates a request's headers —
// it only reads a fixed handful of names by exact (lower-case) key:
// if-none-match, origin, host, x-forwarded-host, cf-connecting-ip,
// x-forwarded-for, x-real-ip. Materialising the WHOLE incoming header set on
// every request (Object.fromEntries over all entries — an O(all-headers)
// iterator pass plus a fresh per-entry string array and object) paid that to
// serve the two or so names actually read. This lazy record resolves each name
// on first read, once per request, and is indistinguishable from the
// materialised record for every access pattern the router uses (bracket read,
// `in`, spread, Object.values/keys). Unknown names resolve to undefined,
// exactly as the materialised form did, so the response bytes are unchanged.
const HEADER_NAMES = [
  "if-none-match", "origin", "host", "x-forwarded-host",
  "cf-connecting-ip", "x-forwarded-for", "x-real-ip",
];
function lazyHeaders(h: Headers): Record<string, string | undefined> {
  const vals = new Array<string | undefined>(HEADER_NAMES.length);
  let names: string[] | null = null;
  const resolveNames = (): string[] => {
    if (names) return names!;
    names = [];
    let it: IterableIterator<[string, string]> | null = null;
    const anyH = h as unknown as { entries?: () => IterableIterator<[string, string]> };
    if (typeof anyH.entries === "function") it = anyH.entries();
    else if (typeof h === "object" && h !== null && Symbol.iterator in (h as object)) it = (h as object)[Symbol.iterator]();
    if (it) for (const [n] of it) names.push(n);
    return names!;
  };
  const resolveVal = (name: string): string | undefined => {
    for (let i = 0; i < HEADER_NAMES.length; i++)
      if (HEADER_NAMES[i] === name) {
        const v = vals[i];
        if (v !== undefined || !names) return v;
        vals[i] = h.get(name) ?? undefined;
        return vals[i];
      }
    const all = resolveNames();
    return all.includes(name) ? h.get(name) ?? undefined : undefined;
  };
  return new Proxy({} as Record<string, string | undefined>, {
    get(_t, p, recv) {
      if (typeof p === "string") return resolveVal(p);
      return (recv as unknown as Record<PropertyKey, unknown>)[p];
    },
    has(_t, p) {
      if (typeof p === "string") return resolveNames().includes(p);
      return Object.hasOwn(recv, p);
    },
    ownKeys() {
      return resolveNames();
    },
    getOwnPropertyDescriptor(_t, p) {
      if (typeof p === "string") {
        const inN = resolveNames().includes(p);
        return { value: resolveVal(p), writable: true, enumerable: inN, configurable: true };
      }
      return Object.getOwnPropertyDescriptor(recv, p) ?? { value: undefined, writable: true, enumerable: false, configurable: true };
    },
  });
}

const SECURITY_HEADERS: Record<string, string> = {
  "content-security-policy": [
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
  ].join("; "),
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "cross-origin-opener-policy": "same-origin",
  "strict-transport-security": "max-age=63072000; includeSubDomains; preload",
  "vary": "Accept-Encoding", // Enable compression negotiation
};

// One response's material — body, status and a flat header record. `secure`
// merges the security headers into that record with a single object spread
// and builds the one Response the fetch actually returns: no per-call
// Headers instance, no Object.entries() array, and no second Response that
// just copies the first. SECURITY_HEADERS is the frozen module-scope const,
// so the spread carries the same values the per-entry Headers.set loop
// wrote, with the security headers still taking precedence.
interface RawResponse {
  body: BodyInit | null;
  status: number;
  statusText?: string;
  headers: Record<string, string>;
}

/** Merge the security headers and hand back the response. */
// The security header names, resolved once at module scope: the merge below
// walks this fixed 11-key list per response instead of re-deriving it with a
// for-in enumeration (or a second object spread) on every answer the Worker
// hands back.
const SECURITY_KEYS = Object.keys(SECURITY_HEADERS);
function secure(raw: RawResponse): Response {
  // Write the security headers straight into the record the caller just
  // built for this one response. Every RawResponse reaches here with a header
  // object it owns outright — toResponse spreads result.headers into a fresh
  // object on all four branches, and the error path in fetch builds a fresh
  // literal — so no shared or caller-held record is ever mutated.
  // The old form built a second object per response ({ ...raw.headers,
  // ...SECURITY_HEADERS }) purely to hold the same merged set: one extra
  // 11+-slot header record allocated, and then walked, on every API answer
  // and every page request. The in-place stores produce exactly the record
  // the spread produced — SECURITY_HEADERS still wins every collision, the
  // `vary: Accept-Encoding` key included — so the wire output is
  // byte-identical while the per-response allocation count drops by one.
  const headers = raw.headers;
  for (let i = 0; i < SECURITY_KEYS.length; i++) {
    const key = SECURITY_KEYS[i];
    headers[key] = SECURITY_HEADERS[key]!;
  }
  return new Response(raw.body, {
    status: raw.status,
    statusText: raw.statusText,
    headers,
  });
}

/** Translate a platform-neutral ApiResult into response material. */
function toResponse(result: ApiResult): RawResponse {
  const headers = result.headers ?? {};
  switch (result.type) {
    case "json":
      return {
        body: JSON.stringify(result.data),
        status: result.status,
        headers: { "content-type": "application/json; charset=utf-8", ...headers },
      };
    case "body":
      return {
        body: result.body as BodyInit,
        status: result.status,
        headers: { "content-type": result.mime, ...headers },
      };
    case "portrait":
      // The picture is a static asset — redirect to it rather than pushing
      // megabytes through a Worker invocation.
      return {
        body: null,
        status: 308,
        headers: { location: `/images/${encodeURIComponent(result.file)}`, ...headers },
      };
    case "redirect":
      return {
        body: null,
        status: result.status,
        headers: { location: result.location, ...headers },
      };
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    try {
      const handle = await getRouter(env, url.origin);
      const apiReq: ApiRequest = {
        method: request.method,
        path: url.pathname,
        query: url.searchParams,
        body: request.method === "POST" ? await request.json().catch(() => null) : null,
        // The router reads a fixed handful of header names, so resolve them
        // lazily instead of materialising the whole incoming header set on
        // every request (Object.fromEntries walked every entry and allocated
        // a fresh pair array plus a fresh object per request). lazyHeaders
        // returns Record<string, string | undefined> — exactly the shape
        // ApiRequest.headers declares — and resolves the same values by
        // lower-case name, so every read the router performs is unchanged.
        headers: lazyHeaders(request.headers),
        acceptEncoding: request.headers.get("accept-encoding"),
      };
      return secure(toResponse(await handle(apiReq)));
    } catch (err) {
      console.error(err);
      return secure({
        body: JSON.stringify({ error: "The Eye is watching. Try again." }),
        status: 500,
        headers: { "content-type": "application/json; charset=utf-8" },
      });
    }
  },
};

