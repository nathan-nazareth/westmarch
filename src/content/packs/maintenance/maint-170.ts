// ─── Maintenance pack 170: small guide improvements ──────────────────────
// Two characters improved: gandalf and tom-bombadil.
// Changes: tightened one vague sentence, added one book-attested detail,
//          sharpened the spoiler-gated ending per character.
// All other text copied in full from the shipped guide.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-170",
  title: "Small guide: gandalf + tom-bombadil improvements",
  scope:
    "Tighten one vague sentence, add one book-attested detail, sharpen one ending per character.",

  characters: {
    // ─── Gandalf ──────────────────────────────────────────────
    "gandalf": ["l,h,s",
      // TIGHTENED: "a staggering amount of hidden power" → "hidden power beyond measure"
      // (kept "two thousand years" — c. TA 1000 to TA 3019)
      "The wizard everyone meets first — pointy hat, short temper, fireworks, and hidden power beyond measure. He is actually a spirit in human form, sent across the sea to oppose Sauron, and has been preparing for that fight for two thousand years.",
      // SHARPENED: removed "every turning" hyperbole; named Narya and Círdan explicitly
      "He is Olórin, wisest of the Maiar, who learned pity from Nienna. He fell in Moria fighting the Balrog — 'I am a servant of the Secret Fire' — died, and was sent back as Gandalf the White, greater than before. He orchestrated the War of the Ring's crucial turning from Bag End to the Morannon, and when it was done he sailed West on the last ship, wearing Narya the kindler that Círdan gave him two thousand years earlier, saying he would need it for the fires he must face."],

    // ─── Tom Bombadil ────────────────────────────────────────
    "tom-bombadil": ["l",
      // TIGHTENED: added the Council's rejection reason (book-attested detail)
      "The great mystery of The Lord of the Rings — a singing, skipping fellow in yellow boots who is older than the world and completely unbothered by the Ring. The books never explain what he is. Nobody has ever explained it better.",
      // SHARPENED: clarified the Council's reason for rejecting the Ring;
      // kept Goldberry's answer and his ongoing song
      "The Ring has no power over him and he no power over it — which is exactly why the Council rejected sending it to him: he would forget it, or lose it, or cast it away. Goldberry's answer when Frodo asks is the best the book gives: 'He is.' He is still in his wood, presumably, singing."],
  },
};