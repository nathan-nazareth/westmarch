import { ROSTER } from "../src/content/roster.ts";
import { resolveFight, scoreFighter } from "../src/domain/combat.ts";
function sl(n: string) { return n.toLowerCase().replace(/[^a-z0-9]/g, "-"); }
function e(n: string) {
  for (const r of ROSTER) if (sl(r[0]) === sl(n) || r[1].split(",").some((a) => sl(a) === sl(n))) return r;
  return null;
}

// Wrong expected duels from check output
const pairs: [string, string][] = [
  ["Gwindor", "Thuringwethil"],
  ["Ecthelion", "Gothmog"],
  ["Glorfindel", "Durin's Bane"],
  ["Ingwe", "Ilmare"],
  ["Ar-Pharazon", "Elladan"],
  ["Celeborn", "Elrohir"],
];
for (const [a, b] of pairs) {
  const ea = e(a), eb = e(b);
  if (!ea || !eb) { console.log("MISSING:", a, b); continue; }
  const sa = scoreFighter({ strength: ea[4], mental: ea[5], weapon: ea[6], agility: ea[7], experience: ea[8], age: ea[9], maxAge: ea[11]?.[0] ?? 60000, vigor: (ea[11] as any)?.[1] ?? "I" });
  const sb = scoreFighter({ strength: eb[4], mental: eb[5], weapon: eb[6], agility: eb[7], experience: eb[8], age: eb[9], maxAge: eb[11]?.[0] ?? 60000, vigor: (eb[11] as any)?.[1] ?? "I" });
  const r = resolveFight({ ...sa, slug: sl(ea[0]), name: ea[0] }, { ...sb, slug: sl(eb[0]), name: eb[0] });
  console.log(`${ea[0]} vs ${eb[0]} -> arena: ${r.winner.name} (${sa.power.toFixed(1)}/${sb.power.toFixed(1)})`);
}

console.log("\n--- Valar ladder checks ---");
const valars = ROSTER.filter((r) => r[2] === "Vala");
const nonValars = ROSTER.filter((r) => r[2] !== "Vala" && !/ungoliant/i.test(r[0]));
let valarIssues: string[] = [];
for (const v of valars) {
  for (const c of nonValars) {
    const sv = scoreFighter({ strength: v[4], mental: v[5], weapon: v[6], agility: v[7], experience: v[8], age: v[9], maxAge: v[11]?.[0] ?? 60000, vigor: (v[11] as any)?.[1] ?? "I" });
    const sc = scoreFighter({ strength: c[4], mental: c[5], weapon: c[6], agility: c[7], experience: c[8], age: c[9], maxAge: c[11]?.[0] ?? 60000, vigor: (c[11] as any)?.[1] ?? "I" });
    const r = resolveFight({ ...sv, slug: sl(v[0]), name: v[0] }, { ...sc, slug: sl(c[0]), name: c[0] });
    if (r.winner.slug !== sv.slug) valarIssues.push(`${v[0]} must beat ${c[0]} (vala ${sv.power.toFixed(1)} < creature ${sc.power.toFixed(1)})`);
  }
}
console.log("Valar issues count:", valarIssues.length);
if (valarIssues.length > 0) {
  for (const iss of valarIssues.slice(0, 10)) console.log(iss);
}
