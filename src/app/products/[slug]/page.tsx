import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductGallery } from "@/components/catalog/ProductGallery";
import {
  CheckIcon,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/icons/LuxuryIcons";
import { LinkButton } from "@/components/ui/Button";
import {
  BRAND_CONFIG,
  buildProductInquiryMessage,
  buildWhatsAppUrl,
} from "@/config/brand";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/catalog";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Piece Not Found" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | Khan Fashion Bridal`,
      description: product.shortDescription,
      images: [
        {
          url: product.images[0],
          width: 720,
          height: 1280,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 3);
  const whatsappHref = buildWhatsAppUrl(
    buildProductInquiryMessage(product.name, product.slug)
  );

  return (
    <div className="mx-auto max-w-7xl px-5 pt-28 pb-24 sm:px-8 lg:pt-32">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-taupe"
      >
        <Link href="/" className="hover:text-gold">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/collections?category=${product.collection}`}
          className="hover:text-gold"
        >
          {product.collection}
        </Link>
        <span>/</span>
        <span className="truncate text-ivory">{product.name}</span>
      </nav>

      {/* Main Split */}
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <ProductGallery
            name={product.name}
            images={product.images}
            videoUrl={product.videoUrl}
            posterImage={product.posterImage}
          />
        </div>

        <div className="lg:col-span-6">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            {product.collection} Collection &middot; {product.silhouette}
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight font-normal text-ivory sm:text-5xl">
            {product.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-border-hairline pb-6">
            <span className="text-lg font-medium tracking-[0.1em] text-gold-light">
              {product.priceLabel}
            </span>
            <span className="text-xs text-muted-taupe">
              &middot; Colorway: {product.colorway}
            </span>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-charcoal sm:text-base">
            {product.description}
          </p>

          {/* Fabric & Embroidery */}
          <div className="mt-8 border-t border-border-hairline pt-6">
            <h2 className="text-[11px] uppercase tracking-[0.24em] text-gold">
              Fabric &amp; Craftsmanship
            </h2>
            <ul className="mt-4 space-y-2.5">
              {product.fabricAndEmbroidery.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-charcoal"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Customization & Sizing */}
          <div className="mt-8 border-t border-border-hairline pt-6">
            <h2 className="text-[11px] uppercase tracking-[0.24em] text-gold">
              Sizing &amp; Bespoke Customization
            </h2>
            <ul className="mt-4 space-y-2.5">
              {product.customizationOptions.map((opt) => (
                <li
                  key={opt}
                  className="flex items-start gap-2.5 text-sm text-charcoal"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-muted" />
                  <span>{opt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Primary Conversion CTAs */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <LinkButton
              href={whatsappHref}
              external
              variant="gold"
              size="lg"
              className="flex-1"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Inquire on WhatsApp</span>
            </LinkButton>
            <LinkButton
              href="/contact"
              variant="outline"
              size="lg"
              className="flex-1"
            >
              Book Private Fitting
            </LinkButton>
          </div>

          <p className="mt-4 text-xs text-muted-taupe">
            Prefer Instagram?{" "}
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border-b border-gold/40 text-gold-light hover:border-gold hover:text-gold"
            >
              <InstagramIcon className="h-3 w-3" />
              <span>DM {BRAND_CONFIG.instagramHandle}</span>
            </a>
          </p>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-24 border-t border-border-hairline pt-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
              You May Also Adore
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal text-ivory sm:text-4xl">
              Related Couture Pieces
            </h2>
          </div>
          <Link
            href="/collections"
            className="text-xs uppercase tracking-[0.2em] text-gold-light hover:text-gold"
          >
            View All
          </Link>
        </div>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
