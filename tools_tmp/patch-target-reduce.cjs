const fs = require('fs');
const p = require.resolve('../public/theme.css');
let s = fs.readFileSync(p, 'utf8');
// Undo the earlier patch
const old1 = ':target {\nanimation: none;\ntransition: none;\n}\n}\n:where(input:not([type])';
if (s.includes(old1)) {
  s = s.replace(old1, '}\n:where(input:not([type])');
}
// Add to the global reduced-motion block
const old2 = '@media (prefers-reduced-motion: reduce) {\nhtml { scroll-behavior: auto; }\n*, *::before, *::after {\ntransition-duration: 0.01ms !important;\ntransition-delay: 0.01ms !important;\nanimation-duration: 0.01ms !important;\nanimation-delay: 0.01ms !important;\nanimation-iteration-count: 1 !important;\n}\n}';
const neu2 = '@media (prefers-reduced-motion: reduce) {\nhtml { scroll-behavior: auto; }\n*, *::before, *::after {\ntransition-duration: 0.01ms !important;\ntransition-delay: 0.01ms !important;\nanimation-duration: 0.01ms !important;\nanimation-delay: 0.01ms !important;\nanimation-iteration-count: 1 !important;\n}\n:target {\nanimation: none;\ntransition: none;\n}\n}';
if (s.includes(old2)) {
  s = s.replace(old2, neu2);
  console.log('patched');
} else {
  console.log('NOT FOUND old2');
  process.exit(1);
}
fs.writeFileSync(p, s);
