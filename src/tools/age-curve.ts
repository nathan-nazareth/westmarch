// Age-curve report — imports the real curves + roster (no reimplementation drift)
import { ageEffect, rawScore } from "../domain/combat.js";
import { SPECIES } from "../domain/species.js";
import { ROSTER, type Row } from "../content/roster.js";

interface F { name: string; species: string; vigor: string; age: number; maxAge: number; eff: number; raw: number; pow: number }
const fs: F[] = ROSTER.map((r: Row) => {
  const [name, , species, , str, ment, weap, agi, exp, age, , over] = r as any;
  const maxAge = over?.[0] ?? SPECIES[species]?.maxAge ?? 90;
  const vigor = (over?.[1] ?? SPECIES[species]?.vigor ?? "M") as any;
  const stats = { strength: str, mental: ment, weapon: weap, agility: agi, experience: exp, age, maxAge, vigor };
  return { name, species, vigor, age, maxAge, eff: ageEffect(age, maxAge, vigor), raw: rawScore(stats), pow: 0 };
});
for (const f of fs) f.pow = f.raw * f.eff;

// peaks: I → 1.0 at frac=1; T → 1.0 at 0.55; M → 1.0 at 0.3. All peak=1.0
const nearPeak = fs.filter(f => f.eff >= 0.9 && f.vigor !== "I");
const nearPeakRising = nearPeak.filter(f => { const fr = f.age/f.maxAge; return fr < (f.vigor === "T" ? 0.55 : 0.3); });
const immNearPeak = fs.filter(f => f.vigor === "I" && f.eff >= 0.9);
const decline = fs.filter(f => f.eff < 0.7);
const declTM = decline.filter(f => f.vigor !== "I" && f.age/f.maxAge > (f.vigor === "T" ? 0.55 : 0.3));
const youngI = decline.filter(f => f.vigor === "I");
const immFlat = fs.filter(f => f.vigor === "I" && f.eff >= 0.97); // slope <~0.003/1000yr — effectively flat
const over = fs.filter(f => f.age > f.maxAge);

// bonus: gain if 100 years younger
const gain = fs.map(f => {
  const a2 = Math.max(0, f.age - 100);
  return { name: f.name, species: f.species, age: f.age, gain: (f.raw * ageEffect(a2, f.maxAge, f.vigor as any) - f.pow) };
}).sort((a, b) => b.gain - a.gain).slice(0, 5);

const pct = (n: number) => Math.round(n / fs.length * 100);
console.log(`total=${fs.length}`);
console.log(`\nNEAR-PEAK (eff>=0.9, non-immortal) ${nearPeak.length} (${pct(nearPeak.length)}%):`);
console.log(nearPeak.sort((a,b)=>a.eff-b.eff).map(f => `${f.name}(${f.species},${Math.round(f.eff*100)}%)`).join(", "));
console.log(`  still-rising subset: ${nearPeakRising.map(f=>f.name).join(", ") || "none"}`);
console.log(`\nIMMORTAL NEAR-PEAK (I, eff>=0.9): ${immNearPeak.length} of ${fs.filter(f=>f.vigor==="I").length} immortals`);
console.log(`IMMORTAL FLAT (eff>=0.97): ${immFlat.length} — e.g. ${immFlat.slice(0,6).map(f=>f.name).join(", ")}`);
console.log(`\nSTEEP DECLINE (eff<0.7): ${decline.length} total`);
console.log(`  past-peak T/M: ${declTM.length} — ${declTM.sort((a,b)=>a.eff-b.eff).map(f=>`${f.name}(${f.species},${Math.round(f.eff*100)}%)`).join(", ")}`);
console.log(`  young immortals (pre-rise, not decline): ${youngI.length} — ${youngI.map(f=>`${f.name}(${Math.round(f.eff*100)}%)`).join(", ") || "none"}`);
console.log(`\nAGE>MAXAGE BUGS: ${over.length} ${over.map(f=>`${f.name} ${f.age}/${f.maxAge}`).join(", ")}`);
console.log(`\nTOP-5 GAIN IF 100y YOUNGER:`);
for (const g of gain) console.log(`  ${g.name} (${g.species}, age ${g.age}): +${g.gain.toFixed(1)} ⚡`);
