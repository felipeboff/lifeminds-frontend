"use client";

import { authClient } from "@/lib/auth-client";
import React, { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("Felipe");
  const [loading, setLoading] = useState<"in" | "up" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading("in");
    try {
      const { error } = await authClient.signIn.email({ email, password });
      if (error) throw error;
      // Session is set via cookies; redirect to your app area
      window.location.href = "/dashboard";
    } catch (err: any) {
      setError(err?.message ?? "Falha ao entrar.");
    } finally {
      setLoading(null);
    }
  }

  async function handleSignUp(e: React.MouseEvent) {
    e.preventDefault();
    setError(null);
    setLoading("up");
    try {
      const { error } = await authClient.signUp.email({
        email,
        password,
        name,
      });
      if (error) throw error;
      window.location.href = "/dashboard";
    } catch (err: any) {
      setError(err?.message ?? "Falha no cadastro.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-lg p-6">
        <h1 className="text-2xl font-semibold tracking-tight">Acessar conta</h1>
        <p className="text-sm text-gray-500 mt-1">Use seu e-mail e senha.</p>

        <form className="mt-6 space-y-4" onSubmit={handleSignIn}>
          <div>
            <label className="block text-sm font-medium">E-mail</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              placeholder="voce@exemplo.com"
              autoComplete="email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Senha</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black"
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading !== null}
            className="w-full rounded-xl bg-black py-2.5 text-white font-medium disabled:opacity-60"
          >
            {loading === "in" ? "Entrando…" : "Entrar"}
          </button>

          <button
            onClick={handleSignUp}
            disabled={loading !== null}
            className="w-full rounded-xl border border-gray-300 py-2.5 font-medium disabled:opacity-60"
          >
            {loading === "up" ? "Cadastrando…" : "Criar conta"}
          </button>
        </form>

        <footer className="mt-6 text-xs text-gray-500">
          <p>
            Dica: defina <code>VITE_API_URL</code> para o endpoint do seu
            backend (ex.: <code>http://localhost:3000</code>). Certifique-se de
            que o servidor habilite CORS com <code>credentials</code> e que o
            client use <code>fetchOptions.credentials = "include"</code>.
          </p>
        </footer>
      </div>
    </div>
  );
}
