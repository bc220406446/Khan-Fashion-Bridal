import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BRAND_CONFIG } from "@/config/brand";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND_CONFIG.siteUrl),
  title: {
    default: "Khan Fashion Bridal | Luxury Bridal & Couture Showroom",
    template: "%s | Khan Fashion Bridal",
  },
  description:
    "Khan Fashion Bridal — Bespoke bridal, Walima, Mehndi, and formal couture crafted with heritage embroidery and fine fabrics in Rawalpindi.",
  keywords: [
    "Khan Fashion Bridal",
    "bridal couture Rawalpindi",
    "luxury bridal wear Pakistan",
    "Walima gowns",
    "Mehndi outfits",
    "custom bridal lehenga",
  ],
  openGraph: {
    title: "Khan Fashion Bridal | Elegance Crafted for Your Forever",
    description:
      "Explore bespoke bridal, Walima, Mehndi, and formal couture at Khan Fashion Bridal.",
    type: "website",
    locale: "en_US",
    siteName: BRAND_CONFIG.name,
    images: [
      {
        url: "/images/collections/bridal.jpg",
        width: 720,
        height: 1280,
        alt: "Khan Fashion Bridal Couture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Khan Fashion Bridal | Elegance Crafted for Your Forever",
    description:
      "Bespoke bridal, Walima, Mehndi, and formal couture crafted in Rawalpindi.",
    images: ["/images/collections/bridal.jpg"],
  },
  icons: {
    icon: "/images/brand/khan-bridal-logo.jpg",
    apple: "/images/brand/khan-bridal-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: BRAND_CONFIG.name,
    url: BRAND_CONFIG.siteUrl,
    logo: `${BRAND_CONFIG.siteUrl}/images/brand/khan-bridal-logo.jpg`,
    telephone: "+923365000415",
    sameAs: [
      BRAND_CONFIG.instagramUrl,
      BRAND_CONFIG.tiktokUrl,
      BRAND_CONFIG.facebookUrl,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop F26, Gulf Centre, Murree Road",
      addressLocality: "Rawalpindi",
      addressCountry: "PK",
    },
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-obsidian text-ivory antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <SpeedInsights />
      </body>
    </html>
  );
}
