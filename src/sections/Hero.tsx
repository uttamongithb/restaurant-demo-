import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { IMAGES } from "../data/media";
import AnimatedText from "../components/AnimatedText";

const stats = [
  { value: "15+", label: "Years of craft" },
  { value: "4.9", label: "Guest rating" },
  { value: "12k+", label: "Happy diners" },
];



export default function Hero({ onBook }: { onBook: () => void }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-cream px-6 pt-28 md:px-10 md:pt-32"
    >
      {/* Decorative large watermark text */}
      <div className="pointer-events-none absolute -top-6 left-0 right-0 z-0 select-none overflow-hidden text-center">
        <span className="font-display text-[18vw] font-medium leading-none text-ink/[0.03]">
          AURUM
        </span>
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left asymmetric image stack */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative hidden lg:col-span-5 lg:block"
        >
          <div className="relative h-full min-h-[38rem]">
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-0 top-8 w-[55%] overflow-hidden rounded-sm shadow-xl"
            >
              <img
                src={IMAGES.heroChef}
                alt="Chef plating"
                className="h-[22rem] w-full object-cover"
              />
            </motion.div>

            <motion.div
              animate={{ y: [8, -8, 8] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              className="absolute bottom-16 right-4 w-[52%] overflow-hidden rounded-sm shadow-xl"
            >
              <img
                src={IMAGES.heroDish}
                alt="Gourmet dish"
                className="h-64 w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="absolute left-[35%] top-[42%] z-10 rounded-sm border border-ink bg-cream p-4 shadow-[6px_6px_0_0_#1a1614]"
            >
              <div className="flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-2 font-display text-2xl font-medium text-ink">
                4.9
              </p>
              <p className="text-[10px] uppercase tracking-wider text-cream-soft">
                Guest rating
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Center content */}
        <div className="flex flex-col justify-center text-center lg:col-span-7 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mb-5 inline-flex items-center justify-center gap-3 lg:justify-start"
          >
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-cream-soft">
              Award-winning modern bistro
            </span>
          </motion.div>

          <AnimatedText
            as="h1"
            splitBy="words"
            trigger={false}
            delay={0.6}
            stagger={0.06}
            className="font-display text-6xl font-medium leading-[0.95] text-ink md:text-7xl lg:text-8xl"
          >
            Flavor That Stays With You
          </AnimatedText>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="mx-auto mt-7 max-w-lg text-base leading-relaxed text-cream-soft md:text-lg lg:mx-0"
          >
            A playground of fire, craft, and seasonality. Every plate is designed
            to surprise, comfort, and linger in memory long after the last bite.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBook}
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-sm font-semibold uppercase tracking-widest text-cream transition-all hover:bg-ink-soft"
            >
              Reserve a Table
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
            <motion.a
              href="#menu"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full border-2 border-ink px-8 py-4 text-sm font-semibold uppercase tracking-widest text-ink transition-all hover:bg-ink hover:text-cream"
            >
              Explore Menu
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.7 }}
            className="mt-12 grid grid-cols-3 gap-6 border-t border-ink/10 pt-8"
          >
            {stats.map(({ value, label }) => (
              <div key={label}>
                <p className="font-display text-3xl font-medium text-gold md:text-4xl">
                  {value}
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-cream-soft">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom asymmetric image strip */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="relative z-10 mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-4 md:grid-cols-4 lg:mt-20"
      >
        <div className="overflow-hidden rounded-sm">
          <img
            src={IMAGES.heroIngredients}
            alt="Fresh ingredients"
            className="h-40 w-full object-cover transition-transform duration-700 hover:scale-110 md:h-48"
          />
        </div>
        <div className="overflow-hidden rounded-sm">
          <img
            src={IMAGES.heroDining}
            alt="Restaurant dining"
            className="h-40 w-full object-cover transition-transform duration-700 hover:scale-110 md:h-48"
          />
        </div>
        <div className="hidden overflow-hidden rounded-sm md:block">
          <img
            src={IMAGES.heroChef}
            alt="Chef at work"
            className="h-40 w-full object-cover transition-transform duration-700 hover:scale-110 md:h-48"
          />
        </div>
        <div className="hidden overflow-hidden rounded-sm md:block">
          <img
            src={IMAGES.heroDish}
            alt="Gourmet plating"
            className="h-40 w-full object-cover transition-transform duration-700 hover:scale-110 md:h-48"
          />
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream-soft"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">
          Scroll
        </span>
        <div className="h-10 w-px overflow-hidden bg-ink/15">
          <motion.div
            animate={{ y: ["-100%", "0%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-full bg-gold"
          />
        </div>
      </motion.div>
    </section>
  );
}
