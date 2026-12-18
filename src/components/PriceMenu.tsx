import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { salonConfig } from "../config/salonConfig";
import { cn } from "../utils/cn";
import { formatPrice } from "../utils/helpers";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function PriceMenu() {
  const { priceMenu, content } = salonConfig;
  const t = content.menu;
  const [activeId, setActiveId] = useState(priceMenu[0]?.id ?? "");
  const active = priceMenu.find((c) => c.id === activeId) ?? priceMenu[0];

  if (!active) return null;

  return (
    <section id="menu" className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.heading}
          subtitle={t.subheading}
          align="center"
        />

        <Reveal delay={0.1} className="mt-12">
          <div
            role="tablist"
            aria-label={t.heading}
            className="-mx-5 flex gap-2 overflow-x-auto border-b border-obsidian/15 px-5 sm:mx-0 sm:justify-center sm:gap-4 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {priceMenu.map((c) => {
              const selected = c.id === active.id;
              return (
                <button
                  key={c.id}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${c.id}`}
                  type="button"
                  onClick={() => setActiveId(c.id)}
                  className={cn(
                    "relative shrink-0 whitespace-nowrap px-4 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors sm:px-6",
                    selected ? "text-obsidian" : "text-obsidian/50 hover:text-obsidian"
                  )}
                >
                  {c.label}
                  {selected && (
                    <motion.span
                      layoutId="menu-tab-underline"
                      className="absolute inset-x-3 -bottom-px h-0.5 bg-gold sm:inset-x-4"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="min-h-[24rem] pt-4">
            <AnimatePresence mode="wait">
              <motion.ul
                key={active.id}
                role="tabpanel"
                id={`panel-${active.id}`}
                aria-labelledby={`tab-${active.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
              >
                {active.items.map((item, i) => (
                  <li
                    key={`${item.name}-${i}`}
                    className="flex items-baseline gap-4 border-b border-obsidian/10 py-5"
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-2xl font-medium leading-tight text-obsidian sm:text-[1.7rem]">
                        {item.name}
                      </h3>
                      {item.note && (
                        <p className="mt-1 text-[13px] text-obsidian/55">{item.note}</p>
                      )}
                    </div>
                    <span
                      className="mb-2 hidden flex-1 self-end border-b border-dotted border-obsidian/25 sm:block"
                      aria-hidden="true"
                    />
                    <span className="shrink-0 text-base font-semibold tracking-wide text-obsidian sm:text-lg">
                      {formatPrice(item.price)}
                    </span>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>

          {t.note && (
            <p className="mt-6 text-center text-[13px] leading-relaxed text-obsidian/55">
              {t.note}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
