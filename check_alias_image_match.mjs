import { readdirSync, readFileSync } from 'node:fs';

const rosterContent = readFileSync('./src/content/roster.ts', 'utf-8');
const entryRegex = /\["([^"]+)",\s*"([^"]*)"/g;
const entries = [];
let match;
while ((match = entryRegex.exec(rosterContent)) !== null) {
  entries.push({ name: match[1], aliases: match[2] });
}

const files = readdirSync('images').filter(f => /\.png|\.jpe?g|\.webp|\.gif|\.svg$/i.test(f));

const cln = (s) => s.replace(/[^a-z0-9]+/g, "");
const norm = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const cleanNorm = (s) => cln(norm(s));

// Build image stems
const imageStems = new Map();
for (const f of files) {
  const stem = f.replace(/\.[^.]+$/, '');
  const cleanStem = cleanNorm(stem);
  imageStems.set(cleanStem, f);
}

// Check all roster aliases (including EXTRA_ALIASES) against image stems
const aliasesData = readFileSync('./src/content/aliases.ts', 'utf-8');

// Extract BASE_ALIASES
const baseAliasesMatch = aliasesData.match(/const BASE_ALIASES: Record<string, string> = \{([\s\S]*?)\n\};/);
if (baseAliasesMatch) {
  const baseAliasesText = baseAliasesMatch[1];
  const aliasLineRegex = /"([^"]+)":\s*"([^"]+)"/g;
  let aliasMatch;
  while ((aliasMatch = aliasLineRegex.exec(baseAliasesText)) !== null) {
    const slug = aliasMatch[1];
    const aliases = aliasMatch[2].split(',');
    for (const alias of aliases) {
      const cleanAlias = cleanNorm(alias.trim());
      if (imageStems.has(cleanAlias)) {
        console.log(`ALIAS MATCHES IMAGE: slug=${slug}, alias="${alias.trim()}" -> image=${imageStems.get(cleanAlias)}`);
      }
    }
  }
}

// Also check roster aliases
for (const entry of entries) {
  const aliases = (entry.aliases || '').split(',');
  for (const alias of aliases) {
    const cleanAlias = cleanNorm(alias.trim());
    if (imageStems.has(cleanAlias)) {
      console.log(`ROSTER ALIAS MATCHES IMAGE: name="${entry.name}", alias="${alias.trim()}" -> image=${imageStems.get(cleanAlias)}`);
    }
  }
}

// Check slugs and names
for (const entry of entries) {
  const slug = cleanNorm(entry.name).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const cleanSlug = cleanNorm(slug);
  if (imageStems.has(cleanSlug)) {
    console.log(`SLUG MATCHES IMAGE: name="${entry.name}", slug="${slug}" -> image=${imageStems.get(cleanSlug)}`);
  }
  const cleanName = cleanNorm(entry.name);
  if (imageStems.has(cleanName)) {
    console.log(`NAME MATCHES IMAGE: name="${entry.name}" -> image=${imageStems.get(cleanName)}`);
  }
}
