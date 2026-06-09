export default function Marquee() {
  const words = [
    "Filé Alagoano",
    "Pontal da Barra",
    "Rendas à Mão",
    "Mestras Artesãs",
    "Patrimônio Cultural",
    "Complexo Lagunar",
    "Feito no Brasil",
    "Tradição Viva",
  ];

  const repeated = [...words, ...words, ...words];

  return (
    <section className="relative py-6 md:py-8 border-y border-white/10 bg-[#161616] overflow-hidden">
      <div className="flex marquee whitespace-nowrap gap-12 px-6">
        {repeated.map((w, i) => (
          <div key={i} className="flex items-center gap-12 flex-shrink-0">
            <span className="font-heading text-2xl md:text-3xl italic text-white/40">
              {w}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
          </div>
        ))}
      </div>
    </section>
  );
}
