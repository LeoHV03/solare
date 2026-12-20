
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function Restablecer() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleReset(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Las contraseñas no coinciden.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      setMessage("El enlace no es válido o ha caducado. Solicita uno nuevo.");
      return;
    }

    setMessage("¡Contraseña actualizada correctamente!");

    setTimeout(() => {
      router.push("/login");
    }, 2000);
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="text-[#D6B779] text-sm tracking-[0.3em] font-semibold">
          SOLARE
        </Link>

        <div className="mt-10 mb-8">
          <p className="text-[#BFA16A] text-xs tracking-[0.3em] mb-3">
            NEW PASSWORD
          </p>

          <h1 className="text-4xl font-semibold tracking-tight">
            Nueva contraseña.
          </h1>

          <p className="text-neutral-400 mt-3 text-sm">
            Elige una nueva contraseña para recuperar el acceso a tu cuenta.
          </p>
        </div>

        <form onSubmit={handleReset} className="space-y-5">
          <div>
            <label className="text-sm text-neutral-300">
              Nueva contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 8 caracteres"
              minLength={8}
              required
              className="mt-2 w-full rounded-lg border border-neutral-800 bg-[#141414] px-4 py-3 outline-none focus:border-[#BFA16A]"
            />
          </div>

          <div>
            <label className="text-sm text-neutral-300">
              Confirmar contraseña
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repite tu contraseña"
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
            {loading ? "Actualizando..." : "Cambiar contraseña"}
          </button>
        </form>
      </div>
    </main>
  );
}
