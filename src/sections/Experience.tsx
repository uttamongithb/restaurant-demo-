import { motion } from "framer-motion";
import { Clock, MapPin, Wine } from "lucide-react";
import { IMAGES, VIDEOS } from "../data/media";
import AnimatedText from "../components/AnimatedText";
import ImageReveal from "../components/ImageReveal";

const features = [
  {
    icon: Clock,
    title: "Open daily",
    desc: "Lunch 11am – 3pm · Dinner 5pm – 10pm",
  },
  {
    icon: MapPin,
    title: "Downtown",
    desc: "123 Flavor Avenue, NY 10001",
  },
  {
    icon: Wine,
    title: "Curated drinks",
    desc: "Natural wines & seasonal cocktails",
  },
];

const gallery = [
  { src: IMAGES.gallery1, span: "col-span-1 row-span-1" },
  { src: IMAGES.gallery2, span: "col-span-1 row-span-2" },
  { src: IMAGES.gallery3, span: "col-span-1 row-span-1" },
  { src: IMAGES.gallery4, span: "col-span-1 row-span-1" },
  { src: IMAGES.wine, span: "col-span-1 row-span-1" },
  { src: IMAGES.about, span: "col-span-1 row-span-1" },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-cream px-6 py-28 md:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div className="order-2 lg:order-1">
            <span className="mb-5 inline-block text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              The Experience
            </span>
            <AnimatedText
              as="h2"
              splitBy="lines"
              className="font-display text-4xl font-medium leading-[1.1] text-ink md:text-5xl lg:text-6xl"
            >
              Crafted in the kitchen, enjoyed at the table
            </AnimatedText>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-8 text-lg leading-relaxed text-cream-soft"
            >
              Our open kitchen invites you into the process. Watch as each dish
              is composed with precision, then settle into a room designed for
              slow evenings and lively conversation.
            </motion.p>

            <div className="mt-10 space-y-6">
              {features.map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * i }}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-cream-dark">
                    <Icon className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-medium text-ink">
                      {title}
                    </h4>
                    <p className="text-sm text-cream-soft">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative order-1 overflow-hidden rounded-sm shadow-2xl shadow-ink/10 lg:order-2"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="h-[24rem] w-full object-cover md:h-[32rem]"
              poster={IMAGES.about}
            >
              <source src={VIDEOS.kitchen} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-cream">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-cream/80">
                Behind the pass
              </p>
              <p className="font-display text-2xl font-medium md:text-3xl">
                Where every dish begins
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-28">
          <AnimatedText
            as="h3"
            splitBy="words"
            className="mb-12 text-center font-display text-3xl font-medium text-ink md:text-4xl"
          >
            A glimpse inside
          </AnimatedText>

          <div className="grid auto-rows-[12rem] grid-cols-2 gap-4 md:auto-rows-[14rem] md:grid-cols-3">
            {gallery.map(({ src, span }, i) => (
              <ImageReveal
                key={i}
                src={src}
                alt={`Aurum gallery ${i + 1}`}
                className={`relative rounded-sm ${span}`}
                parallax
                scale={1.1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
