import { useMemo } from "react";
import type { MouseEvent } from "react";
import { salonConfig } from "../config/salonConfig";
import { scrollToId, telUrl } from "../utils/helpers";
import { InstagramIcon } from "./ui/InstagramIcon";

export function Footer() {
  const {
    salonName,
    tagline,
    navLinks,
    sections,
    businessHours,
    phoneDisplay,
    address,
    instagramUrl,
    content,
  } = salonConfig;
  const t = content.footer;

  const links = useMemo(
    () => navLinks.filter((l) => !l.requires || sections[l.requires]),
    [navLinks, sections]
  );

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToId(href.replace("#", ""));
  };

  const heading = "text-[11px] font-semibold uppercase tracking-[0.22em] text-gold";

  return (
    <footer className="bg-obsidian pb-28 pt-20 text-ivory md:pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-serif text-3xl font-semibold">{salonName}</p>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-ivory/65">{tagline}</p>
            {instagramUrl.trim() && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-3 text-sm text-ivory/80 transition-colors hover:text-gold"
              >
                <InstagramIcon className="h-5 w-5" />
                {t.instagram}
              </a>
            )}
          </div>

          <div className="lg:col-span-2">
            <h3 className={heading}>{t.quickLinks}</h3>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    className="text-[15px] text-ivory/75 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className={heading}>{t.hours}</h3>
            <ul className="mt-5 space-y-3 text-[15px] text-ivory/75">
              {businessHours.map((h) => (
                <li key={h.days}>
                  <span className="block text-ivory">{h.days}</span>
                  {h.hours}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className={heading}>{t.contact}</h3>
            <ul className="mt-5 space-y-3 text-[15px] text-ivory/75">
              <li>
                <a href={telUrl()} className="transition-colors hover:text-gold">
                  {phoneDisplay}
                </a>
              </li>
              <li className="leading-relaxed">{address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-ivory/15 pt-8 text-[13px] text-ivory/50">
          © {new Date().getFullYear()} {salonName}. {t.rights}
        </div>
      </div>
    </footer>
  );
}
