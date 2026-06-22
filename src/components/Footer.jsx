import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-zinc-950 border-t border-zinc-900/80 text-zinc-400 py-16 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 items-start">
        <div className="space-y-4">
          <div className="flex flex-col">
            <h3 className="font-serif text-3xl font-light tracking-wide text-white m-0">
              <span className="font-bold text-red-600 drop-shadow-[0_2px_8px_rgba(220,38,38,0.3)]">
                Brava
              </span>
            </h3>
            <span className="text-[10px] font-sans font-light tracking-[0.3em] text-zinc-500 uppercase mt-1">
              Restaurante
            </span>
          </div>
          <p className="text-xs md:text-sm font-light text-zinc-500 leading-relaxed max-w-xs">
            Unindo a intensidade das pimentas artesanais à sofisticação da
            culinária de pub bem aqui em Guarapuava.
          </p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-bold tracking-[0.2em] text-amber-500 uppercase">
            Funcionamento
          </h4>
          <ul className="space-y-3 text-xs md:text-sm font-light text-zinc-400">
            <li className="flex justify-between border-b border-zinc-900 pb-1.5">
              <span className="text-zinc-500">Terça a Quinta</span>
              <span className="text-zinc-300 font-medium font-mono">
                18:00 – 23:30
              </span>
            </li>
            <li className="flex justify-between border-b border-zinc-900 pb-1.5">
              <span className="text-zinc-500">Sexta e Sábado</span>
              <span className="text-zinc-300 font-medium font-mono">
                18:00 – 00:30
              </span>
            </li>
            <li className="flex justify-between pb-1">
              <span className="text-zinc-500">Domingo</span>
              <span className="text-zinc-300 font-medium font-mono">
                18:00 – 23:00
              </span>
            </li>
          </ul>
        </div>

        <div className="space-y-4 md:justify-self-end w-full md:w-auto">
          <h4 className="text-xs font-bold tracking-[0.2em] text-amber-500 uppercase md:text-right">
            Onde Estamos
          </h4>
          <div className="space-y-4 text-xs md:text-sm font-light md:text-right">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Rua+Nereu+Ramos+1908+Guarapuava"
              target="_blank"
              rel="noreferrer"
              className="block group"
            >
              <span className="text-zinc-300 group-hover:text-amber-500 transition-colors">
                Rua Nereu Ramos, nº 1908
              </span>
              <span className="block text-zinc-500 text-xs">
                Bairro Dos Estados — Guarapuava - PR
              </span>
              <span className="block text-zinc-600 text-[11px] mt-1 group-hover:text-zinc-400 transition-colors">
                Clique para abrir no mapa ↗
              </span>
            </a>

            <div className="pt-2 flex gap-4 justify-start md:justify-end">
              <a
                href="https://www.instagram.com/pimentabravaculinaria/"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-zinc-500 hover:text-white tracking-wider uppercase border-b border-zinc-800 hover:border-zinc-400 pb-0.5 transition-all"
              >
                Instagram
              </a>
              <a
                href="https://wa.me/5542988716362"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-zinc-500 hover:text-white tracking-wider uppercase border-b border-zinc-800 hover:border-zinc-400 pb-0.5 transition-all"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-zinc-900/60 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-zinc-600 font-light">
        <p>
          © {new Date().getFullYear()} Brava Restaurante. Todos os direitos
          reservados.
        </p>
        <p className="tracking-wide">
          Designed by{" "}
          <span className="text-zinc-500 hover:text-zinc-400 transition-colors font-normal cursor-pointer">
            https://github.com/paulosrgf
          </span>
        </p>
      </div>
    </footer>
  );
}
