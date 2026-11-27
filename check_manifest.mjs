import { readdirSync } from 'node:fs';

const files = readdirSync('images').filter(f => /\.png|\.jpe?g|\.webp|\.gif|\.svg$/i.test(f));
console.log('Image files:', files.length);

// Check for any files with unusual naming
const unusual = files.filter(f => 
  f.includes(' ') || 
  f.includes("'") || 
  f.includes('(') || 
  f.includes(')') ||
  f.includes('é') || f.includes('á') || f.includes('í') || f.includes('ó') || f.includes('ú') ||
  f.includes('â') || f.includes('ê') || f.includes('î') || f.includes('ô') || f.includes('û') ||
  f.includes('ä') || f.includes('ë') || f.includes('ï') || f.includes('ö') || f.includes('ü') ||
  f.includes('ñ') || f.includes('ç')
);
console.log('\nFiles with special chars/spaces:');
unusual.forEach(f => console.log(' ', f));

// Check for case inconsistencies
const lowerMap = new Map();
for (const f of files) {
  const lower = f.toLowerCase();
  if (!lowerMap.has(lower)) lowerMap.set(lower, []);
  lowerMap.get(lower).push(f);
}
console.log('\nCase duplicates:');
for (const [lower, fs] of lowerMap) {
  if (fs.length > 1) console.log(' ', fs.join(' vs '));
}
