import fs from 'fs';
const src = fs.readFileSync('src/content/roster.ts', 'utf8');
const lines = src.split('\n');
const rows = [];
let i = 0;
while (i < lines.length) {
  const l = lines[i];
  if (/^\s*\[\d/.test(l)) {
    let inString = false, q = '', bal = 0;
    let collected = '';
    let stopAt = -1;
    for (let k = i; k < lines.length; k++) {
      const line = (k === i) ? l : lines[k];
      for (let p = 0; p < line.length; p++) {
        const ch = line[p];
        if (inString) {
          collected += ch;
          if (ch === q) inString = false;
          continue;
        }
        if (ch === '"' || ch === "'" || ch === '`') { inString = true; q = ch; collected += ch; continue; }
        if (ch === '[') bal++;
        else if (ch === ']') { bal--; if (bal === 0) { stopAt = k; break; } }
        collected += ch;
      }
      if (stopAt !== -1) break;
    }
    const inner = collected.slice(1, -1);
    const parts = [];
    let cur = '', q2 = '';
    for (const ch of inner) {
      if (q2) { cur += ch; if (ch === q2) q2 = ''; }
      else if (ch === '"' || ch === "'" || ch === '`') { q2 = ch; cur += ch; }
      else if (ch === ',') { parts.push(cur); cur = ''; }
      else cur += ch;
    }
    parts.push(cur);
    const strip = s => {
      s = s.trim();
      if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'")) || (s.startsWith('`') && s.endsWith('`'))) {
        s = s.slice(1, -1);
      }
      return s;
    };
    rows.push(parts.map(strip));
    i = stopAt;
  }
  i++;
}
console.log('rows:', rows.length);
const pick = (idx) => {
  const r = rows[idx];
  return { name: r[1], species: r[3], str: +r[4], ment: +r[5], weapon: +r[6], agi: +r[7], exp: +r[8], age: r[9], blurb: r[10], extra: r.slice(11).join(',') };
};
const n = rows.length;
const a = Math.floor(Math.random() * n);
let b = Math.floor(Math.random() * n);
while (b === a) b = Math.floor(Math.random() * n);
console.log('A idx', a, 'B idx', b);
console.log(JSON.stringify(pick(a)));
console.log(JSON.stringify(pick(b)));
