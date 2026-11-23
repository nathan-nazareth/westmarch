import fs from 'fs';
const manifest = JSON.parse(fs.readFileSync('./data/images.json', 'utf-8'));
console.log("Manifest entries:", Object.keys(manifest).length);

// Check each manifest entry
for (const [fighter, file] of Object.entries(manifest)) {
  const path = `images/${file}`;
  if (!fs.existsSync(path)) {
    console.log(`MISSING: ${file} (for ${fighter})`);
  }
}

// Check all image files
const imageFiles = fs.readdirSync('./images/').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));
console.log("\nImage files on disk:", imageFiles.length);

for (const f of imageFiles) {
  const found = Object.values(manifest).includes(f);
  if (!found) {
    console.log(`ORPHAN: ${f}`);
  }
}
