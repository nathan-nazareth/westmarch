import { readFileSync } from "fs";
const fold=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u030f]/g,"").toLowerCase();
const tok=(s:string)=>fold(s).replace(/[^a-z0-9]+/g," ").trim();
const S=tok(readFileSync(".tmp-books/silmarillion.txt","utf8"));
const A=tok(readFileSync(".tmp-books/lotr-appendices.txt","utf8"));
const F=tok(readFileSync(".tmp-books/fot.txt","utf8"));
const T=tok(readFileSync(".tmp-books/02 - The Two Towers.txt","utf8"));
const R=tok(readFileSync(".tmp-books/03 - The Return Of The King.txt","utf8"));
const IDX=tok(readFileSync("/tmp/lotr-index.txt","utf8"));
const c=(H:string,t:string)=>{const w=tok(t).split(" ").filter(Boolean); if(!w.length)return 0; let n=0; if(H.includes(" "+w.join(" ")+" "))n++; for(let i=0;i<w.length-1;i++) if(H.includes(" "+w[i]+w[i+1]+" "))n++; return n;};
const LBL=["SIL","APPX","FOT","TT","RK","IDX"];
const SETS=[S,A,F,T,R,IDX];
for(const q of process.argv.slice(2)){
  const counts=SETS.map(h=>c(h,q));
  const lotrNarr=counts[2]+counts[3]+counts[4];
  const lotrAll=counts[1]+lotrNarr+counts[5];
  console.log(q.padEnd(22), LBL.map((l,i)=>`${l}=${counts[i]}`).join(" "), `| sil=${counts[0]} lotrNarr=${lotrNarr} lotrAll=${lotrAll}`);
}
