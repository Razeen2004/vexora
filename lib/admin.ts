import { randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { sql, usePg } from "./db";
import { readJson, withLock, writeJson } from "./store";

// The admin login lives in the database (settings table, key "admin") or, without
// a database, in data/admin.json. The password is stored only as a salted scrypt hash.
type Admin = { username: string; hash: string };

const SEED_USER = "adminuser";
const SEED_PASS = "adminuser";

const hashPassword = (pw: string) => {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString("hex")}$${scryptSync(pw, salt, 64).toString("hex")}`;
};

function verifyHash(pw: string, stored: string) {
  const [, salt, hash] = stored.split("$");
  if (!salt || !hash) return false;
  const a = Buffer.from(hash, "hex");
  const b = scryptSync(pw, Buffer.from(salt, "hex"), a.length);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function read(): Promise<Admin | null> {
  if (usePg()) {
    const r = await sql<{ value: Admin }>("SELECT value FROM settings WHERE key = 'admin'");
    return r[0]?.value ?? null;
  }
  return readJson<Admin | null>("admin.json", null);
}

async function write(a: Admin) {
  if (usePg()) {
    await sql(
      "INSERT INTO settings (key, value) VALUES ('admin', $1) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value",
      [JSON.stringify(a)]
    );
  } else {
    await writeJson("admin.json", a);
  }
}

// Seed: runs on first deploy only. It never touches an existing admin account.
export async function seedAdmin() {
  await withLock("admin", async () => {
    if (usePg()) {
      await sql(
        "INSERT INTO settings (key, value) VALUES ('admin', $1) ON CONFLICT (key) DO NOTHING",
        [JSON.stringify({ username: SEED_USER, hash: hashPassword(SEED_PASS) })]
      );
    } else if (!(await read())) {
      await write({ username: SEED_USER, hash: hashPassword(SEED_PASS) });
    }
  });
}

export async function checkCredentials(user: string, pass: string) {
  await seedAdmin();
  const a = await read();
  if (!a) return false;
  // Always run the hash so timing does not reveal whether the username matched.
  const passOk = verifyHash(pass, a.hash);
  return user === a.username && passOk;
}

export async function getAdminUsername() {
  return (await read())?.username ?? SEED_USER;
}

export async function changePassword(current: string, next: string): Promise<string | null> {
  return withLock("admin", async () => {
    const a = await read();
    if (!a || !verifyHash(current, a.hash)) return "Current password is incorrect.";
    await write({ ...a, hash: hashPassword(next) });
    return null;
  });
}
