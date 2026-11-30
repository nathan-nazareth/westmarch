// ─── Import a book into the local corpus ──────────────────────────────────────
// Usage:
//   bun scripts/import-book.ts                          list the corpus
//   bun scripts/import-book.ts <file> [--slug name]      convert and store
//
// The corpus lives in .tmp-books/ and is gitignored: it never reaches the repo
// and never reaches the deployed site. Put here only text you have the right
// to read. A copy you bought, a public-domain edition, a scan of a book on
// your shelf. A borrowed or DRM'd file is no use, since the text has to come
// out plain for the canon tools to search it.
//
// Supported: .epub (spine order, tags stripped), .txt, .html, .htm.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from "node:fs";
import { inflateRawSync } from "node:zlib";
import { basename, join } from "node:path";

const BOOKS_DIR = ".tmp-books";

// Canonical corpus names. The canon tools look the books up by these names,
// so a file called "The Hobbit (1937).epub" still lands as hobbit.txt.
const CANONICAL: { match: RegExp; slug: string }[] = [
  { match: /hobbit/i, slug: "hobbit" },
  { match: /unfinished\s+tales/i, slug: "unfinished-tales" },
  { match: /children\s+of\s+h.rin/i, slug: "children-of-hurin" },
  { match: /beren\s+and\s+l.thien/i, slug: "beren-and-luthien" },
  { match: /fall\s+of\s+gondolin/i, slug: "fall-of-gondolin" },
  { match: /tolkien\s+letters|letters\s+of\s+father\s+christmas|father\s+christmas/i, slug: "tolkien-letters" },
  { match: /silmarillion/i, slug: "silmarillion" },
];

function readZip(buf: Buffer): Map<string, Buffer> {
  let eocd = -1;
  for (let i = buf.length - 22; i >= 0 && i > buf.length - 22 - 65536; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error("not a zip: no end-of-central-directory record");
  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  const files = new Map<string, Buffer>();
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(off) !== 0x02014b50) break;
    const method = buf.readUInt16LE(off + 10);
    const compSize = buf.readUInt32LE(off + 20);
    const nameLen = buf.readUInt16LE(off + 28);
    const extraLen = buf.readUInt16LE(off + 30);
    const commentLen = buf.readUInt16LE(off + 32);
    const localOff = buf.readUInt32LE(off + 42);
    const name = buf.subarray(off + 46, off + 46 + nameLen).toString("utf8");
    const dataStart = localOff + 30 + buf.readUInt16LE(localOff + 26) + buf.readUInt16LE(localOff + 28);
    const data = buf.subarray(dataStart, dataStart + compSize);
    files.set(name, method === 8 ? inflateRawSync(data) : Buffer.from(data));
    off += 46 + nameLen + extraLen + commentLen;
  }
  return files;
}

function htmlToText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|li|tr|section|blockquote)>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function attr(tag: string, name: string): string {
  const m = new RegExp(name + '="([^"]*)"').exec(tag);
  return m ? m[1] : "";
}

function epubToText(buf: Buffer): { title: string; author: string; text: string } {
  const zip = readZip(buf);
  const container = zip.get("META-INF/container.xml");
  if (!container) throw new Error("epub has no META-INF/container.xml");
  const opfPath = /full-path="([^"]+)"/.exec(container.toString("utf8"))?.[1];
  if (!opfPath) throw new Error("epub container.xml names no rootfile");
  const opf = zip.get(opfPath)?.toString("utf8");
  if (!opf) throw new Error("epub rootfile " + opfPath + " not in the archive");

  const title = /<dc:title[^>]*>([\s\S]*?)<\/dc:title>/.exec(opf)?.[1]?.trim() ?? "";
  const author = /<dc:creator[^>]*>([\s\S]*?)<\/dc:creator>/.exec(opf)?.[1]?.trim() ?? "";

  const href = new Map<string, string>();
  const type = new Map<string, string>();
  for (const m of opf.matchAll(/<item\b[^>]*>/g)) {
    const id = attr(m[0], "id");
    if (!id) continue;
    href.set(id, attr(m[0], "href"));
    type.set(id, attr(m[0], "media-type"));
  }
  const base = opfPath.includes("/") ? opfPath.slice(0, opfPath.lastIndexOf("/")) : "";
  const parts: string[] = [];
  for (const m of opf.matchAll(/<itemref\b[^>]*>/g)) {
    const idref = attr(m[0], "idref");
    const rel = attr(m[0], "linear") || "yes";
    if (!idref || rel === "no") continue;
    const media = type.get(idref) ?? "";
    if (media && !/xhtml|html/.test(media)) continue;
    const raw = href.get(idref);
    if (!raw) continue;
    const path = join(base, decodeURIComponent(raw)).replace(/\\/g, "/");
    const file = zip.get(path) ?? zip.get(decodeURIComponent(path));
    if (!file) continue;
    const text = htmlToText(file.toString("utf8"));
    if (text) parts.push(text);
  }
  if (!parts.length) throw new Error("epub has no readable spine");
  return { title, author, text: parts.join("\n\n") };
}

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--slug");
const flag = (name: string) => {
  const i = args.indexOf("--" + name);
  return i >= 0 ? args[i + 1] : "";
};

if (!file) {
  console.log("corpus: " + BOOKS_DIR + "/");
  if (existsSync(BOOKS_DIR)) {
    for (const f of readdirSync(BOOKS_DIR).filter((f) => f.endsWith(".txt"))) {
      const words = readFileSync(join(BOOKS_DIR, f), "utf8").split(/\s+/).filter(Boolean).length;
      console.log("  " + f.padEnd(38) + String(words).padStart(9) + " words");
    }
  }
  console.log("\nusage: bun scripts/import-book.ts <file.epub|.txt|.html> [--slug name]");
  process.exit(0);
}

if (!existsSync(file)) {
  console.error("no such file: " + file);
  process.exit(1);
}

const raw = readFileSync(file);
const lower = file.toLowerCase();
let title = "";
let author = "";
let text = "";
if (lower.endsWith(".epub")) {
  const out = epubToText(raw);
  title = out.title;
  author = out.author;
  text = out.text;
} else if (lower.endsWith(".txt") || lower.endsWith(".md")) {
  text = raw.toString("utf8");
} else if (lower.endsWith(".html") || lower.endsWith(".htm")) {
  text = htmlToText(raw.toString("utf8"));
} else {
  console.error("unsupported file type: " + file);
  process.exit(1);
}

text = text.replace(/\r\n/g, "\n").replace(/^﻿/, "").trim();
if (!text) {
  console.error("no text found in " + file);
  process.exit(1);
}

const explicit = flag("slug");
const slug = (explicit || basename(file).replace(/\.[^.]+$/, ""))
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");
const canonical = explicit ? undefined : CANONICAL.find((c) => c.match.test(title) || c.match.test(file));
const outSlug = canonical ? canonical.slug : slug;
if (!outSlug) {
  console.error("cannot work out a slug for " + file + " (use --slug)");
  process.exit(1);
}

mkdirSync(BOOKS_DIR, { recursive: true });
const outPath = join(BOOKS_DIR, outSlug + ".txt");
writeFileSync(outPath, text + "\n", "utf8");

const words = text.split(/\s+/).filter(Boolean).length;
console.log("title : " + (title || "(no metadata, using filename)"));
if (author) console.log("author: " + author);
console.log("source: " + file);
console.log("stored: " + outPath + "  (" + words.toLocaleString() + " words)");
console.log("note  : .tmp-books/ is gitignored, this never reaches the repo");
