import React, { useState } from "react";

const MENU_DATA = {
  noite: [
    {
      id: 1,
      title: "Burguer da Brava",
      description:
        "Pão macio, hambúrguer bovino artesanal 150g, mussarela, alface americana, tomate fresco, cebola roxa e maionese da Casa.",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800",
    },
    {
      id: 2,
      title: "Bravíssimo",
      description:
        "Hambúrguer artesanal bovino 150g, pão macio, molho de tomate confit, mussarela, pepperoni, manjericão fresco e molho da Casa. Pão coberto com mussarela e pepperoni gratinados.",
      image:
        "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=800",
    },
    {
      id: 3,
      title: "Brava Wings",
      description:
        "Deliciosas asinhas de frango fritas, douradas e suculentas, com um tempero especial e secreto! Acompanha molho da Casa e molho picante.",
      image:
        "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=800",
    },
  ],
  almoco: [
    {
      id: 4,
      title: "Bife à Parmegiana",
      description:
        "Clássico bife à parmegiana com muito molho artesanal, muito queijo derretido. Acompanha arroz, batata frita e salada do dia.",
      image: "",
    },
    {
      id: 5,
      title: "Feijoada Completa",
      description:
        "Tradicional feijoada servida de forma completa. Acompanha arroz soltinho, vinagrete, farofa da casa, couve refogada, laranja e torresmo crocante.",
      image: "",
    },
    {
      id: 6,
      title: "Marmita do Dia",
      description:
        "Comida caseira feita com amor. Porco ao barbecue, arroz, feijão, macarrão alho e óleo, batata doce, polenta ao molho de frango, farofa e fritas. Acompanha salada.",
      image: "",
    },
  ],
  sopas: [
    {
      id: 7,
      title: "Sopa da Dona Maria",
      description:
        "A legítima Brava! Sopa de legumes, frango e macarrão. Com o tempero que só a Brava sabe fazer e que traz aquele sabor de infância. Acompanha pãozinho, mussarela e cheiro verde.",
      image:
        "https://images.unsplash.com/photo-1547592165-e1d17fed6005?q=80&w=800",
    },
    {
      id: 8,
      title: "Sopa Bravíssima",
      description:
        "Sopa de mandioca cremosa com carne seca e defumados selecionados. Acompanha pãozinho, mussarela e cheiro verde.",
      image:
        "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?q=80&w=800",
    },
    {
      id: 9,
      title: "Creme de Cogumelos",
      description:
        "Creme de cogumelos frescos com aquele toque de tempero que só a Brava sabe fazer. Acompanha pãozinho, mussarela e cheiro verde.",
      image: "",
    },
  ],
};

// Passamos a propriedade onOpenDelivery idêntica à que o Hero usa
export default function MenuHighlights({ onOpenDelivery }) {
  const [activeTab, setActiveTab] = useState("noite");

  return (
    <section className="w-full bg-zinc-950 pt-24 pb-32 px-4 sm:px-6 lg:px-8 border-t border-zinc-900/60">
      <div className="max-w-6xl mx-auto">
        {/* Cabeçalho Ajustado */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex items-center justify-center gap-3">
            <span className="w-6 h-[1px] bg-amber-500"></span>
            <span className="text-xs font-bold tracking-[0.3em] text-amber-500 uppercase">
              Destaques da Cozinha
            </span>
            <span className="w-6 h-[1px] bg-amber-500"></span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-zinc-100">
            Nossas{" "}
            <span className="font-semibold italic text-red-500 drop-shadow-[0_2px_8px_rgba(220,38,38,0.2)]">
              Especialidades
            </span>
          </h2>
          <p className="text-zinc-500 text-sm max-w-sm mx-auto font-light leading-relaxed">
            Conheça os pratos mais pedidos e queridos pelos nossos clientes.
          </p>
        </div>

        {/* Seleção de Abas */}
        <div className="flex justify-center gap-2 sm:gap-4 mb-16 border-b border-zinc-900 pb-4 max-w-lg mx-auto">
          <button
            onClick={() => setActiveTab("noite")}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
              activeTab === "noite"
                ? "bg-red-600 text-white shadow-lg shadow-red-900/30"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Burgers & Porções
          </button>
          <button
            onClick={() => setActiveTab("almoco")}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
              activeTab === "almoco"
                ? "bg-red-600 text-white shadow-lg shadow-red-900/30"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Almoço Caseiro
          </button>
          <button
            onClick={() => setActiveTab("sopas")}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
              activeTab === "sopas"
                ? "bg-red-600 text-white shadow-lg shadow-red-900/30"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Sopas & Cremes
          </button>
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU_DATA[activeTab].map((dish) => (
            <div
              key={dish.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-zinc-900/40 border border-zinc-900 backdrop-blur-sm transition-all duration-500 hover:border-zinc-800 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60"
            >
              <div>
                <div className="relative overflow-hidden aspect-[16/10] bg-zinc-950">
                  <img
                    src={dish.image}
                    alt={dish.title}
                    className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-serif text-lg md:text-xl font-medium text-zinc-200 group-hover:text-amber-500 transition-colors">
                    {dish.title}
                  </h3>
                  <p className="text-zinc-400 font-light text-xs md:text-sm leading-relaxed line-clamp-4">
                    {dish.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BOTÃO DE CONVERSÃO FINAL DO CARDÁPIO */}
        <div className="mt-20 flex justify-center">
          <button
            onClick={onOpenDelivery}
            className="group relative px-10 py-4 overflow-hidden rounded-full border border-zinc-800 bg-zinc-900/50 text-xs font-bold uppercase tracking-[0.2em] text-zinc-300 shadow-xl backdrop-blur-sm transition-all duration-300 hover:border-red-600 hover:text-white hover:scale-105"
          >
            Ver Cardápio Completo
          </button>
        </div>
      </div>
    </section>
  );
}
