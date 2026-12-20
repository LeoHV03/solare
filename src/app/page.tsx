
import Link from "next/link";
import Navbar from "./components/Navbar";

const tournaments = [
  {
    number: "01",
    name: "SOLARE OPEN",
    type: "GRATUITO",
    description: "Compite con tu equipo y consigue tu clasificación.",
    prize: "Clasificación",
  },
  {
    number: "02",
    name: "SOLARE PREMIUM",
    type: "PREMIUM",
    description: "Demuestra tu nivel y compite por el premio.",
    prize: "US$100",
  },
];

export default function Home() {
  return (
<main className="min-h-screen overflow-hidden bg-black text-white">      <Navbar />

      <div className="mx-auto max-w-[1450px] px-6 sm:px-10">

        {/* PORTADA */}
        <section className="relative grid min-h-[680px] items-center gap-6 py-16 lg:grid-cols-[1.1fr_0.9fr]">

          <div className="pointer-events-none absolute left-[15%] top-[20%] h-80 w-80 rounded-full bg-[#777777]/[0.08] blur-[130px]" />

          {/* IMAGEN */}
          <div className="relative flex min-h-[350px] items-center justify-center sm:min-h-[540px]">
            <img
              src="/solare-black-hole.jpeg"
              alt="Agujero negro"
              className="relative z-10 max-h-[560px] w-full object-contain"
            />
          </div>

          {/* TEXTO */}
          <div className="relative z-10 py-10 lg:pl-8">

            <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.07] px-5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_8px_30px_rgba(0,0,0,0.3)] backdrop-blur-2xl">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d5bd91] shadow-[0_0_10px_#d5bd91]" />
              <span className="text-[10px] tracking-[0.3em] text-gray-300">
                SOLARE GAMING
              </span>
            </div>

            <p className="mb-5 text-xs tracking-[0.35em] text-gray-500">
              COMPETICIONES DE ESPORTS
            </p>

            <h1 className="text-5xl font-light leading-[1.12] tracking-[-0.055em] sm:text-6xl xl:text-[76px]">
              Torneos de
              <span className="mt-1 block font-light text-white">
                VALORANT.
              </span>
            </h1>

            <p className="mt-8 max-w-lg text-base font-light leading-8 text-gray-400 sm:text-lg">
              Compite con jugadores de toda Latinoamérica.
              Forma tu equipo, participa en competiciones y demuestra
              de qué eres capaz.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="#torneos"
                className="group relative overflow-hidden rounded-xl border border-white/25 bg-gradient-to-b from-white/[0.17] to-white/[0.06] px-7 py-4 text-sm font-medium tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_35px_rgba(255,255,255,0.06)] backdrop-blur-2xl transition duration-300 hover:border-white/40 hover:from-white/[0.23] hover:to-white/[0.10] hover:shadow-[0_0_35px_rgba(255,255,255,0.10)]"
              >
                Explorar torneos
                <span className="ml-3 text-gray-400 transition group-hover:translate-x-1 group-hover:text-white">↗</span>
              </Link>

              <Link
                href="/registro"
                className="rounded-xl border border-white/[0.13] bg-white/[0.035] px-7 py-4 text-sm font-light tracking-wide text-gray-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl transition duration-300 hover:border-white/30 hover:bg-white/[0.09] hover:text-white"
              >
                Crear cuenta
              </Link>

            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-light text-gray-500">
              <span>Competiciones abiertas</span>
              <span className="text-gray-700">•</span>
              <span>Premios en efectivo</span>
              <span className="text-gray-700">•</span>
              <span>Comunidad LATAM</span>
            </div>
          </div>
        </section>

        {/* TORNEOS */}
        <section id="torneos" className="border-t border-white/[0.09] py-24">

          <div className="mb-12 flex items-end justify-between gap-4">
            <div>
              <p className="mb-4 text-[10px] tracking-[0.35em] text-[#c6ae80]">
                COMPETICIONES
              </p>

              <h2 className="text-3xl font-light tracking-[-0.04em] sm:text-4xl">
                Encuentra tu próximo torneo.
              </h2>

              <p className="mt-4 text-sm font-light text-gray-500">
                El siguiente desafío comienza aquí.
              </p>
            </div>

            <Link
              href="/torneos"
              className="hidden text-sm font-light text-gray-400 transition hover:text-white sm:block"
            >
              Ver todos ↗
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {tournaments.map((tournament) => (
              <article
                key={tournament.number}
                className="group relative isolate overflow-hidden rounded-2xl border border-white/[0.14] bg-gradient-to-br from-white/[0.10] via-white/[0.045] to-white/[0.015] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-2xl transition duration-500 hover:-translate-y-1 hover:border-white/25 hover:from-white/[0.14] hover:to-white/[0.04]"
              >

                <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full bg-white/[0.07] blur-[90px] transition duration-500 group-hover:bg-white/[0.12]" />

                <div className="flex items-center justify-between">
                  <span className="text-xs font-light tracking-[0.2em] text-gray-500">
                    {tournament.number} / VALORANT
                  </span>

                  <span className="rounded-full border border-white/15 bg-white/[0.07] px-4 py-1.5 text-[10px] tracking-[0.18em] text-gray-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
                    {tournament.type}
                  </span>
                </div>

                <h3 className="mt-14 text-3xl font-light tracking-[-0.04em]">
                  {tournament.name}
                  <span className="text-[#c6ae80]">.</span>
                </h3>

                <p className="mt-4 max-w-md text-sm font-light leading-7 text-gray-400">
                  {tournament.description}
                </p>

                <div className="mt-12 flex items-center justify-between border-t border-white/[0.12] pt-6">
                  <div>
                    <p className="text-[10px] tracking-[0.25em] text-gray-500">
                      PREMIO
                    </p>

                    <p className="mt-2 text-sm font-light text-gray-200">
                      {tournament.prize}
                    </p>
                  </div>

                  <span className="rounded-lg border border-white/[0.13] bg-white/[0.06] px-4 py-3 text-[10px] tracking-[0.16em] text-gray-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition group-hover:border-white/25 group-hover:bg-white/[0.10] group-hover:text-white">
                    PRÓXIMAMENTE
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="flex flex-col justify-between gap-5 border-t border-white/[0.09] py-9 sm:flex-row sm:items-center">
          <Link
            href="/"
            className="text-xl font-light tracking-[0.25em]"
          >
            SOLARE<span className="text-[#c6ae80]">.</span>
          </Link>

          <p className="text-xs font-light text-gray-600">
            © 2026 SOLARE. Todos los derechos reservados.
          </p>

          <p className="text-xs font-light tracking-wide text-gray-400">
            Compite. Progresa. Destaca.
          </p>
        </footer>
      </div>
    </main>
  );
}
