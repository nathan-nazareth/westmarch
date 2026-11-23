const { PACKS } = require('./src/content/packs/index.ts');
const { MAINT_PACKS } = require('./src/content/packs/maintenance/index.ts');

console.log('=== PACKS (session packs) ===');
PACKS.forEach(p => {
  console.log('  -', p.id, 'places:', p.places?.length || 0, 'placeRegions:', Object.keys(p.placeRegions || {}).length);
});

console.log('\\n=== MAINT_PACKS ===');
MAINT_PACKS.forEach(p => {
  console.log('  -', p.id, 'places:', p.places?.length || 0, 'placeRegions:', Object.keys(p.placeRegions || {}).length);
});
