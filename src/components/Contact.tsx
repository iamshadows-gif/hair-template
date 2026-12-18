import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { generalWhatsappUrl, telUrl } from "../utils/helpers";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Contact() {
  const { address, phoneDisplay, businessHours, googleMapsUrl, googleMapsEmbedUrl, salonName, content } =
    salonConfig;
  const t = content.contact;

  return (
    <section id="contact" className="bg-beige py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.heading} subtitle={t.subheading} />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <dl className="space-y-8">
              <div className="flex gap-5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-deep" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                    {t.addressLabel}
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-obsidian">{address}</dd>
                </div>
              </div>
              <div className="flex gap-5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-gold-deep" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                    {t.phoneLabel}
                  </dt>
                  <dd className="mt-2 text-[15px] text-obsidian">
                    <a href={telUrl()} className="hover:text-gold-deep">
                      {phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex gap-5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-gold-deep" strokeWidth={1.5} aria-hidden="true" />
                <div className="flex-1">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                    {t.hoursLabel}
                  </dt>
                  <dd className="mt-2 space-y-2">
                    {businessHours.map((h) => (
                      <div
                        key={h.days}
                        className="flex justify-between gap-4 border-b border-obsidian/10 pb-2 text-[15px] text-obsidian"
                      >
                        <span>{h.days}</span>
                        <span className="text-obsidian/70">{h.hours}</span>
                      </div>
                    ))}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button href={telUrl()} variant="dark" className="flex-1">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {t.callCta}
              </Button>
              <Button href={generalWhatsappUrl()} external variant="outline-dark" className="flex-1">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t.whatsappCta}
              </Button>
            </div>
            <Button href={googleMapsUrl} external variant="outline-dark" className="mt-3 w-full">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {t.directionsCta}
            </Button>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            {googleMapsEmbedUrl.trim() ? (
              <iframe
                src={googleMapsEmbedUrl}
                title={t.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[22rem] w-full border-0 sm:h-[30rem] lg:h-full lg:min-h-[30rem]"
              />
            ) : (
              <div className="flex h-full min-h-[22rem] flex-col items-center justify-center border border-obsidian/15 bg-ivory p-10 text-center lg:min-h-[30rem]">
                <MapPin className="h-8 w-8 text-gold-deep" strokeWidth={1.2} aria-hidden="true" />
                <p className="mt-5 font-serif text-3xl font-medium text-obsidian">{salonName}</p>
                <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-obsidian/65">{address}</p>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
