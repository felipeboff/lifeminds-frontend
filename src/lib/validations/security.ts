import { z } from "zod";

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, { message: "Senha atual é obrigatória" }),
  newPassword: z
    .string()
    .min(8, { message: "Nova senha deve ter pelo menos 8 caracteres" })
    .regex(/[a-z]/, { message: "Deve conter pelo menos uma letra minúscula" })
    .regex(/[A-Z]/, { message: "Deve conter pelo menos uma letra maiúscula" })
    .regex(/[0-9\W]/, { message: "Deve conter pelo menos um número, símbolo ou espaço" }),
  confirmPassword: z.string().min(1, { message: "Confirmação de senha é obrigatória" }),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "As senhas não coincidem",
  path: ["confirmPassword"],
});

export const twoFactorSchema = z.object({
  enableTwoFactor: z.boolean(),
});

export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
export type TwoFactorValues = z.infer<typeof twoFactorSchema>;