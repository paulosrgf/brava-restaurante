import React from "react";

export default function About() {
  return (
    <section className="relative w-full bg-zinc-950 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-red-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[1px] bg-amber-500"></span>
            <span className="text-xs font-bold tracking-[0.3em] text-amber-500 uppercase">
              Nossa Essência
            </span>
          </div>

          <h2 className="font-serif text-3xl md:text-5xl font-light text-zinc-100 leading-tight">
            Uma experiência para quem desafia o{" "}
            <span className="font-semibold italic text-amber-500 drop-shadow-[0_2px_8px_rgba(245,158,11,0.2)]">
              sabor
            </span>
            .
          </h2>

          <div className="space-y-4 text-zinc-400 font-light tracking-wide leading-relaxed text-sm md:text-base">
            <p>
              O Brava Restaurante nasceu da vontade de trazer para Guarapuava um
              conceito que une a rusticidade de um legítimo pub à alta
              gastronomia artesanal. Cada detalhe do nosso ambiente foi pensado
              para criar uma atmosfera imersiva e acolhedora.
            </p>
            <p>
              Nossos burgers e porções não são apenas pratos, são composições
              autorais. Selecionamos cortes de carnes premium e desenvolvemos
              combinações que equilibram perfeitamente a intensidade dos
              temperos com o ponto perfeito da grelha.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-zinc-900">
            <div>
              <h4 className="font-serif text-lg text-zinc-200 font-medium mb-1">
                Cortes Premium
              </h4>
              <p className="text-xs text-zinc-500 font-light">
                Blend artesanal preparado diariamente.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-lg text-zinc-200 font-medium mb-1">
                Ambiente Único
              </h4>
              <p className="text-xs text-zinc-500 font-light">
                O clima ideal para reunir quem importa.
              </p>
            </div>
          </div>
        </div>

        <div className="relative group lg:justify-self-end">
          <div className="absolute -inset-3 rounded-2xl border border-zinc-800 transition-transform duration-500 group-hover:scale-[1.02] pointer-events-none" />

          <div className="relative overflow-hidden rounded-xl shadow-2xl shadow-black/80 aspect-[4/3] w-full max-w-lg">
            <img
              src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1000"
              alt="Ambiente Brava Restaurante"
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
