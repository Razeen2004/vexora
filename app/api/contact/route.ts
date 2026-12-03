import { NextRequest, NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/ratelimit";
import { addQuery, updateQuery } from "@/lib/queries";
import { sendEnquiryEmail } from "@/lib/mail";

export const runtime = "nodejs";

const clean = (v: unknown, max: number) => String(v ?? "").replace(/\0/g, "").trim().slice(0, max);
const fail = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) return fail("Forbidden", 403);

  if (!rateLimit(`contact:${clientIp(req.headers)}`, 5, 60 * 60_000)) {
    return fail("Too many messages from your connection. Please try again later or email us directly.", 429);
  }

  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return fail("Invalid request");
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(b.website, 100)) return NextResponse.json({ ok: true });

  const name = clean(b.name, 120);
  const email = clean(b.email, 200);
  const message = clean(b.message, 5000);
  if (name.length < 2) return fail("Please enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid email address.");
  if (message.length < 10) return fail("Please tell us a little more about your project.");

  const q = await addQuery({ name, email, service: clean(b.type, 80) || "Not specified", budget: clean(b.budget, 120), message });
  const sent = await sendEnquiryEmail(q);
  await updateQuery(q.id, sent.ok ? { emailStatus: "sent" } : { emailStatus: "failed", emailError: sent.error.slice(0, 300) });

  // The enquiry is saved either way; the visitor shouldn't see our SMTP problems.
  return NextResponse.json({ ok: true });
}
