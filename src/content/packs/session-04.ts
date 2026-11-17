// ─── Night-shift pack 04 ───────────────────────────────────────
// Places of the Misty Mountains, Rhovanion & Wilderland
// New places of the Third Age's great mountains, the Anduin vales, and the wild lands east of the Misty Mountains.
//
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
import type { Pack } from "./types.js";

export const pack: Pack = {
  id: "session-04",
  title: "Places of the Misty Mountains, Rhovanion & Wilderland",
  scope: "All places of the Misty Mountains, the Anduin vales, Mirkwood, and the wild lands of Rhovanion.",
  places: [
    ["beorn-house", "Beorn's House", "dwelling", "l", "The wooden hall of Beorn the skin-changer, between the Misty Mountains and Mirkwood, where he kept bees and cattle and hosted the Company of Thorin."],
    ["caradhras", "Caradhras (Redhorn)", "mountain", "l,s", "The cruel Redhorn, highest of the Mountains of Moria, whose pass the Fellowship attempted and whose snow defeated them. Called Barazinbar by the Dwarves."],
    ["caras-galadhon", "Caras Galadhon", "city", "l", "The city of the Galadhrim in Lothlórien, built in the trees of the Naith, where Galadriel and Celeborn held court."],
    ["celebdil", "Celebdil (Silvertine)", "mountain", "l", "The peak of Silvertine above Moria, where Durin's Tower stood and Gandalf fought the Balrog on the Endless Stair."],
    ["cerin-amroth", "Cerin Amroth", "hill", "l", "The hill in Lothlórien where the two trees stood, and where Aragorn and Arwen plighted their troth. A green mound with elanor and niphredil."],
    ["derndingle", "Derndingle", "valley", "l", "The valley in Fangorn where the Entmoot was held, a natural bowl among the trees where the Ents gathered."],
    ["dimrill-dale", "Dimrill Dale (Azanulbizar)", "valley", "l,s", "The valley east of Moria, called Azanulbizar by Dwarves, where the Battle of Azanulbizar was fought and Durin's Stone stands."],
    ["durin-tower", "Durin's Tower", "tower", "l", "The ancient tower on the summit of Celebdil, where the Endless Stair ended and Gandalf cast down the Balrog."],
    ["east-bight", "East Bight", "clearing", "l", "The great indentation in the eastern edge of Mirkwood, where the forest was felled by the Northmen, leaving a bight in the trees."],
    ["fanuidhol", "Fanuidhol (Cloudyhead)", "mountain", "l", "One of the Mountains of Moria, beside Caradhras and Celebdil, called Bundushathûr by the Dwarves."],
    ["framsburg", "Framsburg", "settlement", "s", "The settlement of Fram son of Frumgar on the Anduin, where the Éothéod dwelt before the Ride of Eorl, near the Grey Mountains."],
    ["gladden-fields", "Gladden Fields", "marsh", "l,s", "The marshes of the Gladden River where the One Ring was lost by Isildur, and where Déagol found it centuries later."],
    ["goblin-town", "Goblin-town", "city", "l", "The goblin-city under the High Pass in the Misty Mountains, where the Great Goblin ruled until Gandalf slew him."],
    ["high-pass", "High Pass", "pass", "l", "The pass over the Misty Mountains used by the Company of Thorin, where they were captured by goblins."],
    ["mirrormere", "Mirrormere (Kheled-zâram)", "lake", "s", "The sacred lake beneath Celebdil in Dimrill Dale, where Durin saw the crown of stars, and the Dwarves' holiest site."],
    ["mountains-of-mirkwood", "Mountains of Mirkwood", "mountains", "l", "The mountains rising in the centre of Mirkwood, where the forest is darkest and the spiders are thickest."],
    ["redhorn-gate", "Redhorn Gate", "pass", "l", "The high pass under the far side of Caradhras, by which the road crosses the Misty Mountains; beyond it the Dimrill Stair drops down into Dimrill Dale, where the Mirrormere lies and the River Silverlode rises. The Stoors came over it into Eriador in the Second Age, and in the Third Age the people of Rivendell used it to come and go across the mountains by way of Wilderland and the Gladden Fields."],
    ["rhosgobel", "Rhosgobel", "dwelling", "l", "The home of Radagast the Brown on the western edge of Mirkwood, where he tended birds and beasts."],
    ["the-carrock", "The Carrock", "rock", "l", "The great rock in the Anduin, shaped by Beorn as a seat and a lookout, where he climbed to watch the Moon."],
    ["wellinghall", "Wellinghall", "dwelling", "l", "The house of the Ent Quickbeam in Fangorn, near a spring where he drank and sang to the trees."],
    ["withered-heath", "Withered Heath", "valley", "s", "The valley in the Grey Mountains where the cold-drakes bred, and from which Smaug issued to destroy Erebor."],
  ],
  placeRegions: {
    "The Misty Mountains & the North": [
      "misty-mountains", "moria-gate", "khazad-dum", "fangorn", "isengard",
      "lothlorien", "mirkwood", "dol-guldur", "mount-gundabad", "grey-mountains",
      "forodwaith", "erebor", "dale", "esgaroth", "iron-hills",
      "beorn-house", "caradhras", "caras-galadhon", "celebdil", "cerin-amroth",
      "derndingle", "dimrill-dale", "durin-tower", "east-bight",
      "fanuidhol", "framsburg", "gladden-fields", "goblin-town", "high-pass",
      "mirrormere", "mountains-of-mirkwood", "redhorn-gate", "rhosgobel", "the-carrock",
      "wellinghall", "withered-heath"
    ]
  },
  placeDeep: {
    "beorn-house": "Beorn's line endured as the Beornings, guarding the pass and the ford; the hall still stands, and the bees still hum.",
    "caradhras": "The Redhorn still defeats travellers; the pass is buried in snow, and the Dwarves' road is lost.",
    "caras-galadhon": "When Galadriel sailed, the city faded; the trees stand empty, the lanterns unlit, and the Naith is silent.",
    "celebdil": "The peak still towers; the Endless Stair is broken, Durin's Tower is ruin, and the Balrog's shadow is gone.",
    "cerin-amroth": "The two trees are gone; the hill is green, the elanor and niphredil bloom, but Arwen's vow is memory.",
    "derndingle": "The Entmoot is over; the valley is quiet, the Huorns sleep, and Treebeard's voice is still.",
    "dimrill-dale": "The Battle of Azanulbizar is ancient; Durin's Stone stands, the Mirrormere reflects the stars, and the Dwarves remember.",
    "durin-tower": "The tower is fallen; the Endless Stair is shattered, and the wind howls through the stones of the summit.",
    "east-bight": "The bight is healing; the forest edges creep back, the Northmen are gone, and the trees reclaim their ground.",
    "fanuidhol": "Cloudyhead stands beside the Redhorn; the Dwarves' name is memory, and the snow never leaves its peak.",
    "framsburg": "The Éothéod rode away; the settlement is ruin, the Anduin flows past, and the Grey Mountains watch.",
    "gladden-fields": "The Ring was lost and found here; the marshes are unchanged, the reeds whisper, and the water flows on.",
    "goblin-town": "The Great Goblin is dead; the goblins scattered, the caves are empty, and the High Pass is safer.",
    "high-pass": "The pass is open; the goblins are broken, the Dwarves trade again, and the eagles watch from above.",
    "mirrormere": "The lake is sacred still; Durin's crown of stars reflects in the dark water, and the Dwarves bow their heads.",
    "mountains-of-mirkwood": "The mountains stand in the dark forest; the spiders cluster on their slopes, and the Elves avoid them.",
    "redhorn-gate": "The Fellowship tried to climb it in the winter of 3019 and were beaten back by Caradhras below the top, so they took the dark and secret way to Moria instead. Celebrían, Elrond's wife, was waylaid in the pass in 2509 and took a poisoned wound there, and she sailed over Sea in the year following. When the Ring had gone, Galadriel and Celeborn went east by the Redhorn Gate and down the Dimrill Stair to the Silverlode and away over the sea, and the mountains kept the pass again.",
    "rhosgobel": "Radagast is gone; the birds fly free, the beasts roam, and the house is empty on the forest's edge.",
    "the-carrock": "Beorn's seat endures; the rock stands in the river, the steps are worn, and the Moon still shines on it.",
    "wellinghall": "Quickbeam's spring flows; the Ents' country endures, and the trees still drink the sweet water.",
    "withered-heath": "The cold-drakes are dead; the heath is cold, the dragons' bones are dust, and Smaug's shadow is gone."
  },
  placeAliases: {
    "beorn-house": ["Beorn's Hall"],
    "caradhras": ["Redhorn", "Barazinbar"],
    "caras-galadhon": ["Caras Galadhon", "City of the Trees"],
    "celebdil": ["Silvertine", "Zirakzigil"],
    "cerin-amroth": [],
    "derndingle": [],
    "dimrill-dale": ["Azanulbizar", "Dimrill Dale"],
    "durin-tower": ["Durin's Tower", "Tower of Durin"],
    "east-bight": [],
    "fanuidhol": ["Cloudyhead", "Bundushathûr"],
    "framsburg": [],
    "gladden-fields": [],
    "goblin-town": [],
    "high-pass": [],
    "mirrormere": ["Kheled-zâram", "Mirrormere"],
    "mountains-of-mirkwood": [],
    "redhorn-gate": ["Redhorn Pass"],
    "rhosgobel": [],
    "the-carrock": ["Carrock"],
    "wellinghall": [],
    "withered-heath": [],
  },
};