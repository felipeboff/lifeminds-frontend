"use server";
import "server-only";

import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { headers } from "next/headers";

type Props = {
  children: ReactNode;
  isPublic?: boolean;
};

export default async function AuthGuard({ children, isPublic = false }: Props) {
  const session = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
    },
  });

  if (!session?.data && !session?.error && isPublic) return children;

  if (!session?.data && !session?.error && !isPublic) redirect("/sign-in");

  if (session?.data && session?.error && isPublic) redirect("/");

  return children;
}
