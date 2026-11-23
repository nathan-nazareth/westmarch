import { resolveFight, powerScore } from './src/domain/combat.ts';
import { ROSTER } from './src/content/roster.ts';
import { SPECIES } from './src/domain/species.ts';

function getStats(name) {
  const r = ROSTER.find(r => r[0] === name);
  if (!r) return null;
  const species = r[2];
  const sp = SPECIES[species] || {maxAge: 4000, vigor: 'M'};
  return {
    name: r[0],
    strength: r[4],
    mental: r[5],
    weapon: r[6],
    agility: r[7],
    experience: r[8],
    age: r[9],
    maxAge: r[11]?.[0] || sp.maxAge,
    vigor: r[11]?.[1] || sp.vigor,
  };
}

// Key pairings that have book outcomes
const keyPairings = [
  ["eowyn", "witch-king-of-angmar"],  // book: override (eowyn wins), but arena picks Witch-king
  ["fingolfin", "morgoth-diminished"],  // book: winner=morgoth-diminished
  ["luthien", "sauron"],  // book: override (luthien wins)
  ["luthien", "morgoth-diminished"],  // book: override (luthien wins)
  ["feanor", "gothmog"],  // book: override (gothmog wins)
  ["glorfindel", "durins-bane"],  // book: override (durins-bane wins)
  ["bilbo-baggins", "gollum"],  // book: override (bilbo wins)
  ["tom-bombadil", "barrow-wight"],  // book: winner=tom-bombadil
  ["grima", "saruman"],  // book: override (grima wins)
  ["gorbag", "shagrat"],  // book: winner=shagrat
  ["celegorm", "dior-eluchil"],  // book: winner=dior-eluchil
  ["morgoth-diminished", "ungoliant-hungry"],  // book: override (morgoth wins)
  ["celebrimbor", "sauron"],  // book: winner=sauron
  ["beren", "carcharoth"],  // book: override (carcharoth wins)
  ["frodo-baggins", "shelob"],  // book: winner=shelob
  ["frodo-baggins", "gollum"],  // book: winner=frodo-baggins
  ["eomer", "ugluk"],  // book: winner=eomer
  ["grishnakh", "legolas"],  // book: winner=legolas
  ["mountain-troll-of-gorgoroth", "peregrin-took"],  // book: winner=mountain-troll
  ["deagol", "gollum"],  // book: winner=gollum
  ["bilbo-baggins", "gollum"],  // book: override (bilbo wins)
  ["gimli", "legolas"],  // book: override (gimli wins)
  ["tulkas", "melkor-prime"],  // book: override (tulkas wins)
  ["eonwe", "sauron"],  // book: winner=eonwe
  ["morgoth-diminished", "thorondor"],  // book: winner=morgoth-diminished
  ["tuor", "maeglin"],  // book: winner=tuor
  ["turin", "brandir"],  // book: winner=turin
  ["hurin", "mim"],  // book: winner=hurin
  ["melkor-prime", "finwe"],  // book: winner=melkor-prime
  ["maglor", "uldor-the-accursed"],  // book: winner=maglor
  ["eol", "aredhel"],  // book: winner=eol
  ["gandalf", "great-goblin"],  // book: winner=gandalf
  ["gandalf", "durins-bane"],  // book: winner=gandalf
  ["gandalf-the-grey", "durins-bane"],  // book: winner=gandalf-the-grey
  ["ecthelion", "gothmog"],  // book: winner=gothmog
  ["fingon", "gothmog"],  // book: winner=gothmog
  ["azog", "nain"],  // book: winner=azog
  ["azog", "dain-ironfoot"],  // book: winner=dain-ironfoot
  ["beorn", "bolg"],  // book: winner=beorn
  ["bard-the-bowman", "smaug"],  // book: override (bard wins)
  ["samwise-gamgee", "shelob"],  // book: override (samwise wins)
];

console.log("Analysis of book outcomes vs arena power order:");
console.log("=".repeat(70));

let needsFix = 0;
for (const [aName, bName] of keyPairings) {
  const a = getStats(aName);
  const b = getStats(bName);
  if (!a || !b) {
    console.log(`${aName} vs ${bName}: NOT IN ROSTER`);
    continue;
  }
  const aPower = powerScore(a);
  const bPower = powerScore(b);
  const arenaWinner = aPower > bPower ? aName : bPower > aPower ? bName : "tie";
  const bookOutcome = CO.BOOK_OUTCOMES[`${aName.toLowerCase()}|${bName.toLowerCase()}`];
  const bookWinner = bookOutcome ? bookOutcome.winner : "unknown";
  const kind = bookOutcome ? bookOutcome.kind : "none";
  
  const orderAgrees = arenaWinner === bookWinner;
  const contradicts = !orderAgrees && kind !== "override";
  
  let status = "";
  if (kind === "override" && !orderAgrees) {
    status = "✓ override - arena disagrees with book (expected)";
  } else if (kind === "winner" && orderAgrees) {
    status = "✓ winner - arena agrees with book";
  } else if (kind === "winner" && !orderAgrees) {
    status = "✗ BOOK says " + bookWinner + " but arena says " + arenaWinner + " - NEEDS override + note!";
    needsFix++;
  } else {
    status = "? " + kind;
  }
  
  console.log(`${aName} (⚡${aPower}) vs ${bName} (⚡${bPower}): book=${bookWinner}(${kind}), arena=${arenaWinner} ${status}`);
}
console.log("\nTotal needing fix: " + needsFix);
