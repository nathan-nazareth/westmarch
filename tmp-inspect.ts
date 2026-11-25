import { CANON_DUELS } from "./src/content/canon-duels.ts";
import { BOOK_OUTCOMES, BOOK_OUTCOME_LOOKUP } from "./src/content/book-outcomes.ts";
import { LORE_CHECKS } from "./src/content/lore-checks.ts";

const keys = ["durins-bane|glorfindel", "glaurung|turin", "melkor-prime|tulkas", "carcharoth|luthien"];
for (const k of keys) {
  console.log("### " + k);
  console.log("  raw book-outcomes entry: " + JSON.stringify((BOOK_OUTCOMES as any)[k] ?? (BOOK_OUTCOMES as any)[k.split("|").reverse().join("|")] ?? null));
  console.log("  LOOKUP entry: " + JSON.stringify((BOOK_OUTCOME_LOOKUP as any).get(k) ?? null));
  console.log("  canon-duel: " + JSON.stringify((CANON_DUELS as any)[k] ?? null));
  console.log("  lore-check: " + JSON.stringify((LORE_CHECKS as any[]).filter((c: any) => [c[0], c[1]].sort().join("|") === k)));
}
console.log("== all canon-duel keys ==");
console.log(Object.keys(CANON_DUELS as any).join(" "));
console.log("== book-outcome keys count ==");
console.log(Object.keys(BOOK_OUTCOMES as any).length + " lookup " + (BOOK_OUTCOME_LOOKUP as any).size);
