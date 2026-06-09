const etapas = [
  {
    n: "01",
    title: "A rede",
    desc: "Com agulha de madeira e molde de bambu, as rendeiras tecem à mão a malha-base — a rede de fios que recebe o bordado. O gesto é o mesmo há séculos.",
  },
  {
    n: "02",
    title: "O tear",
    desc: "A rede é esticada em um bastidor de madeira. É nesse quadro que o desenho ganha corpo, e cada mestra projeta ali sua própria leitura do mundo.",
  },
  {
    n: "03",
    title: "O ponto",
    desc: "Jasmim, besourinho, rosa, espinha de peixe, olho de pombo, casa de noca. Cada ponto tem nome, memória e um jeito de ser executado — sempre em silêncio e paciência.",
  },
  {
    n: "04",
    title: "A cor",
    desc: "Fios vibrantes refletem a tropicalidade alagoana: as casas do Pontal, os barcos na lagoa, o figurino do maracatu, do coco e do guerreiro.",
  },
  {
    n: "05",
    title: "A goma",
    desc: "Ao final, a peça recebe uma finalização em goma de amido de milho — um cuidado artesanal que firma a trama e realça o desenho.",
  },
];

export default function Atelie() {
  return (
    <section
      id="atelie"
      className="relative py-24 md:py-36 border-t border-white/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 mb-20">
          <div className="md:col-span-2 flex items-center gap-3 md:pt-3">
            <span className="w-8 h-px bg-white/60" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">
              04 / Ateliê
            </span>
          </div>
          <div className="md:col-span-10">
            <h2 className="font-heading text-5xl md:text-7xl leading-[1] max-w-4xl">
              Do tear à peça pronta:
              <br />
              <span className="italic opacity-80">
                um ritual em cinco gestos.
              </span>
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-5 gap-px bg-white/10 border border-white/10">
          {etapas.map((e) => (
            <div
              key={e.n}
              className="bg-[#1A1A1A] p-6 md:p-8 min-h-[280px] flex flex-col justify-between hover:bg-[#141414] transition-colors duration-500"
            >
              <div className="flex items-start justify-between mb-8">
                <span className="font-heading text-3xl italic text-white/30">
                  {e.n}
                </span>
                <span className="w-2 h-2 rounded-full bg-white/20" />
              </div>
              <div>
                <h3 className="font-heading text-2xl md:text-3xl italic mb-3">
                  {e.title}
                </h3>
                <p className="text-sm text-white/55 leading-relaxed font-light">
                  {e.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-12 gap-10 mt-20 pt-16 border-t border-white/10">
          <div className="md:col-span-5">
            <p className="font-heading text-3xl md:text-4xl italic leading-tight text-white/90">
              “Cada peça leva de 15 a 40 dias. O tempo da renda não é o
              tempo da máquina — é o tempo da vida.”
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7 text-white/60 text-sm md:text-base leading-relaxed font-light space-y-4">
            <p>
              Produzir Filé Alagoano é um exercício de paciência. Um vestido
              elaborado pode consumir mais de um mês de trabalho silencioso,
              entre tingir, tecer, bordar e finalizar. Por isso, na{" "}
              <span className="italic font-heading text-lg">Trama Viva</span>{" "}
              não trabalhamos com estoque industrial: cada peça é feita em
              pequena escala, e encomendas sob medida seguem o tempo real do
              ateliê.
            </p>
            <p>
              A transparência sobre esse tempo faz parte do contrato afetivo
              que propomos: quem adquire uma peça, leva também o tempo de
              quem a fez.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
