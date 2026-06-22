import React, { useState } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import MenuHighlights from "./components/MenuHighlights";
import Footer from "./components/Footer";
import DeliveryModal from "./components/DeliveryModal";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 selection:bg-amber-500/20 selection:text-amber-400">
      {/* 1. O Hero voltou para o topo com o gatilho do modal */}
      <Hero onOpenDelivery={() => setIsModalOpen(true)} />

      {/* 2. História da Casa */}
      <About />

      {/* 3. Destaques agora na posição certa e com a propriedade repassada */}
      <MenuHighlights onOpenDelivery={() => setIsModalOpen(true)} />

      {/* 4. Rodapé */}
      <Footer />

      {/* Janela flutuante controlada por estado */}
      <DeliveryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
