import type { MouseEvent, ReactNode } from "react";
import { cn } from "../../utils/cn";
import { scrollToId } from "../../utils/helpers";

type Variant = "gold" | "dark" | "outline-light" | "outline-dark";

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  /** External or tel: link */
  href?: string;
  /** In-page section id to smooth-scroll to */
  scrollTo?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit";
  external?: boolean;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

const variants: Record<Variant, string> = {
  gold: "bg-gold text-obsidian border border-gold hover:bg-ivory hover:border-ivory",
  dark: "bg-obsidian text-ivory border border-obsidian hover:bg-gold hover:border-gold hover:text-obsidian",
  "outline-light":
    "border border-ivory/60 text-ivory hover:bg-ivory hover:text-obsidian hover:border-ivory",
  "outline-dark":
    "border border-obsidian/70 text-obsidian hover:bg-obsidian hover:text-ivory hover:border-obsidian",
};

export function Button({
  children,
  variant = "dark",
  href,
  scrollTo,
  onClick,
  type = "button",
  external,
  className,
  disabled,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2.5 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className
  );

  if (scrollTo || href) {
    const handleClick = (e: MouseEvent<HTMLElement>) => {
      if (scrollTo) {
        e.preventDefault();
        scrollToId(scrollTo);
      }
      onClick?.(e);
    };
    return (
      <a
        href={scrollTo ? `#${scrollTo}` : href}
        onClick={handleClick}
        aria-label={ariaLabel}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} aria-label={ariaLabel} className={classes}>
      {children}
    </button>
  );
}
