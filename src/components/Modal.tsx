import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  wide?: boolean;
};

export default function Modal({ open, onClose, title, eyebrow, children, wide }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-100 flex items-end sm:items-center justify-center p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          aria-modal="true"
          role="dialog"
        >
          <div
            className="absolute inset-0 bg-night/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className={`relative w-full ${
              wide ? "sm:max-w-2xl" : "sm:max-w-md"
            } max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-coal border border-line shadow-[0_24px_80px_rgba(0,0,0,0.6)]`}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 pt-6 pb-4 bg-coal/95 backdrop-blur border-b border-line/60">
              <div>
                {eyebrow && (
                  <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-ember mb-1">
                    {eyebrow}
                  </p>
                )}
                <h3 className="font-display text-2xl text-cream">{title}</h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Fechar"
                className="shrink-0 grid place-items-center w-9 h-9 rounded-full border border-line text-sand hover:text-cream hover:border-ember hover:bg-ember/10 transition-colors"
              >
                <X size={17} />
              </button>
            </div>
            <div className="px-6 pb-8 pt-5">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
