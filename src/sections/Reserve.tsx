import { motion } from "framer-motion";
import { Calendar, Users, Clock, ArrowRight } from "lucide-react";
import { IMAGES } from "../data/media";
import AnimatedText from "../components/AnimatedText";

export default function Reserve({ onBook }: { onBook: () => void }) {
  return (
    <section className="relative overflow-hidden px-6 py-28 md:py-40">
      <img
        src={IMAGES.candlelight}
        alt="Candlelit restaurant table"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/55" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="rounded-sm bg-cream/95 p-8 shadow-2xl backdrop-blur-md md:p-14">
          <div className="mb-10 text-center">
            <span className="mb-5 inline-block text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              Reservations
            </span>
            <AnimatedText
              as="h2"
              splitBy="lines"
              className="font-display text-3xl font-medium leading-[1.1] text-ink md:text-5xl"
            >
              Book your table
            </AnimatedText>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mx-auto mt-4 max-w-md text-cream-soft"
            >
              Plan your evening with us. We&apos;ll confirm your reservation
              within the hour.
            </motion.p>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            onSubmit={(e) => {
              e.preventDefault();
              onBook();
            }}
            className="grid gap-5 md:grid-cols-2"
          >
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-cream-soft">
                Date
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-ink/10 bg-cream-dark px-4 py-3">
                <Calendar className="h-4 w-4 text-gold" />
                <input
                  type="date"
                  className="w-full bg-transparent text-sm text-ink outline-none"
                  required
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-cream-soft">
                Guests
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-ink/10 bg-cream-dark px-4 py-3">
                <Users className="h-4 w-4 text-gold" />
                <select className="w-full bg-transparent text-sm text-ink outline-none">
                  {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n} className="bg-cream">
                      {n} guests
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-cream-soft">
                Time
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-ink/10 bg-cream-dark px-4 py-3">
                <Clock className="h-4 w-4 text-gold" />
                <select className="w-full bg-transparent text-sm text-ink outline-none">
                  {[
                    "18:00",
                    "18:30",
                    "19:00",
                    "19:30",
                    "20:00",
                    "20:30",
                    "21:00",
                  ].map((t) => (
                    <option key={t} value={t} className="bg-cream">
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-cream-soft">
                Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-xl border border-ink/10 bg-cream-dark px-4 py-3 text-sm text-ink placeholder-cream-muted outline-none focus:border-gold"
                required
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 text-sm font-semibold uppercase tracking-widest text-cream transition-all hover:bg-ink-soft"
              >
                Request Reservation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
