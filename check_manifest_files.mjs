import { readdirSync, readFileSync } from 'node:fs';

const files = readdirSync('images').filter(f => /\.png|\.jpe?g|\.webp|\.gif|\.svg$/i.test(f));
const fileSet = new Set(files);

const manifest = JSON.parse(readFileSync('data/images.json', 'utf-8'));

console.log('Manifest entries:', Object.keys(manifest).length);
console.log('Image files:', files.length);

// Check for manifest entries pointing to non-existent files
for (const [slug, file] of Object.entries(manifest)) {
  if (!fileSet.has(file)) {
    console.log(`MISSING FILE: ${slug} -> ${file}`);
  }
}

// Check for image files not in manifest
for (const file of files) {
  const inManifest = Object.values(manifest).includes(file);
  if (!inManifest) {
    console.log(`ORPHAN FILE: ${file} not in manifest`);
  }
}
