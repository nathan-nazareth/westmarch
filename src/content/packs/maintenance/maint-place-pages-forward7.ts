import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward7",
  title: "Place pages forward 7",
  scope: "Small increments only.",
  places: [
    ["esgalduin-gorge", "Esgalduin Gorge", "valley", "l",
     "The gorge of Esgalduin where the river of the same name winds through the woods between Dorthonion and the Aros."],
  ],
  placeAliases: {
    "esgalduin-gorge": ["Gorge of Esgalduin", "Esgalduin gorge"],
  },
  placeDeep: {
    fanuidhol:
      "Fanuidhol (Cloudyhead, Bundushathûr) stands beside the Redhorn peak of the Mountains of Moria; the Dwarves' name is memory, and the snow never leaves its peak. " +
      "It is the middle of the three white peaks above Celebdil and Caradhras that the travellers saw in The Fellowship of the Ring, and its girth and dark stone mark it distinct from its sisters.",

    orthanc:
      "Orthanc, the tower of Saruman at Isengard, stands unbroken in the ring of walls at the south end of the Misty Mountains; the Palantír recovered from its peak shows the distant lands, and the Ents' siege left it garden-grown, the crebain gone, and the creaking of its stone no longer echoing with the drum-beats of orc-fire.",
  },
};
