import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Vitrine from "./components/Vitrine";
import Sobre from "./components/Sobre";
import Loja from "./components/Loja";
import Atelie from "./components/Atelie";
import Mestras from "./components/Mestras";
import Contato from "./components/Contato";
import Footer from "./components/Footer";

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#1A1A1A] text-white font-body overflow-x-hidden">
      <Header scrolled={scrolled} />
      <main>
        <Hero />
        <Marquee />
        <Vitrine />
        <Sobre />
        <Loja />
        <Atelie />
        <Mestras />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}
