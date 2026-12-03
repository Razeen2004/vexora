import Link from "next/link";
import { listQueries } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function Queries({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const sp = await searchParams;
  const all = await listQueries();
  const filter = sp.status === "new" ? "new" : "all";
  const list = filter === "new" ? all.filter((q) => q.status === "new") : all;
  const unread = all.filter((q) => q.status === "new").length;

  return (
    <>
      <header className="adm-head">
        <div>
          <h1>Queries</h1>
          <p>{all.length} total · {unread} unread</p>
        </div>
        <div className="adm-seg" role="group" aria-label="Filter">
          <Link href="/admin/queries" className={filter === "all" ? "active" : ""}>All</Link>
          <Link href="/admin/queries?status=new" className={filter === "new" ? "active" : ""}>Unread</Link>
        </div>
      </header>

      <section className="adm-card flush">
        {list.length === 0 ? (
          <p className="adm-empty pad">{filter === "new" ? "No unread enquiries." : "No enquiries yet. They appear here when someone uses the contact form."}</p>
        ) : (
          <ul className="adm-rows">
            {list.map((q) => (
              <li key={q.id}>
                <Link href={`/admin/queries/${q.id}`} className={q.status === "new" ? "unread" : ""}>
                  <span className={q.status === "new" ? "dot new" : "dot"} aria-label={q.status === "new" ? "Unread" : "Read"} />
                  <span className="who"><b>{q.name}</b><small>{q.email}</small></span>
                  <span className="svc">{q.service}</span>
                  <span className="snip">{q.message}</span>
                  {q.emailStatus === "failed" && <span className="pill warn" title={q.emailError}>Email failed</span>}
                  <time>{new Date(q.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</time>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
