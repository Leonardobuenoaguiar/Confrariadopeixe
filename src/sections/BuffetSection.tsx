import { CalendarCheck } from "lucide-react";
import BuffetCard from "../components/BuffetCard";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { BUFFETS, whatsappUrl } from "../data/restaurant";

export default function BuffetSection() {
  return (
    <section id="buffet" className="relative bg-coal py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          center
          eyebrow="Buffet"
          title="Escolha como quer aproveitar"
          description="Buffet livre para comer à vontade ou por peso para montar o prato do seu jeito. Valores por pessoa, bebidas e sobremesas à parte."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {BUFFETS.map((buffet, i) => (
            <Reveal key={buffet.id} delay={i * 0.12} className="h-full">
              <BuffetCard buffet={buffet} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-12 text-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ember px-8 py-4 text-sm font-bold text-white shadow-[0_12px_36px_rgba(242,116,13,0.3)] transition-all hover:-translate-y-0.5 hover:bg-ember-soft"
          >
            <CalendarCheck size={17} />
            Garanta sua mesa pelo WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
