import { readFileSync, readdirSync } from 'fs';

function normalize(s) {
  return String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function clean(s) {
  return s.replace(/[^a-z0-9]+/g, "");
}

function portraitKeys(char) {
  const { slug, name } = char;
  const aliasList = char.aliasesNorm ?? char.aliases_norm ?? "";
  const keys = new Set([clean(slug), clean(normalize(name))]);
  for (const a of String(aliasList).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  return keys;
}

function matchPortraitFile(files, keys) {
  for (const f of files) {
    if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (keys.has(stem)) return f;
  }
  return null;
}

// Read roster
const rosterContent = readFileSync('./src/content/roster.ts', 'utf-8');
const entryRegex = /\["([^"]+)",\s*"([^"]*)"/g;
let match;
const fighters = [];
while ((match = entryRegex.exec(rosterContent)) !== null) {
  fighters.push({ name: match[1], aliases: match[2] });
}

function slugify(name) {
  return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

// Build fighter data
const fighterData = fighters.map(f => ({
  name: f.name,
  slug: slugify(f.name),
  aliases: typeof f.aliases === 'string' ? f.aliases.split(',').map(a => a.trim()).filter(a => a) : [],
  keys: portraitKeys({
    slug: slugify(f.name),
    name: f.name,
    aliasesNorm: f.aliases
  })
}));

// Get image files
const imageFiles = readdirSync('./images/').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// For each image, find which fighter it matches and how
const imageMatches = [];
for (const img of imageFiles) {
  for (const f of fighterData) {
    const match = matchPortraitFile([img], f.keys);
    if (match) {
      const stem = clean(normalize(img.replace(/\.[^.]+$/, "")));
      const slugMatch = clean(f.slug) === stem;
      const nameMatch = clean(normalize(f.name)) === stem;
      let aliasMatch = false;
      let usedAlias = null;
      if (f.aliases && typeof f.aliases === 'string') {
        for (const a of f.aliases.split(',').map(a => a.trim()).filter(a => a)) {
          if (clean(normalize(a)) === stem) {
            aliasMatch = true;
            usedAlias = a;
            break;
          }
        }
      }
      const matchType = (slugMatch && nameMatch) ? "slug+name" : (slugMatch ? "slug" : (nameMatch ? "name" : (aliasMatch ? "alias" : "unknown")));
      
      imageMatches.push({
        img,
        fighter: f.name,
        stem,
        matchType,
        slug: f.slug,
        aliasUsed: usedAlias
      });
      break;
    }
  }
}

// Analyze match types
const matchTypeCounts = {};
for (const m of imageMatches) {
  matchTypeCounts[m.matchType] = (matchTypeCounts[m.matchType] || 0) + 1;
}

console.log('=== Match type distribution ===');
for (const [type, count] of Object.entries(matchTypeCounts)) {
  console.log(`  ${type}: ${count}`);
}

// Show all matches with types
console.log('\n=== All image matches ===');
for (const m of imageMatches) {
  console.log(`  ${m.img} -> ${m.fighter} (type: ${m.matchType}, slug: ${m.slug}, alias: ${m.aliasUsed || 'none'})`);
}
