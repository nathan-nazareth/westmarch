// One cron duel + verification against the canon sources that actually exist.
import { readFileSync, existsSync } from "node:fs";
import { ROSTER } from "../src/content/roster.js";
import { slugify, SPECIES } from "../src/domain/species.js";
import { resolveFight, rawScore, ageEffect } from "../src/domain/combat.js";

const fighters: any[] = [];
for (const r of ROSTER) {
  const name = r[0] as string;
  const species = r[2] as string;
  const def = (SPECIES as any)[species] ?? { maxAge: 100, vigor: "M" };
  const ov = r[11] as [number, string] | undefined;
  fighters.push({
    slug: slugify(name),
    name,
    strength: r[4] as number,
    mental: r[5] as number,
    weapon: r[6] as number,
    agility: r[7] as number,
    experience: r[8] as number,
    age: r[9] as number,
    maxAge: ov?.[0] ?? def.maxAge,
    vigor: (ov?.[1] ?? def.vigor) as any,
  });
}

let a: any, b: any;
do {
  a = fighters[Math.floor(Math.random() * fighters.length)];
  b = fighters[Math.floor(Math.random() * fighters.length)];
} while (a === b);

for (const f of [a, b]) {
  const raw = rawScore(f);
  const ae = ageEffect(f.age, f.maxAge, f.vigor);
  console.log(
    `${f.name} [${f.slug}] raw=${raw.toFixed(3)} ageEffect=${ae.toFixed(4)} (age ${f.age}/${f.maxAge}, ${f.vigor}) power=${(raw * ae).toFixed(1)}`,
  );
}

const res = resolveFight(a, b);
console.log(`\nVERDICT: ${res.winner.name} (${res.winner.power}) beats ${res.loser.name} (${res.loser.power})`);
console.log(`WHY: ${res.why}`);
console.log(`CANON NOTE: ${res.canon ? `${res.canon.note} [${res.canon.src}]` : "(none)"}`);

for (const p of ["src/content/book-outcomes.ts", "src/content/canon-duels.ts", "data/expected-duels.json"]) {
  console.log(`\n${p}: ${existsSync(p) ? "EXISTS" : "MISSING"}`);
  if (existsSync(p)) {
    const txt = readFileSync(p, "utf8");
    const hits = txt.split(/\r?\n/).filter((l) => l.includes(a.slug) && l.includes(b.slug));
    console.log(hits.length ? hits.join("\n") : "(no entry for this pairing)");
  }
}
