const fs = require('fs');
// pick two distinct roster indices deterministically from this cron run's seed
const seed = Date.now();
let src = fs.readFileSync('src/content/roster.ts','utf8');
const rows = [];
for (const m of src.matchAll(/\[("|\'|`)([^(\)]*?)\1\s*,\s*(.*?)\]\s*(?:,\s*\[\d+\s*,\s*"[MTI]"\])?\s*\]\s*(?=,?\n\s*(?:\[|$))/gm)) {
  // fallback: just capture whole row arrays heuristically below
}
// Simpler: split by row start markers
const lineRe = /^\s*\[("|\'|`)([^(\[\]]*?)\1(.*?)\]\s*(?:,\s*\[\s*(\d+)\s*,\s*"([MTI])"\s*\])?\s*$:/;
const lines = src.split('\n');
const parsed = [];
for (const line of lines) {
  const m = line.match(/^\s*\[(["'"])((?:[^"'\[\]])*?)\1\s*,\s*(.*?)\]\s*(?:,\s*\[\s*(\d+)\s*,\s*"([MTI])"\s*\])?\s*,?\s*$/);
  if (!m) continue;
  const rest = m[3];
  // rest is: aliases,species,faction,STR,MENT,WEAPON,AGI,EXP,age,blurb (last may be quoted long string)
  const parts = rest.split(/,(?="|'|\s)/);
  const nums = parts.slice(1,6).map(Number);
  if (nums.some(isNaN)) continue;
  const age = Number(parts[8]) || 0;
  parsed.push({name: m[2], STR: nums[0], MENT: nums[1], WEAPON: nums[2], AGI: nums[3], EXP: nums[4], age, maxAge: m[4]!==undefined?Number(m[4]):null, vigor: m[5]||null});
}
console.log('parsed', parsed.length);
const a = parsed[seed % parsed.length];
const b = parsed[(seed*7919+13) % parsed.length];
function calc(f, defaultMax, defaultVigor) {
  const maxAge = f.maxAge ?? defaultMax;
  const vigor = f.vigor ?? defaultVigor;
  const raw = f.WEAPON*0.24 + f.STR*0.21 + f.EXP*0.20 + f.MENT*0.19 + f.AGI*0.16;
  let eff;
  if (vigor==='I') {
    eff = maxAge===0?0.55:0.55+0.45*Math.sqrt(f.age/maxAge);
  } else {
    const frac = Math.max(0,Math.min(1, maxAge===0?0:f.age/maxAge));
    if (vigor==='T') eff = frac<0.55?0.7+0.3*(frac/0.55):1-0.15*(((frac-0.55)/0.45))*Math.sqrt((frac-0.55)/0.45);
    else eff = frac<0.3?0.5+0.5*(frac/0.3):1-0.55*Math.pow((frac-0.3)/0.7,1.3);
  }
  return {raw:+raw.toFixed(4), eff:+eff.toFixed(4), power:+(raw*eff).toFixed(1)};
}
// default per species not available here; use overrides when present, else assume Immortal 1
const ca = calc(a, a.maxAge??1, a.vigor??'I');
const cb = calc(b, b.maxAge??1, b.vigor??'I');
console.log(JSON.stringify({a:{...a,...ca}, b:{...b,...cb}, winner: ca.power>cb.power?a.name:cb.power>ca.power?b.name:'tie'}, null, 2));
