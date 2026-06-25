import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Users, Clock } from "lucide-react";

export default function BookingModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/30 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-md overflow-hidden rounded-sm bg-cream shadow-2xl"
          >
            <div className="bg-gold px-8 py-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-medium text-ink">
                  Reserve a Table
                </h2>
                <button
                  onClick={onClose}
                  className="rounded-full p-1 text-ink/60 transition-colors hover:text-ink"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-1 text-sm text-ink/80">
                We&apos;ll confirm your booking shortly.
              </p>
            </div>

            <form
              className="space-y-4 p-7"
              onSubmit={(e) => {
                e.preventDefault();
                onClose();
              }}
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-cream-soft">
                    Date
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-ink/10 bg-cream-dark px-3 py-2.5">
                    <Calendar className="h-4 w-4 text-gold" />
                    <input
                      type="date"
                      className="w-full bg-transparent text-sm text-ink outline-none"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-cream-soft">
                    Guests
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-ink/10 bg-cream-dark px-3 py-2.5">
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
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-cream-soft">
                  Time
                </label>
                <div className="flex items-center gap-2 rounded-xl border border-ink/10 bg-cream-dark px-3 py-2.5">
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
                <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-cream-soft">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-ink/10 bg-cream-dark px-3 py-2.5 text-sm text-ink placeholder-cream-muted outline-none transition-colors focus:border-gold"
                  required
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-gold py-3 text-sm font-semibold uppercase tracking-widest text-ink transition-transform hover:scale-[1.02] hover:shadow-lg"
              >
                Confirm Reservation
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
