const { PACKS } = require('./src/content/packs/index.ts');
console.log('Total packs:', PACKS.length);
PACKS.forEach(p => {
  if (p.placeRegions) {
    for (const [region, slugs] of Object.entries(p.placeRegions)) {
      if (slugs.includes('amon-ethir') || slugs.includes('ard-galen') || slugs.includes('almaren')) {
        console.log('Pack:', p.id, 'region:', region, 'slugs:', slugs);
      }
    }
  }
});
