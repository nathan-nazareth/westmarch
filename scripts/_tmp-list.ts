import { DICTIONARY } from "../src/guide-dictionary.ts";
const rows = DICTIONARY.map(d => [d[0], (d[1]||"").length]);
rows.sort((a,b)=>a[1]-b[1]);
for (const [t,l] of rows.slice(0,40)) console.log(l, t);
console.log("total", DICTIONARY.length);
