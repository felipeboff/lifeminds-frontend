"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Shield, Puzzle } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { ProfileForm } from "@/components";
import { SecurityForm } from "@/components";

export default function ProfileView() {
  const { data } = authClient.useSession();
  const user = data?.user;

  // Mock email verification status - replace with actual logic
  const isEmailVerified = true;
  
  // Mock two-factor authentication status - replace with actual logic
  const isTwoFactorEnabled = false;

  return (
    <div className="p-6">
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="profile">
            <User className="w-4 h-4 mr-2" />
            Perfil
          </TabsTrigger>
          <TabsTrigger value="security">
            <Shield className="w-4 h-4 mr-2" />
            Segurança
          </TabsTrigger>
          <TabsTrigger value="integrations">
            <Puzzle className="w-4 h-4 mr-2" />
            Integrações
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile">
          <ProfileForm user={user} isEmailVerified={isEmailVerified} />
        </TabsContent>
        
        <TabsContent value="security">
          <SecurityForm isTwoFactorEnabled={isTwoFactorEnabled} />
        </TabsContent>
        
        <TabsContent value="integrations">
          <Card>
            <CardHeader>
              <CardTitle>Integrações</CardTitle>
              <CardDescription>Gerencie suas integrações e conectividades</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Configurações de APIs, webhooks e outras integrações</p>
            </CardContent>
            <CardFooter>
              <p>Rodapé de integrações</p>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}