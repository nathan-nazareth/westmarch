import { ROSTER } from "../src/content/roster.js";
import { SPECIES, slugify } from "../src/domain/species.js";
for (const r of ROSTER) {
  const [name, , species, , s, m, w, a, e, age, , ov] = r;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as any };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = (ov?.[1] ?? def.vigor) as any;
  console.log(`${slugify(name)}\t${name}\t${species}\t${vigor}\t${maxAge}\t${age}\t${s}\t${m}\t${w}\t${a}\t${e}`);
}