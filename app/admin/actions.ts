"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { changePassword, checkCredentials } from "@/lib/admin";
import { COOKIE, SESSION_TTL_MS, createSessionToken } from "@/lib/session";
import { clientIp, rateLimit } from "@/lib/ratelimit";
import { deleteQuery, updateQuery } from "@/lib/queries";
import { saveSmtp } from "@/lib/settings";
import { sendTestEmail } from "@/lib/mail";

export type FormState = { ok?: boolean; message?: string } | null;

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const ip = clientIp(await headers());
  if (!rateLimit(`login:${ip}`, 6, 15 * 60_000)) return { message: "Too many attempts. Try again in 15 minutes." };
  if (!(await checkCredentials(String(fd.get("username") ?? ""), String(fd.get("password") ?? "")))) {
    return { message: "Incorrect username or password." };
  }
  const jar = await cookies();
  jar.set(COOKIE, await createSessionToken(process.env.SESSION_SECRET!), {
    httpOnly: true,
    sameSite: "strict",
    // Set COOKIE_SECURE=true once the site is served over HTTPS.
    secure: process.env.COOKIE_SECURE ? process.env.COOKIE_SECURE === "true" : process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_MS / 1000,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect("/admin/login");
}

export async function saveSettings(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const s = (k: string) => String(fd.get(k) ?? "").trim();
  const port = Number(s("port"));
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!s("host")) return { message: "SMTP host is required." };
  if (!Number.isInteger(port) || port < 1 || port > 65535) return { message: "Enter a valid port (465 for Gmail)." };
  if (!email.test(s("user"))) return { message: "The SMTP username must be an email address." };
  if (!email.test(s("notifyTo"))) return { message: "Enter a valid email to receive enquiries." };
  await saveSmtp({
    host: s("host"),
    port,
    secure: fd.get("secure") === "on",
    user: s("user"),
    fromName: s("fromName").slice(0, 80) || "Vexora Website",
    notifyTo: s("notifyTo"),
    pass: s("pass").replace(/\s+/g, ""), // Google shows app passwords with spaces
  });
  revalidatePath("/admin/settings");
  return { ok: true, message: "Settings saved." };
}

export async function changeAdminPassword(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const ip = clientIp(await headers());
  if (!rateLimit(`pw:${ip}`, 6, 15 * 60_000)) return { message: "Too many attempts. Try again in 15 minutes." };
  const cur = String(fd.get("current") ?? "");
  const next = String(fd.get("next") ?? "");
  const again = String(fd.get("again") ?? "");
  if (next.length < 8) return { message: "The new password must be at least 8 characters." };
  if (next !== again) return { message: "The new passwords do not match." };
  if (next === cur) return { message: "Choose a password different from the current one." };
  const err = await changePassword(cur, next);
  return err ? { message: err } : { ok: true, message: "Password changed. Use it the next time you sign in." };
}

export async function sendTest(): Promise<FormState> {
  await requireAdmin();
  const r = await sendTestEmail();
  return r.ok ? { ok: true, message: `Test email sent to ${r.to}. Check that inbox.` } : { message: r.error };
}

export async function setQueryStatus(id: string, status: "new" | "read") {
  await requireAdmin();
  await updateQuery(id, { status });
  revalidatePath("/admin", "layout");
}

export async function removeQuery(id: string) {
  await requireAdmin();
  await deleteQuery(id);
  revalidatePath("/admin", "layout");
  redirect("/admin/queries");
}
