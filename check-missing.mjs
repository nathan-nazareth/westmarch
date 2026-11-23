import fs from 'fs';

const rosterContent = fs.readFileSync('./src/content/roster.ts', 'utf-8');
const regex = /\["([^"]+)",\s*"([^"]*)",\s*"[^"]+",\s*"[^"]+"/g;
let match;
const roster = [];
while ((match = regex.exec(rosterContent)) !== null) {
  roster.push({ name: match[1], aliases: match[2] });
}

const imageFiles = fs.readdirSync('./images/').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

function portraitKeys(name, aliases) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const keys = new Set([clean(slug), clean(normalize(name))]);
  for (const a of String(aliases).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  return keys;
}

const missing = [];
for (const r of roster) {
  const keys = portraitKeys(r.name, r.aliases);
  const matches = imageFiles.filter(f => {
    if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) return false;
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    return keys.has(stem);
  });
  if (matches.length === 0) {
    missing.push({ name: r.name, keys: [...keys] });
  }
}

console.log(`Missing images for ${missing.length} roster entries:`);
for (const m of missing) {
  console.log(`${m.name}: keys=[${m.keys.join(', ')}]`);
}
