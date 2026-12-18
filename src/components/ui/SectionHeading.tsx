import { cn } from "../../utils/cn";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "mb-5 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.28em]",
          align === "center" && "justify-center",
          dark ? "text-gold" : "text-gold-deep"
        )}
      >
        <span className={cn("h-px w-10", dark ? "bg-gold" : "bg-gold-deep")} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-serif text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-6xl",
          dark ? "text-ivory" : "text-obsidian"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            dark ? "text-ivory/70" : "text-obsidian/65"
          )}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
