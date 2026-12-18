import { Star } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { cn } from "../utils/cn";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Reviews() {
  const { reviews, content } = salonConfig;
  const t = content.reviews;
  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="bg-obsidian py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="dark"
          eyebrow={t.eyebrow}
          title={t.heading}
          subtitle={t.subheading}
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={`${r.name}-${i}`} delay={(i % 3) * 0.08} className="h-full">
              <figure className="flex h-full flex-col border border-ivory/15 p-8 sm:p-10">
                <div
                  className="flex gap-1"
                  role="img"
                  aria-label={`${r.rating} / 5`}
                >
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={cn(
                        "h-4 w-4",
                        s < r.rating ? "fill-gold text-gold" : "text-ivory/25"
                      )}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="mt-6 flex-1 font-serif text-[1.4rem] leading-snug text-ivory">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-8 border-t border-ivory/15 pt-5">
                  <p className="text-sm font-semibold tracking-wide text-ivory">{r.name}</p>
                  {r.source && (
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gold">
                      {r.source}
                    </p>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
