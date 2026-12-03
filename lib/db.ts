import { Pool } from "pg";

// When DATABASE_URL is set (Docker/production) data lives in PostgreSQL;
// otherwise the app falls back to local JSON files in data/ for easy development.
export const usePg = () => Boolean(process.env.DATABASE_URL);

const g = globalThis as { __vxPool?: Pool; __vxReady?: Promise<unknown> };

function pool() {
  return (g.__vxPool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 5 }));
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS queries (
  id uuid PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL, email text NOT NULL, service text NOT NULL DEFAULT '',
  budget text NOT NULL DEFAULT '', message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  email_status text NOT NULL DEFAULT 'pending',
  email_error text
);
CREATE INDEX IF NOT EXISTS queries_created_idx ON queries (created_at DESC);
CREATE TABLE IF NOT EXISTS settings (key text PRIMARY KEY, value jsonb NOT NULL);
CREATE TABLE IF NOT EXISTS events (
  id bigserial PRIMARY KEY,
  t timestamptz NOT NULL DEFAULT now(),
  k text NOT NULL, p text NOT NULL DEFAULT '', r text NOT NULL DEFAULT '',
  l text NOT NULL DEFAULT '', v text NOT NULL DEFAULT '', d text NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS events_t_idx ON events (t);
`;

export async function sql<T = Record<string, unknown>>(text: string, params: unknown[] = []): Promise<T[]> {
  g.__vxReady ??= pool().query(SCHEMA);
  await g.__vxReady;
  return (await pool().query(text, params)).rows as T[];
}
