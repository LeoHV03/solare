
"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";
import Link from "next/link";

export default function Registro() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [emailExists, setEmailExists] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setEmailExists(false);
    setSuccess(false);

    if (username.trim().length < 3) {
      setMessage("El nombre debe tener al menos 3 caracteres.");
      return;
    }

    if (password.length < 8) {
      setMessage("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          username: username.trim(),
        },
      },
    });

    setLoading(false);

    if (error) {
      if (
        error.code === "user_already_exists" ||
        error.message.toLowerCase().includes("already registered")
      ) {
        setEmailExists(true);
        setMessage("Este correo ya está registrado.");
      } else {
        setMessage("No se pudo crear la cuenta. Inténtalo nuevamente.");
      }
      return;
    }

    // Supabase devuelve identidades vacías cuando el correo ya existe.
    if (data.user && data.user.identities?.length === 0) {
      setEmailExists(true);
      setMessage("Este correo ya está registrado.");
      return;
    }

    setSuccess(true);
    setMessage(
      "¡Cuenta creada! Revisa tu correo para confirmar tu dirección."
    );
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
            CREATE YOUR ACCOUNT
          </p>

          <h1 className="text-4xl font-semibold tracking-tight">
            Únete a SOLARE.
          </h1>

          <p className="text-neutral-400 mt-3 text-sm">
            Crea tu cuenta y comienza tu camino competitivo.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="text-sm text-neutral-300">
              Nombre de jugador
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Tu nombre"
              required
              minLength={3}
              maxLength={20}
              className="mt-2 w-full rounded-lg border border-neutral-800 bg-[#141414] px-4 py-3 outline-none focus:border-[#BFA16A]"
            />
          </div>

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
            <label className="text-sm text-neutral-300">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 8 caracteres"
              required
              minLength={8}
              className="mt-2 w-full rounded-lg border border-neutral-800 bg-[#141414] px-4 py-3 outline-none focus:border-[#BFA16A]"
            />
          </div>

          {message && (
            <div>
              <p
                className={`text-sm ${
                  emailExists
                    ? "text-red-400"
                    : success
                    ? "text-[#D6B779]"
                    : "text-red-400"
                }`}
              >
                {message}
              </p>

              {emailExists && (
                <Link
                  href="/login"
                  className="mt-2 inline-block text-sm text-[#D6B779] hover:underline"
                >
                  Iniciar sesión →
                </Link>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#C5A46D] py-3 font-semibold text-black transition hover:bg-[#D8BD83] disabled:opacity-50"
          >
            {loading ? "Creando cuenta..." : "Crear cuenta"}
          </button>
        </form>

        <p className="text-center text-sm text-neutral-500 mt-7">
          ¿Ya tienes una cuenta?{" "}
          <Link href="/login" className="text-[#D6B779] hover:underline">
            Inicia sesión
          </Link>
        </p>

        <p className="text-center text-xs text-neutral-600 mt-10">
          © 2026 SOLARE. Todos los derechos reservados.
        </p>
      </div>
    </main>
  );
}
