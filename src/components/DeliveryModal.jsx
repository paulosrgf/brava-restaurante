import React, { useEffect, useState } from "react";

export default function DeliveryModal({ isOpen, onClose }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setAnimate(true), 50);
    } else {
      setAnimate(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 bg-zinc-950/80 backdrop-blur-md ${animate ? "opacity-100" : "opacity-0"}`}
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-md transform overflow-hidden rounded-2xl bg-zinc-900/90 border border-zinc-800 p-8 text-center shadow-2xl transition-all duration-300 ${animate ? "scale-100 translate-y-0" : "scale-95 translate-y-4"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-200 transition-colors"
        >
          ✕
        </button>

        <span className="text-[10px] font-bold tracking-widest text-red-500 uppercase">
          Delivery Brava
        </span>
        <h3 className="font-serif text-2xl text-zinc-100 mt-1 mb-6">
          Como deseja pedir?
        </h3>

        <div className="flex flex-col gap-3">
          <a
            href="https://www.ifood.com.br/delivery/guarapuava-pr/pimenta-brava-comida-caseira-bonsucesso/531eb2e6-052f-4512-a00e-6ca6d41f56f9"
            target="_blank"
            rel="noreferrer"
            className="group relative flex items-center justify-center gap-2 p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-red-600/50 hover:text-white"
          >
            <span className="w-2 h-2 rounded-full bg-red-600 group-hover:animate-ping" />
            Ir para o <span className="font-bold text-red-500">iFood</span>
          </a>

          <a
            href="https://www.aiqfome.com/PR/guarapuava/brava-restaurante"
            target="_blank"
            rel="noreferrer"
            className="group relative flex items-center justify-center gap-2 p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-purple-500/50 hover:text-white"
          >
            <span className="w-2 h-2 rounded-full bg-purple-500 group-hover:animate-ping" />
            Ir para o <span className="font-bold text-purple-400">Aiqfome</span>
          </a>
        </div>

        <button
          onClick={onClose}
          className="mt-6 text-xs text-zinc-500 hover:text-zinc-400 tracking-wide underline decoration-zinc-700 underline-offset-4 transition-colors"
        >
          Voltar ao site principal
        </button>
      </div>
    </div>
  );
}
