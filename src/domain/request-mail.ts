// ─── Reader addition requests → the editor's inbox ─────────────────────────
// A request arrives at POST /api/request; this module turns it into email.
// Provider is chosen by environment variables (set either locally or in the
// Cloudflare dashboard), in this order:
//
//   1. Formspree  — easiest: make a free account, point a form at your email,
//                   copy the endpoint (https://formspree.io/f/xxxxxxxx), and
//                   set  FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
//   2. Resend     — fuller control, needs REQUEST_EMAIL (where to send) and
//                   RESEND_API_KEY; optionally REQUEST_FROM for a verified
//                   sender ("Westmarch <book@yourdomain.com>").
//
// With neither set, nothing is sent: the API answers `delivered: false` and
// the reader's browser falls back to a prefilled mailto: link (the address
// comes from REQUEST_EMAIL, when it is set).

export type RequestPayload = {
  kind: string;   // person | place | word | other
  name: string;   // the name or word being requested
  meaning: string; // what it is / why it belongs in the book
  book?: string;   // where it appears, if the reader says
  email?: string;  // the reader's address, optional
};

export function mailtoLink(p: RequestPayload, to: string): string {
  const subject = `Red Book addition: ${p.name} (${p.kind})`;
  const body = [
    `Please add this to the Red Book:`,
    ``,
    `What: ${p.name}`,
    `Kind: ${p.kind}`,
    `From the books: ${p.book || "(not said)"}`,
    ``,
    `What it is:`,
    p.meaning,
    p.email ? `Reply to: ${p.email}` : ``,
  ].join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const textOf = (p: RequestPayload) =>
  `A reader asks for an addition to the Red Book.\n\n` +
  `What: ${p.name}\nKind: ${p.kind}\nFrom the books: ${p.book || "(not said)"}\n\n` +
  `What it is:\n${p.meaning}\n` +
  (p.email ? `\nReply to: ${p.email}\n` : "");

/** How long a provider gets to answer before the request is given up on.
 *  Without it a hanging endpoint holds the reader's request open for as
 *  long as the provider feels like. */
const FORMSPREE_TIMEOUT_MS = 10_000;
const RESEND_TIMEOUT_MS = 10_000;

/** Try to deliver; resolves to how (or null when no provider is configured). */
export async function deliverRequest(p: RequestPayload): Promise<"formspree" | "resend" | null> {
  const fsEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (fsEndpoint) {
    try {
      const r = await fetch(fsEndpoint, {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        signal: AbortSignal.timeout(FORMSPREE_TIMEOUT_MS),
        body: JSON.stringify({
          _subject: `Red Book addition: ${p.name} (${p.kind})`,
          name: p.name,
          kind: p.kind,
          book: p.book || "(not said)",
          meaning: p.meaning,
          // Formspree takes the field named "email" as the reply-to address,
          // so the keeper can answer the reader straight from the notice.
          ...(p.email ? { email: p.email } : {}),
        }),
      });
      if (r.ok) return "formspree";
    } catch { /* fall through to no-provider below */ }
    return null;
  }

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.REQUEST_EMAIL;
  if (resendKey && to) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${resendKey}`, "content-type": "application/json" },
        signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
        body: JSON.stringify({
          from: process.env.REQUEST_FROM || "Westmarch <onboarding@resend.dev>",
          to: [to],
          reply_to: p.email || undefined,
          subject: `Red Book addition: ${p.name} (${p.kind})`,
          text: textOf(p),
        }),
      });
      if (r.ok) return "resend";
    } catch { /* fall through */ }
    return null;
  }

  return null;
}
