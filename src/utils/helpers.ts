import { salonConfig } from "../config/salonConfig";

/** Replaces "{salon}" with the salon name in any config string. */
export function fill(template: string): string {
  return template.replace(/\{salon\}/g, salonConfig.salonName);
}

/** Builds a wa.me link, optionally with a pre-filled message. */
export function whatsappUrl(message?: string): string {
  const number = salonConfig.whatsappNumber.replace(/\D/g, "");
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function generalWhatsappUrl(): string {
  return whatsappUrl(fill(salonConfig.content.generalWhatsappMessage));
}

export function telUrl(): string {
  return `tel:${salonConfig.phoneNumber}`;
}

export function formatPrice(price: number | string): string {
  if (typeof price === "string") return price;
  return `${salonConfig.currencySymbol}${price.toLocaleString("en-IN")}`;
}

export function scrollToId(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  if (history.replaceState) history.replaceState(null, "", `#${id}`);
}

/** Today's date as yyyy-mm-dd in the user's local timezone. */
export function todayISO(): string {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

export function formatDateLong(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Applies the colour palette from salonConfig as CSS variables. */
export function applyTheme(): void {
  const { colors } = salonConfig;
  const root = document.documentElement.style;
  root.setProperty("--color-obsidian", colors.obsidian);
  root.setProperty("--color-ivory", colors.ivory);
  root.setProperty("--color-gold", colors.gold);
  root.setProperty("--color-gold-deep", colors.goldDeep);
  root.setProperty("--color-beige", colors.beige);
}
