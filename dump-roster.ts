import { ROSTER } from "./src/content/roster.js";
import { slugify } from "./src/domain/species.js";
const lines = ROSTER.map(r => `${slugify(r[0])} | ${r[0]} | ${r[2]} | ${r[3]}`);
console.log(lines.join("\n"));
console.error("COUNT", ROSTER.length);
