"use client";

import { Flex, FlexItem, FlexRow } from "@/components/ui/layout";
import { Typography } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";
import GoogleIcon from "@/assets/icons/google";
import Link from "next/link";
import { toast } from "sonner";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { signIn } from "@/actions/auth/sign-in"; // mantém tua action server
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
      toast.success(`Login realizado com sucesso.`);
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
      await signIn(values);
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
      await authClient.signIn.social({
        provider: "google",
        callbackURL: `${APP_URL}/sign-in?status=success&provider=google`,
        newUserCallbackURL: `${APP_URL}/sign-in?status=newUser&provider=google`,
        errorCallbackURL: `${APP_URL}/sign-in?status=error&provider=google`,
      });
    } catch {
      toast.error("Falha ao iniciar login com Google.");
    }
  };

  const submitting = form.formState.isSubmitting;

  return (
    <Flex justify="center" align="center" className="min-h-full">
      <FlexItem className="space-y-6 w-full">
        <Typography variant="h2">Acesse sua conta</Typography>
        <Typography variant="body1">Faça login para continuar.</Typography>

        <Form {...form}>
          <form
            className="w-full space-y-4"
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
              <Link href="/forget-password" className="text-sm">
                Esqueceu sua senha?
              </Link>
            </div>

            <Button className="w-full" type="submit" disabled={submitting}>
              {submitting ? <Loader2 className="animate-spin" /> : "Entrar"}
            </Button>
          </form>
        </Form>

        <Button
          type="button"
          variant="secondary"
          onClick={signInWithGoogle}
          disabled={submitting}
          className="w-full"
        >
          <GoogleIcon /> Continuar com Google
        </Button>

        <FlexRow justify="center" gap={2}>
          <Typography variant="body1" className="text-sm">
            Ainda não tem conta?
          </Typography>
          <Link href="/sign-up" className="text-sm font-normal">
            Criar conta
          </Link>
        </FlexRow>
      </FlexItem>
    </Flex>
  );
}
