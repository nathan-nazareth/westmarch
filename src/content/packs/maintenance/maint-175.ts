// ─── Maintenance pass 175 — Mount Gundabad, Northern Waste: book tag fixes ───
// Fix corpus-verified book tags for two place entries with incorrect over-claims.
// All claims verified against .tmp-books/*.txt.
//
// - Mount Gundabad: tag "h,s" (over-claiming both The Hobbit and Silmarillion)
//   → "l" (LOTR Appendices only; corpus: 0 hits in silmarillion.txt, 0 in phot.txt).
//   The books record no mention of Gundabad in The Hobbit or The Silmarillion;
//   it appears only in LOTR Appendix A (Orc strongholds).
//
// - Northern Waste (Forodwaith): tag "l,s" (over-claiming Silmarillion)
//   → "l" (LOTR and Appendices only; corpus: 0 hits in silmarillion.txt).
//   The icy wastes of the far north appear only in LOTR Appendix B and the
//   Tale of Years, not in The Silmarillion or The Hobbit.
//
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: mount-gundabad northern-waste — corpus-verified book-tag fixes"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-175",
  title: "Maintenance pass 175 — Mount Gundabad, Northern Waste: book tag fixes",
  scope: "Normalize book tags for mount-gundabad and northern-waste; remove over-claims.",

  // ─── Places ────────────────────────────────────────────────────────────────
  places: [
    // Mount Gundabad: LOTR Appendices only, NOT Hobbit or Silmarillion.
    // Tag was "h,s" (over-claiming both); fix to "l" (LOTR Appendices only).
    // Verify: grep "Gundabad" .tmp-books/wmbooks/*.txt → hits in lotr-appendices only, 0 in silmarillion.txt, 0 in fot.txt
    ["mount-gundabad", "Mount Gundabad", "mountain", "l",
      "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],

    // Northern Waste (Forodwaith): LOTR and Appendices only, NOT Silmarillion.
    // Tag was "l,s" (over-claiming Silmarillion); fix to "l" (LOTR and Appendices only).
    // Verify: grep "Forodwaith" .tmp-books/wmbooks/*.txt → hits in lotr-appendices only, 0 in silmarillion.txt
    ["northern-waste", "Northern Waste (Forodwaith)", "wasteland", "l",
      "The Forodwaith, icy wastes of the far north shaped when Melkor built Utumno and Angband. The Lossoth (Snowmen) dwell in snow-huts; Arvedui perished here when Cirdan's ship was crushed by ice in the Bay of Forochel."],
  ],

  // No characters, dictionary, or canon duels this batch.
};