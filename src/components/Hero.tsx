export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-end overflow-hidden grain"
    >
      {/* background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Filé Alagoano"
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/60 to-[#1A1A1A]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/70 via-transparent to-transparent" />
      </div>

      {/* content */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 md:px-10 pb-16 md:pb-24 pt-32">
        <div className="max-w-3xl">
          <div className="fade-up flex items-center gap-3 mb-8">
            <span className="w-10 h-px bg-white/60" />
            <span className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-white/70">
              Ateliê Digital · Pontal da Barra · Alagoas
            </span>
          </div>

          <h1 className="fade-up-slow font-heading text-6xl sm:text-7xl md:text-[8rem] leading-[0.95] tracking-tight mb-8">
            Trama
            <br />
            <span className="italic opacity-90">Viva.</span>
          </h1>

          <p className="fade-up max-w-xl text-base md:text-lg text-white/75 leading-relaxed mb-10 font-light">
            Uma galeria imersiva e ateliê digital dedicado à preservação e
            valorização da arte artesanal do{" "}
            <span className="text-white">Filé Alagoano</span>, conectando
            mestras rendeiras a colecionadores de todo o mundo.
          </p>

          <div className="fade-up flex flex-col sm:flex-row gap-4">
            <a
              href="#vitrine"
              className="group inline-flex items-center justify-between gap-4 bg-white text-black px-7 py-4 text-xs tracking-[0.2em] uppercase hover:bg-white/90 transition-all"
            >
              <span>Explorar a vitrine</span>
              <span className="w-5 h-px bg-black group-hover:w-8 transition-all" />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center justify-between gap-4 border border-white/30 px-7 py-4 text-xs tracking-[0.2em] uppercase hover:bg-white/10 transition-all"
            >
              <span>Conhecer a história</span>
            </a>
          </div>
        </div>

        {/* side indicator */}
        <div className="hidden lg:flex absolute right-10 bottom-24 flex-col items-center gap-4">
          <span className="writing-vertical rotate-180 text-[10px] tracking-[0.4em] uppercase text-white/40 [writing-mode:vertical-rl]">
            Patrimônio Imaterial · AL
          </span>
          <span className="w-px h-16 bg-white/30" />
        </div>
      </div>
    </section>
  );
}
