import { useState } from "react";

const featured = [
  {
    id: 1,
    title: "Maré Vermelha",
    category: "Caminho de mesa",
    technique: "Filé · Ponto jasmim",
    dimensions: "1.80m × 0.45m",
    image: "/images/peca1.jpg",
    tag: "Destaque",
    description: "Caminho de mesa bordado à mão com ponto jasmim, em tons de vermelho que remetem às águas da lagoa ao entardecer.",
  },
  {
    id: 2,
    title: "Clutch Lagunar",
    category: "Clutch",
    technique: "Filé · Ponto besourinho",
    dimensions: "25cm × 15cm",
    image: "/images/peca2.jpg",
    tag: "Novo",
    description: "Clutch elegante com ponto besourinho, perfeito para ocasiões especiais. Forro em seda e fechamento magnético.",
  },
  {
    id: 3,
    title: "Almofada Pontal",
    category: "Capa de almofada",
    technique: "Filé · Ponto espinha de peixe",
    dimensions: "45cm × 45cm",
    image: "/images/peca3.jpg",
    description: "Capa de almofada com ponto espinha de peixe, trazendo a textura das águas calmas do Pontal da Barra.",
  },
  {
    id: 4,
    title: "Jogo Mundaú",
    category: "Jogo americano",
    technique: "Filé · Ponto rosa",
    dimensions: "6 peças · 35×50cm",
    image: "/images/peca4.jpg",
    tag: "Edição limitada",
    description: "Jogo americano com 6 peças, bordado com ponto rosa em delicados tons pastéis. Edição limitada de 50 unidades.",
  },
];

export default function Vitrine() {
  const [selectedPiece, setSelectedPiece] = useState<typeof featured[0] | null>(null);

  const handleViewPiece = (piece: typeof featured[0]) => {
    setSelectedPiece(piece);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeDetail = () => {
    setSelectedPiece(null);
  };
  return (
    <section id="vitrine" className="relative py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* header */}
        <div className="grid md:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="md:col-span-2 flex items-center gap-3 md:pt-3">
            <span className="w-8 h-px bg-white/60" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">
              01 / Vitrine
            </span>
          </div>
          <div className="md:col-span-6">
            <h2 className="font-heading text-5xl md:text-7xl leading-[1] mb-6">
              Peças que carregam
              <br />
              <span className="italic opacity-80">a alma da lagoa.</span>
            </h2>
          </div>
          <div className="md:col-span-4 md:pt-4">
            <p className="text-white/60 leading-relaxed text-sm md:text-base font-light">
              Uma curadoria atenciosa de obras únicas, bordadas à mão pelas
              mestras rendeiras do Pontal da Barra. Cada trama é um gesto
              herdado — cada cor, um reflexo das águas do complexo lagunar
              Mundaú–Manguaba.
            </p>
          </div>
        </div>

        {/* grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {featured.map((p, i) => {
            const layout =
              i === 0
                ? "md:col-span-7 md:row-span-2"
                : i === 1
                ? "md:col-span-5"
                : i === 2
                ? "md:col-span-5"
                : "md:col-span-12";
            return (
              <article
                key={p.id}
                className={`group relative overflow-hidden bg-[#141414] border border-white/5 hover:border-white/20 transition-all duration-500 ${layout}`}
              >
                <div className="aspect-[4/5] md:aspect-auto md:h-full overflow-hidden relative">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover grayscale-[25%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-[1200ms] ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                </div>

                {p.tag && (
                  <span className="absolute top-4 left-4 text-[9px] tracking-[0.25em] uppercase border border-white/30 px-2.5 py-1 bg-black/40 backdrop-blur-sm">
                    {p.tag}
                  </span>
                )}

                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-heading text-2xl md:text-3xl italic mb-1">
                        {p.title}
                      </h3>
                      <p className="text-[11px] tracking-[0.15em] uppercase text-white/50">
                        {p.category}
                      </p>
                    </div>
                    <div className="text-right hidden sm:block">
                      <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-1">
                        Técnica
                      </p>
                      <p className="text-xs text-white/70">{p.technique}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.25em] uppercase text-white/40">
                      {p.dimensions}
                    </span>
                    <button
                      onClick={() => handleViewPiece(p)}
                      className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-white/70 group-hover:text-white transition-colors"
                    >
                      Ver peça
                      <span className="w-4 h-px bg-white/70 group-hover:w-6 transition-all" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Modal de detalhes da peça */}
      {selectedPiece && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#1A1A1A] border border-white/10 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <button
                onClick={closeDetail}
                className="absolute top-4 right-4 z-10 text-white/70 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <img
                src={selectedPiece.image}
                alt={selectedPiece.title}
                className="w-full h-64 md:h-96 object-cover"
              />
            </div>
            <div className="p-6 md:p-10">
              {selectedPiece.tag && (
                <span className="inline-block text-[9px] tracking-[0.25em] uppercase border border-white/30 px-2.5 py-1 bg-black/40 backdrop-blur-sm mb-4">
                  {selectedPiece.tag}
                </span>
              )}
              <h2 className="font-heading text-3xl md:text-4xl italic mb-2">{selectedPiece.title}</h2>
              <p className="text-[11px] tracking-[0.15em] uppercase text-white/50 mb-4">
                {selectedPiece.category}
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-1">Técnica</p>
                  <p className="text-sm text-white/70">{selectedPiece.technique}</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-1">Dimensões</p>
                  <p className="text-sm text-white/70">{selectedPiece.dimensions}</p>
                </div>
              </div>
              <p className="text-white/60 leading-relaxed mb-8">{selectedPiece.description}</p>
              <a
                href="#contato"
                onClick={closeDetail}
                className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all"
              >
                Encomendar peça similar
                <span className="w-4 h-px bg-current" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
