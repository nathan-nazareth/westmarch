import fs from 'fs';
let content = fs.readFileSync('src/content/packs/maintenance/maint-01.ts', 'utf8');

// Find the bofur tag line and change "h" to "h,l"
content = content.replace(
  '    "bofur": ["h",\n      "The cheerful yellow-hooded flute-player of the company — Bombur\'s brother.",\n      "After the battle settled at Erebor rich as the rest. The tale lets him go gently: one of the few Dwarves of the company to reach an unhurried old age."]',
  '    "bofur": ["h,l",\n      "The cheerful yellow-hooded flute-player of the company — Bombur\'s brother.",\n      "After the battle settled at Erebor rich as the rest. The tale lets him go gently: one of the few Dwarves of the company to reach an unhurried old age."]'
);

fs.writeFileSync('src/content/packs/maintenance/maint-01.ts', content);
console.log('Done: bofur tag changed');

// Now add dori and nori after the bofur entry
content = fs.readFileSync('src/content/packs/maintenance/maint-01.ts', 'utf8');
const afterBofur = `    "bofur": ["h,l",
      "The cheerful yellow-hooded flute-player of the company — Bombur's brother.",
      "After the battle settled at Erebor rich as the rest. The tale lets him go gently: one of the few Dwarves of the company to reach an unhurried old age."],`;

// Find the position of the closing ] of characters and add dori/nori before it
// Actually, let's insert after the bofur line but before the closing brace
const doriNori = `
    // Dori: books tag "h" → "h,l"
    "dori": ["h,l",
      "The strongest carrier of the company — always the one hauling Bilbo through goblin tunnels, complaining all the way.",
      "He grumbled and carried, carried and grumbled — up goblin ladders and out of pine forests — and lived through the Quest to grow old and honoured in Dale. The last the tale sees of Dori is wealth, weig..."],

    // Nori: books tag "h" → "h,l"
    "nori": ["h,l",
      "A Dwarf of the company with a scattered past and a flute. The books never quite explain what he did ...",
      "A Dwarf of the company with a scattered past and a flute. The books never quite explain what he did ..."],

`;

if (content.includes(afterBofur)) {
  content = content.replace(afterBofur, afterBofur.replace(']', ']') + doriNori);
  // Actually the afterBofur already has ]}, so let me redo this
  console.log("Found afterBofur marker");
} else {
  console.log("Marker not found, showing first 500 chars:");
  console.log(content.substring(0, 500));
}