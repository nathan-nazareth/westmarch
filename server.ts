// ─── Westmarch — Bun dev server ────────────────────────────────────────────
// A thin adapter over the shared API (src/api/router.ts). Everything the app
// actually does lives in one place; this file only supplies the platform
// bits Bun provides: a writable database, image bytes off disk, and the
// static frontend. The Vercel function (api/[...path].ts) is the other
// adapter for the same routes.
import { join, extname } from "node:path";
import { existsSync, readdirSync } from "node:fs";
import { db, ensureSeeded } from "./src/db/index.js";
import { createRouter } from "./src/api/router.js";
import { dbFromQuery, stmtFrom, type ApiRequest, type ApiResult } from "./src/api/platform.js";

await ensureSeeded();

const PORT = Number(process.env.PORT ?? 3000);
const ROOT = import.meta.dir;
const IMAGES = join(ROOT, "images");
const PUBLIC = join(ROOT, "public");

const router = createRouter({
  db: dbFromQuery((sql) => stmtFrom(db.query(sql))),
  writable: true,
  imageFiles: () => readdirSync(IMAGES),
  verseDirs: [join(ROOT, "data")],
  requestEmail: process.env.REQUEST_EMAIL || "",
});

/** Translate a platform-neutral ApiResult into a Bun Response. */
function toResponse(result: ApiResult): Response {
  const headers = result.headers ?? {};
  switch (result.type) {
    case "json":
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { "content-type": "application/json; charset=utf-8", ...headers },
      });
    case "body":
      return new Response(result.body as BodyInit, {
        status: result.status,
        headers: { "content-type": result.mime, ...headers },
      });
    case "portrait":
      return new Response(Bun.file(join(IMAGES, result.file)), {
        status: result.status,
        headers: { "content-type": result.mime, ...headers },
      });
    case "redirect":
      return new Response(null, { status: result.status, headers: { location: result.location, ...headers } });
  }
}

Bun.serve({
  port: PORT,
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
        };
        return toResponse(await router(apiReq));
      }

      // Guide SPA — every /guide path serves the same shell
      if (path === "/guide" || path.startsWith("/guide/")) {
        return new Response(Bun.file(join(PUBLIC, "guide.html")));
      }
      // The Red Book is the front door; the arena lives one door down.
      if (path === "/") return new Response(Bun.file(join(PUBLIC, "guide.html")));
      if (path === "/arena" || path === "/arena/") return new Response(Bun.file(join(PUBLIC, "arena.html")));

      const file = join(PUBLIC, path);
      if (file.startsWith(PUBLIC) && existsSync(file)) return new Response(Bun.file(file));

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
