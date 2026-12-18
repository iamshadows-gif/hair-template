import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { Button } from "./ui/Button";
import { SmartImage } from "./ui/SmartImage";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { heroImage, salonName, content } = salonConfig;
  const { hero } = content;

  const item = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-obsidian"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease }}
      >
        <SmartImage
          src={heroImage}
          alt={salonName}
          loading="eager"
          hideIcon
          className="h-full w-full object-cover"
          fallbackClassName="bg-obsidian"
        />
      </motion.div>
      <div
        className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/45 to-obsidian/55"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-36 sm:px-8 sm:pb-28">
        <motion.p
          {...item(0.2)}
          className="mb-6 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold"
        >
          <span className="h-px w-10 bg-gold" aria-hidden="true" />
          {salonName}
        </motion.p>

        <motion.h1
          {...item(0.35)}
          className="max-w-4xl font-serif text-5xl font-medium leading-[1.02] text-ivory sm:text-7xl lg:text-8xl"
        >
          {hero.headline}{" "}
          <em className="block font-normal italic text-gold">{hero.headlineAccent}</em>
        </motion.h1>

        <motion.p
          {...item(0.55)}
          className="mt-7 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg"
        >
          {hero.subheading}
        </motion.p>

        <motion.div {...item(0.75)} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button scrollTo="booking" variant="gold">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {hero.primaryCta}
          </Button>
          <Button scrollTo="menu" variant="outline-light">
            {hero.secondaryCta}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
