import { PLACES, PLACE_REGIONS } from './src/content/guide/world.ts';
import { DEEP_PLACES } from './src/content/guide/places-deep.ts';

for (const p of PLACES) {
  const slug = p[0];
  const name = p[1];
  const deep = DEEP_PLACES[slug];
  const deepLen = deep ? deep.length : 0;
  if (deepLen < 100) {
    console.log(`Thin deep: ${slug} | len: ${deepLen}`);
  }
}
