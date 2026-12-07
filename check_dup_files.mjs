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

// For each roster entry, find ALL files that match (not just the first)
for (const entry of entries) {
  const keys = portraitKeys([entry.name, entry.aliases]);
  const matchingFiles = [];
  for (const f of files) {
    const stem = f.replace(/\.[^.]+$/, '');
    const cleanStem = stem.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "");
    if (keys.has(cleanStem)) {
      matchingFiles.push(f);
    }
  }
  if (matchingFiles.length > 1) {
    console.log(`${entry.name} matches multiple files: ${matchingFiles.join(', ')}`);
  }
}
