"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const HomePage = () => {
  const router = useRouter();

  const cookie = authClient.useSession();

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/sign-in");
        },
      },
    });
  };

  return (
    <>
      <h1>Home</h1>
      <Button onClick={handleSignOut} className="mt-4">
        Sair
      </Button>
    </>
  );
};

export default HomePage;
