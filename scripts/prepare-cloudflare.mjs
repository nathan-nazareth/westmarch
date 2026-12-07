// ── Prepare the files a Cloudflare deploy needs ────────────────────────────
// A Worker has no filesystem: everything it serves must be bundled into its
// script. This script builds that bundle, and runs before every deploy:
//
//   1. mirror ./images into ./public/images — the portraits are static
//      assets, and the Worker redirects portrait requests to /images/<file>;
//   2. refresh data/images.json — the slug → filename manifest, built with
//      the same matching rule the servers use (src/portrait.js), so the
//      manifest and a live lookup can never disagree;
//   3. write public/data/index.json — the data/ directory (verse markdown,
//      the night-shift board) as one static asset the Worker reads through
//      its assets binding;
//   4. write public/sitemap.xml — every page of the book, for the crawlers.
//      The sitemap is a static asset, not a route: Cloudflare's asset
//      pipeline serves public/ before the Worker runs (wrangler.jsonc
//      carries run_worker_first for /api/* only), so a router route for it
//      would never answer on the deployed site.
//
// The database needs no copying: wrangler bundles db/duels.db straight into
// the script, where the Worker opens it through SQLite-in-WebAssembly.
import { copyFileSync, mkdirSync, existsSync, readdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { portraitKeys, matchPortraitFile } from "../src/portrait.js";

const root = process.cwd();
const IMAGES = join(root, "images");
const PUBLIC_IMAGES = join(root, "public", "images");
const DB = join(root, "db", "duels.db");
const DATA = join(root, "data");
const DATA_REL = "data";
const MANIFEST = join(DATA, "images.json");
const OUT_DIR = join(root, "public", "data");
const OUT = join(OUT_DIR, "index.json");
const SITEMAP = join(root, "public", "sitemap.xml");
// The origin the sitemap names. It must be absolute, and the deploy knows
// its own address; production-parity.ts records the same host.
const ORIGIN = "https://westmarch.n8-nazareth.workers.dev";
const IMG_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"]);

// ── 0. The share cards ──────────────────────────────────────────────────────
// public/og/ holds the cards as SVG; the platforms that read them want a
// raster image, so the PNGs are rendered before the assets are bundled.
execFileSync(process.execPath, [join(root, "scripts", "gen-og.mjs")], { stdio: "inherit" });

// ── 1. The database must be seeded ─────────────────────────────────────────
if (!existsSync(DB)) {
  console.error("db/duels.db not found — run `bun run seed` first");
  process.exit(1);
}
const probe = new DatabaseSync(DB, { readOnly: true });
const roster = probe.prepare("SELECT COUNT(*) AS n FROM characters").get();
probe.close();
if (!roster || roster.n === 0) {
  console.error("db/duels.db has no characters — run `bun run seed` first");
  process.exit(1);
}

// ── 2. Mirror images/ → public/images/ so the redirects resolve ────────────
if (!existsSync(IMAGES)) {
  console.error("images/ directory not found");
  process.exit(1);
}
// Clean stale files first (e.g., previously removed portraits like Gandalf the Grey.png)
if (existsSync(PUBLIC_IMAGES)) {
  for (const f of readdirSync(PUBLIC_IMAGES)) {
    const ext = "." + f.split(".").pop().toLowerCase();
    if (IMG_EXTS.has(ext)) {
      rmSync(join(PUBLIC_IMAGES, f));
    }
  }
}
mkdirSync(PUBLIC_IMAGES, { recursive: true });

// Prune stale files from public/images/ that no longer exist in images/.
// This prevents renamed images from leaving orphan assets in the deployed bundle.
const sourceFiles = new Set(
  readdirSync(IMAGES).filter((f) => IMG_EXTS.has("." + f.split(".").pop().toLowerCase())),
);
let pruned = 0;
for (const f of readdirSync(PUBLIC_IMAGES)) {
  if (!sourceFiles.has(f)) {
    unlinkSync(join(PUBLIC_IMAGES, f));
    pruned++;
  }
}

let copied = 0;
for (const f of readdirSync(IMAGES)) {
  if (!IMG_EXTS.has("." + f.split(".").pop().toLowerCase())) continue;
  copyFileSync(join(IMAGES, f), join(PUBLIC_IMAGES, f));
  copied++;
}
console.log(`Synced ${copied} images from images/ -> public/images/ (pruned ${pruned} stale)`);

// ── 3. Refresh the portrait manifest ───────────────────────────────────────
const manifestDb = new DatabaseSync(DB, { readOnly: true });
const chars = manifestDb.prepare("SELECT slug, name, aliases_norm FROM characters").all();
manifestDb.close();
const files = readdirSync(IMAGES);
const images = {};
for (const c of chars) {
  const file = matchPortraitFile(files, portraitKeys(c));
  if (file) images[c.slug] = file;
}
writeFileSync(MANIFEST, JSON.stringify(images, null, 2));
console.log(`data/images.json: ${Object.keys(images).length} portraits mapped`);

// ── 4. Bundle the data/ directory for the Worker ───────────────────────────
// Every markdown file and every session report, keyed by its path under
// data/. The roster power snapshot is left out: it is a tool's scratch file,
// not content the book serves.
//
// Only files the repository actually tracks are bundled. A working tree also
// holds scratch the book never serves (agent scratch, QA corpora, hourly
// audit dumps), and bundling those pushed public/data/index.json past
// Cloudflare's 5 MiB per-asset limit — the deploy failed with
// "Invalid manifest: file size ... exceeds 5242880 limit". A clean checkout
// (CI, a fresh clone) holds only the tracked files, so tracking the bundle
// this way makes a local deploy and a CI deploy produce the same bytes.
const SKIP = new Set(["roster-power-snapshot.json"]);

// The night-shift board is read at runtime, and a shift writes its session
// files before they are committed — so these are always bundled, tracked or
// not. They are small and few.
const ALWAYS = ["nightshift/"];

/** The data/ files git tracks, relative to data/. Empty if git is unavailable. */
function trackedFiles() {
  try {
    const out = execFileSync("git", ["ls-files", "--", DATA_REL], { cwd: root, encoding: "utf-8" });
    return new Set(
      out.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => l.slice(DATA_REL.length + 1)),
    );
  } catch {
    console.warn("git ls-files failed — bundling every file under data/");
    return null;
  }
}

const TRACKED = trackedFiles();

/** Every file under data/ that the book reads, keyed by its relative path. */
function collect(dir, prefix = "") {
  const out = {};
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      Object.assign(out, collect(join(dir, entry.name), rel));
      continue;
    }
    if (!/\.(md|json)$/i.test(entry.name)) continue;
    if (SKIP.has(rel)) continue;
    if (TRACKED && !TRACKED.has(rel) && !ALWAYS.some((p) => rel.startsWith(p))) continue;
    out[rel] = readFileSync(join(dir, entry.name), "utf-8");
  }
  return out;
}

const content = { files: collect(DATA), images };
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT, JSON.stringify(content));
console.log(
  `public/data/index.json: ${(readFileSync(OUT).length / 1024).toFixed(1)} kB — ` +
  `${Object.keys(content.files).length} data files bundled for the Worker`,
);
// ── 4. The sitemap ───────────────────────────────────────────────────────
// Every character, place and article has a guide page with a crawlable
// address, and the book's own pages sit beside them. The night-shift board
// is the crew's instrument and stays out — robots.txt disallows it too.
const STATIC_PATHS = ["/", "/arena", "/guide", "/guide/glossary", "/guide/verse", "/guide/dictionary", "/guide/request", "/guide/timeline"];
const slugRows = (db, table) =>
  db.prepare(`SELECT slug FROM ${table} ORDER BY slug`).all().map((r) => r.slug);
const db = new DatabaseSync(DB);
const counts = {};
const paths = [
  ...STATIC_PATHS,
  ...(counts.characters = slugRows(db, "characters")).map((s) => `/guide/character/${s}`),
  ...(counts.places = slugRows(db, "places")).map((s) => `/guide/place/${s}`),
  ...(counts.articles = slugRows(db, "articles")).map((s) => `/guide/article/${s}`),
];
db.close();
for (const [what, slugs] of Object.entries(counts)) {
  if (!slugs.length) throw new Error(`sitemap: the ${what} table is empty — has the seed run?`);
}
const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  paths.map((p) => `  <url><loc>${ORIGIN}${p}</loc></url>`).join("\n") +
  `\n</urlset>\n`;
writeFileSync(SITEMAP, xml);
console.log(
  `public/sitemap.xml: ${paths.length} pages — ` +
  `${counts.characters.length} characters, ${counts.places.length} places, ${counts.articles.length} articles`,
);

console.log("Cloudflare preparation complete");
