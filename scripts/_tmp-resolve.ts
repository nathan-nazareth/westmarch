// TEMP: find stat tuples that hit the corrected target power ladder.
import { powerScore } from "../src/domain/combat.js";

type Bound = [number, number];
interface Spec {
  name: string; target: number; age: number; maxAge: number; vigor: "I" | "T" | "M";
  s: Bound; m: Bound; w: Bound; a: Bound; e: Bound;
}

const V = (min: number, max: number): Bound => [min, max];

const SPECS: Spec[] = [
  // VALAR
  { name: "Melkor (Prime)", target: 97.4, age: 60000, maxAge: 60000, vigor: "I",
    s: V(100, 100), m: V(100, 100), w: V(96, 100), a: V(84, 90), e: V(100, 100) },
  { name: "Tulkas", target: 95.8, age: 60000, maxAge: 60000, vigor: "I",
    s: V(100, 100), m: V(78, 84), w: V(95, 100), a: V(95, 100), e: V(98, 100) },
  { name: "Varda", target: 95.0, age: 60000, maxAge: 60000, vigor: "I",
    s: V(88, 96), m: V(100, 100), w: V(72, 84), a: V(90, 98), e: V(100, 100) },
  { name: "Manwë", target: 94.3, age: 60000, maxAge: 60000, vigor: "I",
    s: V(95, 100), m: V(99, 100), w: V(88, 96), a: V(90, 98), e: V(100, 100) },
  { name: "Ulmo", target: 93.6, age: 60000, maxAge: 60000, vigor: "I",
    s: V(95, 100), m: V(97, 100), w: V(90, 98), a: V(85, 92), e: V(100, 100) },
  { name: "Aulë", target: 92.9, age: 60000, maxAge: 60000, vigor: "I",
    s: V(98, 100), m: V(92, 98), w: V(88, 96), a: V(70, 78), e: V(98, 100) },
  { name: "Oromë", target: 92.2, age: 60000, maxAge: 60000, vigor: "I",
    s: V(95, 98), m: V(84, 89), w: V(91, 95), a: V(88, 94), e: V(98, 100) },
  { name: "Yavanna", target: 91.7, age: 60000, maxAge: 60000, vigor: "I",
    s: V(88, 94), m: V(97, 100), w: V(74, 84), a: V(75, 83), e: V(98, 100) },
  { name: "Nienna", target: 91.3, age: 60000, maxAge: 60000, vigor: "I",
    s: V(86, 94), m: V(100, 100), w: V(72, 84), a: V(72, 82), e: V(100, 100) },
  { name: "Vána", target: 90.9, age: 60000, maxAge: 60000, vigor: "I",
    s: V(87, 94), m: V(92, 98), w: V(72, 82), a: V(82, 90), e: V(92, 98) },
  { name: "Nessa", target: 90.2, age: 60000, maxAge: 60000, vigor: "I",
    s: V(90, 96), m: V(82, 90), w: V(72, 82), a: V(98, 100), e: V(90, 96) },
  { name: "Mandos", target: 89.8, age: 60000, maxAge: 60000, vigor: "I",
    s: V(92, 98), m: V(100, 100), w: V(70, 80), a: V(74, 82), e: V(100, 100) },
  { name: "Irmo", target: 89.4, age: 60000, maxAge: 60000, vigor: "I",
    s: V(85, 92), m: V(98, 100), w: V(70, 80), a: V(74, 82), e: V(98, 100) },
  { name: "Estë", target: 89.0, age: 60000, maxAge: 60000, vigor: "I",
    s: V(82, 90), m: V(95, 100), w: V(78, 88), a: V(66, 74), e: V(100, 100) },
  { name: "Vairë", target: 88.7, age: 60000, maxAge: 60000, vigor: "I",
    s: V(85, 92), m: V(97, 100), w: V(72, 82), a: V(70, 78), e: V(100, 100) },
  { name: "Morgoth (Diminished)", target: 88.3, age: 60000, maxAge: 60000, vigor: "I",
    s: V(90, 96), m: V(90, 96), w: V(86, 94), a: V(68, 76), e: V(96, 100) },

  // MAIAR (all below Morgoth Diminished at 88.3)
  { name: "Eönwë", target: 87.8, age: 40000, maxAge: 50000, vigor: "I",
    s: V(88, 94), m: V(84, 90), w: V(98, 100), a: V(90, 96), e: V(97, 100) },
  { name: "Sauron", target: 87.0, age: 40000, maxAge: 50000, vigor: "I",
    s: V(83, 89), m: V(100, 100), w: V(92, 98), a: V(80, 86), e: V(100, 100) },
  { name: "Gandalf", target: 85.5, age: 40000, maxAge: 50000, vigor: "I",
    s: V(73, 79), m: V(98, 100), w: V(93, 99), a: V(86, 92), e: V(96, 100) },
  { name: "Gothmog", target: 85.2, age: 40000, maxAge: 50000, vigor: "I",
    s: V(98, 100), m: V(66, 72), w: V(100, 100), a: V(78, 84), e: V(98, 100) },
  { name: "Durin's Bane", target: 84.9, age: 40000, maxAge: 50000, vigor: "I",
    s: V(96, 99), m: V(72, 78), w: V(95, 99), a: V(77, 83), e: V(97, 100) },
  { name: "Melian", target: 84.5, age: 40000, maxAge: 50000, vigor: "I",
    s: V(70, 76), m: V(100, 100), w: V(70, 78), a: V(78, 84), e: V(100, 100) },
  { name: "Saruman", target: 83.5, age: 40000, maxAge: 50000, vigor: "I",
    s: V(76, 82), m: V(95, 100), w: V(91, 97), a: V(78, 84), e: V(94, 100) },

  // UNGOLIANT (Unlight > Hungry)
  { name: "Ungoliant (Unlight)", target: 88.0, age: 35000, maxAge: 40000, vigor: "I",
    s: V(90, 96), m: V(84, 90), w: V(93, 99), a: V(84, 90), e: V(96, 100) },
  { name: "Ungoliant (Hungry)", target: 87.2, age: 35000, maxAge: 40000, vigor: "I",
    s: V(96, 100), m: V(76, 82), w: V(92, 98), a: V(82, 88), e: V(95, 99) },

  // MEN - Dúnedan/Númenórean (Tough vigor, peak around 55% of life)
  { name: "Elendil", target: 80.5, age: 322, maxAge: 500, vigor: "T",
    s: V(70, 80), m: V(72, 82), w: V(74, 84), a: V(64, 74), e: V(84, 94) },
  { name: "Isildur", target: 79.8, age: 232, maxAge: 500, vigor: "T",
    s: V(72, 82), m: V(74, 84), w: V(76, 86), a: V(66, 76), e: V(86, 96) },
  { name: "Aragorn", target: 79.0, age: 87, maxAge: 220, vigor: "M",
    s: V(70, 80), m: V(72, 82), w: V(72, 82), a: V(70, 80), e: V(84, 94) },
];

for (const spec of SPECS) {
  let best: { s: number[]; p: number } | null = null;
  for (let s = spec.s[0]; s <= spec.s[1]; s++)
    for (let m = spec.m[0]; m <= spec.m[1]; m++)
      for (let w = spec.w[0]; w <= spec.w[1]; w++)
        for (let a = spec.a[0]; a <= spec.a[1]; a++)
          for (let e = spec.e[0]; e <= spec.e[1]; e++) {
            const p = powerScore({ strength: s, mental: m, weapon: w, agility: a, experience: e, age: spec.age, maxAge: spec.maxAge, vigor: spec.vigor });
            const d = Math.abs(p - spec.target);
            if (!best || d < Math.abs(best.p - spec.target)) best = { s: [s, m, w, a, e], p };
          }
  const t = best!;
  console.log(
    `${spec.name.padEnd(24)} S${String(t.s[0]).padStart(3)} M${String(t.s[1]).padStart(3)} W${String(t.s[2]).padStart(3)} A${String(t.s[3]).padStart(3)} E${String(t.s[4]).padStart(3)}  → ⚡${t.p}  (target ${spec.target})`
  );
}