"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import GoogleIcon from "@/assets/icons/google";
import { authClient } from "@/lib/auth-client";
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
import { HeadingPage, Paragraph, TextLink } from "@/components/ui/typography";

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
      await authClient.signUp.email(values);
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
    <div className="flex flex-col justify-center items-center min-h-full w-full">
      <div className="flex flex-col gap-6 w-full">
        <div className="flex flex-col gap-2">
          <HeadingPage>Crie sua conta</HeadingPage>
          <Paragraph className="text-gray-500">
            Comece agora gratuitamente.
          </Paragraph>
        </div>

        <Form {...form}>
          <form
            className="flex flex-col gap-4"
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

            <Button
              type="button"
              variant="secondary"
              onClick={signUpWithGoogle}
              disabled={submitting}
              className="w-full"
            >
              <GoogleIcon /> Continuar com Google
            </Button>
          </form>
        </Form>

        <div className="flex flex-row gap-1 justify-center">
          <span className="text-sm font-normal">Já tem conta?</span>
          <TextLink href="/sign-in" className="text-sm font-normal">
            Entrar
          </TextLink>
        </div>
      </div>
    </div>
  );
}
