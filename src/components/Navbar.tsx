import { useEffect, useMemo, useState } from "react";
import type { MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { cn } from "../utils/cn";
import { scrollToId } from "../utils/helpers";
import { Button } from "./ui/Button";

export function Navbar() {
  const { salonName, navLinks, sections, content } = salonConfig;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = useMemo(
    () => navLinks.filter((l) => !l.requires || sections[l.requires]),
    [navLinks, sections]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    if (open) {
      setOpen(false);
      window.setTimeout(() => scrollToId(id), 80);
    } else {
      scrollToId(id);
    }
  };

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-obsidian/10 bg-ivory py-3 shadow-[0_1px_0_rgba(17,17,17,0.02)]"
          : "border-b border-transparent bg-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => go(e, "#home")}
          className={cn(
            "relative z-[60] font-serif text-2xl font-semibold tracking-wide transition-colors duration-500 sm:text-[1.7rem]",
            solid ? "text-obsidian" : "text-ivory"
          )}
        >
          {salonName}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className={cn(
                "group relative py-1 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-500",
                solid ? "text-obsidian/80 hover:text-obsidian" : "text-ivory/85 hover:text-ivory"
              )}
            >
              {l.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            scrollTo="booking"
            variant={solid ? "dark" : "gold"}
            className="hidden px-5 py-3 lg:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {content.nav.bookCta}
          </Button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={open ? content.nav.closeMenu : content.nav.openMenu}
            className={cn(
              "relative z-[60] -mr-2 p-2 transition-colors duration-500 lg:hidden",
              solid ? "text-obsidian" : "text-ivory"
            )}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-drawer"
            key="drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-0 z-50 flex flex-col overflow-y-auto bg-ivory px-6 pb-10 pt-24 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-1 flex-col">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => go(e, l.href)}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + i * 0.045, duration: 0.4 }}
                  className="border-b border-obsidian/10 py-4 font-serif text-3xl font-medium text-obsidian"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <Button
              scrollTo="booking"
              variant="dark"
              className="mt-8 w-full"
              onClick={() => setOpen(false)}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {content.nav.bookCta}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
