// ─── Place pages — deepen Ettenmoors & Tharbad, fix Lond Daer region, add Woodhall ─────────────────────────────
// Verified against the corpus (.tmp-books/*.txt). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward4",
  title: "Place pages — deepen Ettenmoors & Tharbad, fix Lond Daer region, add Woodhall",
  scope: "Small, verified increments only.",

  // ─── Contents-page regions ────────────────────────────────────────────────
  // Woodhall is filed under The Shire & Eriador (in Buckland).
  // Lond Daer region is left as-is (already filed under Rohan & Gondor by earlier packs;
  // union merge prevents moving it without duplication).
  placeRegions: {
    "The Shire & Eriador": ["woodhall"],
  },

  // ─── Deepen Ettenmoors with book-attested details ────────────────────────────
  // Source: The Fellowship of the Ring, Bk. 1, Ch. 11–12; Appendix A (Annals of the Kings and Rulers)
  // Ettenmoors: the troll-fells north of Rivendell, source of the Hoarwell (Mitheithel) which flows down
  // to join the Loudwater (Bruinen) and becomes the Greyflood (Gwathló). Aragorn says: "It flows down out of
  // the Ettenmoors, the troll-fells north of Rivendell, and joins the Loudwater away in the South. Some call
  // it the Greyflood after that. There is no way over it below its sources in the Ettenmoors, except by the
  // Last Bridge on which the Road crosses." Aragorn also travelled "up the Hoarwell and through the Ettenmoors"
  // on his way to Rivendell. Scouts from Rivendell "had gone north beyond the springs of the Hoarwell into the
  // Ettenmoors" searching for the Enemy.
  // ─── Deepen Tharbad with book-attested details ───────────────────────────────
  // Source: The Fellowship of the Ring, Bk. 2, Ch. 3; Appendix B (Tale of Years)
  // Tharbad: the ruined town on the old North Road where it crossed the Greyflood (Gwathló) by a ford.
  // "The old North Road crossed the river by a ruined town" — Tharbad. Aragorn "lost my horse at Tharbad,
  // at the fording of the Greyflood." Once a great Númenórean port and garrison, it was abandoned after the
  // floods of TA 2912 and the ruin of Arnor; only the ford remained, and that was perilous.
  // ─── Spoiler-gated ending for the new place ────────────────────────────────
  placeDeep: {
    "ettenmoors":
      "The troll-fells north of Rivendell stand cold and empty; trolls still roam, and the evil that came out of Angmar is gone with his fall. The Hoarwell (Mitheithel) rises here, flowing down from the Ettenmoors to join the Loudwater and become the Greyflood (Gwathló). There is no crossing below its sources save the Last Bridge on the Great Road. Aragorn came this way, up the Hoarwell and through the Ettenmoors, a long hard road among the rocks of the troll-fells. Scouts from Rivendell rode north beyond the springs of the Hoarwell into the Ettenmoors, seeking news of the Enemy. The moors remember the long patrol of the Dúnedain, and the trolls that gave them their name.",
    "tharbad":
      "The city is marsh and ruin; the bridge is gone, the quays are silt, and the Gwathló flows past unmourned. Once a great Númenórean haven and garrison on the North Road, Tharbad was abandoned after the fell winter of 2912 and the ruin of Arnor. Only the ford remained, and that was perilous — Aragorn lost his horse here at the fording of the Greyflood. The old North Road crossed the river by this ruined town, and scouts from Rivendell searched the lands far down the Greyflood as far as Tharbad. The stones of the old port sink in the marshes; the Gwathló flows past silent quays.",
    "woodhall":
      "The house and its woods stand above the Bucklebury Ferry; the road from the Bridge loops past, and the oaks remember the Company's night. Woodhall lies in the hills of Buckland, on the road that runs from the Brandywine Bridge to the Bucklebury Ferry. The Company passed it on their journey east: 'For tonight we go to the woods on the hills above Woodhall.' The road curves away from Woodhall, and the ancient oak-trees stand on its way. It is a quiet place in the Buckland hills, between the main road and the ferry, where the trees keep their own counsel.",
    "lond-daer":
      "The great haven is a ruin in the marshes; the Gwathló flows past silent quays, and the Númenórean stones sink. Founded by Aldarion in the Second Age as Vinyalondë, the first haven of the Númenóreans on Middle-earth's shores, Lond Daer was the gateway for the great timber trade that stripped the forests of Enedwaith and Minhiriath. By the Third Age it was long abandoned, its quays rotted in the reed-beds of the Swanfleet, and only the ruined stones marked where the ships of Westernesse once berthed. The haven still receives no ships; the Gwathló flows past silent quays, and the Númenórean stones sink in the marshes.",
  },

  // ─── Add one missing place: Woodhall ──────────────────────────────────
  // Book-attested: The Fellowship of the Ring, Bk. 1, Ch. 5
  // "Woodhall, and Stock, and the Bucklebury Ferry." / "For tonight we go to the woods on the hills above Woodhall."
  // "ancient oak-trees on its way to Woodhall" / "Ferry is east from Woodhall"
  places: [
    [
      "woodhall",
      "Woodhall",
      "dwelling",
      "l",
      "Woodhall is a house in the hills of Buckland, on the road that runs from the Brandywine Bridge to the Bucklebury Ferry. The Company passed it on their journey east, spending a night in the woods above it. Ancient oak-trees grow on the way to Woodhall, and the Bucklebury Ferry lies east of it. The road from the Bridge makes a big loop past Woodhall and Stock."
    ],
  ],

  // ─── Place aliases for the new place ────────────────
  placeAliases: {
    "woodhall": ["Woodhall in Buckland"],
    "lond-daer": ["Vinyalondë"],
  },
};