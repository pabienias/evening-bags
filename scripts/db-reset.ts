import { rmSync } from "node:fs";
import { openDatabase } from "../src/db";

const path = process.env.DATABASE_PATH ?? "data/dev.sqlite";
for (const suffix of ["", "-wal", "-shm"]) rmSync(path + suffix, { force: true });
openDatabase(path).close();
console.log(`Database reset: ${path}`);
