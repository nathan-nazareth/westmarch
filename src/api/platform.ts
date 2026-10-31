// ─── Platform seam — one API implementation, two adapters ──────────────────
// The Bun dev server and the Vercel serverless function speak the same
// routes but differ in exactly four ways:
//
//   1. database driver   (bun:sqlite vs node:sqlite)
//   2. writability       (the dev server records fights; serverless is read-only)
//   3. portrait delivery (Bun streams the file; Vercel redirects to /images/)
//   4. where data/ lives (verse markdown documents)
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
 * The result of one API call, expressed in no platform's terms.
 * `portrait` is delivered as bytes by Bun and as a 308 redirect to the
 * static copy by Vercel — the adapter decides, the route does not care.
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
}

/** What a platform must provide for the shared routes to run. */
export interface Platform {
  db: Db;
  /** false on serverless — no writes to fights, requests or the dictionary. */
  writable: boolean;
  /** Every portrait filename this deployment can serve. */
  imageFiles(): string[];
  /** Directories holding the verse markdown, first match wins. */
  verseDirs: string[];
  /** Where reader-addition requests are sent, when configured. */
  requestEmail: string;
}

/** bun:sqlite has .query(), node:sqlite has .prepare() — normalised here. */
export function dbFromQuery(query: (sql: string) => Stmt): Db {
  return { prepare: query };
}

/** bun's .get() returns null for a missing row; node's returns undefined. */
export function stmtFrom(raw: {
  all(...p: any[]): any[]; get(...p: any[]): any; run(...p: any[]): any;
}): Stmt {
  return {
    all: (...p) => raw.all(...p),
    get: (...p) => raw.get(...p) ?? undefined,
    run: (...p) => raw.run(...p),
  };
}
