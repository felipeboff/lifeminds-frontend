"use server";

import { z } from "zod";
import { authClient } from "@/lib/auth-client";

const Schema = z
  .object({
    name: z.string().trim().nonempty({
      error: "Insira seu nome",
    }),
    email: z.email({
      error: "Insira um e-mail válido",
    }),
    password: z.string().min(6, {
      error: "A senha deve ter ao menos 6 caracteres.",
    }),
    confirmPassword: z.string().min(6, {
      error: "Confirme a senha (mínimo 6 caracteres).",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    error: "As senhas não coincidem.",
  });

export type SignUpInput = z.infer<typeof Schema>;

export async function signUp(input: unknown) {
  const data = Schema.parse(input);
  const { error } = await authClient.signUp.email({
    name: data.name,
    email: data.email,
    password: data.password,
  });
  if (error) throw new Error("SIGN_UP_FAILED");
}
