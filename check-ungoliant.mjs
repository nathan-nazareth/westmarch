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

// Ungoliant (Hungry) from DB
const ungoliantHungry = { slug: "ungoliant-hungry", name: "Ungoliant (Hungry)", aliases_norm: "ungoliant,ungoliant hungry,spider of the void,devourer of light,ungoliant amped,spider of the void bloated,two trees spider" };
const keys = portraitKeys(ungoliantHungry);
console.log(`Ungoliant (Hungry) keys: [${Array.from(keys).join(", ")}]`);
const match = matchPortraitFile(files, keys);
console.log(`Match: ${match}`);

// Check Ungoliant (Unlight) 
const ungoliantUnlight = { slug: "ungoliant-unlight", name: "Ungoliant (Unlight)", aliases_norm: "ungoliant the unlight,ungoliant unlight,spider of the void unlight,weaver of shadows,ungoliant shadow,hungry unlight" };
const keys2 = portraitKeys(ungoliantUnlight);
console.log(`\nUngoliant (Unlight) keys: [${Array.from(keys2).join(", ")}]`);
const match2 = matchPortraitFile(files, keys2);
console.log(`Match: ${match2}`);
