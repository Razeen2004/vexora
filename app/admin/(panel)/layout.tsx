import Link from "next/link";
import Logo from "@/components/Logo";
import AdminNav from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/auth";
import { unreadCount } from "@/lib/queries";
import { logout } from "../actions";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const unread = await unreadCount();
  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <Link href="/admin" className="adm-brand" aria-label="Dashboard"><Logo /></Link>
        <AdminNav unread={unread} />
        <div className="adm-side-foot">
          <Link href="/" target="_blank" className="adm-link">View website ↗</Link>
          <form action={logout}><button className="adm-link" type="submit">Sign out</button></form>
        </div>
      </aside>
      <main className="adm-main">{children}</main>
    </div>
  );
}
