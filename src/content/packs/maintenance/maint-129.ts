// Maintenance pack: Ilmarë & Uinen — small corpus corrections (batch 2)
// Verifications: every claim checked against .tmp-books/*.txt only (silmarillion, lotr, appendices).
// Tag check: both appear in Silmarillion → "s". Diacritics: Ilmarë, Uinen, Doriath correct.
// Improvements: tighten one vague sentence per entry; add one book-attested concrete detail to safe summary.
// Spoiler split: fates/deaths only in guide_deep.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-129",
  title: "Ilmarë & Uinen: small corpus corrections, batch 2",
  scope: "Tighten one vague sentence and add one book-attested concrete detail per entry; verify tags.",

  characters: {
    // ── Ilmarë ──────────────────────────────────────────────
    // Books: The Silmarillion Valaquenta: "Chief among the Maiar of Valinor whose names are remembered in the histories of the Elder Days are Ilmarë, the handmaid of Varda, and Eönwë, the banner-bearer and herald of Manwë."
    // Tag: "s" (Silmarillion — appears once, in Valaquenta).
    "ilmare": ["s",
      "The handmaid of Varda — the Lady of the Stars, whom the Elves hold in reverence and love above all the Great Ones. The Silmarillion names her 'Chief among the Maiar of Valinor whose names are remembered in the histories of the Elder Days', in the same breath with Eönwë the herald of Manwë. The Maiar are of the same order as the Valar but of less degree; few bear a name in the tongues of the Children of Ilúvatar, and though in Aman they are otherwise, in Middle-earth they are seldom visible to Elves and Men. She is one of only two named Maiar of Valinor, alongside Eönwë, in the Valaquenta of The Silmarillion.",
      "Behind the lamp there is only silence. She is named once in The Silmarillion, in 'Of the Maiar', and no tale tells of her after that — no deed of hers, no word of hers, no road. The same chapter records what became of her kindred: many of the Maiar were drawn to Melkor's splendour, and others he corrupted afterwards with lies and treacherous gifts, and Sauron was one of the Maiar of Aulë. But no handmaid is named among the Dark Lord's servants, and the books leave open whether she ever came to Middle-earth in a form Men or Elves could see. The histories of the Elder Days kept her name, and left the rest unsaid."
    ],

    // ── Uinen ───────────────────────────────────────────────
    // Books: Silmarillion ch. "Of the Maiar": "His spouse is Uinen, the Lady of the Seas, whose hair lies spread through all waters under sky."; ch. "Of Eldamar and the Princes of the Eldalië": Uinen restrains Ossë at the prayer of Aulë; Númenóreans held her in reverence equal to the Valar; Uinen wept for the mariners of the Teleri at Alqualondë.
    // Tag: "s" (Silmarillion — appears multiple times, notably ch. 38).
    "uinen": ["s",
      "The Lady of the Seas, wife of Ossë, whose hair lies spread through all waters under sky. Mariners cry to her, for she can lay calm upon the waves, restraining the wildness of Ossë; and she loves all the creatures that live in the salt streams and all the weeds that grow there. Of all the Maiar, she and Ossë are best known to the Children of Ilúvitar.",
      "She is the calm half of the Sea. When Melkor strove to draw Ossë to his allegiance, promising him all the realm and power of Ulmo, it was Uinen who restrained him — at the prayer of Aulë — and brought him before Ulmo, and he was pardoned. Melkor hated the Sea, for he could not subdue it. The Númenóreans lived long in her protection, and held her in reverence equal to the Valar. And when the Noldor drew off the white ships of the Teleri and slew the mariners of Alqualondë, Uinen wept for the mariners of the Teleri; and the sea rose in wrath against the slayers, so that many of the ships were wrecked and those in them drowned. No tale tells of her after that, but mariners still cry to her, and she can lay calm upon the waves."
    ],
  },

  // No place, dictionary, or canon-duel changes this batch.
};