import type { Metadata } from "next";
import { AppointmentForm } from "@/components/contact/AppointmentForm";
import { InstagramIcon, WhatsAppIcon } from "@/components/icons/LuxuryIcons";
import { LinkButton } from "@/components/ui/Button";
import { BRAND_CONFIG, buildWhatsAppUrl } from "@/config/brand";

export const metadata: Metadata = {
  title: "Contact & Appointments",
  description:
    "Visit Khan Fashion Bridal at Shop F26, Gulf Centre, Murree Road, Rawalpindi or inquire on WhatsApp (+92 336 5000415).",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-24 sm:px-8">
      <div className="max-w-2xl border-b border-border-hairline pb-10">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
          Private Bridal Advisory
        </p>
        <h1 className="mt-3 font-serif text-4xl font-normal text-ivory sm:text-5xl lg:text-6xl">
          Book a Consultation
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-taupe sm:text-base">
          Visit our boutique at {BRAND_CONFIG.shortAddress} or connect with our
          bridal team directly on WhatsApp for made-to-order inquiries, fabric
          guidance, and worldwide shipping.
        </p>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Form */}
        <div className="lg:col-span-7">
          <AppointmentForm />
        </div>

        {/* Direct Channels & Store Info */}
        <div className="space-y-8 lg:col-span-5">
          <div className="border border-border-hairline bg-velvet p-8">
            <h2 className="text-[11px] uppercase tracking-[0.24em] text-gold">
              Direct Channels
            </h2>
            <p className="mt-3 font-serif text-2xl text-ivory">
              Connect Instantly
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-taupe">
              Official WhatsApp:{" "}
              <span className="text-gold-light">{BRAND_CONFIG.whatsappDisplay}</span>
              . Reach out for custom sizing, color options, and worldwide
              delivery timelines.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <LinkButton
                href={buildWhatsAppUrl(
                  "Hello Khan Fashion Bridal, I would like to book an appointment."
                )}
                external
                variant="gold"
                size="md"
                className="w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp {BRAND_CONFIG.whatsappDisplay}</span>
              </LinkButton>

              <LinkButton
                href={BRAND_CONFIG.instagramUrl}
                external
                variant="outline"
                size="md"
                className="w-full"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Instagram {BRAND_CONFIG.instagramHandle}</span>
              </LinkButton>

              <div className="grid grid-cols-2 gap-3">
                <LinkButton
                  href={BRAND_CONFIG.tiktokUrl}
                  external
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  TikTok
                </LinkButton>
                <LinkButton
                  href={BRAND_CONFIG.facebookUrl}
                  external
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  Facebook
                </LinkButton>
              </div>
            </div>
          </div>

          <div className="border border-border-hairline bg-noir-card p-8">
            <h2 className="text-[11px] uppercase tracking-[0.24em] text-gold">
              Boutique Location &amp; Hours
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-taupe">
                  Address
                </dt>
                <dd className="mt-1 font-serif text-xl text-ivory">
                  {BRAND_CONFIG.address}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-taupe">
                  Opening Hours
                </dt>
                <dd className="mt-1 text-charcoal">{BRAND_CONFIG.hours}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-taupe">
                  Delivery
                </dt>
                <dd className="mt-1 text-charcoal">{BRAND_CONFIG.shipping}</dd>
              </div>
              <div className="pt-1">
                <a
                  href={BRAND_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border-b border-gold/60 pb-0.5 text-xs uppercase tracking-[0.2em] text-gold-light transition-colors hover:border-gold hover:text-ivory"
                >
                  Open in Google Maps
                </a>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Google Maps Embed */}
      <section className="mt-16 border border-border-hairline bg-velvet p-3">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-2 pt-1">
          <p className="text-[11px] uppercase tracking-[0.24em] text-gold">
            Map &middot; {BRAND_CONFIG.shortAddress}
          </p>
          <a
            href={BRAND_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] uppercase tracking-[0.2em] text-gold-light hover:text-gold"
          >
            Get Directions
          </a>
        </div>
        <div className="aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
          <iframe
            title="Khan Fashion Bridal — Shop F26, Gulf Centre, Murree Road, Rawalpindi"
            src={BRAND_CONFIG.googleMapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
          />
        </div>
      </section>
    </div>
  );
}
