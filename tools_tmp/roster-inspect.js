const fs=require('fs');
const t=fs.readFileSync('src/content/roster.ts','utf8');
const m=t.match(/^import .*? from/gm);
console.log('imports:', m);
const idx=t.indexOf('export');
console.log('export keyword at', idx, '=>', t.slice(idx, idx+200));
console.log('=== tail ===');
console.log(t.slice(-1500));
