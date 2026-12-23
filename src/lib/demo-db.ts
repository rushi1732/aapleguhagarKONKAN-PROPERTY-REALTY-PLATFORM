import fs from "fs/promises";
import path from "path";
import { createInitialDemoDatabase } from "./demo-seed";
import type { DemoDatabase } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "demo-db.json");

let writeQueue: Promise<unknown> = Promise.resolve();

async function ensureDbFile(): Promise<DemoDatabase> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    return JSON.parse(raw) as DemoDatabase;
  } catch {
    const initial = createInitialDemoDatabase();
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
}

export async function readDemoDb(): Promise<DemoDatabase> {
  return ensureDbFile();
}

export async function mutateDemoDb<T>(
  mutator: (db: DemoDatabase) => T | Promise<T>
): Promise<T> {
  const run = async () => {
    const db = await ensureDbFile();
    const result = await mutator(db);
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmp = `${DB_FILE}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
    await fs.rename(tmp, DB_FILE);
    return result;
  };
  const next = writeQueue.then(run, run);
  writeQueue = next.catch(() => undefined);
  return next;
}
