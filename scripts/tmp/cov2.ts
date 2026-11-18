import { ROSTER } from "../../src/content/roster.js";
import { slugify } from "../../src/domain/species.js";
import { GUIDE } from "../../src/content/guide/characters.js";
const dark = /Mordor|Angband|Isengard|Morgul|Black Gate|Gorgoroth|Cirith|Ungoliant|Tol-in-Gaurhoth|Minoth|Dark Lord|Nurn|Utumno/;
for (const r of ROSTER) {
  const slug = slugify(r[0]);
  const p = GUIDE[slug];
  const len = p ? p[1].length + p[2].length : 0;
  console.log([p?"PAGE":"NOPAGE", String(len).padStart(5), r[3].padEnd(18), slug].join(" "));
}
