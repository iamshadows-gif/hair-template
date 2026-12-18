import { MessageCircle, Phone } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { generalWhatsappUrl, telUrl } from "../utils/helpers";

export function FloatingActions() {
  const { floating } = salonConfig.content;

  return (
    <>
      {/* Desktop: single floating WhatsApp button */}
      <a
        href={generalWhatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={floating.whatsappLabel}
        title={floating.whatsappLabel}
        className="fixed bottom-8 right-8 z-40 hidden h-14 w-14 items-center justify-center bg-gold text-obsidian shadow-[0_8px_24px_rgba(17,17,17,0.25)] transition-colors duration-300 hover:bg-obsidian hover:text-gold md:flex"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>

      {/* Mobile: sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-obsidian/10 bg-ivory pb-[env(safe-area-inset-bottom)] md:hidden">
        <a
          href={telUrl()}
          className="flex items-center justify-center gap-2 border-r border-obsidian/10 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-obsidian"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          {floating.call}
        </a>
        <a
          href={generalWhatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-obsidian py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory"
        >
          <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
          {floating.book}
        </a>
      </div>
    </>
  );
}
