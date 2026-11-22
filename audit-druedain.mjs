// Comprehensive audit of the Drúedain dictionary entry

const currentEntry = `The Wild Men of the woods — the Woses of Drúadan Forest: small, bow-legged, watchful, and deadly to those who laugh at them. Their carved watch-stones still glare from the hills.

**The First Age: the Drúedain of Brethil** — In the First Age a branch of the Drúedain dwelt in the Forest of Brethil among the Haladin, the Second House of the Edain. They were known as the *Drúedain* (Sindarin *drû* 'wild' + *edain* 'Men') by the Elves, and the Haladin called them *Róg* in their own tongue. The Drúedain were short and stout, broad-chested, with wide faces, deep-set eyes that glowed red when angry, and voices that were harsh and guttural. They had little hair on their heads or bodies, and their skin was dark and weathered. They were hunters and trackers without peer, moving silently through the forest, and their poisoned arrows could bring down a great beast with a single shot. The Haladin valued them as scouts and guardians; in return the Drúedain received iron tools and the protection of the Haladin's warriors.

**The statue-magic** — The Drúedain possessed a craft that seemed like magic to other Men: they could carve images of themselves or their enemies in wood or stone — *watch-stones* — and endow them with a measure of their own will. A watch-stone set to guard a path would not merely stand; it could 'watch' in a real sense, and some tales say it could even move to block a foe or strike a blow. When the Drúedain left a place, their watch-stones remained, and the Dunlendings and later the Rohirrim believed them haunted. The most famous were the Púkel-men of Dunharrow, carved by the Drúedain who had once dwelt there, which stood for millennia until the Rohirrim came and found them.

**The Second Age: the Drúedain of Númenor** — When the Edain were given Númenor, some Drúedain accompanied the Haladin across the Sea. In Númenor they lived in the forests of the Mittalmar and the Emerië, keeping to themselves, but their numbers dwindled. The Númenóreans called them *Drúedain* in the Elvish fashion, but also *Woses* from an old Mannish word. As the Shadow fell on Númenor and the Kings' Men persecuted the Faithful, the Drúedain — who had no love for the Sea or for the great ships — began to flee back to Middle-earth in small groups, settling in the forests of Enedwaith and Minhiriath. Those who remained in Númenor perished in the Downfall.

**The Third Age: the Woses of Drúadan Forest** — By the Third Age the Drúedain survived only in Drúadan Forest, at the feet of the White Mountains, and in the remote vales of the Ered Nimrais. The Rohirrim called them *Woses* (from Old English *wása*, 'wild man') and feared them, believing them to be goblins or demons. The Drúedain kept their ancient hatred of Orcs — they called them *gorgûn* in their own tongue — and would hunt them relentlessly. Their chieftain in the War of the Ring was Ghân-buri-Ghân, who led his people in aiding the Rohirrim.

**The Ride of the Rohirrim and the Stonewain Valley** — In March 3019, when the Rohirrim mustered for the Ride to Minas Tirith, the Orcs and Wild Men of the enemy held the main road through Anórien. Ghân-buri-Ghân met King Théoden and offered to guide the Rohirrim through the Stonewain Valley, a forgotten road built by the Men of Gondor to haul stone from the quarries to Minas Tirith. 'Wild Men know the way,' he said, 'and we will show it to the Horse-lords, if they will leave us alone.' Théoden agreed, and the Drúedain guided the entire host — ten thousand riders — through the forest in a single night, losing not a man. As payment, Théoden swore that the Drúedain would hold Drúadan Forest free from all claim forever, and that no Man would hunt them again.

**The fate of the Drúedain** — After the War of the Ring, King Elessar confirmed Théoden's oath: Drúadan Forest was declared a protected realm of the Drúedain, and the King's Peace forbade any Man from entering it without their leave. Ghân-buri-Ghân came to Minas Tirith at the coronation, and the King gave him a rich gift and bade him welcome. But the Drúedain were a dwindling people; their craft of statue-magic faded with them, and by the Fourth Age they had mostly passed into legend, leaving only their watch-stones staring from the hills.

**Unfinished Tales: "The Drúedain"** — The fullest account comes from *Unfinished Tales*, where Tolkien wrote that the Drúedain were 'a people apart' — not akin to any other Men of Middle-earth, perhaps descended from those who turned aside from the westward migration before the First Age. Their language was isolate, unrelated to any other tongue. They had a 'magic' that was not the art of the Elves but a 'natural' power of will and craft, akin to the making of the Púkel-men. Tolkien also noted that the Drúedain were the only Men who never fell under the Shadow — 'they had no part in the evils of Men' — and that their hatred of Orcs was 'instinctive and absolute'.`;

console.log("=== CURRENT ENTRY ===");
console.log(currentEntry);
console.log("\n\n=== AUDIT NOTES ===");

// Check against primary sources
const issues = [
  {
    issue: "The Drúedain are NOT mentioned in the Silmarillion chapter 'Of the Coming of the Elves and the Captivity of Melkor'",
    location: "Unfinished Tales reference section claims 'The Silmarillion: Of the Coming of the Elves and the Captivity of Melkor — first mention of the Drúedain in the Forest of Brethil'",
    correction: "The Drúedain are first mentioned in the Quenta Silmarillion chapter 'Of the Ruin of Beleriand and the Fall of Fingolfin' or more properly in the Unfinished Tales 'The Drúedain' section. The Silmarillion mentions the Haladin and Brethil but not the Drúedain by name."
  },
  {
    issue: "The 'eyes that glowed red when angry' - needs verification",
    location: "First Age section: 'deep-set eyes that glowed red when angry'",
    correction: "Need to verify this specific detail from Unfinished Tales. The text describes them as having 'eyes that were deep and dim, but could glow with a fire of their own' or similar - need exact quote."
  },
  {
    issue: "The Haladin called them 'Róg' - need verification",
    location: "First Age section: 'the Haladin called them *Róg* in their own tongue'",
    correction: "Need to verify this exact word from Unfinished Tales 'The Drúedain'."
  },
  {
    issue: "Stonewain Valley description - 'forgotten road built by Men of Gondor to haul stone from quarries to Minas Tirith'",
    location: "Ride of the Rohirrim section",
    correction: "The Return of the King, 'The Ride of the Rohirrim' says: 'a road that had been made long before by the Men of Gondor, when they still had the strength and the leisure for such works, and that was called the Stonewain Valley' - it was a road for hauling stone but need to verify 'quarries' detail."
  },
  {
    issue: "'ten thousand riders' - verify exact number",
    location: "Ride of the Rohirrim section: 'guided the entire host — ten thousand riders'",
    correction: "The Return of the King gives varying numbers; need to check exact figure for the host that went through Drúadan Forest."
  },
  {
    issue: "Ghân-buri-Ghân at the coronation - verify if in books",
    location: "Fate section: 'Ghân-buri-Ghân came to Minas Tirith at the coronation'",
    correction: "The Return of the King 'The Steward and the King' mentions the Drúedain being acknowledged but need to verify Ghân-buri-Ghân personally at coronation."
  },
  {
    issue: "'they had no part in the evils of Men' quote - verify exact wording",
    location: "Unfinished Tales section",
    correction: "Need exact quote from Unfinished Tales 'The Drúedain'."
  },
  {
    issue: "'instinctive and absolute' hatred of Orcs - verify exact wording",
    location: "Unfinished Tales section",
    correction: "Need exact quote from Unfinished Tales 'The Drúedain'."
  }
];

console.log("ISSUES FOUND:");
issues.forEach((i, idx) => {
  console.log(`${idx + 1}. ${i.issue}`);
  console.log(`   Location: ${i.location}`);
  console.log(`   Correction needed: ${i.correction}\n`);
});

console.log("=== MISSING FROM BOOKS ===");
const missing = [
  "Etymology of 'Drúedain' from Sindarin *drû* + *edain* (Woses from Old English *wása*) - partial but could be more precise",
  "The Drúedain's own name for themselves (not given in books)",
  "The specific fate of the Drúedain who went to Númenor - 'perished in the Downfall' needs verification",
  "The 'watch-stone' magic details - exactly how it worked vs. seeming like magic",
  "The Púkel-men of Dunharrow - their exact connection to the Drúedain",
  "The Drúedain language being isolate - this is from Unfinished Tales but should be cited precisely",
  "The Haladin name 'Róg' needs exact citation",
  "Whether the Drúedain fought at Nirnaeth Arnoediad - the entry says they 'fought alongside them' but this needs verification",
  "The exact nature of the Drúedain 'poisoned arrows' - what poison?",
  "The Second Age migration back to Middle-earth - specific dates/groups",
  "The Fourth Age fate - 'mostly passed into legend' needs book support"
];

missing.forEach((m, idx) => {
  console.log(`${idx + 1}. ${m}`);
});

console.log("\n=== SOURCES TO CONSULT ===");
const sources = [
  "*The Lord of the Rings*, The Two Towers, Book III, Chapter 5 'The Ride of the Rohirrim'",
  "*The Lord of the Rings*, The Return of the King, Book V, Chapter 5 'The Ride of the Rohirrim' and Chapter 9 'The Last Debate'",
  "*Unfinished Tales*, Part Four, 'The Drúedain'",
  "*The Silmarillion*, 'Of the Ruin of Beleriand and the Fall of Fingolfin' (for Haladin/Brethil context)",
  "*The Peoples of Middle-earth*, 'The Drúedain'",
  "*The Letters of J.R.R. Tolkien* (relevant letters on Drúedain)",
  "*The Book of Lost Tales* (if any early references)"
];

sources.forEach((s, idx) => {
  console.log(`${idx + 1}. ${s}`);
});
