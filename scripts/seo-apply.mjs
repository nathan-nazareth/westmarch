// ─── SEO meta-tag applier ──────────────────────────────────────────────────
// Reads a public HTML file, fills in any missing meta tags (description,
// og:title, og:description, og:type, og:image, twitter:card) using the
// existing <title> and description, and rewrites the file in place.
// The og:image is sourced from data/images.json when a character page is
// being edited; otherwise it falls back to a generic site image.
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("usage: node scripts/seo-apply.mjs <public-file.html>");
  process.exit(2);
}
const path = `public/${file}`;
if (!existsSync(path)) {
  console.error(`not found: ${path}`);
  process.exit(2);
}

let html = readFileSync(path, "utf8");

function metaValue(html, key) {
  const re = new RegExp(`<meta\\s+(?:name|property)\\s*=\\s*"${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"\\s+content\\s*=\\s*"([^"]*)"`);
  const m = html.match(re);
  return m ? m[1] : null;
}

function title(html) {
  const m = html.match(/<title>([^<]*)<\/title>/);
  return m ? m[1].trim() : null;
}

const description = metaValue(html, "description");
const ogTitle = metaValue(html, "og:title");
const ogDesc = metaValue(html, "og:description");
const ogType = metaValue(html, "og:type");
const ogImage = metaValue(html, "og:image");
const twCard = metaValue(html, "twitter:card");

const t = title(html) ?? "Westmarch";
const desc = description ?? "A plain, correct guide to the people and places of Middle-earth, from The Silmarillion to The Lord of the Rings, plus a deterministic who-would-win arena.";
const ogT = ogTitle ?? t;
const ogD = ogDesc ?? desc;
const ogTy = ogType ?? "website";

// Use the production domain for og:image. The site serves images from /images/.
// For the three main pages, pick a representative character image.
const BASE = "https://westmarch.n8-nazareth.workers.dev";
const pageToImage = {
  "guide.html": "/images/Aragorn.png",
  "arena.html": "/images/Sauron.png",
  "nightshift.html": "/images/Gandalf the Grey.png",
};
const ogIm = ogImage ?? (pageToImage[file] ? BASE + pageToImage[file] : BASE + "/images/Aragorn.png");
const tw = twCard ?? "summary_large_image";

// Remove existing meta tags we're about to replace, to avoid duplicates
const keysToRemove = ["description", "og:title", "og:description", "og:type", "og:image", "twitter:card"];
for (const key of keysToRemove) {
  const re = new RegExp(`\\s*<meta\\s+(?:name|property)\\s*=\\s*"${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"\\s+content\\s*=\\s*"[^"]*"\\s*/?>\\s*`, "g");
  html = html.replace(re, "");
}

// Build the new meta tags
const newTags = [
  `  <meta name="description" content="${desc}" />`,
  `  <meta property="og:title" content="${ogT}" />`,
  `  <meta property="og:description" content="${ogD}" />`,
  `  <meta property="og:type" content="${ogTy}" />`,
  `  <meta property="og:image" content="${ogIm}" />`,
  `  <meta name="twitter:card" content="${tw}" />`,
].join("\n");

// Insert after </title>
const titleEnd = html.indexOf("</title>");
if (titleEnd >= 0) {
  const insertPos = titleEnd + 8; // length of </title>
  html = html.slice(0, insertPos) + "\n" + newTags + "\n" + html.slice(insertPos);
} else {
  // Fallback: before </head>
  const headEnd = html.indexOf("</head>");
  if (headEnd >= 0) {
    html = html.slice(0, headEnd) + newTags + "\n" + html.slice(headEnd);
  }
}

writeFileSync(path, html);
console.log(`updated ${path}`);
console.log(`  title: ${t}`);
console.log(`  description: ${desc}`);
console.log(`  og:title: ${ogT}`);
console.log(`  og:description: ${ogD}`);
console.log(`  og:type: ${ogTy}`);
console.log(`  og:image: ${ogIm}`);
console.log(`  twitter:card: ${tw}`);
