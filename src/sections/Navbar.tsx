import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Menu, X } from "lucide-react";
import { whatsappUrl } from "../data/restaurant";
import { LOGO } from "../assets";

const NAV_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#buffet", label: "Buffet" },
  { href: "#cardapio", label: "Cardápio" },
  { href: "#galeria", label: "Galeria" },
  { href: "#localizacao", label: "Localização" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar({ goToLinks }: { goToLinks: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-90 transition-all duration-500 ${
        scrolled
          ? "border-b border-line/60 bg-night/90 backdrop-blur-md py-2.5"
          : "bg-gradient-to-b from-night/80 to-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <button
          onClick={() => {
            setOpen(false);
            goToLinks();
          }}
          className="flex items-center gap-3 text-left"
          aria-label="Voltar para a página de links"
        >
          <img
            src={LOGO}
            alt="Logo Confraria do Peixe"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full border border-ember/50 object-cover"
          />
          <span className="hidden sm:block">
            <span className="block font-display text-lg leading-tight text-cream">
              Confraria do Peixe
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.28em] text-ember">
              Gravataí · RS
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={scrollTo(link.href)}
              className="text-sm font-medium text-sand transition-colors hover:text-ember"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={goToLinks}
            className="hidden items-center gap-1.5 rounded-full border border-line px-4 py-2 text-xs font-semibold text-sand transition-colors hover:border-ember hover:text-ember md:flex"
          >
            <ArrowLeft size={14} />
            Links
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-ember px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-ember-soft sm:block"
          >
            Reservar Mesa
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-cream lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-line/60 bg-night/95 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={scrollTo(link.href)}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-sand transition-colors hover:bg-card hover:text-ember"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 rounded-xl bg-ember px-4 py-3.5 text-center text-sm font-bold text-white"
              >
                Reservar Mesa
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
