import { readFileSync } from "fs";
import { PLACES } from "./src/content/guide/world.js";
const fold=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u030f]/g,"").toLowerCase();
const tok=(s:string)=>fold(s).replace(/[^a-z0-9]+/g," ").trim();
const S=tok(readFileSync(".tmp-books/silmarillion.txt","utf8"));
const APP=tok(readFileSync(".tmp-books/lotr-appendices.txt","utf8"));
const FOT=tok(readFileSync(".tmp-books/fot.txt","utf8"));
const TT=tok(readFileSync(".tmp-books/02 - The Two Towers.txt","utf8"));
const RK=tok(readFileSync(".tmp-books/03 - The Return Of The King.txt","utf8"));
const NARR=[FOT,TT,RK];
const cnt=(H:string,t:string)=>{const w=tok(t).split(" ").filter(Boolean); if(!w.length)return 0; let n=0; if(H.includes(" "+w.join(" ")+" "))n++; for(let i=0;i<w.length-1;i++) if(H.includes(" "+w[i]+w[i+1]+" "))n++; return n;};
const parts=(n:string)=>{const m=n.match(/^(.*?)\s*\(([^)]*)\)\s*$/); const o=[n]; if(m){o.push(m[1].trim());o.push(m[2].trim());} return o.filter(Boolean);};
for(const q of process.argv.slice(2)){
  const p=PLACES.find(x=>x[0]===q||x[1]===q);
  if(!p){console.log(q,"NOT A PLACE");continue;}
  const cands=parts(p[1]);
  const row=cands.map(c=>{
    const sil=cnt(S,c), narr=cands.map(x=>cnt(NARR[0],x)).length?0:0;
    const n1=cnt(NARR[0],c), n2=cnt(NARR[1],c), n3=cnt(NARR[2],c), ap=cnt(APP,c);
    return `${JSON.stringify(c)} sil=${sil} fot=${n1} tt=${n2} rk=${n3} appx=${ap}`;
  });
  console.log(`\n### ${p[0]} "${p[1]}" tag=[${p[3]}]`);
  row.forEach(r=>console.log("   "+r));
}
