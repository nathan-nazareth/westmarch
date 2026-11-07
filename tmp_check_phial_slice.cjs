const fs = require('fs');
const s = fs.readFileSync('src/content/guide/dictionary.ts', 'utf8');
const key = '["Phial of Galadriel, the",';
const idx = s.indexOf(key);
console.log('Found key at', idx);
const endIdx = s.indexOf('["pipe-weed",', idx);
console.log('Next key at', endIdx);
console.log(s.slice(idx, endIdx));
