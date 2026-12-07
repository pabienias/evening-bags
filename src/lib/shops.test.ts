import { describe, expect, it } from "vitest";
import { openDatabase } from "@/db";
import { listShops } from "./shops";

describe("listShops", () => {
  it("returns seeded shops sorted by name", () => {
    const shops = listShops(openDatabase(":memory:"));

    expect(shops).toHaveLength(6);
    expect(shops.map((s) => s.name)).toEqual([...shops.map((s) => s.name)].sort());
  });
});
