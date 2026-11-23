const fs = require('fs');
const lines = fs.readFileSync('./src/content/guide/dictionary.ts', 'utf8').split('\n');
console.log('Lines 175-185:');
for (let i = 174; i < 185 && i < lines.length; i++) {
  console.log(`${i+1}:`, JSON.stringify(lines[i].substring(0, 100)));
}
console.log('\\n--- Total lines:', lines.length, '---');
