import { z } from "zod";

export const profileFormSchema = z.object({
  nome: z.string().min(2, { message: "Nome deve ter pelo menos 2 caracteres" }),
  email: z.string().email({ message: "Email inválido" }),
  cpf: z.string().min(11, { message: "CPF deve ter 11 dígitos" }),
  crp: z.string().min(5, { message: "CRP deve ser informado" }),
  telefone: z.string().min(10, { message: "Telefone deve ter pelo menos 10 dígitos" }),
});

export type ProfileFormValues = z.infer<typeof profileFormSchema>;