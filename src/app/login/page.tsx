
"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (error) {
      setMessage("Correo o contraseña incorrectos.");
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="text-[#D6B779] text-sm tracking-[0.3em] font-semibold"
        >
          SOLARE
        </Link>

        <div className="mt-10 mb-8">
          <p className="text-[#BFA16A] text-xs tracking-[0.3em] mb-3">
            WELCOME BACK
          </p>

          <h1 className="text-4xl font-semibold tracking-tight">
            Bienvenido de nuevo.
          </h1>

          <p className="text-neutral-400 mt-3 text-sm">
            Inicia sesión y continúa tu camino competitivo.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-sm text-neutral-300">
              Correo electrónico
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@ejemplo.com"
              required
              className="mt-2 w-full rounded-lg border border-neutral-800 bg-[#141414] px-4 py-3 outline-none focus:border-[#BFA16A]"
            />
          </div>

          <div>
            <div className="flex justify-between items-center">
              <label className="text-sm text-neutral-300">
                Contraseña
              </label>

              <Link
                href="/recuperar"
                className="text-xs text-[#D6B779] hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Tu contraseña"
              required
              className="mt-2 w-full rounded-lg border border-neutral-800 bg-[#141414] px-4 py-3 outline-none focus:border-[#BFA16A]"
            />
          </div>

          {message && (
            <p className="text-sm text-red-400">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#C5A46D] py-3 font-semibold text-black transition hover:bg-[#D8BD83] disabled:opacity-50"
          >
            {loading ? "Iniciando sesión..." : "Iniciar sesión"}
          </button>
        </form>

        <p className="text-center text-sm text-neutral-500 mt-7">
          ¿No tienes una cuenta?{" "}
          <Link href="/registro" className="text-[#D6B779] hover:underline">
            Regístrate
          </Link>
        </p>

        <p className="text-center text-xs text-neutral-600 mt-10">
          © 2026 SOLARE. Todos los derechos reservados.
        </p>
      </div>
    </main>
  );
}
