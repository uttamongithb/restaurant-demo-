import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { IMAGES } from "../data/media";
import AnimatedText from "../components/AnimatedText";
import ImageReveal from "../components/ImageReveal";

const dishes = [
  {
    name: "Herb-Crusted Chicken",
    desc: "Wild rice, sautéed mushrooms, seasonal greens, lemon butter sauce.",
    price: "$28",
    image: IMAGES.dish1,
  },
  {
    name: "Garden Mosaic",
    desc: "Compressed vegetables, goat cheese mousse, pistachio crumb, basil oil.",
    price: "$22",
    image: IMAGES.dish2,
  },
  {
    name: "Seared Catch",
    desc: "Line-caught white fish, clams, saffron broth, fingerling potatoes.",
    price: "$34",
    image: IMAGES.dish3,
  },
  {
    name: "Harvest Bowl",
    desc: "Grilled chicken, ancient grains, roasted roots, citrus vinaigrette.",
    price: "$20",
    image: IMAGES.dish4,
  },
  {
    name: "Chocolate Fondant",
    desc: "Molten center, vanilla bean ice cream, cocoa crumble, gold leaf.",
    price: "$16",
    image: IMAGES.dish5,
  },
  {
    name: "Artisan Board",
    desc: "Cured meats, aged cheeses, preserves, grilled sourdough.",
    price: "$24",
    image: IMAGES.dish6,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0 },
};

export default function Menu() {
  return (
    <section id="menu" className="bg-cream-dark px-6 py-28 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="mb-5 inline-block text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
              The Menu
            </span>
            <AnimatedText
              as="h2"
              splitBy="lines"
              className="font-display text-4xl font-medium leading-[1.1] text-ink md:text-5xl"
            >
              Plates worth lingering over
            </AnimatedText>
          </div>
          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-cream-soft transition-colors hover:text-gold"
          >
            View full menu
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {dishes.map(({ name, desc, price, image }, i) => (
            <motion.div
              key={name}
              variants={item}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <ImageReveal
                  src={image}
                  alt={name}
                  className="h-full w-full"
                  scale={1.12}
                />
                <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
                <div className="absolute bottom-4 left-4 rounded-full border border-cream/30 bg-ink/40 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cream backdrop-blur-sm">
                  0{i + 1}
                </div>
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-medium text-ink transition-colors group-hover:text-gold">
                    {name}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream-soft">
                    {desc}
                  </p>
                </div>
                <span className="font-display text-xl font-medium text-gold">
                  {price}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
