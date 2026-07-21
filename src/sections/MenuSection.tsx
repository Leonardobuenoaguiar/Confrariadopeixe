import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { MENU } from "../data/restaurant";

export default function MenuSection() {
  const [active, setActive] = useState(MENU[0].id);
  const category = MENU.find((c) => c.id === active) ?? MENU[0];

  return (
    <section id="cardapio" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          center
          eyebrow="Cardápio"
          title="Destaques do nosso buffet"
          description="Uma amostra do que você encontra diariamente em nossas mesas. A seleção varia conforme o dia — os fins de semana trazem o buffet completo."
        />

        {/* Tabs */}
        <Reveal className="mt-12 flex flex-wrap justify-center gap-2.5">
          {MENU.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`relative rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                active === cat.id
                  ? "text-white"
                  : "border border-line text-sand hover:border-ember/50 hover:text-ember"
              }`}
            >
              {active === cat.id && (
                <motion.span
                  layoutId="menu-tab"
                  className="absolute inset-0 rounded-full bg-ember"
                  transition={{ type: "spring", damping: 28, stiffness: 320 }}
                />
              )}
              <span className="relative">{cat.label}</span>
            </button>
          ))}
        </Reveal>

        <p className="mt-4 text-center text-xs uppercase tracking-[0.24em] text-mute">
          {category.note}
        </p>

        {/* Dishes */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {category.dishes.map((dish) => (
                <article
                  key={dish.name}
                  className="group overflow-hidden rounded-2xl border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:border-ember/40 hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
                >
                  <div className="h-44 overflow-hidden">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                  </div>
                  <div className="flex flex-col p-5">
                    <h3 className="font-display text-lg text-cream">
                      {dish.name}
                    </h3>
                    <p className="mt-2 min-h-14 text-sm leading-relaxed text-sand">
                      {dish.description}
                    </p>
                    <span className="mt-4 inline-flex w-fit rounded-full bg-ember/12 border border-ember/30 px-3 py-1.5 text-[11px] font-bold text-ember-soft">
                      {dish.price}
                    </span>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
