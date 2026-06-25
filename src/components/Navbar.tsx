import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const nav = [
  { label: "Menu", href: "#menu" },
  { label: "Experience", href: "#experience" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar({ onBook }: { onBook: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handle = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      if (y > lastScrollY.current && y > 300) setHidden(true);
      else setHidden(false);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -120 }}
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
          scrolled ? "glass-light" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
          <div
            className={`hidden items-center gap-10 text-[11px] font-medium uppercase tracking-[0.2em] md:flex ${
              scrolled ? "text-cream-soft" : "text-cream/80"
            }`}
          >
            {nav.slice(0, 1).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-gold"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#"
            className={`font-display text-2xl tracking-[0.15em] transition-colors ${
              scrolled ? "text-ink" : "text-cream"
            }`}
          >
            AURUM
          </a>

          <div
            className={`hidden items-center gap-10 text-[11px] font-medium uppercase tracking-[0.2em] md:flex ${
              scrolled ? "text-cream-soft" : "text-cream/80"
            }`}
          >
            {nav.slice(1).map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-gold"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={onBook}
              className={`rounded-full border px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] transition-all hover:bg-gold hover:text-ink hover:border-gold ${
                scrolled
                  ? "border-ink/20 bg-ink text-cream"
                  : "border-cream/30 bg-cream/10 text-cream backdrop-blur-sm"
              }`}
            >
              Reserve
            </button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`rounded-md p-1 md:hidden ${scrolled ? "text-ink" : "text-cream"}`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-cream/98 p-6 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col items-center gap-8">
              {nav.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-3xl text-ink transition-colors hover:text-gold"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onBook();
                }}
                className="mt-4 rounded-full bg-gold px-10 py-3 text-sm font-semibold uppercase tracking-widest text-ink"
              >
                Reserve
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
