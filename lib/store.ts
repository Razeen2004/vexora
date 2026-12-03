import { promises as fs } from "fs";
import path from "path";

// Tiny file-based storage (data/ is git-ignored). Fine for a small studio site;
// swap this module for a database if the site is ever hosted on serverless.
const DIR = path.join(process.cwd(), "data");
const locks = new Map<string, Promise<unknown>>();

export function withLock<T>(name: string, fn: () => Promise<T>): Promise<T> {
  const prev = locks.get(name) ?? Promise.resolve();
  const next = prev.then(fn, fn);
  locks.set(name, next.catch(() => undefined));
  return next;
}

export async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await fs.readFile(path.join(DIR, file), "utf8")) as T;
  } catch {
    return fallback;
  }
}

export async function writeJson(file: string, data: unknown) {
  await fs.mkdir(DIR, { recursive: true });
  const target = path.join(DIR, file);
  const tmp = `${target}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tmp, target);
}

export async function appendLine(file: string, line: string) {
  await fs.mkdir(DIR, { recursive: true });
  await fs.appendFile(path.join(DIR, file), line + "\n", "utf8");
}

export async function readLines(file: string): Promise<string[]> {
  try {
    const text = await fs.readFile(path.join(DIR, file), "utf8");
    return text.split("\n").filter(Boolean);
  } catch {
    return [];
  }
}
