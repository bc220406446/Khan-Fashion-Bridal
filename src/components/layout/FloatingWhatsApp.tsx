"use client";

import { WhatsAppIcon } from "@/components/icons/LuxuryIcons";
import { buildWhatsAppUrl } from "@/config/brand";

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    "Hello Khan Fashion Bridal, I am visiting your digital showroom and would love to inquire about a bridal outfit."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-2.5 rounded-full border border-gold/60 bg-velvet/95 px-4 py-3 text-ivory shadow-[0_10px_30px_-5px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-300 hover:border-gold hover:bg-gold hover:text-obsidian sm:right-7 sm:bottom-7 sm:px-5"
    >
      <WhatsAppIcon className="h-5 w-5 text-gold transition-colors duration-300 group-hover:text-obsidian" />
      <span className="hidden text-[11px] uppercase tracking-[0.2em] sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
