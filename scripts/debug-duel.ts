// Debug script for 3 mismatches
import { resolveFight, rawScore, ageEffect } from "../src/domain/combat.js";

const roster: any[] = [];
// Eöl vs Helm Hammerhand
roster.push({ slug:"eol", name:"Eöl", strength:78, mental:84, weapon:86, agility:76, experience:80, age:3200, maxAge:3200, vigor:"M" as const });
roster.push({ slug:"helm", name:"Helm Hammerhand", strength:90, mental:62, weapon:78, agility:68, experience:78, age:68, maxAge:100, vigor:"T" as const });
// Túrin vs Elros
roster.push({ slug:"túrin", name:"Túrin Turambar", strength:92, mental:78, weapon:99, agility:86, experience:86, age:33, maxAge:33, vigor:"M" as const });
roster.push({ slug:"elros", name:"Elros Tar-Minyatur", strength:91, mental:89, weapon:96, agility:86, experience:87, age:480, maxAge:500, vigor:"T" as const });
// Sauron vs Túrin
roster.push({ slug:"sauron", name:"Sauron", strength:82, mental:99, weapon:91, agility:79, experience:99, age:40000, maxAge:40000, vigor:"I" as const });

for (const f of roster) {
  const rs = rawScore(f);
  const ae = ageEffect(f.age, f.maxAge, f.vigor);
  console.log(`${f.name}: raw=${rs.toFixed(2)}, effect=${ae.toFixed(4)}, power=${(rs*ae).toFixed(4)}`);
}

console.log("\n--- Duels ---");
{
  const r = resolveFight(roster[0], roster[1]);
  console.log(`Eöl vs Helm => ${r.winner.name} (${r.winner.power})`);
}
{
  const r = resolveFight(roster[2], roster[3]);
  console.log(`Túrin vs Elros => ${r.winner.name} (${r.winner.power})`);
}
{
  const r = resolveFight(roster[4], roster[2]);
  console.log(`Sauron vs Túrin => ${r.winner.name} (${r.winner.power})`);
}
