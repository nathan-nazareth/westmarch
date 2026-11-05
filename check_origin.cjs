const { execSync } = require('child_process');
const s = execSync('git show origin/main:src/content/guide/dictionary.ts', { encoding: 'utf8' });
const i = s.indexOf('"Elessar"');
console.log('Length:', s.slice(i, i + 3000).length);
console.log(s.slice(i, i + 3000));