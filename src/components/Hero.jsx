import React, { useEffect, useState } from "react";

export default function Hero({ onOpenDelivery }) {
  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartAnimation(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-[85vh] w-full overflow-hidden bg-zinc-950">
      <div
        className="absolute inset-0 bg-cover bg-center transform scale-105"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1600")',
        }}
      />

      <div className="absolute inset-0 bg-zinc-950/75 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-zinc-950/30" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <span
          className={`text-xs font-bold tracking-[0.4em] text-amber-500 uppercase mb-4 block reveal-item ${
            startAnimation ? "reveal-active" : ""
          }`}
          style={{ transitionDelay: "100ms" }}
        >
          Experiência Gastronômica
        </span>

        <div
          className={`mb-6 flex flex-col items-center reveal-item ${
            startAnimation ? "reveal-active" : ""
          }`}
          style={{ transitionDelay: "300ms" }}
        >
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light tracking-wide text-white drop-shadow-lg m-0 whitespace-nowrap">
            <span className="font-bold text-red-600 drop-shadow-[0_2px_10px_rgba(220,38,38,0.4)]">
              Brava
            </span>
          </h1>
          <span className="text-sm sm:text-base font-sans font-light tracking-[0.25em] text-zinc-400 uppercase mt-2 block">
            Restaurante
          </span>
        </div>

        <p
          className={`text-zinc-300 text-xs sm:text-sm md:text-base max-w-md tracking-wide font-light mb-10 leading-relaxed drop-shadow reveal-item ${
            startAnimation ? "reveal-active" : ""
          }`}
          style={{ transitionDelay: "500ms" }}
        >
          Onde a intensidade do sabor encontra a tradição de Guarapuava. Burgers
          artesanais e cortes selecionados.
        </p>

        <div
          className={`flex flex-col sm:flex-row gap-4 w-full justify-center items-center reveal-item ${
            startAnimation ? "reveal-active" : ""
          }`}
          style={{ transitionDelay: "700ms" }}
        >
          <button
            onClick={onOpenDelivery}
            className="px-8 py-3.5 w-64 sm:w-auto rounded-full bg-red-600 hover:bg-red-700 text-sm font-semibold tracking-wider text-white shadow-xl shadow-red-900/40 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Pedir no Delivery
          </button>

          <a
            href="https://wa.me/5542988716362"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-3.5 w-64 sm:w-auto text-sm font-semibold tracking-wider text-white border border-zinc-700 rounded-full bg-zinc-900/80 backdrop-blur-md transition-all duration-300 hover:border-amber-500 hover:text-amber-500"
          >
            Reservar Mesa
          </a>
        </div>
      </div>

      <div
        className={`absolute bottom-6 left-1/2 -translate-x-1/2 z-10 reveal-item ${
          startAnimation ? "reveal-active" : ""
        }`}
        style={{ transitionDelay: "1000ms" }}
      >
        <div className="animate-bounce flex flex-col items-center gap-2">
          <div className="w-5 h-8 border-2 border-zinc-500 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-amber-500 rounded-full animate-scroll" />
          </div>
        </div>
      </div>
    </section>
  );
}
