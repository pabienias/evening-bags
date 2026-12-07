import type { DatabaseSync } from "node:sqlite";

const users = [
  { id: "user-1", name: "Alex Customer", role: "customer", phone: "+48500000001" },
  { id: "user-2", name: "Blake Customer", role: "customer", phone: "+48500000002" },
  { id: "user-3", name: "Casey Customer", role: "customer", phone: "+48500000003" },
  { id: "user-4", name: "Drew Staff", role: "staff", phone: "+48500000004" },
];

const shops = [
  { id: "shop-1", name: "Hearth & Crumb Old Town", address: "1 Market Square", closesAt: "19:00", bags: 12 },
  { id: "shop-2", name: "Hearth & Crumb Riverside", address: "14 River Lane", closesAt: "19:30", bags: 8 },
  { id: "shop-3", name: "Hearth & Crumb Station", address: "3 Station Road", closesAt: "20:00", bags: 30 },
  { id: "shop-4", name: "Hearth & Crumb Park", address: "27 Park Avenue", closesAt: "19:00", bags: 5 },
  { id: "shop-5", name: "Hearth & Crumb Hill", address: "8 Hill Street", closesAt: "18:30", bags: 1 },
  { id: "shop-6", name: "Hearth & Crumb Harbour", address: "52 Quay Street", closesAt: "20:00", bags: 15 },
];

function minus90Minutes(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m - 90;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function today(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

/** Fills an empty database with demo data. Offers are created for today. */
export function seed(db: DatabaseSync): void {
  const insertUser = db.prepare("INSERT INTO users (id, name, role, phone) VALUES (?, ?, ?, ?)");
  const insertShop = db.prepare("INSERT INTO shops (id, name, address, closes_at) VALUES (?, ?, ?, ?)");
  const insertOffer = db.prepare(
    "INSERT INTO offers (id, shop_id, date, bags_total, price_cents, pickup_from, pickup_until) VALUES (?, ?, ?, ?, ?, ?, ?)",
  );
  const date = today();

  db.exec("BEGIN");
  try {
    for (const u of users) insertUser.run(u.id, u.name, u.role, u.phone);
    for (const [i, s] of shops.entries()) {
      insertShop.run(s.id, s.name, s.address, s.closesAt);
      insertOffer.run(`offer-${i + 1}`, s.id, date, s.bags, 1500, minus90Minutes(s.closesAt), s.closesAt);
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}
