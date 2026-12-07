export const schema = /* sql */ `
CREATE TABLE IF NOT EXISTS users (
  id    TEXT PRIMARY KEY,
  name  TEXT NOT NULL,
  role  TEXT NOT NULL CHECK (role IN ('customer', 'staff')),
  phone TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS shops (
  id        TEXT PRIMARY KEY,
  name      TEXT NOT NULL,
  address   TEXT NOT NULL,
  closes_at TEXT NOT NULL -- local time, HH:MM
);

CREATE TABLE IF NOT EXISTS offers (
  id           TEXT PRIMARY KEY,
  shop_id      TEXT NOT NULL REFERENCES shops (id),
  date         TEXT NOT NULL, -- YYYY-MM-DD
  bags_total   INTEGER NOT NULL CHECK (bags_total > 0),
  price_cents  INTEGER NOT NULL CHECK (price_cents >= 0),
  pickup_from  TEXT NOT NULL, -- local time, HH:MM
  pickup_until TEXT NOT NULL, -- local time, HH:MM
  UNIQUE (shop_id, date)
);
`;
