export const BRAND_CONFIG = {
  name: "Khan Fashion Bridal",
  tagline: "Elegance Crafted for Your Forever.",
  city: "Rawalpindi, Pakistan",
  address: "Shop F26, Gulf Centre, Murree Road, Rawalpindi, Pakistan",
  shortAddress: "Shop F26, Gulf Centre, Murree Road, Rawalpindi",
  hours: "1:00 PM – 9:00 PM (Closed Fridays)",
  shipping: "Worldwide Shipping Available",
  instagramHandle: "@khanfashionbridal",
  instagramUrl: "https://www.instagram.com/khanfashionbridal/",
  tiktokUrl: "https://www.tiktok.com/@khanfashionbridal",
  facebookUrl:
    "https://www.facebook.com/p/Khan-Fashion-Bridal-61591174877607/",
  whatsappDisplay: "+92 336 5000415",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923365000415",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Gulf+Centre+Murree+Road+Rawalpindi+Pakistan",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Gulf%20Centre%20Murree%20Road%20Rawalpindi%20Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://khanfashionbridal.com",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  const cleanNumber = BRAND_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

export function buildProductInquiryMessage(
  productName: string,
  productSlug: string
): string {
  const productUrl = `${BRAND_CONFIG.siteUrl}/products/${productSlug}`;
  return `Hello Khan Fashion Bridal, I am interested in "${productName}". Please share more details.\n\nProduct link: ${productUrl}`;
}
