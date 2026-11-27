import { GUIDE } from './src/content/guide/characters.ts';

const fixedSlugs = [
  'cirdan', 'gwaihir', 'landroval', 'beruthiel', 'tar-ancalime', 'tar-aldarion',
  'alatar', 'pallando', 'dis', 'manwe', 'voronwe', 'ar-pharazon',
  'haldir', 'arwen', 'gildor-inglorion', 'frodo-baggins', 'aragorn',
  'boromir', 'denethor-ii'
];

console.log("Merged guide tags for fixed entries:");
for (const slug of fixedSlugs) {
  if (GUIDE[slug]) {
    console.log(`  ${slug}: "${GUIDE[slug][0]}"`);
  } else {
    console.log(`  ${slug}: NOT FOUND`);
  }
}
