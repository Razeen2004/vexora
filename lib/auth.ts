import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, verifySessionToken } from "./session";

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.SESSION_SECRET);
}

const sha = (s: string) => createHash("sha256").update(s).digest();

export function checkCredentials(user: string, pass: string) {
  if (!adminConfigured()) return false;
  const okUser = timingSafeEqual(sha(user), sha(process.env.ADMIN_USERNAME || "admin"));
  const okPass = timingSafeEqual(sha(pass), sha(process.env.ADMIN_PASSWORD!));
  return okUser && okPass;
}

export async function isAdmin() {
  const jar = await cookies();
  return verifySessionToken(jar.get(COOKIE)?.value, process.env.SESSION_SECRET);
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
