import { ArrowRight } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { SmartImage } from "./ui/SmartImage";

export function About() {
  const { aboutImage, salonName, specialization, story, experienceText, content } = salonConfig;
  const about = content.about;

  return (
    <section id="about" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-6">
          <div className="relative">
            <SmartImage
              src={aboutImage}
              alt={about.imageAlt}
              className="aspect-[4/5] w-full object-cover"
            />
            <div
              className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full border border-gold sm:block"
              aria-hidden="true"
            />
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-6 lg:pl-4">
          <p className="mb-5 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
            <span className="h-px w-10 bg-gold-deep" aria-hidden="true" />
            {about.eyebrow}
          </p>
          <h2 className="font-serif text-4xl font-medium leading-[1.08] text-obsidian sm:text-5xl lg:text-6xl">
            {about.heading}
          </h2>

          <p className="mt-8 font-serif text-2xl italic leading-snug text-obsidian">{salonName}</p>
          <p className="mt-2 text-sm uppercase tracking-[0.14em] text-gold-deep">
            {about.specializationLabel} {specialization}
          </p>

          <div className="mt-8 space-y-5 text-base leading-[1.85] text-obsidian/70">
            {story.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {experienceText.trim() !== "" && (
            <p className="mt-8 border-l-2 border-gold pl-5 font-serif text-xl italic text-obsidian">
              {experienceText}
            </p>
          )}

          <Button scrollTo="services" variant="dark" className="mt-10">
            {about.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
