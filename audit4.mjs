import { portraitKeys, matchPortraitFile } from './src/portrait.js';
import { readdirSync, readFileSync } from 'node:fs';

const norm = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const cln = (s) => s.replace(/[^a-z0-9]+/g, "");

const rosterContent = readFileSync('./src/content/roster.ts', 'utf-8');
const entryRegex = /\["([^"]+)",\s*"([^"]*)"/g;
const entries = [];
let match;
while ((match = entryRegex.exec(rosterContent)) !== null) {
  entries.push({ name: match[1], aliases: match[2] });
}

const files = readdirSync('images').filter(f => /\.png|\.jpe?g|\.webp|\.gif|\.svg$/i.test(f));

// Build all roster keys -> entry name mapping
const keyToEntries = new Map();
for (const entry of entries) {
  const keys = portraitKeys([entry.name, entry.aliases]);
  for (const key of keys) {
    if (!keyToEntries.has(key)) keyToEntries.set(key, []);
    keyToEntries.get(key).push(entry.name);
  }
}

// Build file stems
const fileStems = new Map();
for (const f of files) {
  const stem = f.replace(/\.[^.]+$/, '');
  const cleanStem = cln(norm(stem));
  fileStems.set(cleanStem, f);
}

// Check each file stem - does it match any roster key?
console.log('=== File stems and their roster matches ===');
let orphanCount = 0;
let collisionCount = 0;
for (const [stem, file] of fileStems) {
  const matches = keyToEntries.get(stem) || [];
  if (matches.length === 0) {
    console.log(`ORPHAN: ${file} (stem: ${stem})`);
    orphanCount++;
  } else if (matches.length > 1) {
    console.log(`COLLISION: ${file} (stem: ${stem}) -> ${matches.join(', ')}`);
    collisionCount++;
  }
}
console.log(`Total orphans: ${orphanCount}, collisions: ${collisionCount}`);

// Check for roster entries that have multiple possible image matches
console.log('\n=== Checking for roster entries that could match multiple files ===');
for (const entry of entries) {
  const keys = portraitKeys([entry.name, entry.aliases]);
  const possibleFiles = [];
  for (const key of keys) {
    const f = fileStems.get(key);
    if (f) possibleFiles.push(f);
  }
  if (possibleFiles.length > 1) {
    console.log(`${entry.name} could match: ${possibleFiles.join(', ')}`);
  }
}

// Check for potential near-misses
console.log('\n=== Checking for near-miss file stems ===');
const allRosterKeys = new Set(keyToEntries.keys());
for (const [stem, file] of fileStems) {
  if (!allRosterKeys.has(stem)) {
    for (const rKey of allRosterKeys) {
      if (rKey.length > 3 && stem.length > 3) {
        if (rKey.includes(stem) || stem.includes(rKey)) {
          console.log(`NEAR: ${file} (${stem}) ~= roster key ${rKey}`);
        }
      }
    }
  }
}
