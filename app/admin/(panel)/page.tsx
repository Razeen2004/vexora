import Link from "next/link";
import { listQueries } from "@/lib/queries";

export const dynamic = "force-dynamic";

const fmt = (n: number) => n.toLocaleString("en-US");

export default async function Dashboard() {
  const queries = await listQueries();
  const recent = queries.slice(0, 5);
  const weekAgo = Date.now() - 7 * 86_400_000;
  const unread = queries.filter((q) => q.status === "new").length;
  const lastWeek = queries.filter((q) => new Date(q.createdAt).getTime() >= weekAgo).length;
  const failed = queries.filter((q) => q.emailStatus === "failed").length;

  return (
    <>
      <header className="adm-head">
        <div>
          <h1>Dashboard</h1>
          <p>An overview of your contact-form enquiries.</p>
        </div>
      </header>

      <section className="adm-stats">
        <div className="adm-stat"><span>Total enquiries</span><b>{fmt(queries.length)}</b></div>
        <div className="adm-stat"><span>Unread</span><b>{fmt(unread)}</b></div>
        <div className="adm-stat"><span>Last 7 days</span><b>{fmt(lastWeek)}</b></div>
        <div className="adm-stat"><span>Email not delivered</span><b>{fmt(failed)}</b>{failed > 0 && <em>Check Settings</em>}</div>
      </section>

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
