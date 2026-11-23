import { resolveFight, powerScore } from "./src/domain/combat.js";
import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, slugify } from "./src/domain/species.ts";

const bySlug = new Map(ROSTER.map(r => [slugify(r[0]), r]));

function fight(a: string, b: string) {
  const A = bySlug.get(a)!, B = bySlug.get(b)!;
  const pa = powerScore({
    slug: A[0], name: A[1], strength: A[4], mental: A[5], weapon: A[6], agility: A[7],
    experience: A[8], age: A[9], maxAge: A[11]?.[0] ?? 100, vigor: A[11]?.[1] ?? "M"
  });
  const pb = powerScore({
    slug: B[0], name: B[1], strength: B[4], mental: B[5], weapon: B[6], agility: B[7],
    experience: B[8], age: B[9], maxAge: B[11]?.[0] ?? 100, vigor: B[11]?.[1] ?? "M"
  });
  return { a: pa, b: pb, winner: pa > pb ? a : b };
}

console.log("durins-bane vs durin-the-deathless:", fight("durins-bane", "durin-the-deathless"));
console.log("elendil vs sauron:", fight("elendil", "sauron"));
console.log("gil-galad vs sauron:", fight("gil-galad", "sauron"));
console.log("isildur vs sauron:", fight("isildur", "sauron"));
console.log("frodo-baggins vs shelob:", fight("frodo-baggins", "shelob"));
console.log("samwise-gamgee vs shelob:", fight("samwise-gamgee", "shelob"));
console.log("azog vs thror:", fight("azog", "thror"));
console.log("azog vs nain:", fight("azog", "nain"));
console.log("azog vs dain-ironfoot:", fight("azog", "dain-ironfoot"));
console.log("beren vs carcharoth:", fight("beren", "carcharoth"));
console.log("glaurung vs azaghal:", fight("glaurung", "azaghal"));
console.log("ancalagon vs earendil:", fight("ancalagon", "earendil"));
console.log("gorbag vs shagrat:", fight("gorbag", "shagrat"));
console.log("eomer vs ugluk:", fight("eomer", "ugluk"));
console.log("grishnakh vs legolas:", fight("grishnakh", "legolas"));
console.log("morgoth-diminished vs thorondor:", fight("morgoth-diminished", "thorondor"));
console.log("earnur vs witch-king-of-angmar:", fight("earnur", "witch-king-of-angmar"));
console.log("tuor vs maeglin:", fight("tuor", "maeglin"));
console.log("turin vs brandir:", fight("turin", "brandir"));
console.log("beleg vs turin:", fight("beleg", "turin"));
console.log("hurin vs mim:", fight("hurin", "mim"));
console.log("melkor-prime vs finwe:", fight("melkor-prime", "finwe"));
console.log("maglor vs uldor-the-accursed:", fight("maglor", "uldor-the-accursed"));
console.log("eol vs aredhel:", fight("eol", "aredhel"));
console.log("brand vs dain-ironfoot:", fight("brand", "dain-ironfoot"));
console.log("eowyn vs fell-beast:", fight("eowyn", "fell-beast"));
console.log("watcher-in-the-water vs oin:", fight("watcher-in-the-water", "oin"));
console.log("gandalf vs great-goblin:", fight("gandalf", "great-goblin"));
console.log("celegorm vs dior-eluchil:", fight("celegorm", "dior-eluchil"));
console.log("eonwe vs sauron:", fight("eonwe", "sauron"));
console.log("morgoth-diminished vs ungoliant-hungry:", fight("morgoth-diminished", "ungoliant-hungry"));
console.log("celebrimbor vs sauron:", fight("celebrimbor", "sauron"));
console.log("old-man-willow vs tom-bombadil:", fight("old-man-willow", "tom-bombadil"));
console.log("glorfindel vs witch-king-of-angmar:", fight("glorfindel", "witch-king-of-angmar"));
console.log("barrow-wight vs tom-bombadil:", fight("barrow-wight", "tom-bombadil"));
console.log("gimli vs legolas:", fight("gimli", "legolas"));
console.log("bilbo-baggins vs gollum:", fight("bilbo-baggins", "gollum"));
console.log("frodo-baggins vs gollum:", fight("frodo-baggins", "gollum"));
console.log("deagol vs gollum:", fight("deagol", "gollum"));
console.log("theoden vs witch-king-of-angmar:", fight("theoden", "witch-king-of-angmar"));
console.log("fingon vs gothmog:", fight("fingon", "gothmog"));
console.log("ecthelion vs gothmog:", fight("ecthelion", "gothmog"));
console.log("feanor vs gothmog:", fight("feanor", "gothmog"));
console.log("glorfindel vs durins-bane:", fight("glorfindel", "durins-bane"));
console.log("finrod-felagund vs sauron:", fight("finrod-felagund", "sauron"));
console.log("huan vs sauron:", fight("huan", "sauron"));
console.log("luthien vs sauron:", fight("luthien", "sauron"));
console.log("luthien vs morgoth-diminished:", fight("luthien", "morgoth-diminished"));
console.log("draugluin vs huan:", fight("draugluin", "huan"));
console.log("carcharoth vs huan:", fight("carcharoth", "huan"));
console.log("beren vs curufin:", fight("beren", "curufin"));
console.log("beorn vs bolg:", fight("beorn", "bolg"));
console.log("bard-the-bowman vs smaug:", fight("bard-the-bowman", "smaug"));
console.log("samwise-gamgee vs shelob:", fight("samwise-gamgee", "shelob"));
console.log("mountain-troll-of-gorgoroth vs peregrin-took:", fight("mountain-troll-of-gorgoroth", "peregrin-took"));
console.log("grima vs saruman:", fight("grima", "saruman"));
console.log("tulkas vs melkor-prime:", fight("tulkas", "melkor-prime"));
console.log("gandalf vs saruman:", fight("gandalf", "saruman"));
console.log("smaug vs girion:", fight("smaug", "girion"));