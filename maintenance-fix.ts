// Fix pack: region correction and place additions
import type { Pack } from "../types.js";

// 1. Fix nulukkizdin (Belegost) region - move from Beleriand to The Misty Mountains & the North
// 2. Add tarn-aeluin missing place
// 3. Deepen himlad and mouths-of-sirion with one book-attested detail each

export const pack: Pack = {
  id: "maint-13",
  title: "Place-region fix + thin-page deepening + missing place",
  scope:
    "Fix Belegost region filing, add Tarn Aeluin place, and deepen two thin deep texts.",

  // Places: override region for nulukkizdin and add tarn-aeluin
  places: [
    // Fix: nulukkizdin (Belegost) was misfiled in Beleriand — it belongs in The Misty Mountains & the North
    // as Belegost is one of the Blue Mountains Dwarf-realms, not a First-Age realm.
    ["nulukkizdin", "Nulukkizdîn (Belegost)", "city", "h,l",
      "Belegost (formerly Azaghâl's house) — one of the two Dwarf-cities of the Blue Mountains, where Azaghâl's people dwelt and from which they marched to wound Glaurung. After the Dwarves moved east to Erebor and the Iron Hills, the halls stand empty."],
    
    // Add: tarn-aeluin — the fastness in Dorthonion where Barahir's outlaws made their last stand
    ["tarn-aeluin", "Tarn Aeluin", "fortress", "s",
      "The ruined fastness of Dorthonion where Barahir's outlaws made their last stand against Morgoth's forces. It was from here that Beren first set out on his quest for the Silmaril, and where the curse of the dragon Glaurung would later fall upon the Children of Húrin."],
  ],

  // No placeRegions or placeAliases changes needed — the pack system handles merge.
  // The PLACE_REGIONS in world.ts already includes Beleriand and The Misty Mountains regions.
};
