import { slugify, normalize as norm } from './src/domain/species.ts';
import { ROSTER } from './src/content/roster.ts';
import { readdirSync } from 'fs';
import { portraitKeys, matchPortraitFile } from './src/portrait.js';

const files = readdirSync("images");

function myClean(s) { return s.replace(/[^a-z0-9]+/g, ""); }

console.log("=== ANALYZING MISSING IMAGES ===\n");

for (const entry of ROSTER) {
  const [name, aliases, species, faction] = entry;
  const slug = slugify(name);
  
  // Build char object for portraitKeys
  const char = { slug, name, aliases_norm: aliases };
  const keys = portraitKeys(char);
  const file = matchPortraitFile(files, keys);
  
  if (!file) {
    // Check if there's an image with a similar stem
    console.log(`MISSING: slug="${slug}" name="${name}" aliases="${aliases}"`);
    
    // Try to find any image that might partially match
    for (const f of files) {
      if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
      const imgStem = myClean(norm(f.replace(/\.[^.]+$/, "")));
      if (imgStem.includes(slug) || slug.includes(imgStem)) {
        console.log(`  -> possible match: ${f} (stem: ${imgStem})`);
      }
    }
  }
}