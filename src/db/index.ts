import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { schema } from "./schema";
import { seed } from "./seed";

const DEFAULT_PATH = "data/dev.sqlite";

/** Opens a database, creates the schema and seeds it when empty. */
export function openDatabase(path: string = process.env.DATABASE_PATH ?? DEFAULT_PATH): DatabaseSync {
  if (path !== ":memory:") mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec("PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL;");
  db.exec(schema);
  const { count } = db.prepare("SELECT COUNT(*) AS count FROM users").get() as { count: number };
  if (count === 0) seed(db);
  return db;
}

// One connection per process. Kept on globalThis so dev hot reload does not open new ones.
const globalForDb = globalThis as unknown as { db?: DatabaseSync };

export function getDb(): DatabaseSync {
  globalForDb.db ??= openDatabase();
  return globalForDb.db;
}
