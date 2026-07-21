import { useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  ChevronRight,
  Clock,
  Fish,
  MapPin,
  Navigation,
  UtensilsCrossed,
} from "lucide-react";
import { InstagramIcon } from "../components/icons";
import { LOGO } from "../assets";
import Modal from "../components/Modal";
import BuffetCard from "../components/BuffetCard";
import {
  BUFFETS,
  HOURS,
  IMG,
  RESTAURANT,
  whatsappUrl,
} from "../data/restaurant";

type ModalId = "hours" | "buffet" | "location" | null;

type LinkAction = {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  accent?: boolean;
} & ({ href: string; modal?: never } | { modal: Exclude<ModalId, null>; href?: never });

export default function Linktree({ goToSite }: { goToSite: () => void }) {
  const [modal, setModal] = useState<ModalId>(null);

  const actions: LinkAction[] = [
    {
      icon: <UtensilsCrossed size={20} />,
      title: "Cardápio / Site",
      subtitle: "Conheça nossos pratos e o restaurante",
      href: "#/site",
      accent: true,
    },
    {
      icon: <Clock size={20} />,
      title: "Horários",
      subtitle: "Dias e horários de funcionamento",
      modal: "hours",
    },
    {
      icon: <Fish size={20} />,
      title: "Buffet",
      subtitle: "Buffet livre e por peso · valores",
      modal: "buffet",
    },
    {
      icon: <MapPin size={20} />,
      title: "Como Chegar",
      subtitle: "Rua Angelino Loranzi, 249 · Parcão",
      modal: "location",
    },
    {
      icon: <CalendarCheck size={20} />,
      title: "Reservar Mesa",
      subtitle: "Fale conosco pelo WhatsApp",
      href: whatsappUrl,
    },
    {
      icon: <InstagramIcon size={20} />,
      title: "Siga-nos no Instagram",
      subtitle: RESTAURANT.instagramHandle,
      href: RESTAURANT.instagram,
    },
  ];

  const handleClick = (action: LinkAction) => (e: React.MouseEvent) => {
    if (action.modal) {
      e.preventDefault();
      setModal(action.modal);
    } else if (action.href === "#/site") {
      e.preventDefault();
      goToSite();
    }
  };

  return (
    <div className="relative min-h-screen grain">
      {/* Hero backdrop */}
      <div className="absolute inset-x-0 top-0 h-[46vh] min-h-80 overflow-hidden">
        <img
          src={IMG.heroLink}
          alt="Prato de peixe grelhado da Confraria do Peixe"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-night/40 via-night/70 to-night" />
      </div>

      <main className="relative mx-auto flex w-full max-w-md flex-col items-center px-5 pb-16 pt-[22vh] sm:pt-[24vh]">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute -inset-2 rounded-full bg-ember/25 blur-2xl" />
          <img
            src={LOGO}
            alt="Logo Confraria do Peixe"
            width={112}
            height={112}
            className="relative h-28 w-28 rounded-full border-2 border-ember/60 object-cover shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
          />
        </motion.div>

        {/* Identity */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-5 text-center"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-ember">
            Restaurante · Gravataí
          </p>
          <h1 className="mt-2 font-display text-4xl text-cream">
            Confraria do Peixe
          </h1>
          <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-sand">
            Peixes, frutos do mar e buffet livre em um ambiente rústico e
            acolhedor no coração de Gravataí.
          </p>
        </motion.div>

        {/* Action cards */}
        <div className="mt-9 w-full space-y-3.5">
          {actions.map((action, i) => (
            <motion.a
              key={action.title}
              href={action.href ?? "#"}
              target={action.href && action.href.startsWith("http") ? "_blank" : undefined}
              rel={action.href && action.href.startsWith("http") ? "noopener noreferrer" : undefined}
              onClick={handleClick(action)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 + i * 0.08 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className={`group flex items-center gap-4 rounded-2xl border p-4 backdrop-blur transition-colors duration-300 ${
                action.accent
                  ? "border-ember/60 bg-gradient-to-r from-ember/20 to-ember/5 hover:border-ember shadow-[0_8px_30px_rgba(242,116,13,0.15)]"
                  : "border-line bg-card/80 hover:border-ember/50 hover:bg-card"
              }`}
            >
              <span
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${
                  action.accent
                    ? "bg-ember text-white"
                    : "bg-night text-ember group-hover:bg-ember/15"
                }`}
              >
                {action.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-cream">
                  {action.title}
                </span>
                <span className="block truncate text-xs text-mute">
                  {action.subtitle}
                </span>
              </span>
              <ChevronRight
                size={18}
                className="shrink-0 text-mute transition-all duration-300 group-hover:translate-x-1 group-hover:text-ember"
              />
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-10 text-center text-xs text-mute"
        >
          <p>
            {RESTAURANT.address.street} · {RESTAURANT.address.district}
          </p>
          <p className="mt-1">
            © {new Date().getFullYear()} Confraria do Peixe
          </p>
        </motion.footer>
      </main>

      {/* ─── Modal: Horários ─── */}
      <Modal
        open={modal === "hours"}
        onClose={() => setModal(null)}
        eyebrow="Funcionamento"
        title="Nossos Horários"
      >
        <div className="space-y-3">
          {HOURS.map((h) => (
            <div
              key={h.label}
              className="flex items-center gap-4 rounded-2xl border border-line bg-card p-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ember/15 text-ember">
                <Clock size={20} />
              </span>
              <div>
                <p className="text-sm font-semibold text-cream">{h.label}</p>
                <p className="font-display text-xl text-ember-soft">{h.time}</p>
              </div>
            </div>
          ))}
          <p className="pt-2 text-center text-xs text-mute">
            Fechado às segundas-feiras
          </p>
        </div>
      </Modal>

      {/* ─── Modal: Buffet ─── */}
      <Modal
        open={modal === "buffet"}
        onClose={() => setModal(null)}
        eyebrow="Valores por pessoa"
        title="Nosso Buffet"
        wide
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {BUFFETS.map((b) => (
            <div key={b.id} className={b.id === "peso" ? "sm:col-span-2" : ""}>
              <BuffetCard buffet={b} compact />
            </div>
          ))}
        </div>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-ember px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-ember-soft"
        >
          <CalendarCheck size={17} />
          Reservar mesa pelo WhatsApp
        </a>
      </Modal>

      {/* ─── Modal: Como Chegar ─── */}
      <Modal
        open={modal === "location"}
        onClose={() => setModal(null)}
        eyebrow="Localização"
        title="Como Chegar"
      >
        <div className="flex items-start gap-4 rounded-2xl border border-line bg-card p-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ember/15 text-ember">
            <MapPin size={20} />
          </span>
          <div>
            <p className="font-semibold text-cream">
              {RESTAURANT.address.street}
            </p>
            <p className="text-sm text-sand">{RESTAURANT.address.district}</p>
            <p className="text-xs text-mute">{RESTAURANT.address.city}</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <a
            href={RESTAURANT.maps.google}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-ember px-4 py-3.5 text-sm font-bold text-white transition-colors hover:bg-ember-soft"
          >
            <MapPin size={16} />
            Google Maps
          </a>
          <a
            href={RESTAURANT.maps.waze}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-ocean/50 bg-ocean/10 px-4 py-3.5 text-sm font-bold text-ocean transition-colors hover:bg-ocean/20"
          >
            <Navigation size={16} />
            Waze
          </a>
        </div>
      </Modal>
    </div>
  );
}
