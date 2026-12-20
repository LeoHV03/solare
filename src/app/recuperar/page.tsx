
"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";

export default function Recuperar() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRecover(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo: `${window.location.origin}/restablecer`,
      }
    );

    setLoading(false);

    if (error) {
      setMessage("No se pudo enviar el correo. Inténtalo nuevamente.");
      return;
    }

    setMessage("Si el correo está registrado, recibirás un enlace para cambiar tu contraseña.");
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="text-[#D6B779] text-sm tracking-[0.3em] font-semibold">
          SOLARE
        </Link>

        <div className="mt-10 mb-8">
          <p className="text-[#BFA16A] text-xs tracking-[0.3em] mb-3">
            ACCOUNT RECOVERY
          </p>

          <h1 className="text-4xl font-semibold tracking-tight">
            Recupera tu cuenta.
          </h1>

          <p className="text-neutral-400 mt-3 text-sm">
            Introduce tu correo y te enviaremos un enlace para restablecer tu contraseña.
          </p>
        </div>

        <form onSubmit={handleRecover} className="space-y-5">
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

          {message && (
            <p className="text-sm text-[#D6B779]">{message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#C5A46D] py-3 font-semibold text-black transition hover:bg-[#D8BD83] disabled:opacity-50"
          >
            {loading ? "Enviando..." : "Enviar enlace"}
          </button>
        </form>

        <p className="text-center text-sm text-neutral-500 mt-7">
          ¿Recuerdas tu contraseña?{" "}
          <Link href="/login" className="text-[#D6B779] hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </main>
  );
}
