import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { CheckCircle, XCircle } from "lucide-react";
import { Control } from "react-hook-form";
import { ProfileFormValues } from "@/lib/validations/profile";

interface PersonalInfoFormProps {
  control: Control<ProfileFormValues>;
  isEmailVerified?: boolean;
}

export function PersonalInfoForm({ control, isEmailVerified = false }: PersonalInfoFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Informações Pessoais</CardTitle>
        <CardDescription>Gerencie suas informações básicas</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={control}
            name="nome"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nome Completo</FormLabel>
                <FormControl>
                  <Input placeholder="Seu nome completo" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  Email
                  <Badge variant={isEmailVerified ? "default" : "destructive"} className="text-xs">
                    {isEmailVerified ? (
                      <>
                        <CheckCircle className="w-3 h-3" />
                        Verificado
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3 h-3" />
                        Não Verificado
                      </>
                    )}
                  </Badge>
                </FormLabel>
                <FormControl>
                  <Input placeholder="seu@email.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </CardContent>
    </Card>
  );
}