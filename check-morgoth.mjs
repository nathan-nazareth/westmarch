import fs from 'fs';

const normalize = (s) =>
  String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

function portraitKeys(char) {
  const { slug, name } = char;
  const aliasList = char.aliasesNorm ?? char.aliases_norm ?? "";
  const keys = new Set([clean(slug), clean(normalize(name))]);
  for (const a of String(aliasList).split(",")) {
    const t = clean(normalize(a.trim()));
    if (t) keys.add(t);
  }
  return keys;
}

function matchPortraitFile(files, keys) {
  for (const f of files) {
    if (!/\.(png|jpe?g|webp|gif|svg)$/i.test(f)) continue;
    const stem = clean(normalize(f.replace(/\.[^.]+$/, "")));
    if (keys.has(stem)) return f;
  }
  return null;
}

const files = fs.readdirSync('./images').filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f));

// Morgoth (Diminished) from DB
const morgothDim = { slug: "morgoth-diminished", name: "Morgoth (Diminished)", aliases_norm: "morgoth,bauglir,the enemy,melkor diminished,dark enemy of the world,first dark lord diminished,morgoth bauglir diminished,morgoth late" };
const keys = portraitKeys(morgothDim);
console.log(`Morgoth (Diminished) keys: [${Array.from(keys).join(", ")}]`);
const match = matchPortraitFile(files, keys);
console.log(`Match: ${match}`);

// Melkor (Prime) from DB
const melkorPrime = { slug: "melkor-prime", name: "Melkor (Prime)", aliases_norm: "melkor,morgoth prime,prime,bauglir,the enemy,melkor prime,first dark lord,bauglir prime,mightiest vala" };
const keys2 = portraitKeys(melkorPrime);
console.log(`\nMelkor (Prime) keys: [${Array.from(keys2).join(", ")}]`);
const match2 = matchPortraitFile(files, keys2);
console.log(`Match: ${match2}`);
