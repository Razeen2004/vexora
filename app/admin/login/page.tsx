import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import LoginForm from "@/components/admin/LoginForm";
import { adminConfigured, isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="adm-login">
      <div className="adm-login-card">
        <Logo />
        <h1>Admin sign in</h1>
        {adminConfigured() ? (
          <LoginForm />
        ) : (
          <p className="adm-msg err">
            Admin is not configured. Set <code>ADMIN_PASSWORD</code> and <code>SESSION_SECRET</code> in <code>.env.local</code>, then restart the server.
          </p>
        )}
      </div>
    </main>
  );
}
