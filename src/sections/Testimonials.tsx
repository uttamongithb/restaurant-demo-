import { motion } from "framer-motion";
import { Star } from "lucide-react";
import AnimatedText from "../components/AnimatedText";

const reviews = [
  {
    name: "Sarah Mitchell",
    role: "Food Critic, NY Times",
    text: "An extraordinary culinary journey. Every dish tells a story, and the attention to detail is impeccable. A must-visit for any food enthusiast.",
  },
  {
    name: "James Rodriguez",
    role: "Regular Guest",
    text: "We've celebrated every anniversary here for the past 5 years. The ambiance, service, and food never disappoint. Simply the best in the city.",
  },
  {
    name: "Emily Chen",
    role: "Food Blogger",
    text: "The Wagyu ribeye is hands down the best steak I've ever had. Chef Marco's passion shines through in every bite. Absolutely phenomenal!",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-cream px-6 py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <span className="mb-5 inline-block text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            Guest Reviews
          </span>
          <AnimatedText
            as="h2"
            splitBy="words"
            className="font-display text-4xl font-medium leading-[1.1] text-ink md:text-5xl"
          >
            What Our Guests Say
          </AnimatedText>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-lg text-cream-soft"
          >
            Don&apos;t just take our word for it — hear from our valued guests.
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 md:grid-cols-3"
        >
          {reviews.map(({ name, role, text }) => (
            <motion.div
              key={name}
              variants={item}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="group relative border-2 border-ink bg-cream p-7 transition-transform duration-300 hover:-translate-y-2"
              style={{
                boxShadow: "8px 8px 0 0 #1a1614",
              }}
            >
              <div className="mb-5 flex gap-1 text-terracotta">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-current" />
                ))}
              </div>

              <p className="mb-8 text-sm leading-relaxed text-cream-soft">
                &ldquo;{text}&rdquo;
              </p>

              <div className="border-t border-ink/10 pt-5">
                <p className="font-display text-lg font-medium text-ink">
                  {name}
                </p>
                <p className="mt-0.5 text-xs text-cream-soft">{role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
