import { NextRequest } from "next/server";
import { clientIp, rateLimit } from "@/lib/ratelimit";
import { isBot, recordEvent } from "@/lib/analytics";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const ua = req.headers.get("user-agent") ?? "";
    const ip = clientIp(req.headers);
    if (isBot(ua) || !rateLimit(`track:${ip}`, 120, 60_000)) return new Response(null, { status: 204 });

    const raw = await req.text();
    if (raw.length > 2000) return new Response(null, { status: 204 });
    const b = JSON.parse(raw) as { type?: string; path?: string; ref?: string; label?: string };

    const path = String(b.path ?? "");
    if (!path.startsWith("/") || path.startsWith("/admin") || path.startsWith("/api") || path.length > 200) return new Response(null, { status: 204 });
    if (b.type !== "pageview" && b.type !== "video") return new Response(null, { status: 204 });

    let ref = "";
    try {
      const host = new URL(String(b.ref ?? "")).host;
      if (host && host !== req.headers.get("host")) ref = host.replace(/^www\./, "").slice(0, 80);
    } catch {}

    await recordEvent({
      kind: b.type === "video" ? "video" : "pv",
      path,
      ref,
      label: String(b.label ?? "").slice(0, 80),
      ip,
      ua,
    });
  } catch {}
  return new Response(null, { status: 204 });
}
