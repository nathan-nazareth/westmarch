// ─── Maintenance pack 96 ────────────────────────────────────────────────────
// The pack slot for the pass that removed the unattested age claims from the
// Gandalf, Théoden and Éomer pages. The text corrections live in the packs
// that own those entries; this file exists because ../index.ts imports it, so
// the merge stays stable and the build never breaks on a missing module.
//
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-96",
  title: "Reserved slot — age-claim corrections live in the owning packs",
  scope:
    "Placeholder pack. Its pass corrected the Gandalf, Théoden and Éomer pages; those edits were written into the packs that own those entries, so this pack carries no content of its own.",
};