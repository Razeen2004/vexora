import { randomUUID } from "crypto";
import { sql, usePg } from "./db";
import { readJson, withLock, writeJson } from "./store";

export type Query = {
  id: string;
  createdAt: number;
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
  status: "new" | "read";
  emailStatus: "sent" | "failed" | "pending";
  emailError?: string;
};

const FILE = "queries.json";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Row = {
  id: string;
  created_ms: string;
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
  status: Query["status"];
  email_status: Query["emailStatus"];
  email_error: string | null;
};
const COLS =
  "id, (extract(epoch from created_at)*1000)::bigint AS created_ms, name, email, service, budget, message, status, email_status, email_error";
const fromRow = (r: Row): Query => ({
  id: r.id,
  createdAt: Number(r.created_ms),
  name: r.name,
  email: r.email,
  service: r.service,
  budget: r.budget,
  message: r.message,
  status: r.status,
  emailStatus: r.email_status,
  ...(r.email_error ? { emailError: r.email_error } : {}),
});

const loadFile = () => readJson<Query[]>(FILE, []);

export async function addQuery(input: Pick<Query, "name" | "email" | "service" | "budget" | "message">) {
  const q: Query = { id: randomUUID(), createdAt: Date.now(), status: "new", emailStatus: "pending", ...input };
  if (usePg()) {
    await sql("INSERT INTO queries (id, name, email, service, budget, message) VALUES ($1,$2,$3,$4,$5,$6)", [
      q.id,
      q.name,
      q.email,
      q.service,
      q.budget,
      q.message,
    ]);
  } else {
    await withLock(FILE, async () => writeJson(FILE, [q, ...(await loadFile())]));
  }
  return q;
}

export async function updateQuery(id: string, patch: Partial<Query>) {
  if (usePg()) {
    if (!UUID.test(id)) return;
    const sets: string[] = [];
    const vals: unknown[] = [id];
    const add = (col: string, v: unknown) => {
      vals.push(v);
      sets.push(`${col} = $${vals.length}`);
    };
    if (patch.status) add("status", patch.status);
    if (patch.emailStatus) add("email_status", patch.emailStatus);
    if ("emailError" in patch) add("email_error", patch.emailError ?? null);
    if (sets.length) await sql(`UPDATE queries SET ${sets.join(", ")} WHERE id = $1`, vals);
    return;
  }
  await withLock(FILE, async () =>
    writeJson(FILE, (await loadFile()).map((q) => (q.id === id ? { ...q, ...patch } : q)))
  );
}

export async function deleteQuery(id: string) {
  if (usePg()) {
    if (UUID.test(id)) await sql("DELETE FROM queries WHERE id = $1", [id]);
    return;
  }
  await withLock(FILE, async () => writeJson(FILE, (await loadFile()).filter((q) => q.id !== id)));
}

export async function listQueries(): Promise<Query[]> {
  if (usePg()) return (await sql<Row>(`SELECT ${COLS} FROM queries ORDER BY created_at DESC`)).map(fromRow);
  return loadFile();
}

export async function getQuery(id: string) {
  if (usePg()) {
    if (!UUID.test(id)) return null;
    const r = (await sql<Row>(`SELECT ${COLS} FROM queries WHERE id = $1`, [id]))[0];
    return r ? fromRow(r) : null;
  }
  return (await loadFile()).find((q) => q.id === id) ?? null;
}

export async function unreadCount() {
  if (usePg()) return Number((await sql<{ n: string }>("SELECT count(*) AS n FROM queries WHERE status = 'new'"))[0].n);
  return (await loadFile()).filter((q) => q.status === "new").length;
}
