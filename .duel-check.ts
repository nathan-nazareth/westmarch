import { fighters } from "../src/content/roster.ts";
import { resolveFight, rawScore, ageEffect, powerScore } from "../src/domain/combat.ts";
import * as fs from "node:fs";

// deterministic pseudo-random pick seeded by time so it varies per run
const seed = Date.now() % 2147483647;
function rnd(n:number){ seed=(seed*16807)%2147483647; return Math.floor((seed/2147483647)*n); }
const fs_ = fighters.filter(f=>f.maxAge!==undefined);
const idx = rnd(fs_.length); let j = rnd(fs_.length); if (j===idx) j=(j+1)%fs_.length;
const a = fs_[idx], b = fs_[j];
const ra = rawScore(a), rb = rawScore(b);
const ea = ageEffect(a.age, a.maxAge!, a.vigor), eb = ageEffect(b.age, b.maxAge!, b.vigor);
const pa = Math.round(ra*ea*10)/10, pb = Math.round(rb*eb*10)/10;
const res = resolveFight(a,b);
console.log(JSON.stringify({seed, a:{name:a.name, slug:a.slug, raw:+ra.toFixed(2), ageEffect:+ea.toFixed(4), power:pa, stats:{str:a.str,men:a.ment,wpn:a.weapon,agi:a.agi,exp:a.exp,age:a.age,maxAge:a.maxAge,vigor:a.vigor}}, b:{name:b.name, slug:b.slug, raw:+rb.toFixed(2), ageEffect:+eb.toFixed(4), power:pb, stats:{str:b.str,men:b.ment,wpn:b.weapon,agi:b.agi,exp:b.exp,age:b.age,maxAge:b.maxAge,vigor:b.vigor}}, winner: res.winner?.name ?? res.winner, detail:res.detail, canonNote:res.canonNote}));
// verify against expected-duels.json
try { const ex = JSON.parse(fs.readFileSync("data/expected-duels.json","utf8"));
const arr = Array.isArray(ex)? ex : ex.duels ?? ex.pairs ?? ex.entries;
let hit: any = null;
if (Array.isArray(arr)) hit = arr.find(p=>p.a===a.slug && p.b===b.slug) ?? arr.find(p=>p.a===b.slug && p.b===a.slug);
else if (arr && typeof arr==="object") { for (const k of Object.keys(arr)) { if (k.includes(a.slug) || k.includes(b.slug)) hit = {key:k, ...arr[k]}; } }
console.log(JSON.stringify({expected: hit, noteKey: hit? Object.keys(hit):null}));
} catch(e){ console.log(JSON.stringify({expectedMissing:true, err:String(e).slice(0,120)})); }
