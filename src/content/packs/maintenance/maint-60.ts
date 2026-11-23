// ─── Maintenance pack 60 — Book-attestation fixes (batch 1) ──────────────────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep with word-boundary matching.
// Rule: copy current text in full; only change the books tag and fix unsourced claims.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. RADAGAST — Books tag "l,h,s" over-claims: The Hobbit does not mention Radagast.
//    The Silmarillion (Istari section) and LOTR both mention him. Fix: l,h,s → l,s
//    - "friend of every bird and beast" → "friend of all beasts and birds" (Silmarillion: "Radagast was the friend of all beasts and birds")
//    - "hedgehogs" removed — no book mentions Radagast and hedgehogs.
//    - "Yavanna chose him" removed — the books say the Istari were sent by the Lords of the West; they do not name Yavanna as his patron.
//
// 2. SAURON — "the reason Frodo has to walk to Mordor" is interpretive, not book-attested.
//    The books say Frodo bears the burden of the Ring; they do not frame Sauron as "the reason he walks to Mordor".
//    Fix: tighten to "ring-maker, deceiver, and the Shadow that drove Frodo to Mordor" (supported by "the Shadow that drove them on" in ROTK).
//
// 3. MENELDOR — "the third of the three who carried Gandalf to Mount Doom" is imprecise.
//    The books: Gwaihir, Landroval, and Meneldor flew TO the field bearing Gandalf AFTER the Ring's destruction;
//    then the three returned to Mount Doom and lifted Frodo and Sam.
//    Fix: "the third of the three eagles who lifted Frodo and Sam from Mount Doom's foot".

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-60",
  title: "Book-attestation fixes: Radagast, Sauron, Meneldor",
  scope:
    "Fix Radagast's books tag (remove 'h'), replace unsourced 'hedgehogs' and 'Yavanna chose him', tighten Sauron's interpretive line, and correct Meneldor's imprecise Mount Doom claim.",

  characters: {
    // ── Radagast: fix books tag, remove unsourced hedgehogs/Yavanna claim, use exact Silmarillion phrasing ──
    "radagast": ["l,s",
      "The brown wizard, friend of all beasts and birds. He neglects the great war for the sake of birds and beasts — but his birds end up gathering intelligence for the good side anyway.",
      "Radagast was one of the Istari sent by the Lords of the West. He dwelt at Rhosgobel near Mirkwood and had much lore of herbs and beasts; birds were especially his friends. He was tricked by Saruman into luring Gandalf to Orthanc, but sent Gwaihir with the warning that saved him. No tale tells what became of him; the eagles' messages may still come."],

    // ── Sauron: tighten interpretive "reason Frodo has to walk to Mordor" ──
    "sauron": ["l,s",
      "The Dark Lord of The Lord of the Rings — the flaming Eye on the tower. He began as a servant of Morgoth, and by the Third Age he is the worst thing in the world: ring-maker, deceiver, and the Shadow that drove Frodo to Mordor.",
      "He was Mairon, a spirit of Aulë's people, corrupted in the beginning; after Morgoth's fall he sued for pardon from Eönwë and was refused — and chose to hide. He fell at the end of the Second Age when Isildur cut the Ring from his hand, and rose again because the Ring endured. When it melted in Mount Doom at last, Sauron's power was unmade for ever: a huge shadow shaped like a king, stretched in despair, and was blown away — a spirit of malice too weak ever to take form again."],

    // ── Meneldor: correct imprecise claim about carrying Gandalf "to Mount Doom" ──
    "meneldor": ["l",
      "The swift young eagle — the third of the three eagles who lifted Frodo and Sam from Mount Doom's foot.",
      "He flew the last flight into Mordor beside Gwaihir and Landroval, and the three lifted Frodo and Sam from a low ashen hill at the Mountain's foot, bearing them far away out of the darkness and the fire to Ithilien. The eagles returned to their northern eyries after the war."],
  },
};