const { PACKS } = require('./src/content/packs/index.ts');
PACKS.forEach(p => {
  if (p.placeRegions) {
    for (const [region, slugs] of Object.entries(p.placeRegions)) {
      if (region === "Beleriand — the Drowned West") {
        console.log('Pack:', p.id, 'slugs:', slugs);
      }
    }
  }
});
