// ─── Guide auto-linker (runtime-agnostic) ──────────────────────────────────
// Every known name in a description becomes a link to its guide page.
// First occurrence per entity per text.

export interface Entity { slug: string; kind: "character" | "place"; phrase: string }

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m] as string));
}

export function makeLinker(entities: Entity[]): (text: string) => string {
  // Longest phrases first so "Elrond Half-elven" beats "Elrond".
  const map = new Map<string, Entity>();
  for (const e of entities) {
    const p = e.phrase.trim();
    if (p.length >= 3 && !map.has(p)) map.set(p, e);
  }
  const phrases = [...map.keys()].sort((a, b) => b.length - a.length);
  if (!phrases.length) return (t) => escapeHtml(t);
  const re = new RegExp("(" + phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "g");

  return (text: string) => {
    const seen = new Set<string>();
    return escapeHtml(text).replace(re, (m) => {
      const e = map.get(m);
      if (!e || seen.has(e.slug)) return m;
      seen.add(e.slug);
      return `<a href="/guide/${e.kind}/${e.slug}">${m}</a>`;
    });
  };
}

export const BOOK_NAMES: Record<string, string> = {
  h: "The Hobbit", l: "The Lord of the Rings", s: "The Silmarillion",
};
