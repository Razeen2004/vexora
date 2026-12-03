import Link from "next/link";
import { notFound } from "next/navigation";
import QueryActions, { AutoRead } from "@/components/admin/QueryActions";
import { getQuery } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function QueryDetail({ params }: { params: Promise<{ id: string }> }) {
  const q = await getQuery((await params).id);
  if (!q) notFound();
  const reply = `mailto:${q.email}?subject=${encodeURIComponent("Re: your project enquiry — Vexora")}`;

  return (
    <>
      <AutoRead id={q.id} status={q.status} />
      <Link href="/admin/queries" className="adm-link">← All queries</Link>
      <header className="adm-head">
        <div>
          <h1>{q.name}</h1>
          <p>{new Date(q.createdAt).toLocaleString("en-GB", { dateStyle: "long", timeStyle: "short" })}</p>
        </div>
        <a href={reply} className="btn primary">Reply by email →</a>
      </header>

      <section className="adm-card">
        <dl className="adm-dl">
          <div><dt>Email</dt><dd><a href={`mailto:${q.email}`}>{q.email}</a></dd></div>
          <div><dt>Service</dt><dd>{q.service}</dd></div>
          <div><dt>Budget</dt><dd>{q.budget || "—"}</dd></div>
          <div>
            <dt>Notification</dt>
            <dd>{q.emailStatus === "sent" ? "Email sent to your inbox" : q.emailStatus === "failed" ? <span className="pill warn">Failed: {q.emailError}</span> : "Pending"}</dd>
          </div>
        </dl>
        <h2>Project details</h2>
        <p className="adm-message">{q.message}</p>
      </section>

      <QueryActions id={q.id} status="read" />
    </>
  );
}
