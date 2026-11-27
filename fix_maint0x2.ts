import { readFileSync, writeFileSync } from 'fs';

const filePath = 'src/content/packs/maintenance/maint-0X.ts';
const content = readFileSync(filePath, 'utf-8');
const lines = content.split('\n');

// Line 67 (index 66) should end with a backtick and comma
// Current line 67: "  scope: `Fix clear over-claims of book tags (l,s -> l) for witch-king, mouth-of-sauron, durins-bane"
// It should be: "  scope: `Fix clear over-claims of book tags (l,s -> l) for witch-king, mouth-of-sauron, durins-bane...`,"
// But the string is very long and was truncated. Let me find where the scope string actually ends.

// The scope string should end before line 69 (the comment line)
// Let me check if lines 67-68 are part of the scope string
console.log('Line 67:', lines[66]);
console.log('Line 68:', lines[67]);
console.log('Line 69:', lines[68]);

// The scope string is all on line 67 but it's very long (1120 chars)
// It should end with a backtick. Let me check the end of line 67
const line67 = lines[66];
console.log('Last 50 chars of line 67:', line67.substring(line67.length - 50));
console.log('Ends with backtick:', line67.endsWith('`'));
console.log('Ends with `,`:', line67.endsWith('`,'));