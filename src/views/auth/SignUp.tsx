"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Flex, FlexItem, FlexRow } from "@/components/ui/layout";
import { Typography } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import GoogleIcon from "@/assets/icons/google";
import { authClient } from "@/lib/auth-client";
import { signUp } from "@/actions/auth/sign-up";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

const schema = z
  .object({
    name: z.string().trim().nonempty({
      error: "Insira seu nome",
    }),
    email: z.string().email({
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

type FormValues = z.infer<typeof schema>;

export default function SignUp() {
  const router = useRouter();
  const sp = useSearchParams();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
    mode: "onSubmit",
  });
  const submitting = form.formState.isSubmitting;

  useEffect(() => {
    const status = sp.get("status");
    if (!status) return;

    if (status === "success" || status === "newUser") {
      toast.success(`Conta criada com sucesso.`);
      router.replace("/");
    } else if (status === "error") {
      toast.error("Não foi possível criar sua conta", {
        description: "Tente novamente.",
      });
    }
  }, [sp, router]);

  const onSubmit = async (values: FormValues) => {
    try {
      await signUp(values);
      toast.success("Conta criada com sucesso.");
      router.replace("/");
    } catch {
      toast.error("Não foi possível criar sua conta", {
        description: "Verifique os dados e tente novamente.",
      });
    }
  };

  const signUpWithGoogle = async () => {
    try {
      const APP_URL = process.env.NEXT_PUBLIC_APP_URL;
      if (!APP_URL) {
        toast.error("Configuração ausente", {
          description: "NEXT_PUBLIC_APP_URL não definida.",
        });
        return;
      }
      await authClient.signIn.social({
        provider: "google",
        callbackURL: `${APP_URL}/sign-up?status=success&provider=google`,
        newUserCallbackURL: `${APP_URL}/sign-up?status=newUser&provider=google`,
        errorCallbackURL: `${APP_URL}/sign-up?status=error&provider=google`,
      });
    } catch {
      toast.error("Falha ao iniciar cadastro com Google.");
    }
  };

  return (
    <Flex justify="center" align="center" className="min-h-full">
      <FlexItem className="space-y-6 w-full">
        <Typography variant="h2">Crie sua conta</Typography>
        <Typography variant="body1">Comece agora gratuitamente.</Typography>

        <Form {...form}>
          <form
            className="w-full space-y-4"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <FormField
              name="name"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome</FormLabel>
                  <FormControl>
                    <Input
                      autoComplete="name"
                      placeholder="Seu nome"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="email"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>E-mail</FormLabel>
                  <FormControl>
                    <Input
                      autoComplete="email"
                      inputMode="email"
                      placeholder="Seu e-mail"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="password"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Senha</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      autoComplete="new-password"
                      placeholder="Crie uma senha"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="confirmPassword"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirmar senha</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      autoComplete="new-password"
                      placeholder="Repita a senha"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button className="w-full" type="submit" disabled={submitting}>
              {submitting ? (
                <Loader2 className="animate-spin" />
              ) : (
                "Criar conta"
              )}
            </Button>
          </form>
        </Form>

        <Button
          type="button"
          variant="secondary"
          onClick={signUpWithGoogle}
          disabled={submitting}
          className="w-full"
        >
          <GoogleIcon /> Continuar com Google
        </Button>

        <FlexRow justify="center" gap={2}>
          <Typography variant="body1" className="text-sm">
            Já tem conta?
          </Typography>
          <Link href="/sign-in" className="text-sm font-normal">
            Entrar
          </Link>
        </FlexRow>
      </FlexItem>
    </Flex>
  );
}
