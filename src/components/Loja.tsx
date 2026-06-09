import { useState } from "react";

const produtos = [
  {
    id: 1,
    title: "Vestido Mundaú",
    category: "Vestido longo",
    price: 1280,
    image: "/images/peca1.jpg",
    technique: "Filé · Ponto jasmim",
  },
  {
    id: 2,
    title: "Clutch Lagunar",
    category: "Clutch",
    price: 340,
    image: "/images/peca2.jpg",
    technique: "Filé · Ponto besourinho",
  },
  {
    id: 3,
    title: "Almofada Pontal",
    category: "Capa de almofada",
    price: 220,
    image: "/images/peca3.jpg",
    technique: "Filé · Ponto espinha de peixe",
  },
  {
    id: 4,
    title: "Jogo Mundaú",
    category: "Jogo americano",
    price: 480,
    image: "/images/peca4.jpg",
    technique: "Filé · Ponto rosa",
  },
  {
    id: 5,
    title: "Caminho Maré",
    category: "Caminho de mesa",
    price: 560,
    image: "/images/hero.jpg",
    technique: "Filé · Ponto casa de noca",
  },
  {
    id: 6,
    title: "Bata Rendeira",
    category: "Bata",
    price: 690,
    image: "/images/peca1.jpg",
    technique: "Filé · Ponto olho de pombo",
  },
];

const filtros = [
  "Todos",
  "Vestuário",
  "Casa",
  "Acessórios",
];

const catMap: Record<string, string[]> = {
  Todos: [],
  Vestuário: ["Vestido longo", "Bata"],
  Casa: ["Capa de almofada", "Jogo americano", "Caminho de mesa"],
  Acessórios: ["Clutch"],
};

export default function Loja() {
  const [active, setActive] = useState("Todos");
  const [cart, setCart] = useState<number[]>([]);

  const filtrados =
    active === "Todos"
      ? produtos
      : produtos.filter((p) => catMap[active]?.includes(p.category));

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
    alert("Peça adicionada ao carrinho!");
  };

  const cartCount = cart.length;

  return (
    <section
      id="loja"
      className="relative py-24 md:py-36 border-t border-white/10 bg-[#151515]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-white/60" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">
                03 / Loja
              </span>
            </div>
            <h2 className="font-heading text-5xl md:text-7xl leading-[1]">
              Leve a renda
              <br />
              <span className="italic opacity-80">para casa.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filtros.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`text-[10px] md:text-[11px] tracking-[0.2em] uppercase px-4 py-2.5 border transition-all ${
                  active === f
                    ? "bg-white text-black border-white"
                    : "border-white/20 text-white/60 hover:text-white hover:border-white/50"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filtrados.map((p) => (
            <article
              key={p.id}
              className="group relative cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#1A1A1A] mb-4">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-[1200ms] ease-out"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => addToCart(p.id)}
                    className="text-[9px] tracking-[0.25em] uppercase bg-white text-black px-3 py-1.5 hover:bg-white/90 transition-colors"
                  >
                    Adicionar
                  </button>
                </div>

                <div className="absolute bottom-4 left-4">
                  <span className="text-[9px] tracking-[0.25em] uppercase border border-white/50 px-2 py-1 bg-black/40 backdrop-blur-sm">
                    {p.category}
                  </span>
                </div>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading text-xl italic mb-1 group-hover:text-white/80 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-[10px] tracking-[0.15em] uppercase text-white/40">
                    {p.technique}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-heading text-xl italic">
                    R$ {p.price.toFixed(0)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <a
            href="#contato"
            className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all"
          >
            Encomendar peça sob medida
            <span className="w-4 h-px bg-current" />
          </a>
        </div>
      </div>
    </section>
  );
}
