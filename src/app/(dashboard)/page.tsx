"use client";

import Calendar from "@/components/calendar";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const HomePage = () => {
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      const { error } = await authClient.signOut();
      if (error) throw new Error();
      router.push("/sign-in");
    } catch {
      toast.error("Falha ao sair da conta.");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Agenda</h1>
        <Button onClick={handleSignOut}>Sair</Button>
      </div>

      <div className="p-6">
        <Calendar />
      </div>
    </div>
  );
};

export default HomePage;
