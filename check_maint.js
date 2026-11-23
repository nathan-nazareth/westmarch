const { MAINT_PACKS } = require('./src/content/packs/maintenance/index.ts');
console.log('MAINT_PACKS:', MAINT_PACKS.map(p => p.id));
MAINT_PACKS.forEach(p => {
  if (p.placeRegions) {
    for (const [region, slugs] of Object.entries(p.placeRegions)) {
      console.log('Maint pack:', p.id, 'region:', region, 'slugs:', slugs);
    }
  }
});
