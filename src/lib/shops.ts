import type { DatabaseSync } from "node:sqlite";
import { getDb } from "@/db";

export type Shop = {
  id: string;
  name: string;
  address: string;
  closesAt: string;
};

export function listShops(db: DatabaseSync = getDb()): Shop[] {
  return db
    .prepare("SELECT id, name, address, closes_at AS closesAt FROM shops ORDER BY name")
    .all() as Shop[];
}
