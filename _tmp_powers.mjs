import { Database } from "bun:sqlite";
const db = new Database("./db/duels.db", { readonly: true });
const slugs = [
  "glorfindel", "witch-king-of-angmar", "gandalf", "durins-bane", "eowyn", "tulkas", "melkor-prime",
  "morgoth-diminished", "ungoliant-hungry", "ungoliant-unlight", "eonwe", "sauron", "feanor", "gothmog",
  "fingolfin", "beorn", "bolg", "bard-the-bowman", "smaug", "tom-bombadil", "barrow-wight", "gimli",
  "legolas", "gollum", "deagol", "frodo-baggins", "shelob", "samwise-gamgee", "beren", "curufin",
  "finrod-felagund", "isildur", "elendil", "gil-galad", "draugluin", "huan", "carcharoth", "turin",
  "glaurung", "azaghal", "ancalagon", "earendil", "azog", "nain", "dain-ironfoot", "theoden", "grima",
  "saruman", "peregrin-took", "mountain-troll-of-gorgoroth", "celegorm", "dior-eluchil", "celebrimbor",
  "meriadoc-brandybuck", "thorondor", "tuor", "maeglin", "eomer", "ugluk", "grishnakh", "gorbag",
  "shagrat",
];
for (const s of slugs) {
  const r = db.prepare("SELECT slug,name,species,power,vigor,age,max_age FROM characters WHERE slug=?").get(s);
  if (!r) { console.log(s, "| MISSING"); continue; }
  console.log(
    s, "|", r.name, "|", r.species, "| power", r.power, "| vig", r.vigor, "| age", r.age, "| max", r.max_age,
  );
}
