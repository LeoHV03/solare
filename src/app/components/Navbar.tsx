
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const menuStyle =
    "rounded-lg border border-white/10 bg-black/95 shadow-[0_10px_35px_rgba(0,0,0,0.6)] backdrop-blur-2xl";

  const itemStyle =
    "flex items-center justify-between rounded-lg px-4 py-3 text-sm text-gray-400 transition duration-300 hover:border hover:border-white/20 hover:shadow-[0_0_14px_rgba(198,166,107,0.13)] hover:text-gray-300";

  return (
    <header className="relative z-50 border-b border-white/[0.08] bg-black">
      <nav className="mx-auto flex max-w-[1450px] items-center justify-between px-6 py-5 sm:px-10">

        {/* LOGO */}
        <Link
          href="/"
          className="text-xl font-semibold tracking-[0.24em] text-gray-200 transition hover:shadow-[0_0_18px_rgba(198,166,107,0.12)]"
        >
          SOLARE<span className="text-gray-400">.</span>
        </Link>

        {/* NAVEGACIÓN */}
        <div className="hidden items-center gap-10 md:flex">

          <Link href="/" className={itemStyle}>
            Inicio
          </Link>

          {/* TORNEOS */}
          <div
            className="relative"
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              onClick={() =>
                setOpenMenu(openMenu === "torneos" ? null : "torneos")
              }
              aria-expanded={openMenu === "torneos"}
              className={`${itemStyle} gap-2 border border-transparent`}
            >
              Torneos
              <span className="text-xs text-gray-500">⌄</span>
            </button>

            {openMenu === "torneos" && (
              <div className={`${menuStyle} absolute left-0 top-full mt-3 w-56 p-2`}>
                <Link
                  href="/#torneos"
                  onClick={() => setOpenMenu(null)}
                  className={itemStyle}
                >
                  SOLARE OPEN <span className="text-xs">↗</span>
                </Link>

                <Link
                  href="/#torneos"
                  onClick={() => setOpenMenu(null)}
                  className={itemStyle}
                >
                  SOLARE PREMIUM <span className="text-xs">↗</span>
                </Link>

                <Link
                  href="/torneos"
                  onClick={() => setOpenMenu(null)}
                  className={itemStyle}
                >
                  Ver todos <span className="text-xs">↗</span>
                </Link>
              </div>
            )}
          </div>

          {/* NOSOTROS */}
          <div
            className="relative"
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              onClick={() =>
                setOpenMenu(openMenu === "nosotros" ? null : "nosotros")
              }
              aria-expanded={openMenu === "nosotros"}
              className={`${itemStyle} gap-2 border border-transparent`}
            >
              Nosotros
              <span className="text-xs text-gray-500">⌄</span>
            </button>

            {openMenu === "nosotros" && (
              <div className={`${menuStyle} absolute left-0 top-full mt-3 w-52 p-2`}>
                <Link
                  href="/#nosotros"
                  onClick={() => setOpenMenu(null)}
                  className={itemStyle}
                >
                  Sobre SOLARE <span className="text-xs">↗</span>
                </Link>

                <Link
                  href="/#contactos"
                  onClick={() => setOpenMenu(null)}
                  className={itemStyle}
                >
                  Contactos <span className="text-xs">↗</span>
                </Link>
              </div>
            )}
          </div>

          <Link href="/#contactos" className={itemStyle}>
            Contactos
          </Link>
        </div>

        {/* CUENTA */}
        <div className="flex items-center gap-3">
          {!loading &&
            (user ? (
              <Link
                href="/panel"
                className="rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm text-gray-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition hover:border-white/25 hover:shadow-[0_0_16px_rgba(198,166,107,0.14)]"
              >
                Mi cuenta
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-lg border border-white/10 px-4 py-2.5 text-xs text-gray-400 transition hover:border-white/25 hover:shadow-[0_0_14px_rgba(198,166,107,0.12)]"
                >
                  Iniciar sesión
                </Link>

                <Link
                  href="/registro"
                  className="rounded-lg border border-white/20 bg-white/[0.08] px-5 py-2.5 text-xs text-gray-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition hover:border-white/30 hover:shadow-[0_0_16px_rgba(198,166,107,0.14)]"
                >
                  Registrarse
                </Link>
              </>
            ))}
        </div>
      </nav>
    </header>
  );
}
