import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, verifySessionToken } from "./session";

// Only the cookie-signing secret comes from the environment; the admin
// username/password live in the database (see lib/admin.ts).
export function adminConfigured() {
  return Boolean(process.env.SESSION_SECRET);
}

export async function isAdmin() {
  const jar = await cookies();
  return verifySessionToken(jar.get(COOKIE)?.value, process.env.SESSION_SECRET);
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
