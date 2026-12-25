import Image from "next/image";
import Link from "next/link";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/LuxuryIcons";
import { BRAND_CONFIG, buildWhatsAppUrl } from "@/config/brand";
import { COLLECTIONS } from "@/data/catalog";

export function Footer() {
  return (
    <footer className="border-t border-border-hairline bg-obsidian text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-4">
              <Image
                src="/images/brand/khan-bridal-logo.jpg"
                alt="Khan Fashion Bridal"
                width={150}
                height={150}
                className="h-20 w-20 rounded-sm border border-gold/30 object-cover"
              />
              <div>
                <p className="font-serif text-2xl tracking-[0.24em] text-gold-light">
                  KHAN
                </p>
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-taupe">
                  Fashion Bridal
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
              {BRAND_CONFIG.tagline} Bespoke bridal and formal couture crafted
              with heritage embroidery, fine fabrics, and personalized
              consultations in {BRAND_CONFIG.city}.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-gold/30 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-ivory/85 transition-colors hover:border-gold hover:text-gold-light"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello Khan Fashion Bridal, I would like to inquire about your bridal couture."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-gold/30 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-ivory/85 transition-colors hover:border-gold hover:text-gold-light"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-gold">
              Collections
            </h3>
            <ul className="mt-5 space-y-3">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <Link
                    href={`/collections?category=${col.slug}`}
                    className="text-sm text-ivory/75 transition-colors hover:text-gold-light"
                  >
                    {col.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Atelier & Appointments */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-gold">
              Atelier &amp; Store Details
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              <li>{BRAND_CONFIG.address}</li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    "Hello Khan Fashion Bridal, I would like to inquire about your bridal couture."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-light transition-colors hover:text-gold"
                >
                  WhatsApp: {BRAND_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li>Hours: {BRAND_CONFIG.hours}</li>
              <li>{BRAND_CONFIG.shipping}</li>
              <li className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-block border-b border-gold/60 pb-0.5 text-xs uppercase tracking-[0.2em] text-gold-light transition-colors hover:border-gold hover:text-ivory"
                >
                  Book a Consultation
                </Link>
                <a
                  href={BRAND_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.18em] text-ivory/70 transition-colors hover:text-gold-light"
                >
                  TikTok
                </a>
                <a
                  href={BRAND_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.18em] text-ivory/70 transition-colors hover:text-gold-light"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border-hairline pt-8 text-xs text-muted-taupe sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights
            reserved.
          </p>
          <p>Crafted in {BRAND_CONFIG.city}</p>
        </div>
      </div>
    </footer>
  );
}
