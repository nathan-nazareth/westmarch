import { readFileSync } from "fs";
import { ROSTER } from "./src/content/roster.ts";

// Map slug to power
const powerMap: Record<string, number> = {};
ROSTER.forEach((r: any) => {
  const [name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, vigour] = r;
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

// Load duels
const lines = readFileSync("data/arena-duels-run.jsonl", "utf-8").trim().split("\n");
const duels = lines.map(l => JSON.parse(l));

const winners: Record<string, number> = {};
const losers: Record<string, number> = {};
const totalAppearances: Record<string, number> = {};

duels.forEach(d => {
  winners[d.winner] = (winners[d.winner] || 0) + 1;
  const loser = d.a === d.winner ? d.b : d.a;
  losers[loser] = (losers[loser] || 0) + 1;
  totalAppearances[d.a] = (totalAppearances[d.a] || 0) + 1;
  totalAppearances[d.b] = (totalAppearances[d.b] || 0) + 1;
});

const allFighters = new Set<string>();
duels.forEach(d => { allFighters.add(d.a); allFighters.add(d.b); });
const neverWon = [...allFighters].filter(f => !winners[f]);

console.log("=== Fighters who never won ===");
neverWon.forEach(f => console.log(`  ${f}: ${losers[f] || 0} losses, power ${powerMap[f] || "?"}`));

// Win rate by power tier
const tiers: Record<string, {wins: number, total: number}> = {};
duels.forEach(d => {
  const powerA = powerMap[d.a] || 0;
  const tierA = Math.floor(powerA / 10) * 10;
  const keyA = `${tierA}-${tierA+9}`;
  if (!tiers[keyA]) tiers[keyA] = {wins: 0, total: 0};
  tiers[keyA].total++;
  
  const powerB = powerMap[d.b] || 0;
  const tierB = Math.floor(powerB / 10) * 10;
  const keyB = `${tierB}-${tierB+9}`;
  if (!tiers[keyB]) tiers[keyB] = {wins: 0, total: 0};
  tiers[keyB].total++;
  
  const powerW = powerMap[d.winner] || 0;
  const tierW = Math.floor(powerW / 10) * 10;
  const keyW = `${tierW}-${tierW+9}`;
  if (!tiers[keyW]) tiers[keyW] = {wins: 0, total: 0};
  tiers[keyW].wins++;
});

console.log("\n=== Win rate by power tier ===");
Object.entries(tiers).sort((a,b) => Number(a[0].split("-")[0]) - Number(b[0].split("-")[0])).forEach(([tier, stats]) => {
  const rate = stats.total > 0 ? (stats.wins / stats.total * 100).toFixed(1) : "0";
  console.log(`  ${tier}: ${stats.wins}/${stats.total} = ${rate}%`);
});

// Fighter win rates vs expected (by power)
console.log("\n=== Fighter win rates (min 10 fights) ===");
const fighterStats: Record<string, {wins: number, total: number, power: number}> = {};
duels.forEach(d => {
  const powerA = powerMap[d.a] || 0;
  const powerB = powerMap[d.b] || 0;
  
  if (!fighterStats[d.a]) fighterStats[d.a] = {wins: 0, total: 0, power: powerA};
  if (!fighterStats[d.b]) fighterStats[d.b] = {wins: 0, total: 0, power: powerB};
  
  fighterStats[d.a].total++;
  fighterStats[d.b].total++;
  fighterStats[d.winner].wins++;
});

Object.entries(fighterStats)
  .filter(([,s]) => s.total >= 10)
  .sort((a,b) => b[1].power - a[1].power)
  .forEach(([name, stats]) => {
    const rate = (stats.wins / stats.total * 100).toFixed(1);
    console.log(`  ${name}: power ${stats.power}, ${stats.wins}/${stats.total} = ${rate}%`);
  });

// Close fights (power diff < 2)
const closeFights = duels.filter(d => Math.abs(d.winnerPower - d.loserPower) < 2);
console.log(`\n=== Close fights (power diff < 2): ${closeFights.length} ===`);

// By species
const speciesMap: Record<string, string> = {};
ROSTER.forEach((r: any) => {
  const [name, , species] = r;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  speciesMap[slug] = species;
});

const speciesStats: Record<string, {wins: number, total: number}> = {};
duels.forEach(d => {
  const spA = speciesMap[d.a] || "Unknown";
  const spB = speciesMap[d.b] || "Unknown";
  const spW = speciesMap[d.winner] || "Unknown";
  const spL = speciesMap[d.a === d.winner ? d.b : d.a] || "Unknown";
  
  if (!speciesStats[spW]) speciesStats[spW] = {wins: 0, total: 0};
  speciesStats[spW].wins++;
  if (!speciesStats[spW]) speciesStats[spW] = {wins: 0, total: 0};
  if (!speciesStats[spL]) speciesStats[spL] = {wins: 0, total: 0};
  speciesStats[spL].total++;
  if (!speciesStats[spA]) speciesStats[spA] = {wins: 0, total: 0};
  speciesStats[spA].total++;
  if (!speciesStats[spB]) speciesStats[spB] = {wins: 0, total: 0};
  speciesStats[spB].total++;
});

console.log("\n=== Win rate by species ===");
Object.entries(speciesStats).sort((a,b) => b[1].wins - a[1].wins).forEach(([sp, stats]) => {
  const rate = stats.total > 0 ? (stats.wins / stats.total * 100).toFixed(1) : "0";
  console.log(`  ${sp}: ${stats.wins}/${stats.total} = ${rate}%`);
});

