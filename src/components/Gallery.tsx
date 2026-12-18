import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { cn } from "../utils/cn";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { SmartImage } from "./ui/SmartImage";

export function Gallery() {
  const { galleryItems, content } = salonConfig;
  const t = content.gallery;

  const categories = useMemo(
    () => [t.allLabel, ...Array.from(new Set(galleryItems.map((g) => g.category)))],
    [galleryItems, t.allLabel]
  );
  const [filter, setFilter] = useState(t.allLabel);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const visible = useMemo(
    () => (filter === t.allLabel ? galleryItems : galleryItems.filter((g) => g.category === filter)),
    [filter, galleryItems, t.allLabel]
  );

  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((i) => (i === null ? i : (i + dir + visible.length) % visible.length)),
    [visible.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, step]);

  if (galleryItems.length === 0) return null;
  const current = lightbox !== null ? visible[lightbox] : null;

  return (
    <section id="gallery" className="bg-beige py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={t.eyebrow} title={t.heading} subtitle={t.subheading} />
          {categories.length > 2 && (
            <Reveal delay={0.1}>
              <div className="flex flex-wrap gap-2" role="group" aria-label={t.heading}>
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setFilter(c)}
                    aria-pressed={filter === c}
                    className={cn(
                      "border px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors",
                      filter === c
                        ? "border-obsidian bg-obsidian text-ivory"
                        : "border-obsidian/25 text-obsidian/70 hover:border-obsidian hover:text-obsidian"
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </Reveal>
          )}
        </div>

        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3"
        >
          {visible.map((g, i) => (
            <button
              key={g.src}
              type="button"
              onClick={() => setLightbox(i)}
              aria-label={g.alt}
              className="group relative block overflow-hidden"
            >
              <SmartImage
                src={g.src}
                alt={g.alt}
                fallbackClassName="bg-ivory"
                className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/60 to-transparent px-4 pb-3 pt-10 text-left text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {g.category}
              </span>
            </button>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/95 p-4 sm:p-10"
            onClick={() => setLightbox(null)}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setLightbox(null)}
              aria-label={t.close}
              className="absolute right-4 top-4 p-2 text-ivory transition-colors hover:text-gold sm:right-8 sm:top-8"
            >
              <X className="h-7 w-7" />
            </button>
            {visible.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label={t.previous}
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-3 text-ivory transition-colors hover:text-gold sm:left-8"
                >
                  <ChevronLeft className="h-9 w-9" />
                </button>
                <button
                  type="button"
                  aria-label={t.next}
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-3 text-ivory transition-colors hover:text-gold sm:right-8"
                >
                  <ChevronRight className="h-9 w-9" />
                </button>
              </>
            )}
            <motion.figure
              key={current.src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex max-h-full max-w-full flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <SmartImage
                src={current.src}
                alt={current.alt}
                loading="eager"
                fallbackClassName="aspect-[4/5] w-[80vw] max-w-md bg-ivory/10 text-gold"
                className="max-h-[78vh] max-w-full object-contain"
              />
              <figcaption className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-ivory/70">
                {current.alt}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
