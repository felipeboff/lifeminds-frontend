"use client";

import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const HomePage = () => {
  const router = useRouter();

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
      <Typography variant="h1">Home</Typography>
      <Button onClick={handleSignOut} className="mt-4">
        Sair
      </Button>
    </>
  );
};

export default HomePage;
