import { PACK_CHARACTERS } from './src/content/packs/index.ts';

const fixedSlugs = [
  'cirdan', 'gwaihir', 'landroval', 'beruthiel', 'tar-ancalime', 'tar-aldarion',
  'alatar', 'pallando', 'dis', 'manwe', 'voronwe', 'ar-pharazon',
  'haldir', 'arwen', 'gildor-inglorion', 'frodo-baggins', 'aragorn',
  'boromir', 'denethor-ii'
];

console.log("PACK_CHARACTERS for fixed entries:");
for (const slug of fixedSlugs) {
  if (PACK_CHARACTERS[slug]) {
    console.log(`  ${slug}: "${PACK_CHARACTERS[slug][0]}"`);
  } else {
    console.log(`  ${slug}: NOT IN PACK_CHARACTERS`);
  }
}
