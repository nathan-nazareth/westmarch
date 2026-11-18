import { ROSTER } from "../../src/content/roster.js";
import { slugify } from "../../src/domain/species.js";
import { POWERS } from "../../src/content/guide/powers.js";
import { CREATURES } from "../../src/content/guide/creatures.js";
import { MEN_THIRD_AGE } from "../../src/content/guide/men-third-age.js";
import { PACK_CHARACTERS } from "../../src/content/packs/index.js";
const guides = {...POWERS, ...CREATURES, ...MEN_THIRD_AGE, ...PACK_CHARACTERS};
const dark = ["Mordor","Angband","Isengard","Minas Morgul","Black Gate","Gorgoroth","Cirith Ungol","Tol-in-Gaurhoth","Lord","Dark"];
for (const r of ROSTER) {
  const slug = slugify(r[0]);
  const has = slug in guides;
  const page = guides[slug];
  const len = page ? (page[1]??"").length + (page[2]??"").length : 0;
  console.log([has?"PAGE":"NOPAGE", String(len).padStart(5), r[3].padEnd(16), slug].join(" "));
}
