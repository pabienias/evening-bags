import { getCurrentUser } from "@/lib/auth";
import { listShops } from "@/lib/shops";
import styles from "./page.module.css";

export default async function Home() {
  const user = await getCurrentUser();
  if (!user) return <p>You need to be signed in to see shops.</p>;

  return (
    <>
      <h1>Shops</h1>
      <ul className={styles.list}>
        {listShops().map((shop) => (
          <li key={shop.id} className={styles.item}>
            <div>
              <p className={styles.name}>{shop.name}</p>
              <p className="muted">{shop.address}</p>
            </div>
            <p className="muted">Closes {shop.closesAt}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
