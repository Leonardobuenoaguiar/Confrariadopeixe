import { ArrowUpRight, MapPin } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "../components/icons";
import { HOURS, RESTAURANT, whatsappUrl } from "../data/restaurant";
import { LOGO } from "../assets";

const QUICK_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#buffet", label: "Buffet" },
  { href: "#cardapio", label: "Cardápio" },
  { href: "#galeria", label: "Galeria" },
  { href: "#localizacao", label: "Localização" },
];

export default function Footer({ goToLinks }: { goToLinks: () => void }) {
  const scrollTo = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-line bg-coal">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3.5">
              <img
                src={LOGO}
                alt="Logo Confraria do Peixe"
                width={56}
                height={56}
                className="h-14 w-14 rounded-full border border-ember/50 object-cover"
              />
              <div>
                <p className="font-display text-xl text-cream">
                  Confraria do Peixe
                </p>
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-ember">
                  Gravataí · RS
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand">
              {RESTAURANT.description}
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={RESTAURANT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Confraria do Peixe"
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-sand transition-colors hover:border-ember hover:text-ember"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Confraria do Peixe"
                className="grid h-11 w-11 place-items-center rounded-full border border-line text-sand transition-colors hover:border-[#25d366] hover:text-[#25d366]"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          {/* Links rápidos */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.28em] text-ember">
              Links rápidos
            </h4>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={scrollTo(link.href)}
                    className="group inline-flex items-center gap-1 text-sm text-sand transition-colors hover:text-ember"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
              <li>
                <button
                  onClick={goToLinks}
                  className="group inline-flex items-center gap-1 text-sm text-sand transition-colors hover:text-ember"
                >
                  Página de Links
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </button>
              </li>
            </ul>
          </div>

          {/* Informações */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.28em] text-ember">
              Informações
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-sand">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-ember" />
                <span>
                  {RESTAURANT.address.street}
                  <br />
                  {RESTAURANT.address.district}
                </span>
              </li>
              {HOURS.map((h) => (
                <li key={h.label}>
                  <span className="block text-xs text-mute">{h.label}</span>
                  <span className="font-semibold text-cream">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rule-ember mt-14" />
        <div className="mt-7 flex flex-col items-center justify-between gap-3 text-xs text-mute sm:flex-row">
          <p>
            © {new Date().getFullYear()} Confraria do Peixe. Todos os direitos
            reservados.
          </p>
          <p>
            Feito com carinho em Gravataí · {RESTAURANT.instagramHandle}
          </p>
        </div>
      </div>
    </footer>
  );
}
