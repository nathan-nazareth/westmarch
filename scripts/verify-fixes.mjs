import { ageEffect, rawScore, powerScore } from '../src/domain/combat.js';
import { slugify } from '../src/domain/species.js';

function fighter(name, s) {
  return { ...s, name, slug: slugify(name) };
}

console.log('=== Proposed fixes ===\n');

// FIX 1: Eöl WEAPON 86->89 (+3)
const eol_new = fighter('Eöl', { strength:78,mental:84,weapon:89,agility:76,experience:80,age:3200,maxAge:4500,vigor:'I' });
const hhh = fighter('Helm Hammerhand', { strength:90,mental:62,weapon:78,agility:68,experience:78,age:68,maxAge:100,vigor:'T' });
console.log(`Eöl power (${eol_new.weapon} WEP): ${powerScore(eol_new)}
HHH power: ${powerScore(hhh)}
Expected: Eöl -> ${powerScore(eol_new)>powerScore(hhh)?'✅':'❌'}
`);

// FIX 2: Túrin WEAPON 99->100 (+1? no, max is 100 — use +3 total: STR+1 WEP+2 EXP+0 => let's do WEP 99->101 invalid)
// Actually weapons cap at 100. Let's do WEP 99->100 (+1) and STR 92->93 (+1) = +0.35 raw
const turin_new = fighter('Túrin', { strength:93,mental:78,weapon:100,agility:86,experience:86,age:33,maxAge:90,vigor:'M' });
const elros = fighter('Elros', { strength:91,mental:89,weapon:96,agility:86,experience:87,age:480,maxAge:500,vigor:'T' });
console.log(`Túrin power (${turin_new.str}STR/${turin_new.weapon}WEP/${turin_new.exp}EXP): ${powerScore(turin_new)}
Elros power: ${powerScore(elros)}
Expected: Túrin -> ${powerScore(turin_new)>powerScore(elros)?'✅':'❌'}
`);

// FIX 3: Sauron MENT 99->100 (+1)
const sauron_new = fighter('Sauron', { strength:82,mental:100,weapon:91,agility:79,experience:99,age:40000,maxAge:50000,vigor:'I' });
const turin_orig = fighter('Túrin', { strength:93,mental:78,weapon:100,agility:86,experience:86,age:33,maxAge:90,vigor:'M' });
console.log(`Sauron power (${sauron_new.mental}MENT): ${powerScore(sauron_new)}
Túrin power: ${powerScore(turin_orig)}
Expected: Sauron -> ${powerScore(sauron_new)>powerScore(turin_orig)?'✅':'❌'}
`);

// Also verify: does Sauron still beat Túrin when both original stats used?
const sauron_orig = fighter('Sauron', { strength:82,mental:99,weapon:91,agility:79,experience:99,age:40000,maxAge:50000,vigor:'I' });
console.log(`Sauron orig vs Túrin fix: ${powerScore(sauron_orig)} vs ${powerScore(turin_orig)} = ${powerScore(sauron_orig)>powerScore(turin_orig)?'Sauron':powerScore(turin_orig)>powerScore(sauron_orig)?'Túrin':'tie'}`);

// Also check: Celebrimbor vs Sauron
const celeb = fighter('Celebrimbor', { strength:63,mental:75,weapon:77,agility:63,experience:71,age:3600,maxAge:4500,vigor:'I' });
console.log(`Sauron new vs Celebrimbor: ${powerScore(sauron_new)} vs ${powerScore(celeb)} -> Sauron ${powerScore(sauron_new)>powerScore(celeb)?'✅':'❌'}`);
