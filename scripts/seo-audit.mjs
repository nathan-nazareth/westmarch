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