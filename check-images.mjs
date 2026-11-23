import fs from 'fs';

// Read the portrait matching functions inline
const normalize = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

const portraitKeys = (char) => {
  const { slug, name } = char;
  const aliasList = char.aliasesNorm || '';
  const keys = new Set([clean(slug), clean(normalize(name))]);
  for (const a of String(aliasList).split(',')) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  return keys;
};

const matchPortraitFile = (files, keys) => {
  for (const f of files) {
    if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
    const stem = clean(normalize(f.replace(/\.[^.]+$/, '')));
    if (keys.has(stem)) return f;
  }
  return null;
};

// Read the mapped data
const data = JSON.parse(fs.readFileSync('./data/images.json', 'utf8'));

// The unmapped slugs
const unmapped = ['aegnor', 'aerin', 'anduril', 'arkenstone', 'dis', 'erendis', 'finduilas', 'gandalf-the-grey', 'haleth', 'horn-of-the-mark', 'ioreth', 'lothiriel', 'mablung', 'melkor-prime', 'old-noakes', 'sceptre-of-annuminas', 'tar-atanamir', 'tar-miriel', 'ted-sandyman', 'tom', 'ungoliant-hungry', 'will-whitfoot'];

// The full roster slugs with their names and aliases
const rosterData = {
  'aegnor': { name: 'Aegnor', aliasesNorm: 'aegnor the fell,aikanaro,the fell' },
  'aerin': { name: 'Aerin', aliasesNorm: 'aerin of dor-lomin,kinswoman of hurin,wife of brodda' },
  'anduril': { name: 'Andúril', aliasesNorm: '' },
  'arkenstone': { name: 'Arkenstone', aliasesNorm: '' },
  'dis': { name: 'Dís', aliasesNorm: "dis,thorin's sister,sister of thorin,mother of fili and kili,dwarf woman of erebor" },
  'erendis': { name: 'Erendis', aliasesNorm: 'erendis of numenor,lady of the westlands,wife of tar-aldarion' },
  'finduilas': { name: 'Finduilas', aliasesNorm: 'fael-ivrin,finduilas of nargothrond,faelivrin,elf maiden of nargothrond,daughter of orodreth' },
  'gandalf-the-grey': { name: 'Gandalf the Grey', aliasesNorm: 'greyhame,grey pilgrim,grey gandalf,olorin in grey,gandalf the grey,the grey pilgrim,grey wizard' },
  'haleth': { name: 'Haleth', aliasesNorm: 'lady haleth,haleth the huntress,chief of the haladin' },
  'horn-of-the-mark': { name: 'Horn of the Mark', aliasesNorm: '' },
  'ioreth': { name: 'Ioreth', aliasesNorm: 'ioreth of gondor,wise woman of gondor,eldest of the women,woman of the houses of healing,healer of minas tirith' },
  'lothiriel': { name: 'Lothíriel', aliasesNorm: 'of dol amroth,lothiriel of dol amroth,daughter of imrahil,queen of rohan' },
  'mablung': { name: 'Mablung', aliasesNorm: 'of the heavy hand,mablung of doriath,mablung,mablung the heavy hand,heavy hand,huntsman of thingol' },
  'melkor-prime': { name: 'Melkor (Prime)', aliasesNorm: 'melkor,morgoth prime,prime,bauglir,the enemy,melkor prime,first dark lord,bauglir prime,mightiest vala' },
  'old-noakes': { name: 'Old Noakes', aliasesNorm: 'noakes,noakes of bywater,old noakes of bywater,bywater gossip,gossip of bywater' },
  'sceptre-of-annuminas': { name: 'Sceptre of Annúminas', aliasesNorm: '' },
  'tar-atanamir': { name: 'Tar-Atanamir', aliasesNorm: 'the great' },
  'tar-miriel': { name: 'Tar-Míriel', aliasesNorm: 'ar-zimraphel,miriel,tar-miriel,daughter of tar-palantir,fourth queen of numenor' },
  'ted-sandyman': { name: 'Ted Sandyman', aliasesNorm: "the miller's son,ted sandyman,miller's son,the miller" },
  'tom': { name: 'Tom', aliasesNorm: 'tom the troll,stone troll,wild wood troll' },
  'ungoliant-hungry': { name: 'Ungoliant (Hungry)', aliasesNorm: 'ungoliant,ungoliant hungry,spider of the void,devourer of light,ungoliant amped,spider of the void bloated,two trees spider' },
  'will-whitfoot': { name: 'Will Whitfoot', aliasesNorm: 'the mayor,will whitfoot,mayor of michel delving,old will' },
};

const files = fs.readdirSync('./images').filter(f => /\.png|jpe?g|webp|gif|svg$/i.test(f));

console.log('=== AUDIT FINDINGS ===\n');

// Check each unmapped slug
for (const slug of unmapped) {
  const char = rosterData[slug];
  const keys = portraitKeys({ ...char, slug });
  const matching = files.filter(f => matchPortraitFile([f], keys));
  
  const exactImage = files.find(f => f.toLowerCase().replace('.png','').replace('.jpg','').replace('.jpeg','').replace('.webp','').replace('.gif','').replace('.svg','').toLowerCase() === slug.replace(/-/g, ' ').toLowerCase());
  
  console.log(` slug: ${slug}`);
  console.log(`  keys: ${Array.from(keys).join(', ')}`);
  if (matching.length > 0) {
    console.log(`  matches image: ${matching.join(', ')}`);
  } else {
    console.log(`  NO matching image`);
  }
  if (exactImage) {
    console.log(`  exact name match: ${exactImage}`);
  }
}

// Check for orphan images (files not matched to any slug)
console.log('\n=== ORPHAN IMAGES ===');
const manifestValues = new Set(Object.values(data));
const orphanImages = files.filter(f => !manifestValues.has(f));
console.log(`Found ${orphanImages.length} orphan image files:`);
for (const f of orphanImages) {
  console.log(`  ${f}`);
}

// Check for duplicate images (matched to multiple slugs)
console.log('\n=== DUPLICATE IMAGES ===');
const imageToSlugs = {};
for (const [slug, file] of Object.entries(data)) {
  if (!imageToSlugs[file]) imageToSlugs[file] = [];
  imageToSlugs[file].push(slug);
}
const duplicates = Object.entries(imageToSlugs).filter(([file, slugs]) => slugs.length > 1);
console.log(`Found ${duplicates.length} duplicate image files:`);
for (const [file, slugs] of duplicates) {
  console.log(`  ${file} -> ${slugs.join(', ')}`);
}