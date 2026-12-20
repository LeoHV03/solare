
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import Cuenta from "../components/Cuenta";

type Section =
  | "Panel de control"
  | "Cuenta"
  | "Equipos"
  | "Torneos"
  | "Historial"
  | "XP y recompensas"
  | "Ayuda";

const menu = [
  { name: "Panel de control", icon: "▦" },
  { name: "Cuenta", icon: "♙" },
  { name: "Equipos", icon: "♧" },
  { name: "Torneos", icon: "♜" },
  { name: "Historial", icon: "◷" },
  { name: "XP y recompensas", icon: "✧" },
  { name: "Ayuda", icon: "?" },
] as const;

export default function Panel() {
  const router = useRouter();
  const [active, setActive] = useState<Section>("Panel de control");
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace("/login");
        return;
      }

      setUser(session.user);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.replace("/login");
        return;
      }

      setUser(session.user);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [router]);

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-gray-500">
        Cargando SOLARE...
      </main>
    );
  }

  const email = user?.email ?? "Usuario SOLARE";

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="flex w-[245px] shrink-0 flex-col border-r border-white/[0.07] px-5 py-7 max-md:w-[75px] max-md:px-3">

          <button
            onClick={() => router.push("/")}
            className="mb-12 px-2 text-left text-xl font-semibold tracking-[0.23em] text-gray-200"
          >
            <span className="max-md:hidden">SOLARE</span>
            <span className="hidden max-md:inline">S.</span>
          </button>

          <p className="mb-5 px-3 text-[10px] tracking-[0.25em] text-gray-600 max-md:hidden">
            ESPACIO PERSONAL
          </p>

          <nav className="flex flex-col gap-2">
            {menu.map((item) => {
              const selected = active === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => setActive(item.name)}
                  title={item.name}
                  className={`group flex w-full items-center gap-4 rounded-xl border px-3.5 py-3.5 text-left transition-all duration-300
                    ${
                      selected
                        ? "border-white/[0.17] bg-white/[0.035] shadow-[0_0_22px_rgba(198,166,107,0.10)]"
                        : "border-transparent hover:border-white/[0.17] hover:bg-white/[0.025] hover:shadow-[0_0_22px_rgba(198,166,107,0.10)]"
                    }`}
                >
                  <span
                    className={`relative flex h-7 w-7 shrink-0 items-center justify-center text-xl transition-all duration-300
                      ${
                        selected
                          ? "text-[#d2b77f] [filter:drop-shadow(0_0_9px_rgba(198,166,107,0.85))]"
                          : "text-gray-500 group-hover:text-[#d2b77f] group-hover:[filter:drop-shadow(0_0_9px_rgba(198,166,107,0.85))]"
                      }`}
                  >
                    <span
                      className={`pointer-events-none absolute inset-0 rounded-full bg-[#c6a66b]/25 blur-md transition-opacity duration-300
                        ${
                          selected
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-100"
                        }`}
                    />
                    <span className="relative z-10">{item.icon}</span>
                  </span>

                  <span
                    className={`whitespace-nowrap text-sm transition-colors max-md:hidden ${
                      selected ? "text-gray-200" : "text-gray-500"
                    }`}
                  >
                    {item.name}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto border-t border-white/[0.07] pt-5">
            <div className="mb-5 flex items-center gap-3 px-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-sm text-gray-400">
                {email.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 max-md:hidden">
                <p className="truncate text-xs text-gray-300">
                  {user?.user_metadata?.username ?? "Jugador"}
                </p>
                <p className="truncate text-[10px] text-gray-600">
                  {email}
                </p>
              </div>
            </div>

            <button
              onClick={logout}
              className="group flex w-full items-center gap-4 rounded-xl border border-transparent px-3.5 py-3 text-sm text-gray-500 transition hover:border-white/[0.17] hover:text-gray-300 hover:shadow-[0_0_20px_rgba(198,166,107,0.10)]"
            >
              <span className="text-lg transition group-hover:text-[#d2b77f] group-hover:[filter:drop-shadow(0_0_8px_rgba(198,166,107,0.8))]">
                ↪
              </span>
              <span className="max-md:hidden">Cerrar sesión</span>
            </button>
          </div>
        </aside>

        {/* CONTENIDO */}
        <section className="min-w-0 flex-1 px-6 py-8 sm:px-10 lg:px-14">

          <header className="mb-12 flex items-center justify-between border-b border-white/[0.07] pb-6">
            <div>
              <p className="text-[10px] tracking-[0.25em] text-gray-600">
                SOLARE / ESPACIO PERSONAL
              </p>
              <h1 className="mt-3 text-2xl font-light tracking-tight text-gray-200">
                {active}
              </h1>
            </div>

            <div className="rounded-xl border border-white/[0.08] px-4 py-2 text-xs text-gray-500">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-gray-500" />
              Cuenta activa
            </div>
          </header>

          {active === "Panel de control" && (
            <>
              <div className="mb-10">
                <h2 className="text-3xl font-light text-gray-200">
                  Bienvenido a SOLARE.
                </h2>
                <p className="mt-3 text-sm text-gray-500">
                  Aquí podrás gestionar tu actividad competitiva.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  ["Equipos", "0", "Tus equipos"],
                  ["Torneos", "0", "Participaciones"],
                  ["Victorias", "0", "Partidas ganadas"],
                  ["XP", "0", "Experiencia acumulada"],
                ].map(([label, value, description]) => (
                  <article
                    key={label}
                    className="rounded-2xl border border-white/[0.09] bg-white/[0.018] p-6 transition duration-300 hover:border-white/[0.17] hover:shadow-[0_0_25px_rgba(198,166,107,0.08)]"
                  >
                    <p className="text-xs text-gray-500">{label}</p>
                    <p className="mt-6 text-3xl font-light text-gray-200">
                      {value}
                    </p>
                    <p className="mt-2 text-xs text-gray-600">
                      {description}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-8 grid gap-5 xl:grid-cols-2">
                <article className="rounded-2xl border border-white/[0.09] bg-white/[0.018] p-7">
                  <h3 className="text-sm text-gray-300">
                    Actividad reciente
                  </h3>
                  <p className="mt-8 text-center text-sm text-gray-600">
                    Todavía no tienes actividad.
                  </p>
                </article>

                <article className="rounded-2xl border border-white/[0.09] bg-white/[0.018] p-7">
                  <h3 className="text-sm text-gray-300">
                    Próximos torneos
                  </h3>
                  <p className="mt-8 text-center text-sm text-gray-600">
                    Próximamente podrás ver tus próximos desafíos.
                  </p>
                </article>
              </div>
            </>
          )}

          {active === "Cuenta" && <Cuenta />}
          {active === "Equipos" && (
            <article className="rounded-2xl border border-white/[0.09] bg-white/[0.018] p-8">
              <h2 className="text-lg font-light text-gray-200">
                Tus equipos
              </h2>
              <p className="mt-5 text-sm text-gray-500">
                Aquí podrás crear equipos, invitar jugadores y gestionar tu plantilla.
              </p>
            </article>
          )}

          {active === "Torneos" && (
            <article className="rounded-2xl border border-white/[0.09] bg-white/[0.018] p-8">
              <h2 className="text-lg font-light text-gray-200">
                Torneos disponibles
              </h2>
              <p className="mt-5 text-sm text-gray-500">
                Aquí encontrarás las competiciones de SOLARE y tus inscripciones.
              </p>
            </article>
          )}

          {active === "Historial" && (
            <article className="rounded-2xl border border-white/[0.09] bg-white/[0.018] p-8">
              <h2 className="text-lg font-light text-gray-200">
                Tu historial
              </h2>
              <p className="mt-5 text-sm text-gray-500">
                Tus resultados y participaciones aparecerán aquí.
              </p>
            </article>
          )}

          {active === "XP y recompensas" && (
            <article className="rounded-2xl border border-white/[0.09] bg-white/[0.018] p-8">
              <h2 className="text-lg font-light text-gray-200">
                XP y recompensas
              </h2>
              <p className="mt-5 text-sm text-gray-500">
                Próximamente podrás consultar tu experiencia y recompensas.
              </p>
            </article>
          )}

          {active === "Ayuda" && (
            <article className="rounded-2xl border border-white/[0.09] bg-white/[0.018] p-8">
              <h2 className="text-lg font-light text-gray-200">
                Centro de ayuda
              </h2>
              <p className="mt-5 text-sm text-gray-500">
                Aquí encontrarás respuestas y soporte para utilizar SOLARE.
              </p>
            </article>
          )}

          <footer className="mt-16 border-t border-white/[0.07] pt-6">
            <p className="text-[10px] tracking-wide text-gray-700">
              © 2026 SOLARE. TODOS LOS DERECHOS RESERVADOS.
            </p>
          </footer>
        </section>
      </div>
    </main>
  );
}
