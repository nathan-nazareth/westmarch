// ─── Platform seam — one API implementation, three adapters ────────────────
// The Bun dev server, the Cloudflare Worker and the
// serverless function speak the same routes but differ in exactly four ways:
//
//   1. database driver   (bun:sqlite vs node:sqlite vs SQLite-in-WebAssembly)
//   2. writability       (the dev server records fights; the deployed ones are read-only)
//   3. portrait delivery (Bun streams the file; the deployed ones redirect to /images/)
//   4. where data/ lives (verse markdown documents, read through a DataFs)
//
// Everything else — route logic, payload shapes, caches, the portrait
// matching rule — is shared in src/api/router.ts. The adapters below
// implement only these four differences.

/** A prepared statement, as both sqlite drivers provide one. */
export interface Stmt {
  all(...params: any[]): any[];
  get(...params: any[]): any;
  run(...params: any[]): any;
}

/** The only database surface the routes need. */
export interface Db {
  prepare(sql: string): Stmt;
}

export type Headers = Record<string, string>;

/**
 * The data/ directory, as the routes need to see it.
 *
 * The deployed Worker has no filesystem at all: its markdown is bundled into
 * the script at build time. The Bun server reads the same files live off
 * disk. Both speak this little interface, so the routes never learn which
 * one they are running on.
 */
export interface DataFs {
  /** Read a UTF-8 file under data/ by name ("riddles.md"); null if absent. */
  readText(name: string): string | null;
  /** List the entries of a directory under data/ ("nightshift"); [] if absent. */
  listDir(dir: string): string[];
}

/**
 * The result of one API call, expressed in no platform's terms.
 * `portrait` is delivered as bytes by Bun and as a 308 redirect to the
 * static copy by the deployed platforms — the adapter decides, the route
 * does not care.
 */
export type ApiResult =
  | { type: "json"; status: number; data: unknown; headers?: Headers }
  | { type: "body"; status: number; body: string | Uint8Array; mime: string; headers?: Headers }
  | { type: "portrait"; status: number; file: string; mime: string; headers?: Headers }
  | { type: "redirect"; status: number; location: string; headers?: Headers };

export interface ApiRequest {
  method: string;
  path: string;
  query: URLSearchParams;
  /** Parsed JSON body for POSTs, else null. */
  body: any;
  headers: Record<string, string | undefined>;
  /** Accept-Encoding header for compression negotiation. */
  acceptEncoding?: string | null;
}

/** What a platform must provide for the shared routes to run. */
export interface Platform {
  db: Db;
  /** false on serverless — no writes to fights, requests or the dictionary. */
  writable: boolean;
  /** Every portrait filename this deployment can serve. */
  imageFiles(): string[];
  /** The data/ directory — verse markdown and the night-shift board. */
  dataFs: DataFs;
  /** Where reader-addition requests are sent, when configured. */
  requestEmail: string;
}

/** bun:sqlite has .query(), node:sqlite has .prepare() — normalised here. */
export function dbFromQuery(query: (sql: string) => Stmt): Db {
  return { prepare: query };
}

/** bun's .get() returns null for a missing row; node's returns undefined.
 * Also passes through prepare() so the router's statement cache receives
 * already-compiled handles and does not re-compile the same SQL twice.
 *
 * The wrapper object is memoised per driver handle: the hot read path used
 * to build a fresh four-method closure object on every stmtFrom() call, so
 * the request-bound routes paid a per-call allocation for an adapter whose
 * behaviour is stable for the whole life of the connection. The WeakMap
 * keyed on the raw handle returns the same wrapper on repeat calls and
 * lets GC reclaim it with the connection. */
export function stmtFrom(raw: {
  all(...p: any[]): any[]; get(...p: any[]): any; run(...p: any[]): any;
  prepare?(sql: string): any;
}): Stmt & { prepare?: (sql: string) => any } {
  const hit = stmtFromCache.get(raw);
  if (hit) return hit;
  const wrapped: Stmt & { prepare?: (sql: string) => any } = {
    // A single-array dispatch passes the array through unspread: bun:sqlite,
    // node:sqlite and sql.js all accept one array argument, while spreading
    // that array into a native statement's varargs makes the engine build a
    // fresh argument array on the native call — the flush chunk walk (the
    // hottest DB write path) re-paid that allocation on every chunk INSERT
    // although the retained fightArgs buffers could be reused as-is.
    // Multiple scalar args keep the spread; zero args answer directly. The
    // bound values are the same arrays, so every statement sees
    // byte-identical parameters on every call.
    // Declared two-arity functions instead of rest params: `(...p)` built a
    // fresh argument array on every wrapped all/get/run call — the chronicle
    // chunk walk and every guarded DB read pay one allocation per native
    // call. A fixed two-parameter signature forwards the common
    // zero/one/two-arg shapes straight to the driver with no per-call
    // allocation; the generic spread still covers larger binds.
    all: function (a?: any, b?: any) {
      const n = arguments.length;
      if (n === 0) return raw.all();
      if (n === 1) return raw.all(a);
      if (n === 2) return raw.all(a, b);
      return raw.all(...(arguments as any));
    },
    get: function (a?: any, b?: any) {
      const n = arguments.length;
      const r = n === 0 ? raw.get() : n === 1 ? raw.get(a) : n === 2 ? raw.get(a, b) : raw.get(...(arguments as any));
      return r ?? undefined;
    },
    run: function (a?: any, b?: any) {
      const n = arguments.length;
      return n === 0 ? raw.run() : n === 1 ? raw.run(a) : n === 2 ? raw.run(a, b) : raw.run(...(arguments as any));
    },
    // bun:sqlite provides prepare on its Database instance; forward it so
    // router.ts can cache compiled statements across requests instead of
    // recompiling every fresh SQL string.
    prepare: raw.prepare && ((sql: string) => raw.prepare!(sql)),
  };
  stmtFromCache.set(raw, wrapped);
  return wrapped;
}

const stmtFromCache = new WeakMap<object, any>();