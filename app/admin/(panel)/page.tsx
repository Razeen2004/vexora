import Link from "next/link";
import Chart from "@/components/admin/Chart";
import { summarize } from "@/lib/analytics";
import { listQueries } from "@/lib/queries";

export const dynamic = "force-dynamic";

const RANGES = [7, 30, 90];
const fmt = (n: number) => n.toLocaleString("en-US");

function Bars({ rows, empty }: { rows: { name: string; count: number }[]; empty: string }) {
  if (!rows.length) return <p className="adm-empty">{empty}</p>;
  const max = Math.max(...rows.map((r) => r.count));
  return (
    <ul className="adm-bars">
      {rows.map((r) => (
        <li key={r.name}>
          <span className="n" title={r.name}>{r.name}</span>
          <span className="b"><i style={{ width: `${(r.count / max) * 100}%` }} /></span>
          <span className="c">{fmt(r.count)}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  const sp = await searchParams;
  const days = RANGES.includes(Number(sp.range)) ? Number(sp.range) : 30;
  const [s, queries] = await Promise.all([summarize(days), listQueries()]);
  const recent = queries.slice(0, 5);
  const rate = s.visitors ? ((s.enquiries / s.visitors) * 100).toFixed(1) : "0.0";

  return (
    <>
      <header className="adm-head">
        <div>
          <h1>Dashboard</h1>
          <p>Website activity for the last {days} days.</p>
        </div>
        <div className="adm-seg" role="group" aria-label="Date range">
          {RANGES.map((r) => (
            <Link key={r} href={`/admin?range=${r}`} className={r === days ? "active" : ""}>{r}d</Link>
          ))}
        </div>
      </header>

      <section className="adm-stats">
        <div className="adm-stat"><span>Page views</span><b>{fmt(s.views)}</b></div>
        <div className="adm-stat"><span>Visitors</span><b>{fmt(s.visitors)}</b></div>
        <div className="adm-stat"><span>Enquiries</span><b>{fmt(s.enquiries)}</b><em>{rate}% of visitors</em></div>
        <div className="adm-stat"><span>Videos opened</span><b>{fmt(s.videoPlays)}</b></div>
      </section>

      <section className="adm-card">
        <div className="adm-card-head">
          <h2>Traffic</h2>
          <div className="adm-legend"><span><i className="g" />Views</span><span><i className="p" />Visitors</span></div>
        </div>
        <Chart data={s.series} />
      </section>

      <div className="adm-grid-2">
        <section className="adm-card"><h2>Top pages</h2><Bars rows={s.pages} empty="No page views yet." /></section>
        <section className="adm-card"><h2>Traffic sources</h2><Bars rows={s.refs} empty="No visits yet." /></section>
        <section className="adm-card"><h2>Devices</h2><Bars rows={s.devices} empty="No visits yet." /></section>
        <section className="adm-card"><h2>Most watched projects</h2><Bars rows={s.videos} empty="No videos opened yet." /></section>
      </div>

      <section className="adm-card">
        <div className="adm-card-head">
          <h2>Recent enquiries</h2>
          <Link href="/admin/queries" className="adm-link">View all →</Link>
        </div>
        {recent.length === 0 ? (
          <p className="adm-empty">No enquiries yet. They&apos;ll appear here as soon as someone uses the contact form.</p>
        ) : (
          <ul className="adm-list">
            {recent.map((q) => (
              <li key={q.id}>
                <Link href={`/admin/queries/${q.id}`}>
                  <span className={q.status === "new" ? "dot new" : "dot"} />
                  <span className="who"><b>{q.name}</b><small>{q.service}</small></span>
                  <time>{new Date(q.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</time>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
