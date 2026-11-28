import { portraitKeys } from './src/portrait.js';
import { readdirSync } from 'fs';

const files = readdirSync('images');

// Build file keys
const fileToKeys = new Map();
for (const file of files) {
  if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(file)) continue;
  const stem = file.replace(/\.[^.]+$/, '');
  const keys = Array.from(portraitKeys({ slug: stem, name: stem, aliasesNorm: '' }));
  fileToKeys.set(file, keys);
}

// Unmatched roster entries with their keys
const unmatched = [
  { name: 'Aerin', keys: ['aerin', 'aerinofdorlomin'] },
  { name: 'Tar-Míriel', keys: ['tarmiriel', 'arzimraphel'] },
  { name: 'Tar-Atanamir', keys: ['taratanamir', 'thegreat'] },
  { name: 'Erendis', keys: ['erendis', 'erendisofnumenor'] },
  { name: 'Finduilas of Dol Amroth', keys: ['finduilasofdolamroth'] },
  { name: 'Lothíriel', keys: ['lothiriel', 'ofdolamroth'] },
  { name: 'Fréaláf', keys: ['frealaf', 'frealafhildeson'] },
  { name: 'Eldacar', keys: ['eldacar', 'vinitharya'] },
  { name: 'Ioreth', keys: ['ioreth', 'iorethofgondor'] },
  { name: 'Old Noakes', keys: ['oldnoakes'] },
  { name: 'Will Whitfoot', keys: ['willwhitfoot', 'themayor'] },
  { name: 'Ted Sandyman', keys: ['tedsandyman', 'themillersson'] },
];

// Check each unmatched against all file keys
for (const u of unmatched) {
  console.log(`\n--- ${u.name} ---`);
  for (const [file, fKeys] of fileToKeys) {
    for (const uKey of u.keys) {
      for (const fKey of fKeys) {
        // Exact match
        if (uKey === fKey) {
          console.log(`  EXACT MATCH: ${file} (${fKey})`);
        }
        // Close match - same normalized form
        const uNorm = uKey.replace(/[-_]/g, '').toLowerCase();
        const fNorm = fKey.replace(/[-_]/g, '').toLowerCase();
        if (uNorm === fNorm && uKey !== fKey) {
          console.log(`  CLOSE: ${file} (${fKey}) vs roster key ${uKey} [diff: hyphens/spaces]`);
        }
        // Substring match
        if (uNorm.includes(fNorm) || fNorm.includes(uNorm)) {
          if (uNorm !== fNorm) {
            console.log(`  SUBSTRING: ${file} (${fKey}) vs roster key ${uKey}`);
          }
        }
      }
    }
  }
}

// Also list all file stems for manual inspection
console.log('\n=== ALL IMAGE STEMS ===');
for (const [file, keys] of fileToKeys) {
  console.log(file, '->', keys.join(', '));
}
