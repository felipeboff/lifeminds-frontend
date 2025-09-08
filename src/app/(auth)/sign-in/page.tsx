"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Flex,
  FlexItem,
  FlexRow,
  Grid,
  GridItem,
} from "@/components/ui/layout";
import { Typography } from "@/components/ui/typography";
import { SubmitHandler, useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { authClient } from "@/lib/auth-client";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";
import GoogleIcon from "@/assets/icons/google";
import { useEffect } from "react";

const formSchema = z.object({
  email: z.email({ error: "Digite um e-mail válido." }),
  password: z
    .string()
    .trim()
    .min(6, { error: "A senha deve ter ao menos 6 caracteres." }),
});

type FormValues = z.infer<typeof formSchema>;

const SignInPage = () => {
  const router = useRouter();
  const sp = useSearchParams();

  useEffect(() => {
    const status = sp.get("status");

    if (status === "error") {
      toast.error("Não foi possível entrar", {
        description: "Tente novamente em instantes.",
      });
      return;
    }
  }, [router, sp]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const signInWithGoogle = async () => {
    const APP_URL = process.env.NEXT_PUBLIC_APP_URL;
    await authClient.signIn.social({
      provider: "google",
      callbackURL: `${APP_URL}/`,
      newUserCallbackURL: `${APP_URL}/`,
      errorCallbackURL: `${APP_URL}/sign-in?status=error&provider=google`,
    });
  };

  const onSubmit: SubmitHandler<FormValues> = async ({
    email,
    password,
  }: FormValues) => {
    const { data, error } = await authClient.signIn.email({ email, password });

    if (error) {
      return toast.error("Não foi possível acessar sua conta", {
        description: "E-mail ou senha incorretos",
      });
    }

    if (data.token) {
      toast.success("Login realizado com sucesso.");
      return router.replace("/");
    }
  };

  return (
    <Grid cols="grid-cols-3" gap={0} className="min-h-dvh">
      <GridItem colSpan={2}></GridItem>
      <GridItem
        colSpan={1}
        className="p-12 justify-center bg-primary-foreground text-primary"
      >
        <Flex justify="center" align="center" className="min-h-full">
          <FlexItem>
            <Typography variant="h2">Acesse sua conta</Typography>
            <Typography variant="body1">Faça login para continuar.</Typography>
          </FlexItem>
          <Form {...form}>
            <form className="w-full" onSubmit={form.handleSubmit(onSubmit)}>
              <Flex gap={4}>
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>E-mail</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Seu e-mail"
                          autoComplete="email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Senha</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Sua senha"
                          autoComplete="email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Link href={"/forget-password"} className="text-sm">
                  Esqueceu sua senha?
                </Link>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  Entrar
                </Button>
                <Button
                  type="button"
                  variant={"secondary"}
                  onClick={signInWithGoogle}
                  disabled={form.formState.isSubmitting}
                >
                  <GoogleIcon />
                  Continuar com Google
                </Button>
                <FlexRow justify="center" gap={2}>
                  <Typography variant="body1" className="text-sm">
                    Ainda não tem conta?
                  </Typography>
                  <Link
                    href={"/sign-up"}
                    aria-label="Ir para a página de cadastro e criar conta"
                    className="text-sm font-normal"
                  >
                    Criar conta
                  </Link>
                </FlexRow>
              </Flex>
            </form>
          </Form>
        </Flex>
      </GridItem>
    </Grid>
  );
};

export default SignInPage;
