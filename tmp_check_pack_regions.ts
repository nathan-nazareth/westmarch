import { PACK_PLACE_REGIONS } from "./src/content/packs/index.js";

console.log('PACK_PLACE_REGIONS for lond-daer:', PACK_PLACE_REGIONS["lond-daer"]);

// Check all entries
for (const [slug, region] of Object.entries(PACK_PLACE_REGIONS)) {
  if (slug === "lond-daer" || region === "Rohan & Gondor" || region === "The Shire & Eriador" || region === "The Misty Mountains & the North") {
    console.log(slug + ' -> ' + region);
  }
}
