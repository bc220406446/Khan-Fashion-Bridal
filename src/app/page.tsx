import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/catalog/ProductCard";
import {
  ArrowRightIcon,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/icons/LuxuryIcons";
import { LinkButton } from "@/components/ui/Button";
import { CoutureVideoPlayer } from "@/components/video/CoutureVideoPlayer";
import { BRAND_CONFIG, buildWhatsAppUrl } from "@/config/brand";
import {
  COLLECTIONS,
  PRODUCTS,
  SHOWCASE_VIDEOS,
} from "@/data/catalog";

const VERIFIED_PILLARS = [
  {
    number: "01",
    title: "Bespoke Customization",
    description:
      "Every silhouette, neckline, sleeve, and dupatta border is tailored to your personal vision and bridal proportions.",
  },
  {
    number: "02",
    title: "Bridal Craftsmanship",
    description:
      "Intricate hand-worked zardozi, tilla, dabka, and resham embroidery executed with heirloom-level precision.",
  },
  {
    number: "03",
    title: "Personalized Consultations",
    description:
      "One-on-one styling and fabric guidance in our Rawalpindi atelier or via private digital consultation.",
  },
  {
    number: "04",
    title: "Quality Fabrics",
    description:
      "Carefully selected pure organza, bridal net, raw silk, and textured jacquards chosen for drape and longevity.",
  },
  {
    number: "05",
    title: "Made-to-Order Services",
    description:
      "Each ensemble is commissioned individually rather than mass-produced, ensuring an unmistakable custom fit.",
  },
];

const INSTAGRAM_GALLERY = [
  {
    src: "/images/products/ai-crimson-baraat.jpg",
    alt: "Crimson Zardozi Baraat Maxi by Khan Fashion Bridal",
  },
  {
    src: "/images/products/ai-rosegold-walima.jpg",
    alt: "Rose-Gold Crystalline Walima Gown by Khan Fashion Bridal",
  },
  {
    src: "/images/products/ai-champagne-walima.jpg",
    alt: "Champagne Floral Walima Maxi by Khan Fashion Bridal",
  },
  {
    src: "/images/products/ai-silver-formal.jpg",
    alt: "Silver Mist Front-Open Gown by Khan Fashion Bridal",
  },
  {
    src: "/images/products/1.webp",
    alt: "Ruby Heritage Bridal Ensemble by Khan Fashion Bridal",
  },
  {
    src: "/images/products/2.webp",
    alt: "Ivory Silk Shimmer Ensemble by Khan Fashion Bridal",
  },
];

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      {/* 1. Full-Screen Dark Cinematic Hero */}
      <section className="relative flex min-h-screen items-end overflow-hidden bg-obsidian pb-20 pt-32 text-ivory sm:items-center sm:pb-0">
        <video
          src="/videos/showcase-03.mp4"
          poster="/images/posters/showcase-03.jpg"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/70 to-burgundy-deep/35" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/60" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="animate-fade-up text-[11px] uppercase tracking-[0.34em] text-gold">
              Khan Fashion Bridal &middot; {BRAND_CONFIG.city}
            </p>
            <h1 className="animate-fade-up-delay-1 mt-5 font-serif text-5xl leading-[1.03] font-normal tracking-tight text-ivory sm:text-6xl lg:text-7xl">
              Elegance Crafted for Your Forever.
            </h1>
            <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-sm leading-relaxed text-ivory/75 sm:text-base">
              An intimate dark-luxury bridal house dedicated to hand-embroidered
              heirlooms, luminous Walima silhouettes, and made-to-order
              tailoring designed around your story.
            </p>
            <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap items-center gap-4">
              <LinkButton href="/collections" variant="gold" size="lg">
                <span>Explore Collection</span>
                <ArrowRightIcon className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/contact" variant="outline-light" size="lg">
                Book an Appointment
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collections */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-6 border-b border-border-hairline pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
              Curated Chapters
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-ivory sm:text-5xl">
              The Collections
            </h2>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold-light transition-colors hover:text-gold"
          >
            <span>View All Collections</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.slug}
              href={`/collections?category=${col.slug}`}
              className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden border border-border-hairline bg-velvet p-6 text-ivory transition-colors duration-300 hover:border-gold/60"
            >
              <Image
                src={col.coverImage}
                alt={col.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/35 to-transparent" />
              <div className="relative z-10">
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                  {col.subtitle}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-normal text-ivory">
                  {col.title}
                </h3>
                <div className="mt-4 inline-flex items-center gap-2 border-b border-gold/40 pb-1 text-[10px] uppercase tracking-[0.22em] text-ivory/90 transition-colors group-hover:border-gold group-hover:text-gold-light">
                  <span>Explore</span>
                  <ArrowRightIcon className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Products with Pricing */}
      <section className="border-y border-border-hairline bg-velvet py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-border-hairline pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
                Atelier Signatures
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal text-ivory sm:text-5xl">
                Featured Couture
              </h2>
            </div>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold-light transition-colors hover:text-gold"
            >
              <span>Discover Full Archive</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Editorial Video Showcase */}
      <section id="video-showcase" className="bg-obsidian py-24 text-ivory lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-border-hairline pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
                In Motion
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal text-ivory sm:text-5xl">
                The Runway &amp; Atelier Reels
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-taupe">
              Experience the movement of hand-worked borders, layered organza
              flares, and crystalline shimmer up close.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SHOWCASE_VIDEOS.map((item) => (
              <div key={item.id} className="flex flex-col">
                <CoutureVideoPlayer
                  src={item.videoUrl}
                  poster={item.posterImage}
                  title={item.title}
                  subtitle={item.collection}
                  className="border border-border-hairline"
                />
                <div className="mt-3 flex items-center justify-between border-b border-border-hairline pb-3">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-muted-taupe">
                    {item.collection}
                  </span>
                  <Link
                    href={`/products/${item.productSlug}`}
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-gold-light transition-colors hover:text-gold"
                  >
                    <span>View Piece</span>
                    <ArrowRightIcon className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Brand Story */}
      <section className="border-t border-border-hairline bg-velvet py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-[3/4] overflow-hidden border border-border-hairline bg-noir-card lg:col-span-6">
            <Image
              src="/images/products/ai-rosegold-walima.jpg"
              alt="Khan Fashion Bridal Atelier Craftsmanship"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
              Our Story
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight font-normal text-ivory sm:text-5xl">
              Crafted in Rawalpindi for Timeless Bridal Moments.
            </h2>
            <div className="mt-6 space-y-5 text-sm leading-relaxed text-charcoal sm:text-base">
              <p>
                At Khan Fashion Bridal, every ensemble begins with a
                conversation—understanding the bride&apos;s ceremony, lighting,
                and personal grace. From deep crimson Baraat silhouettes to
                luminous champagne Walima gowns, our studio celebrates heritage
                embroidery reimagined with refined proportion.
              </p>
              <p>
                Each piece is commissioned made-to-order, uniting quality
                organza, net, and silk foundations with meticulous zardozi,
                tilla, and resham handwork that carries beauty well beyond the
                wedding day.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap gap-4">
              <LinkButton href="/contact" variant="gold" size="md">
                Schedule a Consultation
              </LinkButton>
              <LinkButton href="/collections" variant="outline" size="md">
                Browse Collections
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="border-y border-border-hairline bg-obsidian py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
              The Atelier Standard
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-ivory sm:text-5xl">
              Why Brides Choose Khan Fashion Bridal
            </h2>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {VERIFIED_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="flex flex-col justify-between border border-border-hairline bg-velvet p-7 transition-colors duration-300 hover:border-gold/50"
              >
                <div>
                  <span className="font-serif text-2xl text-gold">
                    {pillar.number}
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-normal text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-muted-taupe">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Instagram Integration */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
              @khanfashionbridal
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-ivory sm:text-5xl">
              From Our Instagram Journal
            </h2>
          </div>
          <LinkButton
            href={BRAND_CONFIG.instagramUrl}
            external
            variant="outline"
            size="md"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>Follow on Instagram</span>
          </LinkButton>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {INSTAGRAM_GALLERY.map((item, idx) => (
            <a
              key={idx}
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[3/4] overflow-hidden border border-border-hairline bg-velvet"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-obsidian/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <InstagramIcon className="h-6 w-6 text-gold" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 8. Final Conversion CTA */}
      <section className="border-t border-gold/25 bg-gradient-to-b from-velvet to-obsidian py-24 text-ivory lg:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold">
            Private Bridal Advisory
          </p>
          <h2 className="mt-4 font-serif text-4xl font-normal text-ivory sm:text-5xl lg:text-6xl">
            Your Dream Look Begins Here.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-charcoal sm:text-base">
            Connect directly with our bridal stylists on WhatsApp or schedule a
            personalized appointment to explore fabrics, colors, and bespoke
            tailoring.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <LinkButton
              href={buildWhatsAppUrl(
                "Hello Khan Fashion Bridal, I would like to inquire about a custom bridal outfit."
              )}
              external
              variant="gold"
              size="lg"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Inquire on WhatsApp</span>
            </LinkButton>
            <LinkButton href="/contact" variant="outline-light" size="lg">
              Book an Appointment
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
