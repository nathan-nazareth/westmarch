import { PACKS } from "./src/content/packs/index.js";

const m132 = PACKS.find(p => p.id === 'maint-132');
console.log('maint-132 pack:', m132 ? 'FOUND' : 'NOT FOUND');
if (m132) {
  console.log('placeRegions:', m132.placeRegions);
  console.log('places:', m132.places);
  console.log('placeDeep:', m132.placeDeep);
  console.log('placeAliases:', m132.placeAliases);
}
