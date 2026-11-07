import { DICTIONARY } from "./src/content/guide/dictionary.ts";
const rows = DICTIONARY.map(e => [e[0], e[1].length, e[2], e[3]] as any);
console.log("total", rows.length);
rows.sort((a:any,b:any)=>a[1]-b[1]);
for (const r of rows.slice(0,20)) console.log(r[1], "|", r[0], "|", r[2], r[3]);
