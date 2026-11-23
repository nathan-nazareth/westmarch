import fs from 'fs';

const data = JSON.parse(fs.readFileSync('./data/images.json', 'utf8'));
const unmapped = ['aegnor', 'aerin', 'anduril', 'arkenstone', 'dis', 'erendis', 'finduilas', 'gandalf-the-grey', 'haleth', 'horn-of-the-mark', 'ioreth', 'lothiriel', 'mablung', 'melkor-prime', 'old-noakes', 'sceptre-of-annuminas', 'tar-atanamir', 'tar-miriel', 'ted-sandyman', 'tom', 'ungoliant-hungry', 'will-whitfoot'];
const files = fs.readdirSync('./images').filter(f => /\.png|jpe?g|webp|gif|svg$/i.test(f));

const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

console.log('=== Which image stems match unmapped slugs ===\n');

for (const slug of unmapped) {
  const slugStem = slug.replace(/-/g, ' ').toLowerCase().replace(/[^a-z0-9]/g, '');
  const matchingFiles = [];
  for (const f of files) {
    const fstem = clean(normalize(f.replace(/\.[^.]+$/, '')));
    if (fstem === slugStem) {
      matchingFiles.push(f);
    }
  }
  if (matchingFiles.length > 0) {
    console.log(`  ${slug}: ${matchingFiles.join(', ')}`);
  }
}