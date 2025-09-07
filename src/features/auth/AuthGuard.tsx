"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type Props = {
  children: React.ReactNode;
  isPublic?: boolean;
};

export const AuthGuard = ({ children, isPublic = false }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending, error } = authClient.useSession();

  const publicRoute =
    isPublic || pathname === "/login" || pathname === "/register";

  useEffect(() => {
    if (isPending) return;

    if (!session && !publicRoute) {
      router.replace("/login");
    }

    if (session && publicRoute) {
      router.replace("/");
    }
  }, [isPending, session, publicRoute, router]);

  if (isPending) return;

  if (error) {
    router.replace("/login");
    toast.error("Erro de sessão");
    return;
  }

  if (publicRoute || session) {
    return <>{children}</>;
  }

  return null;
};
