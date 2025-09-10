import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/server-session";

type Props = {
  children: ReactNode;
  isPublic?: boolean;
};

export default async function AuthGuard({ children, isPublic = false }: Props) {
  const session = await getServerSession();
  console.log(session);

  if (!session && isPublic) return children;

  if (!session && !isPublic) redirect("/sign-in");

  if (session && isPublic) redirect("/");

  return children;
}
