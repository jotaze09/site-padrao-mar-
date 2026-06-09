export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#111]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-7 h-7 rounded-full border border-white/40 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
              </span>
              <span className="font-heading text-3xl italic">Trama Viva</span>
            </div>
            <p className="text-white/50 max-w-sm leading-relaxed font-light text-sm">
              Uma galeria imersiva e ateliê digital dedicado ao Filé Alagoano
              — conectando mestras rendeiras a colecionadores de todo o mundo.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-4">
              Navegar
            </p>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#vitrine" className="hover:text-white">
                  Vitrine
                </a>
              </li>
              <li>
                <a href="#loja" className="hover:text-white">
                  Loja
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-white">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#atelie" className="hover:text-white">
                  Ateliê
                </a>
              </li>
              <li>
                <a href="#mestras" className="hover:text-white">
                  Mestras
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-4">
              Institucional
            </p>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#contato" className="hover:text-white">
                  Contato
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Imprensa
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Parcerias
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Curadoria
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-4">
              Newsletter
            </p>
            <p className="text-sm text-white/60 mb-4 font-light">
              Receba, de quando em vez, cartas do ateliê.
            </p>
            <form className="flex border-b border-white/30">
              <input
                type="email"
                placeholder="seu email"
                className="flex-1 bg-transparent py-2 outline-none text-sm text-white placeholder-white/30"
              />
              <button
                type="button"
                className="text-[10px] tracking-[0.25em] uppercase text-white/70 hover:text-white"
              >
                Assinar →
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-[10px] tracking-[0.2em] uppercase text-white/30">
            © {new Date().getFullYear()} Trama Viva · Todos os direitos às
            mestras rendeiras
          </p>
          <div className="flex gap-6 text-[10px] tracking-[0.2em] uppercase text-white/30">
            <a href="#" className="hover:text-white/60">
              Privacidade
            </a>
            <a href="#" className="hover:text-white/60">
              Termos
            </a>
            <a href="#" className="hover:text-white/60">
              IG Patrimônio
            </a>
          </div>
        </div>
      </div>

      {/* Big wordmark */}
      <div className="border-t border-white/5 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-8 md:py-12">
          <p className="font-heading italic text-[18vw] md:text-[14vw] leading-[0.85] text-white/[0.04] tracking-tighter select-none">
            Trama Viva
          </p>
        </div>
      </div>
    </footer>
  );
}
