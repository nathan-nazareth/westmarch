import { readFileSync } from "fs";
const fold=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u030f]/g,"").toLowerCase();
const tok=(s:string)=>fold(s).replace(/[^a-z0-9]+/g," ").trim();
const S=tok(readFileSync(".tmp-books/silmarillion.txt","utf8"));
const APP=tok(readFileSync(".tmp-books/lotr-appendices.txt","utf8"));
const FOT=tok(readFileSync(".tmp-books/fot.txt","utf8"));
const TT=tok(readFileSync(".tmp-books/02 - The Two Towers.txt","utf8"));
const RK=tok(readFileSync(".tmp-books/03 - The Return Of The King.txt","utf8"));
const L=["fot","tt","rk","appx"];
const SETS=[S,FOT,TT,RK,APP];
const NAMES=["SIL","FOT","TT","RK","APPX"];
for(const q of process.argv.slice(2)){
  const w=tok(q).split(" ").filter(Boolean);
  console.log("### "+q);
  SETS.forEach((H,i)=>{
    const key=" "+w.join(" ")+" ";
    let idx=-1,n=0;
    while((idx=H.indexOf(key,idx+1))!==-1){ n++; if(n<=2) console.log("  "+NAMES[i]+": ..."+H.slice(Math.max(0,idx-100),idx+key.length+100)+"..."); }
    if(n>2) console.log("  "+NAMES[i]+": ("+n+" total)");
    else if(n===0) console.log("  "+NAMES[i]+": 0");
  });
}
