import { powerScore } from "../src/domain/combat.ts";
import { ROSTER } from "../src/content/roster.ts";
import { SPECIES } from "../src/domain/species.ts";
function stats(r: any, over: Record<string, number> = {}) {
  const sp = SPECIES[r[2]] ?? SPECIES["Man"];
  const s = { strength: r[4], mental: r[5], weapon: r[6], agility: r[7], experience: r[8], age: r[9], maxAge: r[11]?.[0] ?? sp.maxAge, vigor: r[11]?.[1] ?? sp.vigor, ...over };
  return { ...s, power: powerScore(s) };
}
const row = (n: string) => ROSTER.find((x: any) => x[0] === n)!;
const P = (n: string, over: Record<string, number> = {}) => stats(row(n), over).power;
const rows: [string, Record<string, number>][] = [
  ["Túrin", { weapon: 92, strength: 90 }],
  ["Glaurung", { agility: 68, mental: 94 }],
  ["Fingolfin", { weapon: 96, mental: 90, experience: 90 }],
  ["Ossë", { weapon: 97 }],
  ["Eönwë", { weapon: 99, mental: 96 }],
  ["Sauron", {}], ["Haldir of Brethil", {}], ["Smaug", {}], ["Húrin", {}],
];
const p: Record<string, number> = {};
for (const [n, o] of rows) { p[n] = P(n, o); const r = row(n); console.log(`${n}: ${r[4] + (o.strength??0)}/${r[5] + (o.mental??0)}/${r[6] + (o.weapon??0)}/${r[7] + (o.agility??0)}/${r[8] + (o.experience??0)} -> ⚡${p[n].toFixed(4)}`); }
console.log("\nmargins: F>G", (p["Fingolfin"]-p["Glaurung"]).toFixed(3), "| G>T", (p["Glaurung"]-p["Túrin"]).toFixed(3), "| Sauron>T", (p["Sauron"]-p["Túrin"]).toFixed(3), "| T>Haldir", (p["Túrin"]-p["Haldir of Brethil"]).toFixed(1), "| O>S", (p["Ossë"]-p["Sauron"]).toFixed(3), "| Eönwë>O", (p["Eönwë"]-p["Ossë"]).toFixed(3), "| G>Smaug", (p["Glaurung"]-p["Smaug"]).toFixed(3));
