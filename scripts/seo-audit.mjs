// ─── SEO meta-tag audit ────────────────────────────────────────────────────
// Scans the public HTML files and reports which Open Graph / description
// tags are missing. Reads the <title> and existing meta tags from each file
// and prints a plain report; never writes. The fixer (seo:apply) edits.
import { readdirSync, readFileSync } from "node:fs";

const PUBLIC = "public";
const files = readdirSync(PUBLIC).filter((f) => f.endsWith(".html"));

function metaTags(html) {
  const out = {};
  const re = /<meta\s+([^>]+)>/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const attrs = m[1];
    const nameM = attrs.match(/\bname\s*=\s*"([^"]+)"/);
    const propM = attrs.match(/\bproperty\s*=\s*"([^"]+)"/);
    const contentM = attrs.match(/\bcontent\s*=\s*"([^"]*)"/);
    const key = nameM ? nameM[1] : propM ? propM[1] : null;
    if (key && contentM) out[key] = contentM[1];
  }
  const titleM = html.match(/<title>([^<]*)<\/title>/);
  if (titleM) out["title"] = titleM[1];
  return out;
}

let failures = 0;
for (const f of files) {
  const html = readFileSync(`${PUBLIC}/${f}`, "utf8");
  const tags = metaTags(html);
  const hasDescription = "description" in tags;
  const hasOgDescription = "og:description" in tags;
  const hasOgImage = "og:image" in tags;
  const hasOgType = "og:type" in tags;
  const hasOgTitle = "og:title" in tags;
  const hasTwitter = "twitter:card" in tags;
  const missing = [];
  if (!hasDescription) missing.push("description");
  if (!hasOgTitle) missing.push("og:title");
  if (!hasOgDescription) missing.push("og:description");
  if (!hasOgType) missing.push("og:type");
  if (!hasOgImage) missing.push("og:image");
  if (!hasTwitter) missing.push("twitter:card");
  const ok = missing.length === 0;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${f}  title="${tags.title ?? "(none)"}"`);
  console.log(`       description=${hasDescription ? "yes" : "NO"}  og:title=${hasOgTitle ? "yes" : "NO"}  og:description=${hasOgDescription ? "yes" : "NO"}  og:type=${hasOgType ? "yes" : "NO"}  og:image=${hasOgImage ? "yes" : "NO"}  twitter:card=${hasTwitter ? "yes" : "NO"}`);
  if (missing.length) console.log(`       missing: ${missing.join(", ")}`);
}
console.log(`\n${failures === 0 ? "All HTML files carry full meta tags." : `${failures} file(s) missing tags.`}`);
process.exit(failures === 0 ? 0 : 1);
||||||| e2331f5
#!/usr/bin/env node
/* SEO meta tag audit — regex-based scanner over public/*.html.
 * Reports which canonical meta tags are present or missing per page. */

import { readFileSync, readdirSync } from 'node:fs';

const DIR = 'public';
const PAGES = readdirSync(DIR).filter((f) => f.endsWith('.html'));

// Canonical set of meta tags worth having on a content page.
const CHECKS = [
  { name: 'charset', selector: /<meta\s+charset=/i, group: 'core' },
  { name: 'viewport', selector: /<meta\s+name="viewport"/i, group: 'core' },
  { name: 'title', selector: /<title>[^<]*<\/title>/i, group: 'core' },
  { name: 'description', selector: /<meta\s+name="description"/i, group: 'core' },
  { name: 'og:title', selector: /<meta\s+property="og:title"/i, group: 'og' },
  { name: 'og:description', selector: /<meta\s+property="og:description"/i, group: 'og' },
  { name: 'og:type', selector: /<meta\s+property="og:type"/i, group: 'og' },
  { name: 'og:url', selector: /<meta\s+property="og:url"/i, group: 'og' },
  { name: 'og:image', selector: /<meta\s+property="og:image"/i, group: 'og' },
  { name: 'og:image:width', selector: /<meta\s+property="og:image:width"/i, group: 'og' },
  { name: 'og:image:height', selector: /<meta\s+property="og:image:height"/i, group: 'og' },
  { name: 'twitter:card', selector: /<meta\s+name="twitter:card"/i, group: 'twitter' },
  { name: 'twitter:title', selector: /<meta\s+name="twitter:title"/i, group: 'twitter' },
  { name: 'twitter:description', selector: /<meta\s+name="twitter:description"/i, group: 'twitter' },
  { name: 'twitter:image', selector: /<meta\s+name="twitter:image"/i, group: 'twitter' },
];

let exit = 0;
for (const page of PAGES) {
  const html = readFileSync(`${DIR}/${page}`, 'utf8');
  const present = CHECKS.filter((c) => c.selector.test(html));
  const missing = CHECKS.filter((c) => !c.selector.test(html));
  const groups = {};
  for (const c of CHECKS) groups[c.group] = groups[c.group] || { ok: 0, missing: 0 };
  for (const c of present) groups[c.group].ok++;
  for (const c of missing) groups[c.group].missing++;

  console.log(`\n=== ${page} ===`);
  console.log(`  title: ${/<title>([^<]*)<\/title>/i.exec(html)?.[1]?.trim() ?? '(none)'}`);
  for (const g of Object.keys(groups)) {
    const { ok, missing: m } = groups[g];
    console.log(`  ${g}: ${ok} present, ${m} missing`);
  }
  if (missing.length) {
    console.log(`  MISSING: ${missing.map((c) => c.name).join(', ')}`);
    exit = 1;
  } else {
    console.log('  OK: all canonical meta tags present');
  }
}

// Also flag pages whose og:image points at a file that does not exist on disk.
const imageRe = /<meta\s+property="og:image"\s+content="([^"]+)"/gi;
for (const page of PAGES) {
  const html = readFileSync(`${DIR}/${page}`, 'utf8');
  let m;
  while ((m = imageRe.exec(html))) {
    const url = m[1];
    const rel = url.replace(/^https?:[^/]+/, '');
    if (rel.startsWith('/images/')) {
      const fsPath = `public${rel}`;
      try {
        readFileSync(fsPath);
      } catch {
        console.log(`  !! ${page}: og:image ${rel} not found on disk`);
        exit = 1;
      }
    }
  }
}

process.exit(exit);
