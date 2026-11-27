const BASE_PLACE_REGIONS: Record<string, string[]> = {
  "Valinor & the Blessed Realm": ["valinor", "tirion", "alqualonde", "formenos", "kortirion", "almaren"],
  "Beleriand — the Drowned West": [
    "helcaraxe", "angband", "thangorodrim", "beleriand", "doriath", "menegroth",
    "nargothrond", "gondolin", "hithlum", "dor-lomin", "dorthonion", "anfauglith",
    "nan-elmoth", "tol-in-gaurhoth", "amon-rudh", "brethil", "havens-of-sirion",
    "ered-luin", "nogrod", "belegost", "narog",
  ],
  "Númenor (Westernesse)": ["numenor", "oromet"],
  "Harad, Khand & Rhûn": ["harad", "far-harad", "khand", "rhun"],
  "The Shire & Eriador": [
    "the-shire", "hobbiton", "bag-end", "bywater", "bree", "prancing-pony",
    "old-forest", "barrow-downs", "weathertop", "rivendell", "grey-havens",
  ],
  "The Misty Mountains & the North": [
    "misty-mountains", "moria-gate", "khazad-dum", "fangorn", "isengard",
    "lothlorien", "mirkwood", "dol-guldur", "mount-gundabad", "grey-mountains",
    "forodwaith", "erebor", "dale", "esgaroth", "iron-hills",
    "orthanc", "woodland-realm",
    "icebay-of-forochel", "beorn-house", "caradhras", "caras-galadhon",
    "celebdil", "cerin-amroth", "derndingle", "dimrill-dale", "dimrill-stair",
    "durin-tower", "east-bight", "fanuidhol", "framsburg", "gladden-fields",
    "goblin-town", "high-pass", "mirrormere", "mountains-of-mirkwood",
    "redhorn-gate", "rhosgobel", "silverlode", "the-carrock",
    "wellinghall", "withered-heath", "woodland-realm",
    "nimrodel", "ered-engrin"
  ],
  "Rohan & Gondor": [
    "rohan", "edoras", "meduseld", "helms-deep", "dunharrow", "paths-of-the-dead",
    "gondor", "minas-tirith", "osgiliath", "ithilien",
    "cirith-ungol", "dol-amroth", "pelennor", "anduin", "argonath", "amon-hen", "tol-brandir", "rauros",
  ],
  "Mordor": ["mordor", "barad-dur", "mount-doom", "black-gate", "dagorlad", "dead-marshes", "carach-angren"],
};

import { PLACE_REGIONS } from "../../src/content/guide/world.js";
const baseSlugToRegion: Record<string,string> = {};
for (const [r, slugs] of Object.entries(BASE_PLACE_REGIONS)) for (const s of slugs) baseSlugToRegion[s] = r;
let count = 0;
for (const [r, slugs] of Object.entries(PLACE_REGIONS)) {
  for (const s of slugs) {
    const base = baseSlugToRegion[s];
    if (base && base !== r) {
      console.log(s, "BASE:", base, "→ MERGED:", r);
      count++;
    }
  }
}
console.log("Total mismatches:", count);
