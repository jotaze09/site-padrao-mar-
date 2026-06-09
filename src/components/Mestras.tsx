const mestras = [
  {
    nome: "Dona Eliene",
    oficio: "Mestra Rendeira · 52 anos de ofício",
    local: "Pontal da Barra",
    texto:
      "Aprendeu aos 8 anos com a mãe. Suas peças são conhecidas pela combinação de pontos tradicionais em cores intensas.",
    destaque: "Ponto jasmim",
  },
  {
    nome: "Rênia Régia",
    oficio: "Artesã e Empreendedora",
    local: "Pontal da Barra",
    texto:
      "Criadora do Art Rênia, há quase três décadas veste mulheres com peças autorais e emprega outras rendeiras da comunidade.",
    destaque: "Vestuário autoral",
  },
  {
    nome: "Adriana Gomes",
    oficio: "Rendeira das Celebridades",
    local: "Pontal da Barra",
    texto:
      "Suas criações alcançaram passarelas e telas de todo o Brasil. Mantém, no entanto, o tear em frente à casa onde cresceu.",
    destaque: "Alta costura em filé",
  },
];

export default function Mestras() {
  return (
    <section
      id="mestras"
      className="relative py-24 md:py-36 border-t border-white/10 bg-[#151515]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-2 flex items-center gap-3 md:pt-3">
            <span className="w-8 h-px bg-white/60" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">
              05 / Mestras
            </span>
          </div>
          <div className="md:col-span-10">
            <h2 className="font-heading text-5xl md:text-7xl leading-[1] mb-6">
              As mãos que tecem
              <br />
              <span className="italic opacity-80">a nossa história.</span>
            </h2>
            <p className="text-white/60 max-w-2xl text-base md:text-lg font-light leading-relaxed">
              A Trama Viva existe por causa das mulheres ribeirinhas do
              complexo lagunar. São elas que mantêm vivo um saber ancestral,
              transformando fios em renda, renda em sustento, sustento em
              orgulho.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {mestras.map((m) => (
            <article
              key={m.nome}
              className="group relative border border-white/10 bg-[#1A1A1A] p-8 hover:border-white/30 transition-all duration-500"
            >
              <div className="flex items-start justify-between mb-10">
                <span className="text-[10px] tracking-[0.25em] uppercase text-white/40">
                  {m.oficio}
                </span>
                <span className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center text-[10px] text-white/40">
                  ✦
                </span>
              </div>

              <h3 className="font-heading text-4xl md:text-5xl italic mb-3">
                {m.nome}
              </h3>
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-8">
                {m.local}
              </p>

              <p className="text-white/60 leading-relaxed mb-10 font-light">
                {m.texto}
              </p>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] tracking-[0.2em] uppercase text-white/40">
                  Especialidade
                </span>
                <span className="font-heading italic text-white/80">
                  {m.destaque}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
