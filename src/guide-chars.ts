// ─── Guide: character descriptions (merged) ────────────────────────────────
// Safe summary + spoiler-gated endings, per character. See parts 1-6.
import { PART1 } from "./guide-part1";
import { PART2 } from "./guide-part2";
import { PART3 } from "./guide-part3";
import { PART4 } from "./guide-part4";
import { PART5 } from "./guide-part5";
import { PART6 } from "./guide-part6";

export const GUIDE: Record<string, [string, string, string]> = {
  ...PART1, ...PART2, ...PART3, ...PART4, ...PART5, ...PART6,
};
