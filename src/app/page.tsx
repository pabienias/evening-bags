import { getCurrentUser } from "@/lib/auth";
import { listShops } from "@/lib/shops";

export default async function Home() {
  const user = await getCurrentUser();
  if (!user) return <p>You need to be signed in to see shops.</p>;

  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Shops</h1>
      <ul className="divide-y rounded border">
        {listShops().map((shop) => (
          <li key={shop.id} className="flex justify-between px-4 py-3">
            <div>
              <p className="font-medium">{shop.name}</p>
              <p className="text-sm opacity-70">{shop.address}</p>
            </div>
            <p className="text-sm opacity-70">Closes {shop.closesAt}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
