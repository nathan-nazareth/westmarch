import { ageEffect, rawScore, powerScore, resolveFight } from '../src/domain/combat.js';
import { slugify } from '../src/domain/species.js';

function fighter(name, s) {
  return { ...s, name, slug: slugify(name) };
}

// Eöl vs Helm Hammerhand
const eol = fighter('Eöl', {
  strength: 78, mental: 84, weapon: 86, agility: 76, experience: 80,
  age: 3200, maxAge: 4500, vigor: 'I'
});
const hhh = fighter('Helm Hammerhand', {
  strength: 90, mental: 62, weapon: 78, agility: 68, experience: 78,
  age: 68, maxAge: 100, vigor: 'T'
});
console.log('=== Eöl vs Helm Hammerhand ===');
console.log('Eöl raw:', rawScore(eol), 'effect:', ageEffect(3200,4500,'I').toFixed(4), 'power:', powerScore(eol));
console.log('HHH raw:', rawScore(hhh), 'effect:', ageEffect(68,100,'T').toFixed(4), 'power:', powerScore(hhh));
console.log('Expected: Eöl wins');

// Túrin vs Elros
const turin = fighter('Túrin Turambar', {
  strength: 92, mental: 78, weapon: 99, agility: 86, experience: 86,
  age: 33, maxAge: 90, vigor: 'M'
});
const elros = fighter('Elros Tar-Minyatur', {
  strength: 91, mental: 89, weapon: 96, agility: 86, experience: 87,
  age: 480, maxAge: 500, vigor: 'T'
});
console.log('\n=== Túrin vs Elros ===');
console.log('Túrin raw:', rawScore(turin), 'effect:', ageEffect(33,90,'M').toFixed(4), 'power:', powerScore(turin));
console.log('Elros raw:', rawScore(elros), 'effect:', ageEffect(480,500,'T').toFixed(4), 'power:', powerScore(elros));
console.log('Expected: Túrin wins (slayer of Glaurung)');

// Sauron vs Túrin
const sauron = fighter('Sauron', {
  strength: 82, mental: 99, weapon: 91, agility: 79, experience: 99,
  age: 40000, maxAge: 50000, vigor: 'I'
});
console.log('\n=== Sauron vs Túrin ===');
console.log('Sauron raw:', rawScore(sauron), 'effect:', ageEffect(40000,50000,'I').toFixed(4), 'power:', powerScore(sauron));
console.log('Túrin (reused):', powerScore(turin));
console.log('Expected: Sauron wins (overpowered him in Dol Guldur)');
