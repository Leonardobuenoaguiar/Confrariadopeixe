import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { GALLERY } from "../data/restaurant";

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setIndex((i) =>
        i === null ? null : (i + dir + GALLERY.length) % GALLERY.length
      ),
    []
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  return (
    <section id="galeria" className="relative bg-coal py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          center
          eyebrow="Galeria"
          title="Um gostinho do que espera por você"
        />

        <div className="mt-14 columns-2 gap-4 space-y-4 md:columns-3">
          {GALLERY.map((item, i) => (
            <Reveal key={item.src} delay={(i % 3) * 0.08}>
              <button
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-line focus:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                aria-label={`Ampliar foto: ${item.alt}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-night/0 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:bg-night/45 group-hover:opacity-100">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-ember text-white shadow-lg">
                    <ZoomIn size={20} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {index !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-night/95 backdrop-blur-md p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Visualização de foto ampliada"
          >
            <button
              onClick={close}
              aria-label="Fechar galeria"
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-line bg-coal/80 text-cream transition-colors hover:border-ember hover:text-ember"
            >
              <X size={19} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Foto anterior"
              className="absolute left-2 sm:left-6 z-10 grid h-11 w-11 place-items-center rounded-full border border-line bg-coal/80 text-cream transition-colors hover:border-ember hover:text-ember"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Próxima foto"
              className="absolute right-2 sm:right-6 z-10 grid h-11 w-11 place-items-center rounded-full border border-line bg-coal/80 text-cream transition-colors hover:border-ember hover:text-ember"
            >
              <ChevronRight size={20} />
            </button>

            <motion.figure
              key={index}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[85vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={GALLERY[index].full}
                alt={GALLERY[index].alt}
                className="max-h-[78vh] w-auto rounded-xl object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-center text-sm text-sand">
                {GALLERY[index].alt} · {index + 1} / {GALLERY.length}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
