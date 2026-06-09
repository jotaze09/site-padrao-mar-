import { useState } from "react";

export default function Contato() {
  const [formData, setFormData] = useState({
    nome: "",
    endereco: "",
    ideia: "",
  });

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappNumber = "5582996411986";
    const message = `Olá! Gostaria de fazer uma encomenda sob medida.

Nome: ${formData.nome}
Endereço: ${formData.endereco}
Ideia base da peça: ${formData.ideia}`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section
      id="contato"
      className="relative py-24 md:py-36 border-t border-white/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-px bg-white/60" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">
                06 / Contato
              </span>
            </div>

            <h2 className="font-heading text-5xl md:text-7xl leading-[1] mb-8">
              Fale com
              <br />
              <span className="italic opacity-80">o ateliê.</span>
            </h2>

            <p className="text-white/60 max-w-md leading-relaxed mb-10 font-light">
              Para encomendas sob medida, parcerias com estilistas, imprensa
              ou simplesmente para conhecer o trabalho de nossas mestras.
            </p>

            <div className="space-y-6 mb-10">
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-1">
                  Ateliê
                </p>
                <p className="font-heading text-2xl italic">
                  Rua das Rendeiras, Pontal da Barra
                </p>
                <p className="text-sm text-white/60">
                  Maceió · Alagoas · Brasil
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-1">
                  Email
                </p>
                <p className="font-heading text-2xl italic">
                  ola@tramaviva.art.br
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-1">
                  WhatsApp
                </p>
                <p className="font-heading text-2xl italic">
                  (82) 99641-1986
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-1">
                  Visitas ao ateliê
                </p>
                <p className="text-sm text-white/70">
                  Terça a sábado · 10h às 17h · mediante agendamento
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              {["Instagram", "Pinterest", "WhatsApp"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-[10px] tracking-[0.25em] uppercase text-white/50 hover:text-white transition-colors border-b border-white/20 hover:border-white pb-1"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-6">
            <form onSubmit={handleWhatsAppSubmit} className="border border-white/10 p-6 md:p-10 space-y-6 bg-[#141414]">
              <div>
                <label className="text-[10px] tracking-[0.25em] uppercase text-white/50 block mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  className="w-full bg-transparent border-b border-white/20 pb-2 focus:border-white outline-none text-white placeholder-white/30"
                  placeholder="Seu nome"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] tracking-[0.25em] uppercase text-white/50 block mb-2">
                  Endereço
                </label>
                <input
                  type="text"
                  value={formData.endereco}
                  onChange={(e) => setFormData({ ...formData, endereco: e.target.value })}
                  className="w-full bg-transparent border-b border-white/20 pb-2 focus:border-white outline-none text-white placeholder-white/30"
                  placeholder="Seu endereço completo"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] tracking-[0.25em] uppercase text-white/50 block mb-2">
                  Ideia base da peça
                </label>
                <textarea
                  rows={4}
                  value={formData.ideia}
                  onChange={(e) => setFormData({ ...formData, ideia: e.target.value })}
                  className="w-full bg-transparent border-b border-white/20 pb-2 focus:border-white outline-none text-white placeholder-white/30 resize-none"
                  placeholder="Descreva a peça que você imagina: tipo, tamanho, cores, técnicas..."
                  required
                />
              </div>

              <div className="pt-4 flex items-center justify-between">
                <p className="text-[10px] text-white/40 max-w-[220px]">
                  Você será redirecionado para o WhatsApp com sua mensagem pré-preenchida.
                </p>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-4 bg-white text-black px-7 py-4 text-xs tracking-[0.2em] uppercase hover:bg-white/90 transition-all"
                >
                  Enviar via WhatsApp
                  <span className="w-5 h-px bg-black group-hover:w-8 transition-all" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
