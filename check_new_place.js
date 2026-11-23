const { PLACES } = require('./src/content/guide/world.ts');
const { DEEP_PLACES } = require('./src/content/guide/places-deep.ts');
console.log('Base places count:', PLACES.length);
console.log('Deep places count:', Object.keys(DEEP_PLACES).length);
// Check for any place slugs not in deep places
const placeSet = new Set(PLACES.map(p => p[0]));
const deepSet = new Set(Object.keys(DEEP_PLACES));
const missingFromDeep = [...placeSet].filter(s => !deepSet.has(s));
console.log('Places missing from DEEP_PLACES:', missingFromDeep.length);
missingFromDeep.forEach(s => console.log(' -', s));
