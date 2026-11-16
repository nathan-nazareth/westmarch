// Compare gazetteer primary entries with existing Red Book places
import { readFileSync, writeFileSync } from "fs";

const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();

// Gazetteer primary
const primary = JSON.parse(readFileSync("/tmp/primary.json","utf8"));

// Red Book slugs (from bun query)
const existingSlugs = [
  "alqualonde","amon-hen","amon-rudh","anfauglith","angband","bag-end","barad-dur",
  "belegost","beleriand","bree","brethil","bywater","cirith-ungol","dagorlad","dale",
  "dol-amroth","dol-guldur","dor-lomin","doriath","dorthonion","dunharrow","edoras",
  "erebor","fangorn","formenos","forodwaith","gondolin","gondor","harad","havens-of-sirion",
  "helcaraxe","helms-deep","hithlum","hobbiton","isengard","ithilien","khand","esgaroth",
  "lothlorien","meduseld","menegroth","minas-morgul","minas-tirith","mirkwood","mordor",
  "khazad-dum","mount-doom","mount-gundabad","nan-elmoth","nargothrond","nogrod",
  "numenor","osgiliath","rauros","rhun","rivendell","rohan","thangorodrim","anduin",
  "argonath","barrow-downs","black-gate","ered-luin","dead-marshes","grey-havens",
  "grey-mountains","iron-hills","misty-mountains","old-forest","paths-of-the-dead",
  "pelennor","prancing-pony","the-shire","moria-gate","tirion","tol-in-gaurhoth",
  "umbar","valinor","weathertop"
];

const existingNames = {
  "alqualonde":"Alqualondë","amon-hen":"Amon Hen","amon-rudh":"Amon Rûdh",
  "anfauglith":"Anfauglith","angband":"Angband","bag-end":"Bag End",
  "barad-dur":"Barad-dûr","belegost":"Belegost","beleriand":"Beleriand",
  "bree":"Bree","brethil":"Brethil","bywater":"Bywater","cirith-ungol":"Cirith Ungol",
  "dagorlad":"Dagorlad","dale":"Dale","dol-amroth":"Dol Amroth","dol-guldur":"Dol Guldur",
  "dor-lomin":"Dor-lómin","doriath":"Doriath","dorthonion":"Dorthonion",
  "dunharrow":"Dunharrow","edoras":"Edoras","erebor":"Erebor (The Lonely Mountain)",
  "fangorn":"Fangorn Forest","formenos":"Formenos","forodwaith":"Forodwaith",
  "gondolin":"Gondolin","gondor":"Gondor","harad":"Harad","havens-of-sirion":"Havens of Sirion",
  "helcaraxe":"Helcaraxë","helms-deep":"Helm's Deep","hithlum":"Hithlum",
  "hobbiton":"Hobbiton","isengard":"Isengard","ithilien":"Ithilien",
  "khand":"Khand","esgaroth":"Laketown (Esgaroth)","lothlorien":"Lothlórien",
  "meduseld":"Meduseld","menegroth":"Menegroth","minas-morgul":"Minas Morgul",
  "minas-tirith":"Minas Tirith","mirkwood":"Mirkwood","mordor":"Mordor",
  "khazad-dum":"Moria (Khazad-dûm)","mount-doom":"Mount Doom (Orodruin)",
  "mount-gundabad":"Mount Gundabad","nan-elmoth":"Nan Elmoth","nargothrond":"Nargothrond",
  "nogrod":"Nogrod","numenor":"Númenor","osgiliath":"Osgiliath","rauros":"Rauros",
  "rhun":"Rhûn","rivendell":"Rivendell (Imladris)","rohan":"Rohan",
  "thangorodrim":"Thangorodrim","anduin":"The Anduin","argonath":"The Argonath",
  "barrow-downs":"The Barrow-downs","black-gate":"The Black Gate (Morannon)",
  "ered-luin":"The Blue Mountains","dead-marshes":"The Dead Marshes",
  "grey-havens":"The Grey Havens (Mithlond)","grey-mountains":"The Grey Mountains",
  "iron-hills":"The Iron Hills","misty-mountains":"The Misty Mountains",
  "old-forest":"The Old Forest","paths-of-the-dead":"The Paths of the Dead",
  "pelennor":"The Pelennor Fields","prancing-pony":"The Prancing Pony",
  "the-shire":"The Shire","moria-gate":"The West-gate of Moria","tirion":"Tirion",
  "tol-in-gaurhoth":"Tol-in-Gaurhoth","umbar":"Umbar","valinor":"Valinor",
  "weathertop":"Weathertop (Amon Sûl)"
};

const slugify = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

const results = [];
for (const e of primary) {
  const s = slugify(e.name);
  const existing = existingSlugs.includes(s);
  const match = existingSlugs.find(es => norm(e.name) === norm(existingNames[es]));
  results.push({
    gazetteer: e.name,
    section: e.section,
    slug: s,
    inRedBook: existing,
    matchedSlug: match || null,
  });
}

const missing = results.filter(r => !r.inRedBook);
console.log("Total primary:", primary.length);
console.log("Already in Red Book:", results.filter(r=>r.inRedBook).length);
console.log("Missing from Red Book:", missing.length);
console.log("\nMissing entries:");
for (const m of missing) {
  console.log(`  ${m.gazetteer} (${m.section})`);
}