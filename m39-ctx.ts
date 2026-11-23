import { readFileSync } from "fs";
const fold=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u030f]/g,"").toLowerCase();
const tok=(s:string)=>fold(s).replace(/[^a-z0-9]+/g," ").trim();
const S=tok(readFileSync(".tmp-books/silmarillion.txt","utf8"));
const A=tok(readFileSync(".tmp-books/lotr-appendices.txt","utf8"));
const F=tok(readFileSync(".tmp-books/fot.txt","utf8"));
const T=tok(readFileSync(".tmp-books/02 - The Two Towers.txt","utf8"));
const R=tok(readFileSync(".tmp-books/03 - The Return Of The King.txt","utf8"));
const I=tok(readFileSync("/tmp/lotr-index.txt","utf8"));
const LBL=["SIL","APPX","FOT","TT","RK","IDX"];
const SETS=[S,A,F,T,R,I];
for(const q of process.argv.slice(2)){
  const w=tok(q).split(" ").filter(Boolean);
  const key=" "+w.join(" ")+" ";
  console.log("### "+q);
  SETS.forEach((H,i)=>{
    let idx=-1,n=0;
    while((idx=H.indexOf(key,idx+1))!==-1){ n++; if(n<=2) console.log("  "+LBL[i]+": ..."+H.slice(Math.max(0,idx-130),idx+key.length+130)+"..."); }
    if(n>2) console.log("  "+LBL[i]+": ("+n+" total)");
    else if(n===0) console.log("  "+LBL[i]+": 0");
  });
}
