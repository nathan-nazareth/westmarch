import { db } from "./src/db/index.js";

const dbPlaces = db.query("SELECT slug FROM places").all();
const dbSlugs = new Set(dbPlaces.map(p => p.slug));

// Check places in BASE_PLACE_REGIONS but not in DB
const BASE_PLACE_REGIONS = {
  "Valinor & the Blessed Realm": ["valinor", "tirion", "alqualonde", "formenos", "kortirion"],
  "Beleriand — the Drowned West": [
    "helcaraxe", "angband", "thangorodrim", "beleriand", "doriath", "menegroth",
    "nargothrond", "gondolin", "hithlum", "dor-lomin", "dorthonion", "anfauglith",
    "nan-elmoth", "tol-in-gaurhoth", "amon-rudh", "brethil", "havens-of-sirion",
    "ered-luin", "nogrod", "belegost",
  ],
  "Númenor (Westernesse)": ["numenor", "umbar", "oromet"],
  "Harad, Khand & Rhûn": ["harad", "khand", "rhun"],
  "The Shire & Eriador": [
    "the-shire", "hobbiton", "bag-end", "bywater", "bree", "prancing-pony",
    "old-forest", "barrow-downs", "weathertop", "rivendell", "grey-havens",
  ],
  "The Misty Mountains & the North": [
    "misty-mountains", "moria-gate", "khazad-dum", "fangorn", "isengard",
    "lothlorien", "mirkwood", "dol-guldur", "mount-gundabad", "grey-mountains",
    "forodwaith", "erebor", "dale", "esgaroth", "iron-hills",
    "woodland-realm"
  ],
  "Rohan & Gondor": [
    "rohan", "edoras", "meduseld", "helms-deep", "dunharrow", "paths-of-the-dead",
    "gondor", "minas-tirith", "osgiliath", "minas-morgul", "ithilien",
    "cirith-ungol", "dol-amroth", "pelennor", "anduin", "argonath", "amon-hen", "tol-brandir", "rauros",
  ],
  "Mordor": ["mordor", "barad-dur", "mount-doom", "black-gate", "dagorlad", "dead-marshes", "carach-angren"],
};

for (const [region, slugs] of Object.entries(BASE_PLACE_REGIONS)) {
  for (const s of slugs) {
    if (!dbSlugs.has(s)) {
      console.log(`MISSING from DB: ${s} (region: ${region})`);
    }
  }
}
