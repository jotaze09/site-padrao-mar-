export default function Sobre() {
  return (
    <section
      id="sobre"
      className="relative py-24 md:py-36 border-t border-white/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <div className="sticky top-28">
              <div className="flex items-center gap-3 mb-8">
                <span className="w-8 h-px bg-white/60" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">
                  02 / Sobre
                </span>
              </div>
              <h2 className="font-heading text-5xl md:text-7xl leading-[1] mb-8">
                Uma trama
                <br />
                <span className="italic opacity-80">que vem da rede.</span>
              </h2>

              <div className="relative aspect-[3/4] overflow-hidden mt-12">
                <img
                  src="/images/artesa.jpg"
                  alt="Mestra rendeira trabalhando"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/40 to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 text-[10px] tracking-[0.25em] uppercase text-white/70">
                  Mãos que tecem — Pontal da Barra, Maceió
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 md:pt-24">
            <p className="font-heading text-3xl md:text-4xl italic leading-tight text-white/90 mb-10">
              “O nome filé vem do francês <em>filet</em>, que quer dizer rede.
              E é isso que somos: uma rede de mulheres que bordam a própria
              sobrevivência à beira da lagoa.”
            </p>

            <div className="space-y-6 text-white/70 leading-relaxed text-base md:text-lg font-light max-w-2xl">
              <p>
                O Filé Alagoano é um bordado sobre rede, criado com temas
                florais sobre uma trama que lembra as redes de pesca dos
                maridos das artesãs que vivem entre as lagoas Mundaú e
                Manguaba, no litoral de Alagoas.
              </p>
              <p>
                Trazido pelos portugueses no período colonial, o ofício foi
                repassado de geração em geração entre as mulheres das
                comunidades lagunares. Os pontos — espinha de peixe,
                besourinho, jasmim, rosa, olho de pombo, casa de noca —
                carregam nomes do universo feminino e da costa nordestina onde
                nasceram.
              </p>
              <p>
                Em 2014, o bordado foi reconhecido como{" "}
                <span className="text-white">
                  Patrimônio Cultural Imaterial de Alagoas
                </span>
                . Desde então, ostenta também o selo de Indicação Geográfica
                de Procedência, atestando a qualidade e a origem das peças
                criadas no complexo lagunar.
              </p>
              <p>
                A <span className="italic font-heading text-xl">Trama Viva</span>{" "}
                é uma extensão desse legado: uma plataforma que conecta as
                mestras rendeiras diretamente a colecionadores, estilistas e
                amantes do feito à mão, garantindo remuneração justa e
                perpetuando um saber ancestral.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 md:gap-10 mt-16 pt-12 border-t border-white/10">
              {[
                { n: "300+", l: "Mestras rendeiras\nparceiras" },
                { n: "18", l: "Pontos\ntradicionais" },
                { n: "IG", l: "Indicação\nGeográfica" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-heading text-4xl md:text-5xl italic mb-2">
                    {s.n}
                  </div>
                  <p className="text-[10px] md:text-xs tracking-[0.2em] uppercase text-white/50 whitespace-pre-line leading-snug">
                    {s.l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
