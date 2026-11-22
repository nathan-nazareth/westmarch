// ── Arena core — shared helpers and the single mutable store ──────────────
// One object holds the arena's mutable state. ES module bindings can't be
// reassigned from importing modules, so everything the boot/pick/fight flow
// mutates lives as a property here instead of a bare `let`.

export const $ = (id) => document.getElementById(id);
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const disp = (a) => /\p{Lu}/u.test(a); // display aliases contain a capital; lowercase ones are search helpers
export const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

// Pre-compiled regex for accent removal (faster in hot paths)
const ACCENTS = /[\u0300-\u036f]/g;
export const normalize = (s) => s.normalize("NFD").replace(ACCENTS, "").toLowerCase().trim();
export const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

// Debounce helper - batches rapid calls into a single execution
export function debounce(fn, delay) {
  let timeoutId = 0;
  return function debounced(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
}

/** Everything the arena mutates after boot. */
export const store = {
  roster: null,        // the /api/roster payload { v, weights, characters, … }
  weights: { weapon: 0.24, strength: 0.21, experience: 0.2, mental: 0.19, agility: 0.16 },
  bySlug: new Map(),   // slug → full roster record
  nameToSlug: new Map(), // normalized name → slug (history rows reload matchups)
  searchIndex: [],     // [{ slug, name, species, faction, power, tokens, cleanTokens }]
  booted: false,
};

/** The two duelists and whether a resolution is in flight. */
export const state = { a: null, b: null, resolving: false };

/**
 * Cross-module callbacks, wired up in main.js. The arena's modules form a
 * loop (picker → fight → history → picker), so the one edge that would need
 * a circular import is expressed as a hook instead.
 */
export const hooks = {
  /** Load a past matchup back onto the board: (slugA, slugB) => void */
  loadMatchup: null,
};

export const opponentOf = (side) => state[side === "a" ? "b" : "a"];

/** Debounce: call fn after wait ms have passed since the last invocation. */
export function debounce(fn, wait) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), wait);
  };
};
||||||| fe9b581
export const opponentOf = (side) => state[side === "a" ? "b" : "a"];
export const opponentOf = (side) => state[side === "a" ? "b" : "a"];
