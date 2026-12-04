export interface RequestPayload {
  kind: string;
  name: string;
  meaning: string;
  book: string;
  email: string;
}

export async function deliverRequest(p: RequestPayload): Promise<string | null> {
  const formspree = process.env.FORMSPREE_ENDPOINT?.trim();
  if (formspree) {
    try {
      const res = await fetch(formspree, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
        },
        body: JSON.stringify(p),
      });
      if (res.ok) return "formspree";
    } catch { /* fall through to no-provider below */ }
    // A failing Formspree is final: the keeper chose it, so the
    // reader's note is not quietly resent elsewhere.
    return null;
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.REQUEST_EMAIL?.trim();
  if (resendKey && toEmail) {
    const fromEmail = process.env.REQUEST_FROM?.trim() || "Westmarch <onboarding@resend.dev>";
    const text = [
      `Kind: ${p.kind}`,
      `Subject: ${p.name}`,
      p.book ? `Book: ${p.book}` : null,
      p.email ? `Reply-to: ${p.email}` : null,
      "",
      p.meaning,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          authorization: `Bearer ${resendKey}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: p.email || undefined,
          subject: `[Westmarch ${p.kind}] ${p.name}`,
          text,
        }),
      });
      if (res.ok) return "resend";
    } catch {
      // Local SQLite row still records the request.
    }
  }

  return null;
}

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
