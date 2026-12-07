import { cookies } from "next/headers";
import { getDb } from "@/db";

// Stand-in for the identity provider: the user id comes from a cookie set by the
// dev user switcher. Without the cookie, the first user is used.

export const USER_COOKIE = "mock-user-id";

export type Role = "customer" | "staff";

export type User = {
  id: string;
  name: string;
  role: Role;
};

export function listUsers(): User[] {
  return getDb().prepare("SELECT id, name, role FROM users ORDER BY id").all() as User[];
}

export async function getCurrentUser(): Promise<User | null> {
  const id = (await cookies()).get(USER_COOKIE)?.value;
  const users = listUsers();
  return users.find((u) => u.id === id) ?? users[0] ?? null;
}
