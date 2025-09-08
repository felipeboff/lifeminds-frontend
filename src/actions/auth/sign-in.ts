"use server";

import { z } from "zod";
import { authClient } from "@/lib/auth-client";

const Schema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

export async function signIn(input: unknown) {
  const { email, password } = Schema.parse(input);
  const { data, error } = await authClient.signIn.email({
    email,
    password,
  });
  if (error || !data?.token) throw new Error("INVALID_CREDENTIALS");
}
