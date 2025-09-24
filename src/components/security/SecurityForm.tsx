"use client";

import { Form } from "@/components/ui/form";
import { ChangePasswordValues, TwoFactorValues, changePasswordSchema, twoFactorSchema } from "@/lib/validations/security";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ChangePasswordForm } from "./ChangePasswordForm";
import { TwoFactorAuth } from "./TwoFactorAuth";
import { toast } from "sonner";

interface SecurityFormProps {
  isTwoFactorEnabled?: boolean;
}

export function SecurityForm({ isTwoFactorEnabled = false }: SecurityFormProps) {
  const passwordForm = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const twoFactorForm = useForm<TwoFactorValues>({
    resolver: zodResolver(twoFactorSchema),
    defaultValues: {
      enableTwoFactor: isTwoFactorEnabled,
    },
  });

  const onPasswordSubmit = async (values: ChangePasswordValues) => {
    try {
      // TODO: Implement API call to change password
      console.log("Password change data:", values);
      toast.success("Senha alterada com sucesso!");
      passwordForm.reset();
    } catch (error) {
      console.error("Error changing password:", error);
      toast.error("Erro ao alterar a senha. Tente novamente.");
    }
  };

  const handlePasswordCancel = () => {
    passwordForm.reset();
    toast.info("Alterações de senha canceladas");
  };

  const handleTwoFactorSetup = () => {
    // TODO: Implement two-factor authentication setup
    toast.info("Configuração de 2FA em desenvolvimento");
  };

  const handleTwoFactorDisable = () => {
    // TODO: Implement two-factor authentication disable
    toast.info("Desabilitação de 2FA em desenvolvimento");
  };

  const isPasswordSubmitting = passwordForm.formState.isSubmitting;

  return (
    <div className="space-y-6">
      {/* Change Password Form */}
      <Form {...passwordForm}>
        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}>
          <ChangePasswordForm
            control={passwordForm.control}
            onCancel={handlePasswordCancel}
            isSubmitting={isPasswordSubmitting}
          />
        </form>
      </Form>

      {/* Two-Factor Authentication */}
      <Form {...twoFactorForm}>
        <TwoFactorAuth
          control={twoFactorForm.control}
          isEnabled={isTwoFactorEnabled}
          onSetup={handleTwoFactorSetup}
          onDisable={handleTwoFactorDisable}
        />
      </Form>
    </div>
  );
}