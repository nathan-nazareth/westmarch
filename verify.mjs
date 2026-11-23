// Quick portrait verification
import { ROSTER } from './src/content/roster.ts';
import { readdirSync } from 'fs';

const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

function portraitKeys(row) {
  const [name, aliases] = row;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const keys = new Set([clean(slug), clean(normalize(name))]);
  for (const a of String(aliases).split(",")) { const t = clean(normalize(a.trim())); if (t) keys.add(t); }
  return { name, slug, keys };
}

function matchPortraitFile(files, keys) {
  for (const f of files) { if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue; const stem = clean(normalize(f.replace(/\.[^.]+$/, ""))); if (keys.has(stem)) return f; }
  return null;
}

const files = readdirSync('images/');
let matched = 0, unmatched = 0;

for (const row of ROSTER) {
  const { keys } = portraitKeys(row);
  const match = matchPortraitFile(files, keys);
  if (match) matched++; else unmatched++;
}

console.log(`Matched: ${matched}/${ROSTER.length}, Unmatched: ${unmatched}`);
