import { CalendarDays, Check, Scale, UtensilsCrossed } from "lucide-react";
import type { Buffet } from "../data/restaurant";

const icons: Record<string, React.ReactNode> = {
  semana: <UtensilsCrossed size={16} />,
  fimdesemana: <CalendarDays size={16} />,
  peso: <Scale size={16} />,
};

type Props = { buffet: Buffet; compact?: boolean };

export default function BuffetCard({ buffet, compact }: Props) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${
        buffet.featured
          ? "border-ember/50 bg-gradient-to-b from-ember/10 to-card shadow-[0_0_40px_rgba(242,116,13,0.12)]"
          : "border-line bg-card hover:border-ember/40"
      }`}
    >
      {buffet.featured && (
        <span className="absolute top-4 right-4 z-10 rounded-full bg-ember px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white shadow-lg">
          Mais completo
        </span>
      )}
      <div className={`overflow-hidden ${compact ? "h-36" : "h-48"}`}>
        <img
          src={buffet.image}
          alt={`${buffet.title} — ${buffet.subtitle}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className={compact ? "p-5" : "p-6"}>
        <div className="flex items-center gap-2 text-ember">
          {icons[buffet.id]}
          <span className="text-[11px] font-bold uppercase tracking-[0.22em]">
            {buffet.subtitle}
          </span>
        </div>
        <h3 className="mt-2 font-display text-xl text-cream">{buffet.title}</h3>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-display text-3xl font-semibold text-ember-soft">
            {buffet.price}
          </span>
          {buffet.priceSuffix && (
            <span className="text-xs text-mute">{buffet.priceSuffix}</span>
          )}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-sand">
          {buffet.description}
        </p>
        {!compact && (
          <ul className="mt-4 space-y-2 border-t border-line/60 pt-4">
            {buffet.items.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-sand">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ember/15 text-ember">
                  <Check size={11} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
