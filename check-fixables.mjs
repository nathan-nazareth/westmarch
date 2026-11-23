import { ROSTER } from './src/content/roster.js';
import { portraitKeys, matchPortraitFile } from './src/portrait.js';
import fs from 'fs';

// Let me look at specific entries that could be fixed with minimal changes
const fixes = [];

// 1. Gandalf the Grey - add "Gandalf" to aliases
{
  const entry = ROSTER.find(r => r[0] === "Gandalf the Grey");
  if (entry) {
    const aliases = entry[1];
    if (!aliases.includes("Gandalf")) {
      fixes.push({
        type: "alias-fix",
        entry: "Gandalf the Grey",
        current: aliases,
        suggestion: aliases + ",Gandalf"
      });
    }
  }
}

// 2. Check for images that could be renamed
const imageFiles = fs.readdirSync('./images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
// Check for "Tom Bombadil.png" - could be used for standalone "Tom"?
{
  const entry = ROSTER.find(r => r[0] === "Tom");
  if (entry) {
    console.log(`\nTom entry: aliases = "${entry[1]}"`);
  }
}

// 3. Check Melkor (Prime) - could use Morgoth image with alias adjustment
{
  const entry = ROSTER.find(r => r[0] === "Melkor (Prime)");
  if (entry) {
    const char = { slug: entry[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""), name: entry[0], aliasesNorm: entry[1] };
    const keys = portraitKeys(char);
    console.log(`\nMelkor (Prime) keys: ${Array.from(keys).join(', ')}`);
    // Check if any image stem matches
    for (const f of imageFiles) {
      const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
      const clean = (s) => s.replace(/[^a-z0-9]+/g, "");
      const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
      if (keys.has(stem)) {
        console.log(`  ${f} matches with stem: ${stem}`);
      }
    }
    // Check Morgoth image
    for (const f of imageFiles) {
      if (f.includes("Morgoth")) {
        const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
        const clean = (s) => s.replace(/[^a-z0-9]+/g, "");
        const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
        console.log(`  ${f} stem: ${stem}, in Melkor keys: ${keys.has(stem)}`);
      }
    }
  }
}

// 4. Check Ungoliant (Hungry)
{
  const entry = ROSTER.find(r => r[0] === "Ungoliant (Hungry)");
  if (entry) {
    const char = { slug: entry[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""), name: entry[0], aliasesNorm: entry[1] };
    const keys = portraitKeys(char);
    console.log(`\nUngoliant (Hungry) keys: ${Array.from(keys).join(', ')}`);
    for (const f of imageFiles) {
      if (f.includes("Ungoliant")) {
        const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
        const clean = (s) => s.replace(/[^a-z0-9]+/g, "");
        const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
        console.log(`  ${f} stem: ${stem}, in keys: ${keys.has(stem)}`);
      }
    }
  }
}

// 5. Check for any image that has a name that doesn't match its roster entry well
console.log("\n=== Checking for potential mis-matches ===");
for (let i = 0; i < Math.min(30, ROSTER.length); i++) {
  const row = ROSTER[i];
  const char = { slug: row[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""), name: row[0], aliasesNorm: row[1] };
  const keys = portraitKeys(char);
  // Check a few images
  for (const f of imageFiles.slice(0, 5)) {
    const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    const clean = (s) => s.replace(/[^a-z0-9]+/g, "");
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (keys.has(stem)) {
      //console.log(`  ${row[0]} <=> ${f}`);
    }
  }
}
console.log("Done checking first 30 entries");
