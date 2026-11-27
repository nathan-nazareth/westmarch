import { portraitKeys, matchPortraitFile } from './src/portrait.js';
import { readdirSync, readFileSync } from 'node:fs';

const rosterContent = readFileSync('./src/content/roster.ts', 'utf-8');
const entryRegex = /\["([^"]+)",\s*"([^"]*)"/g;
const entries = [];
let match;
while ((match = entryRegex.exec(rosterContent)) !== null) {
  entries.push({ name: match[1], aliases: match[2] });
}

const files = readdirSync('images').filter(f => /\.png|\.jpe?g|\.webp|\.gif|\.svg$/i.test(f));

// Build image stem -> intended character mapping
const imageToChar = new Map();
for (const entry of entries) {
  const file = matchPortraitFile(files, portraitKeys([entry.name, entry.aliases]));
  if (file) {
    imageToChar.set(file, entry.name);
  }
}

// For each character, check all keys against all images
let crossMatches = 0;
for (const entry of entries) {
  const keys = portraitKeys([entry.name, entry.aliases]);
  for (const key of keys) {
    for (const f of files) {
      const stem = f.replace(/\.[^.]+$/, '');
      const cleanStem = stem.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "");
      if (key === cleanStem) {
        const intendedChar = imageToChar.get(f);
        if (intendedChar && intendedChar !== entry.name) {
          console.log(`CROSS-MATCH: "${entry.name}" key "${key}" matches "${f}" (intended for "${intendedChar}")`);
          crossMatches++;
        }
      }
    }
  }
}

if (crossMatches === 0) {
  console.log('No cross-character matches found. Pipeline is clean.');
}

// Also check for any character that matches multiple images via different keys
console.log('\n=== Characters matching multiple images ===');
for (const entry of entries) {
  const keys = portraitKeys([entry.name, entry.aliases]);
  const matchedFiles = new Set();
  for (const key of keys) {
    for (const f of files) {
      const stem = f.replace(/\.[^.]+$/, '');
      const cleanStem = stem.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "");
      if (key === cleanStem) {
        matchedFiles.add(f);
      }
    }
  }
  if (matchedFiles.size > 1) {
    console.log(`${entry.name} matches: ${Array.from(matchedFiles).join(', ')}`);
  }
}
