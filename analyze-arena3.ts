import { ROSTER } from "./src/content/roster.ts";

// Map slug to power
const powerMap: Record<string, number> = {};
ROSTER.forEach((r: any) => {
  const [name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, vigour] = r;
  // Compute power same way as the engine
  const weights = { STR: 0.25, MENT: 0.2, WEAPON: 0.2, AGI: 0.15, EXP: 0.2 };
  const raw = STR * weights.STR + MENT * weights.MENT + WEAPON * weights.WEAPON + AGI * weights.AGI + EXP * weights.EXP;
  let ageEffect = 1;
  if (vigour) {
    const [maxAge, vigourType] = vigour;
    const lifeFrac = age / maxAge;
    if (vigourType === "immortal") {
      ageEffect = 0.55 + 0.45 * lifeFrac;
    } else if (vigourType === "tough-bred") {
      if (lifeFrac <= 0.55) ageEffect = 1;
      else if (lifeFrac >= 0.95) ageEffect = 0.55;
      else ageEffect = 1 - 0.45 * (lifeFrac - 0.55) / 0.4;
    } else { // mortal
      const peak = 0.3;
      if (lifeFrac <= peak) ageEffect = 0.55 + 0.45 * (lifeFrac / peak);
      else if (lifeFrac >= 0.95) ageEffect = 0.55;
      else ageEffect = 1 - 0.45 * (lifeFrac - peak) / (0.95 - peak);
    }
  }
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  powerMap[slug] = Math.round(raw * ageEffect * 10) / 10;
});

console.log("Total roster entries:", ROSTER.length);
console.log("Sample power:", powerMap["sauron"], powerMap["gandalf"], powerMap["frodo-baggins"]);
