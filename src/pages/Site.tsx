import { motion } from "framer-motion";
import Navbar from "../sections/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import BuffetSection from "../sections/BuffetSection";
import MenuSection from "../sections/MenuSection";
import Gallery from "../sections/Gallery";
import LocationSection from "../sections/LocationSection";
import Footer from "../sections/Footer";
import { WhatsAppIcon } from "../components/icons";
import { whatsappUrl } from "../data/restaurant";

export default function Site({ goToLinks }: { goToLinks: () => void }) {
  return (
    <div className="relative">
      <Navbar goToLinks={goToLinks} />
      <main>
        <Hero />
        <About />
        <BuffetSection />
        <MenuSection />
        <Gallery />
        <LocationSection />
      </main>
      <Footer goToLinks={goToLinks} />

      {/* WhatsApp flutuante */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Reservar mesa pelo WhatsApp"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, type: "spring", damping: 18 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-5 right-5 z-80 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_32px_rgba(37,211,102,0.4)]"
      >
        <WhatsAppIcon size={26} />
      </motion.a>
    </div>
  );
}
