import { GUIDE } from "./src/content/guide/characters.js";
import { POWERS } from "./src/content/guide/powers.js";
const all = { ...POWERS, ...GUIDE };
for (const s of ["gothmog","witch-king-of-angmar","nazgul","mouth-of-sauron","grishnakh","glaurung","ancalagon","fire-drake-of-gondolin","carcharoth","draugluin","fell-beast","sauron"]) {
  const e = all[s];
  console.log("### " + s + (e ? "" : "  <MISSING>"));
  if (e) { console.log("  books: " + e[0]); console.log("  desc: " + e[1]); console.log("  deep: " + e[2]); }
}
