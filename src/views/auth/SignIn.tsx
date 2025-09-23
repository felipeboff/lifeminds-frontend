"use client";

import { Button } from "@/components/ui/button";
import GoogleIcon from "@/assets/icons/google";
import Link from "next/link";
import { toast } from "sonner";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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

const schema = z.object({
  email: z.email("Digite um e-mail válido."),
  password: z.string().trim().min(6, "A senha deve ter ao menos 6 caracteres."),
});
type SignInValues = z.infer<typeof schema>;

export default function SignIn() {
  const router = useRouter();
  const sp = useSearchParams();

  const form = useForm<SignInValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
    mode: "onSubmit",
  });

  useEffect(() => {
    const status = sp.get("status");
    if (!status) return;

    if (status === "success") {
      toast.success("Login realizado com sucesso.");
      router.replace("/");
    } else if (status === "newUser") {
      toast.success("Conta criada com sucesso.");
      router.replace("/");
    } else if (status === "error") {
      toast.error("Não foi possível entrar", {
        description: "Tente novamente em instantes.",
      });
    }
  }, [sp, router]);

  const onEmailPassword = async (values: SignInValues) => {
    try {
      const { error } = await authClient.signIn.email(values);
      if (error) throw new Error();
      toast.success("Login realizado com sucesso.");
      router.replace("/");
    } catch {
      toast.error("Não foi possível acessar sua conta", {
        description: "E-mail ou senha incorretos",
      });
    }
  };

  const signInWithGoogle = async () => {
    try {
      const APP_URL = process.env.NEXT_PUBLIC_APP_URL;
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: `${APP_URL}/sign-in?status=success&provider=google`,
        newUserCallbackURL: `${APP_URL}/sign-in?status=newUser&provider=google`,
        errorCallbackURL: `${APP_URL}/sign-in?status=error&provider=google`,
      });
      if (error) throw new Error();
    } catch {
      toast.error("Falha ao iniciar login com Google.");
    }
  };

  const submitting = form.formState.isSubmitting;

  return (
    <div className="flex flex-col justify-center items-center min-h-full w-full">
      <div className="flex flex-col gap-6 w-full">
        <div className="flex flex-col gap-2">
          <HeadingPage>Acesse sua conta</HeadingPage>
          <Paragraph className="text-gray-500">
            Faça login para continuar.
          </Paragraph>
        </div>

        <Form {...form}>
          <form
            className="w-full flex flex-col gap-4"
            onSubmit={form.handleSubmit(onEmailPassword)}
          >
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
                      autoComplete="current-password"
                      placeholder="Sua senha"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="text-right">
              <TextLink href="/forget-password" className="text-sm">
                Esqueceu sua senha?
              </TextLink>
            </div>

            <Button className="w-full" type="submit" disabled={submitting}>
              {submitting ? <Loader2 className="animate-spin" /> : "Entrar"}
            </Button>

            <Button
              type="button"
              variant="secondary"
              onClick={signInWithGoogle}
              disabled={submitting}
              className="w-full"
            >
              <GoogleIcon /> Continuar com Google
            </Button>
          </form>
        </Form>

        <div className="flex flex-row gap-1 justify-center">
          <span className="text-sm font-normal">Ainda não tem conta?</span>
          <TextLink href="/sign-up" className="text-sm font-normal">
            Criar conta
          </TextLink>
        </div>
      </div>
    </div>
  );
}
