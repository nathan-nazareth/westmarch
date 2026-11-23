import { PACKS } from './src/content/packs/index.js';

console.log("PACKS:", PACKS.map(p => p.id).join(", "));

// Check session-06
const s06 = PACKS.find(p => p.id === "session-06");
console.log("session-06 placeRegions:", s06?.placeRegions);
console.log("session-06 places count:", s06?.places?.length);

// Check PACK_PLACE_REGIONS from world
const { PLACE_REGIONS } = await import('./src/content/guide/world.js');
console.log("\nPLACE_REGIONS keys:", Object.keys(PLACE_REGIONS));
console.log("The Far East, Far South & Outer World:", PLACE_REGIONS["The Far East, Far South & Outer World"]);
console.log("Harad, Khand & Rhûn:", PLACE_REGIONS["Harad, Khand & Rhûn"]);
