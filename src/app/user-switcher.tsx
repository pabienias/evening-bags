import { cookies } from "next/headers";
import { refresh } from "next/cache";
import { getCurrentUser, listUsers, USER_COOKIE } from "@/lib/auth";
import { SubmitOnChange } from "./submit-on-change";

async function switchUser(formData: FormData) {
  "use server";
  (await cookies()).set(USER_COOKIE, String(formData.get("userId")));
  refresh();
}

/** Dev only: lets you act as another seeded user. */
export async function UserSwitcher() {
  const current = await getCurrentUser();

  return (
    <form action={switchUser} className="flex items-center gap-2 text-sm">
      <label htmlFor="userId">Signed in as</label>
      <SubmitOnChange key={current?.id} id="userId" name="userId" defaultValue={current?.id} className="rounded border px-2 py-1">
        {listUsers().map((u) => (
          <option key={u.id} value={u.id}>
            {u.name} ({u.role})
          </option>
        ))}
      </SubmitOnChange>
    </form>
  );
}
