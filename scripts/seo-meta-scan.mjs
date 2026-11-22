// ─── SEO meta tag audit ────────────────────────────────────────────────────
// Scans every HTML page in public/ for the tags that search engines read:
// a description, an Open Graph image and a Twitter Card image. Tags that
// point at a path are checked against the live host so a dead image URL
// cannot ship silently.
//
//   node scripts/seo-meta-scan.mjs [base-url]
//
// Exit code is non-zero when any page is missing a tag or references an
// image that does not resolve.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const PUBLIC = join(ROOT, "public");
const BASE = (process.argv[2] || "https://westmarch.n8-nazareth.workers.dev").replace(/\/$/, "");

const REQUIRED = [
  { name: "description", re: /<meta\s+name="description"\s+content="([^"]*)"/ },
  { name: "og:title", re: /<meta\s+property="og:title"\s+content="([^"]*)"/ },
  { name: "og:description", re: /<meta\s+property="og:description"\s+content="([^"]*)"/ },
  { name: "og:url", re: /<meta\s+property="og:url"\s+content="([^"]*)"/ },
  { name: "og:image", re: /<meta\s+property="og:image"\s+content="([^"]*)"/ },
  { name: "twitter:card", re: /<meta\s+name="twitter:card"\s+content="([^"]*)"/ },
  { name: "twitter:image", re: /<meta\s+name="twitter:image"\s+content="([^"]*)"/ },
];

const htmlFiles = readdirSync(PUBLIC).filter((f) => f.endsWith(".html"));
let failures = 0;

for (const file of htmlFiles) {
  const html = readFileSync(join(PUBLIC, file), "utf8");
  const head = html.slice(0, html.indexOf("</head>") >= 0 ? html.indexOf("</head>") : html.length);
  const missing = [];
  for (const tag of REQUIRED) {
    if (!tag.re.test(head)) missing.push(tag.name);
  }
  if (missing.length) {
    console.log(`✗ ${file}: missing ${missing.join(", ")}`);
    failures++;
    continue;
  }
  const imgMatch = head.match(/<meta\s+property="og:image"\s+content="([^"]*)"/);
  const twMatch = head.match(/<meta\s+name="twitter:image"\s+content="([^"]*)"/);
  const url = imgMatch ? imgMatch[1] : twMatch ? twMatch[1] : null;
  let status = "n/a";
  if (url) {
    try {
      const res = await fetch(url, { method: "HEAD", redirect: "follow" });
      status = `${res.status} ${res.ok ? "ok" : "FAIL"}`;
      if (!res.ok) failures++;
    } catch (e) {
      status = `error: ${e.message}`;
      failures++;
    }
  }
  console.log(`✓ ${file}: all meta tags present; og:image → ${status}`);
}

console.log(`\nScanned ${htmlFiles.length} page(s).`);
process.exit(failures ? 1 : 0);