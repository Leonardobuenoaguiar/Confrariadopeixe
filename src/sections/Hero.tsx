import { motion } from "framer-motion";
import { CalendarCheck, ChevronDown, UtensilsCrossed } from "lucide-react";
import { IMG, whatsappUrl } from "../data/restaurant";

export default function Hero() {
  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden grain">
      <div className="absolute inset-0">
        <img
          src={IMG.heroSite}
          alt="Prato tradicional da Confraria do Peixe com peixe e arroz"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/60 to-night" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 pb-24 pt-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-xs font-bold uppercase tracking-[0.4em] text-ember"
        >
          Restaurante · Parcão de Gravataí
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-5 font-display text-5xl leading-[1.05] text-cream sm:text-6xl lg:text-7xl text-balance"
        >
          O sabor do mar,
          <br />
          <em className="text-ember-soft">servido à vontade</em>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-6 max-w-xl leading-relaxed text-sand"
        >
          Buffet livre de peixes, frutos do mar, assados e comida caseira em um
          ambiente rústico e acolhedor. Uma experiência que virou tradição em
          Gravataí.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
        >
          <a
            href="#cardapio"
            onClick={scrollTo("#cardapio")}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-ember px-8 py-4 text-sm font-bold text-white shadow-[0_12px_36px_rgba(242,116,13,0.35)] transition-all hover:-translate-y-0.5 hover:bg-ember-soft sm:w-auto"
          >
            <UtensilsCrossed size={17} />
            Ver Cardápio
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-cream/30 bg-night/40 px-8 py-4 text-sm font-bold text-cream backdrop-blur transition-all hover:-translate-y-0.5 hover:border-ember hover:text-ember sm:w-auto"
          >
            <CalendarCheck size={17} />
            Reservar Mesa
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#sobre"
        onClick={scrollTo("#sobre")}
        aria-label="Rolar para a seção Sobre"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-sand transition-colors hover:text-ember"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="block"
        >
          <ChevronDown size={26} />
        </motion.span>
      </motion.a>
    </section>
  );
}
