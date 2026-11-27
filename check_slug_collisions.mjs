import { readdirSync, readFileSync } from 'node:fs';

const rosterContent = readFileSync('./src/content/roster.ts', 'utf-8');
const entryRegex = /\["([^"]+)",\s*"([^"]*)"/g;
const entries = [];
let match;
while ((match = entryRegex.exec(rosterContent)) !== null) {
  entries.push({ name: match[1], aliases: match[2] });
}

const cln = (s) => s.replace(/[^a-z0-9]+/g, "");
const norm = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const cleanNorm = (s) => cln(norm(s));

// Compute slug from name (as slugify does)
const slugify = (name) => cleanNorm(name).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const slugMap = new Map();
for (const entry of entries) {
  const slug = slugify(entry.name);
  const cleanSlug = cleanNorm(slug);
  if (!slugMap.has(cleanSlug)) slugMap.set(cleanSlug, []);
  slugMap.get(cleanSlug).push({ name: entry.name, slug });
}

console.log('=== Slug clean collisions ===');
for (const [cleanSlug, entries2] of slugMap) {
  if (entries2.length > 1) {
    console.log(`${cleanSlug}: ${entries2.map(e => e.name + ' (' + e.slug + ')').join(', ')}`);
  }
}

// Also check name clean collisions
const nameMap = new Map();
for (const entry of entries) {
  const cleanName = cleanNorm(entry.name);
  if (!nameMap.has(cleanName)) nameMap.set(cleanName, []);
  nameMap.get(cleanName).push(entry.name);
}

console.log('\n=== Name clean collisions ===');
for (const [cleanName, names] of nameMap) {
  if (names.length > 1) {
    console.log(`${cleanName}: ${names.join(', ')}`);
  }
}

// Check alias clean collisions
const aliasMap = new Map();
for (const entry of entries) {
  const aliases = (entry.aliases || '').split(',');
  for (const alias of aliases) {
    const cleanAlias = cleanNorm(alias.trim());
    if (!cleanAlias) continue;
    if (!aliasMap.has(cleanAlias)) aliasMap.set(cleanAlias, []);
    aliasMap.get(cleanAlias).push({ name: entry.name, alias: alias.trim() });
  }
}

console.log('\n=== Alias clean collisions ===');
for (const [cleanAlias, entries2] of aliasMap) {
  if (entries2.length > 1) {
    console.log(`${cleanAlias}: ${entries2.map(e => e.name + ' (' + e.alias + ')').join(', ')}`);
  }
}
