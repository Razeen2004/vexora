import { createHash } from "crypto";
import { sql, usePg } from "./db";
import { appendLine, readLines } from "./store";
import { listQueries } from "./queries";

type Ev = { t: number; k: "pv" | "video"; p: string; r: string; l: string; v: string; d: "mobile" | "tablet" | "desktop" };

const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|monitor|curl|wget|python|node-fetch/i;

export function isBot(ua: string) {
  return !ua || BOT.test(ua);
}

function device(ua: string): Ev["d"] {
  if (/ipad|tablet/i.test(ua)) return "tablet";
  if (/mobi|android|iphone/i.test(ua)) return "mobile";
  return "desktop";
}

// Cookieless: visitors are a daily-rotating hash of IP + user agent, so no raw IP or id is stored.
function visitor(ip: string, ua: string) {
  const day = new Date().toISOString().slice(0, 10);
  return createHash("sha256").update(`${process.env.SESSION_SECRET || "x"}|${day}|${ip}|${ua}`).digest("hex").slice(0, 16);
}

export async function recordEvent(e: { kind: "pv" | "video"; path: string; ref: string; label?: string; ip: string; ua: string }) {
  const ev: Ev = { t: Date.now(), k: e.kind, p: e.path, r: e.ref, l: e.label ?? "", v: visitor(e.ip, e.ua), d: device(e.ua) };
  if (usePg()) {
    await sql(
      "INSERT INTO events (t, k, p, r, l, v, d) VALUES (to_timestamp($1::double precision / 1000), $2, $3, $4, $5, $6, $7)",
      [ev.t, ev.k, ev.p, ev.r, ev.l, ev.v, ev.d]
    );
  } else {
    await appendLine("events.jsonl", JSON.stringify(ev));
  }
}

async function loadEvents(since: number): Promise<Ev[]> {
  if (usePg()) {
    const rows = await sql<Omit<Ev, "t"> & { t: string }>(
      "SELECT (extract(epoch from t)*1000)::bigint AS t, k, p, r, l, v, d FROM events WHERE t >= to_timestamp($1::double precision / 1000)",
      [since]
    );
    return rows.map((r) => ({ ...r, t: Number(r.t) })) as Ev[];
  }
  return (await readLines("events.jsonl"))
    .map((l) => {
      try {
        return JSON.parse(l) as Ev;
      } catch {
        return null;
      }
    })
    .filter((e): e is Ev => !!e && e.t >= since);
}

const dayKey = (t: number) => new Date(t).toLocaleDateString("en-CA");
const top = (m: Map<string, number>, n = 6) => [...m].sort((a, b) => b[1] - a[1]).slice(0, n).map(([name, count]) => ({ name, count }));
const inc = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);

export async function summarize(days: number) {
  const since = Date.now() - days * 86400000;
  const events = await loadEvents(since);
  const queries = (await listQueries()).filter((q) => q.createdAt >= since);

  const perDay = new Map<string, { views: number; visitors: Set<string> }>();
  for (let i = days - 1; i >= 0; i--) perDay.set(dayKey(Date.now() - i * 86400000), { views: 0, visitors: new Set() });
  const pages = new Map<string, number>(), refs = new Map<string, number>(), devices = new Map<string, number>(), videos = new Map<string, number>();
  const visitors = new Set<string>();
  let views = 0;

  for (const e of events) {
    if (e.k === "video") {
      inc(videos, e.l);
      continue;
    }
    views++;
    visitors.add(e.v);
    inc(pages, e.p);
    inc(refs, e.r || "Direct");
    inc(devices, e.d);
    const d = perDay.get(dayKey(e.t));
    if (d) {
      d.views++;
      d.visitors.add(e.v);
    }
  }

  return {
    views,
    visitors: visitors.size,
    enquiries: queries.length,
    videoPlays: [...videos.values()].reduce((a, b) => a + b, 0),
    series: [...perDay].map(([date, d]) => ({ date, views: d.views, visitors: d.visitors.size })),
    pages: top(pages),
    refs: top(refs),
    devices: top(devices),
    videos: top(videos),
  };
}
