const fs = require('fs');
let content = fs.readFileSync('src/content/packs/index.ts', 'utf8');

// Remove the maint-28 import line
content = content.replace(/import \{ pack as m28 \} from "\.\/maintenance\/maint-28\.js";\n/, '');

// Remove maint-28 from the PACKS array
content = content.replace(/s28, m05, m06, m13, m14, m17, m24, m25, m26, m27, m28,/g, 's28, m05, m06, m13, m14, m17, m24, m25, m26, m27,');

// Also remove the maint-28 import from maint-01 (if needed) - let me check
// Actually, maint-28 is a separate file. The issue is the import and the PACKS array entry.

fs.writeFileSync('src/content/packs/index.ts', content);
console.log('Fixed index.ts');
