import { PLACES } from "./src/content/guide/world.js";
import { DEEP_PLACES } from "./src/content/guide/places-deep.js";

console.log('Total PLACES from source:', PLACES.length);

// Get all with deep lengths
const withLengths = [];
for (const p of PLACES) {
  const slug = p[0];
  const deep = DEEP_PLACES[slug];
  withLengths.push({ slug, name: p[1], len: deep ? deep.length : 0, deep });
}

withLengths.sort((a, b) => a.len - b.len);

console.log('\n=== Shortest deep entries ===');
for (const p of withLengths.slice(0, 20)) {
  console.log(p.slug + ' | ' + p.name + ' | ' + p.len + ' chars');
  if (p.deep) console.log('  -> ' + p.deep.substring(0, 150));
  console.log('');
}
