import { salonConfig } from "../config/salonConfig";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { SmartImage } from "./ui/SmartImage";

export function Team() {
  const { team, content } = salonConfig;
  const t = content.team;
  if (team.length === 0) return null;

  return (
    <section id="team" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.heading} subtitle={t.subheading} />
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={`${m.name}-${i}`} delay={(i % 4) * 0.07}>
              <div className="group">
                <div className="overflow-hidden">
                  <SmartImage
                    src={m.image}
                    alt={m.name}
                    className="aspect-[3/4] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-medium text-obsidian">{m.name}</h3>
                <p className="mt-1 text-[12px] font-medium uppercase tracking-[0.14em] text-gold-deep">
                  {m.specialization}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
