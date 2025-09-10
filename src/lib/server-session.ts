import "server-only";
import { headers } from "next/headers";
import type { User, Session } from "better-auth/types";

type AuthSession = { user: User; session: Session };

export async function getServerSession(): Promise<AuthSession | null> {
  const h = await headers();
  const cookie = h.get("cookie") ?? "";
  console.log(cookie);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/auth/get-session`,
    {
      method: "GET",
      headers: {
        accept: "application/json",
        cookie,
      },
      credentials: "include",
      cache: "no-store",
      next: { revalidate: 0 },
    }
  );

  if (res.status === 204 || res.status === 401 || !res.ok) return null;

  const json = (await res.json().catch(() => null)) as AuthSession | null;
  return json?.user && json?.session ? json : null;
}
