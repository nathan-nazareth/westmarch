// ─── Session 32 — Spouses, mothers and fathers the family sections missed ──
//
// The bane/family session's brief: every person's page carries Parents,
// Spouse, Children, Siblings and Bane sections. Some canon spouses and
// parents had no page to link, so this pack adds them as folk pages and
// wires the relation rows the family sections were missing. Books and
// letters only.
import type { Pack } from "./types.js";

export const pack: Pack = {
  id: "session-32",
  title: "Missing spouses, mothers and fathers",
  scope:
    "Folk pages for Celebrían, Théodwyn, Míriel, Indis, Hallacar and Adrahil; the spouse, mother and father rows that link them; and the father row for Dís, daughter of Thráin II.",
  folk: [],
  relations: [
    ["elrond", "celebrian", "spouse", "they wed in the early Third Age"],
    ["arwen", "celebrian", "mother", "the Lady of Imladris"],
    ["elladan", "celebrian", "mother", "the Lady of Imladris"],
    ["elrohir", "celebrian", "mother", "the Lady of Imladris"],
    ["eomund", "theodwyn", "spouse", "his sister-in-law was Théoden"],
    ["eomer", "theodwyn", "mother", "she sickened after Éomund's death"],
    ["eowyn", "theodwyn", "mother", "she sickened after Éomund's death"],
    ["finwe", "miriel-therinde", "spouse", "her first, who bore Fëanor"],
    ["finwe", "indis", "spouse", "his second, of the Vanyar"],
    ["feanor", "miriel-therinde", "mother", "she spent her light bearing him"],
    ["tar-ancalime", "hallacar", "spouse", "their marriage was proud and unhappy"],
    ["finduilas-of-dol-amroth", "adrahil", "father", "Prince of Dol Amroth"],
    ["imrahil", "adrahil", "father", "Prince of Dol Amroth"],
    ["dis", "thrain-ii", "father", "her mother is unnamed in the books"],
  ],
  females: ["theodwyn"],
};
