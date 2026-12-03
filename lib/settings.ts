import { sql, usePg } from "./db";
import { decrypt, encrypt } from "./secret";
import { readJson, withLock, writeJson } from "./store";

type Stored = { host: string; port: number; secure: boolean; user: string; passEnc: string; fromName: string; notifyTo: string };

export type SmtpPublic = Omit<Stored, "passEnc"> & { hasPass: boolean };

const DEFAULTS: Stored = {
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  user: "vexoradesign96@gmail.com",
  passEnc: "",
  fromName: "Vexora Website",
  notifyTo: "vexoradesign96@gmail.com",
};

async function load(): Promise<Stored> {
  if (usePg()) {
    const r = await sql<{ value: Partial<Stored> }>("SELECT value FROM settings WHERE key = 'smtp'");
    return { ...DEFAULTS, ...(r[0]?.value ?? {}) };
  }
  return { ...DEFAULTS, ...(await readJson<Partial<Stored>>("settings.json", {})) };
}

async function persist(v: Stored) {
  if (usePg()) {
    await sql(
      "INSERT INTO settings (key, value) VALUES ('smtp', $1) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value",
      [JSON.stringify(v)]
    );
  } else {
    await writeJson("settings.json", v);
  }
}

export async function getSmtpPublic(): Promise<SmtpPublic> {
  const { passEnc, ...rest } = await load();
  return { ...rest, hasPass: Boolean(passEnc) };
}

export async function getSmtpConfig() {
  const s = await load();
  if (!s.passEnc || !s.user || !s.host) return null;
  try {
    return { ...s, pass: decrypt(s.passEnc) };
  } catch {
    return null;
  }
}

// An empty password keeps the saved one.
export async function saveSmtp(input: Omit<Stored, "passEnc"> & { pass?: string }) {
  await withLock("settings", async () => {
    const cur = await load();
    const { pass, ...rest } = input;
    await persist({ ...cur, ...rest, passEnc: pass ? encrypt(pass) : cur.passEnc });
  });
}
