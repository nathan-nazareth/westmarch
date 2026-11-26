import { readdirSync } from "node:fs";
import { ROSTER } from "../src/content/roster.js";
import { EXTRA_ALIASES } from "../src/content/aliases.js";
import { slugify } from "../src/domain/species.js";
import { portraitKeys } from "../src/portrait.js";
const IMG_RE=/\.(png|jpe?g|webp|gif|svg)$/i;
const norm=(s:string)=>String(s??"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim();
const clean=(s:string)=>s.replace(/[^a-z0-9]+/g,"");
const files=readdirSync("images").filter(f=>IMG_RE.test(f)).sort();
const fighters=ROSTER.map(row=>{
  const name=row[0];const slug=slugify(name);
  const all=[row[1]??"",EXTRA_ALIASES[slug]??""].filter(Boolean).join(",");
  const seen=new Set<string>();
  const aliases=all.split(",").map(t=>t.trim()).filter(t=>{const k=t.toLowerCase();if(!t||seen.has(k))return false;seen.add(k);return true;});
  return {name,slug,keys:portraitKeys({slug,name,aliasesNorm:aliases.join(",")})};
});
function ed(a:string,b:string){ // Levenshtein
  const m=a.length,n=b.length; const dp:number[][]=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);
  for(let j=1;j<=n;j++)dp[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)
    dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return dp[m][n];
}
console.log("── NEAR-MISS: an image whose stem is 1 edit from a fighter's key, but does NOT match ──");
let n=0;
for(const file of files){
  const stem=clean(norm(file.replace(/\.[^.]+$/,"")));
  for(const f of fighters){
    if(f.keys.has(stem))continue;
    for(const k of f.keys){
      if(k.length<4)continue;
      const d=ed(stem,k);
      if(d>0&&d<=2){console.log(`  ${file.padEnd(30)} ~ ${k.padEnd(24)} (${f.slug}, ${d} edits)`);n++;break;}
    }
  }
}
if(!n)console.log("  none");
console.log("\n── NEAR-MISS: a fighter with NO image whose slug/name is 1-2 edits from some file stem ──");
let m=0;
for(const f of fighters){
  if([...f.keys].some(k=>files.some(file=>clean(norm(file.replace(/\.[^.]+$/,"")))===k)))continue;
  const cand=[...f.keys].filter(k=>k.length>=4);
  for(const file of files){
    const stem=clean(norm(file.replace(/\.[^.]+$/,"")));
    for(const k of cand){
      const d=ed(stem,k);
      if(d>0&&d<=2){console.log(`  ${f.slug.padEnd(26)} (${f.name}) ~ ${file.padEnd(30)} [${k}] ${d} edits`);m++;break;}
    }
  }
}
if(!m)console.log("  none");
