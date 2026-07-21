import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { InstagramIcon, WhatsAppIcon } from "../components/icons";
import { HOURS, RESTAURANT, whatsappUrl } from "../data/restaurant";

export default function LocationSection() {
  return (
    <section id="localizacao" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          center
          eyebrow="Localização & Contato"
          title="Venha nos visitar no Parcão"
          description="Estamos em um dos pontos mais queridos de Gravataí. Fácil acesso, estacionamento na região e aquele clima de interior."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          {/* Mapa */}
          <Reveal className="overflow-hidden rounded-3xl border border-line lg:col-span-3">
            <iframe
              title="Mapa — Confraria do Peixe, Rua Angelino Loranzi 249, Gravataí"
              src={RESTAURANT.maps.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-80 w-full border-0 grayscale-[35%] contrast-[1.05] lg:h-full lg:min-h-105"
            />
          </Reveal>

          {/* Contato */}
          <div id="contato" className="space-y-4 lg:col-span-2">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-line bg-card p-6">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ember/15 text-ember">
                    <MapPin size={21} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-cream">Endereço</h3>
                    <p className="mt-1 text-sm text-sand">
                      {RESTAURANT.address.street}
                      <br />
                      {RESTAURANT.address.district}
                      <br />
                      {RESTAURANT.address.city}
                    </p>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <a
                    href={RESTAURANT.maps.google}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-ember px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-ember-soft"
                  >
                    <MapPin size={14} />
                    Google Maps
                  </a>
                  <a
                    href={RESTAURANT.maps.waze}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-ocean/50 bg-ocean/10 px-4 py-3 text-xs font-bold text-ocean transition-colors hover:bg-ocean/20"
                  >
                    <Navigation size={14} />
                    Waze
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-3xl border border-line bg-card p-6">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ember/15 text-ember">
                    <Clock size={21} />
                  </span>
                  <div>
                    <h3 className="font-semibold text-cream">Horários</h3>
                    <div className="mt-2 space-y-2">
                      {HOURS.map((h) => (
                        <div key={h.label} className="flex flex-wrap gap-x-3 text-sm">
                          <span className="text-sand">{h.label}:</span>
                          <span className="font-semibold text-cream">{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 rounded-2xl border border-line bg-card p-5 transition-colors hover:border-ember/50"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#25d366]/15 text-[#25d366]">
                    <WhatsAppIcon size={20} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-cream">
                      WhatsApp
                    </span>
                    <span className="flex items-center gap-1 text-xs text-mute">
                      <Phone size={11} /> {RESTAURANT.whatsapp.display}
                    </span>
                  </span>
                </a>
                <a
                  href={RESTAURANT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 rounded-2xl border border-line bg-card p-5 transition-colors hover:border-ember/50"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ember/15 text-ember">
                    <InstagramIcon size={20} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-cream">
                      Instagram
                    </span>
                    <span className="block text-xs text-mute">
                      {RESTAURANT.instagramHandle}
                    </span>
                  </span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
