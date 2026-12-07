import { getCurrentUser } from "@/lib/auth";
import { listShops } from "@/lib/shops";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  return Response.json({ shops: listShops() });
}
