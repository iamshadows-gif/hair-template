import { ArrowUpRight } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { formatPrice } from "../utils/helpers";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { SmartImage } from "./ui/SmartImage";

interface ServicesProps {
  onSelectService: (title: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const { serviceCategories, content } = salonConfig;
  const t = content.services;

  return (
    <section id="services" className="bg-beige py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.heading} subtitle={t.subheading} />

        <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.08}>
              <article className="group flex h-full flex-col">
                <div className="overflow-hidden">
                  <SmartImage
                    src={s.image}
                    alt={s.title}
                    fallbackClassName="bg-ivory"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-3xl font-medium leading-tight text-obsidian">
                      {s.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-2 h-5 w-5 shrink-0 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-obsidian/65">{s.description}</p>
                  {typeof s.startingPrice === "number" && (
                    <p className="mt-4 text-sm text-obsidian/60">
                      {t.startingFrom}{" "}
                      <span className="font-semibold text-obsidian">
                        {formatPrice(s.startingPrice)}
                      </span>
                    </p>
                  )}
                  <div className="mt-auto pt-6">
                    <Button
                      scrollTo="booking"
                      variant="outline-dark"
                      className="w-full"
                      onClick={() => onSelectService(s.title)}
                    >
                      {t.cta}
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
