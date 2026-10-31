// ── Vercel serverless handler (Node runtime, read-only SQLite) ──────────────
// The other adapter for the shared API (src/api/router.ts). The database
// ships pre-seeded in the repo (db/duels.db) and is opened read-only; duel
// history lives in the visitor's browser (localStorage), since serverless has
// no writable disk.
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { DatabaseSync } from "node:sqlite";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
// ESM (the emitted function has "type": "module") has no __dirname, so derive
// it from the module URL. On Vercel this resolves to <func>/api.
const __dirname = fileURLToPath(new URL(".", import.meta.url));
import { createRouter } from "../src/api/router.js";
import { dbFromQuery, stmtFrom, type ApiRequest, type ApiResult } from "../src/api/platform.js";

// ── cold-start singletons ──
let db: DatabaseSync | null = null;
let portraitMap: Record<string, string> = {};

/** Open the pre-seeded DB. Prefer the build-verified snapshot at api/db/. */
function openDb(): DatabaseSync {
  // The function runs from a read-only mount, so the DB must be in DELETE
  // (rollback journal) mode — WAL needs write access to the directory.
  for (const p of [
    join(process.cwd(), "api", "db", "duels.db"),
    join(__dirname, "db", "duels.db"),
    join(process.cwd(), "db", "duels.db"),
    join(__dirname, "..", "db", "duels.db"),
  ]) {
    if (!existsSync(p)) continue;
    try {
      return new DatabaseSync(p, { readOnly: true });
    } catch (err) {
      console.error(`could not open ${p}:`, err instanceof Error ? err.message : err);
    }
  }
  throw new Error("duels.db not found in deployment");
}

/** Every portrait file this deployment can serve, for the shared matcher. */
function imageFiles(): string[] {
  const files = new Set<string>();
  for (const f of Object.values(portraitMap)) files.add(f);
  // The static copy is uploaded as public/images/ — pick those up too when
  // the manifest is unavailable.
  for (const dir of [join(process.cwd(), "public", "images"), join(__dirname, "..", "public", "images")]) {
    if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir)) files.add(f);
  }
  return [...files];
}

let router: ReturnType<typeof createRouter> | null = null;
function getRouter() {
  if (router) return router;
  db = openDb();
  const manifest = [join(process.cwd(), "data/images.json"), join(__dirname, "..", "data/images.json")]
    .find((p) => existsSync(p));
  if (manifest) portraitMap = JSON.parse(readFileSync(manifest, "utf-8"));
  router = createRouter({
    db: dbFromQuery((sql) => stmtFrom(db!.prepare(sql))),
    writable: false,
    imageFiles,
    verseDirs: [join(process.cwd(), "data"), join(__dirname, "..", "data")],
    requestEmail: process.env.REQUEST_EMAIL || "",
  });
  return router;
}

/** Translate a platform-neutral ApiResult into a Vercel response. */
function send(res: VercelResponse, result: ApiResult) {
  for (const [k, v] of Object.entries(result.headers ?? {})) res.setHeader(k, v);
  switch (result.type) {
    case "json":
      return res.status(result.status).json(result.data);
    case "body":
      res.setHeader("content-type", result.mime);
      return res.status(result.status).end(result.body as any);
    case "portrait":
      // The picture is a static file — redirect to it rather than shipping
      // megabytes through a function invocation.
      res.setHeader("content-type", result.mime);
      return res.redirect(308, `/images/${encodeURIComponent(result.file)}`);
    case "redirect":
      return res.redirect(result.status, result.location);
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const apiReq: ApiRequest = {
      method: req.method ?? "GET",
      path: new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`).pathname,
      query: new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`).searchParams,
      body: typeof req.body === "object" && req.body ? req.body
        : req.body ? JSON.parse(req.body as string) : null,
      headers: req.headers as Record<string, string | undefined>,
    };
    return send(res, await getRouter()(apiReq));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "The Eye is watching. Try again." });
  }
}
