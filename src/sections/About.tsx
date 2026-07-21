import { Clock, Fish, Flame, HeartHandshake } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { HOURS, IMG } from "../data/restaurant";

const FEATURES = [
  {
    icon: <Fish size={20} />,
    title: "Peixes & Frutos do Mar",
    text: "Especialidade da casa, com seleção ampla e preparo cuidadoso todos os dias.",
  },
  {
    icon: <Flame size={20} />,
    title: "Preparo na Hora",
    text: "Grelhados e assados saindo direto da chapa e do forno para o buffet.",
  },
  {
    icon: <HeartHandshake size={20} />,
    title: "Ambiente Acolhedor",
    text: "Salão rústico em madeira, perfeito para almoços em família e confraternizações.",
  },
];

export default function About() {
  return (
    <section id="sobre" className="relative py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Imagens */}
        <Reveal className="relative">
          <div className="overflow-hidden rounded-3xl border border-line">
            <img
              src={IMG.about}
              alt="Salão rústico em madeira da Confraria do Peixe"
              loading="lazy"
              className="aspect-4/3 w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-8 -right-3 hidden w-52 overflow-hidden rounded-2xl border-4 border-night shadow-2xl sm:block lg:-right-8 lg:w-64">
            <img
              src={IMG.aboutSecondary}
              alt="Mesa posta com pratos do restaurante"
              loading="lazy"
              className="aspect-4/3 w-full object-cover"
            />
          </div>
          <div className="absolute -top-5 -left-3 rounded-2xl border border-ember/40 bg-night/90 px-5 py-4 backdrop-blur lg:-left-8">
            <p className="font-display text-3xl text-ember-soft">+10</p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sand">
              anos de tradição
            </p>
          </div>
        </Reveal>

        {/* Conteúdo */}
        <div>
          <SectionHeading
            eyebrow="Sobre nós"
            title="Uma confraria feita de sabor, tradição e boas companhias"
            description="A Confraria do Peixe nasceu da paixão pela boa mesa e pelos sabores do mar. No coração do Parcão de Gravataí, servimos diariamente um buffet farto, preparado com ingredientes frescos e o carinho de quem cozinha para amigos."
          />
          <div className="mt-10 space-y-6">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={0.1 + i * 0.1}>
                <div className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-ember/30 bg-ember/10 text-ember">
                    {f.icon}
                  </span>
                  <div>
                    <h3 className="font-semibold text-cream">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-sand">
                      {f.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.35}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-line bg-card p-5">
              <span className="flex items-center gap-2 text-ember">
                <Clock size={18} />
                <span className="text-xs font-bold uppercase tracking-[0.2em]">
                  Horários
                </span>
              </span>
              {HOURS.map((h) => (
                <div key={h.label}>
                  <p className="text-xs text-mute">{h.label}</p>
                  <p className="text-sm font-semibold text-cream">{h.time}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
