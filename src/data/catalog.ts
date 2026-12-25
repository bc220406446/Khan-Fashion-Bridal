export type CollectionSlug = "bridal" | "walima" | "mehndi" | "formal";

export interface Collection {
  slug: CollectionSlug;
  title: string;
  subtitle: string;
  description: string;
  coverImage: string;
  accentTone: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  collection: CollectionSlug;
  silhouette: string;
  colorway: string;
  shortDescription: string;
  description: string;
  fabricAndEmbroidery: string[];
  customizationOptions: string[];
  pricePkr: number;
  priceLabel: string;
  images: string[];
  videoUrl: string;
  posterImage: string;
  featured: boolean;
}

export const COLLECTIONS: Collection[] = [
  {
    slug: "bridal",
    title: "Bridal Collection",
    subtitle: "Signature Baraat Couture",
    description:
      "Heirloom-inspired crimson and ruby bridal silhouettes enriched with traditional hand-worked zardozi, tilla, and dabka.",
    coverImage: "/images/products/ai-crimson-baraat.jpg",
    accentTone: "Deep Crimson & Antique Gold",
  },
  {
    slug: "walima",
    title: "Walima Collection",
    subtitle: "Ethereal Reception Gowns",
    description:
      "Luminous champagne, ivory, and rose-gold flared maxis and front-open gowns crafted for an unforgettable reception entrance.",
    coverImage: "/images/products/ai-rosegold-walima.jpg",
    accentTone: "Champagne & Rose Gold",
  },
  {
    slug: "mehndi",
    title: "Mehndi Collection",
    subtitle: "Festive & Pastel Florals",
    description:
      "Delicate floral motifs, multi-tonal resham accents, and airy organza drapes tailored for vibrant pre-wedding celebrations.",
    coverImage: "/images/products/ai-champagne-walima.jpg",
    accentTone: "Champagne & Floral Gold",
  },
  {
    slug: "formal",
    title: "Formal Collection",
    subtitle: "Bespoke Luxury Pret",
    description:
      "Refined evening ensembles featuring silver-work borders, textured brocade inners, and graceful modern proportions.",
    coverImage: "/images/products/ai-silver-formal.jpg",
    accentTone: "Silver Mist & Dusty Rose",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "kfb-01",
    slug: "crimson-zardozi-baraat-maxi",
    name: "Crimson Zardozi Baraat Maxi",
    collection: "bridal",
    silhouette: "Full-Flare Bridal Maxi",
    colorway: "Deep Crimson & Antique Gold",
    shortDescription:
      "Regal deep crimson bridal maxi adorned with dense antique gold zardozi motifs and a sweeping embroidered hem.",
    description:
      "Designed for the grand Baraat entrance, this full-flare crimson bridal maxi balances rich traditional craftsmanship with fluid movement. Vertical panelled embroidery elongates the silhouette before opening into a heavily bordered ghera.",
    fabricAndEmbroidery: [
      "Rich crimson bridal base with structured voluminous underskirt",
      "Hand-worked antique gold zardozi, tilla, and naqshi panels",
      "Heavily embellished scalloped hem border and fitted embroidered sleeves",
    ],
    customizationOptions: [
      "Made-to-order bespoke sizing",
      "Custom dupatta border & veil length",
      "Sleeve lining and neckline tailoring",
    ],
    pricePkr: 295000,
    priceLabel: "PKR 295,000",
    images: [
      "/images/products/ai-crimson-baraat.jpg",
      "/images/products/piece-03-2.jpg",
      "/images/products/piece-03-1.jpg",
    ],
    videoUrl: "/videos/showcase-03.mp4",
    posterImage: "/images/posters/showcase-03.jpg",
    featured: true,
  },
  {
    id: "kfb-02",
    slug: "champagne-floral-walima-maxi",
    name: "Champagne Floral Walima Maxi",
    collection: "walima",
    silhouette: "Double-Layered Flared Maxi",
    colorway: "Warm Champagne, Blush & Ice Mint",
    shortDescription:
      "Airy champagne organza maxi featuring botanical floral clusters in antique gold, dusty pink, and subtle mint.",
    description:
      "An effortlessly romantic Walima silhouette crafted on luminous champagne net and organza. Rising floral tree motifs along each panel meet a double-tiered embroidered hemline for depth and dimension.",
    fabricAndEmbroidery: [
      "Fine champagne net & organza over layered silk-finish lining",
      "Multi-tonal resham floral embroidery with gold tilla & sequin highlights",
      "Double-layered embellished hem with delicate crystal scatter",
    ],
    customizationOptions: [
      "Made-to-order bespoke measurements",
      "Choice of pastel resham accent tones",
      "Custom trail or standard floor length",
    ],
    pricePkr: 245000,
    priceLabel: "PKR 245,000",
    images: [
      "/images/products/ai-champagne-walima.jpg",
      "/images/products/piece-01-2.jpg",
      "/images/products/piece-08-2.jpg",
    ],
    videoUrl: "/videos/showcase-01.mp4",
    posterImage: "/images/posters/showcase-01.jpg",
    featured: true,
  },
  {
    id: "kfb-03",
    slug: "rose-gold-crystalline-walima-gown",
    name: "Rose-Gold Crystalline Walima Gown",
    collection: "walima",
    silhouette: "Voluminous Reception Gown",
    colorway: "Ivory & Rose Gold",
    shortDescription:
      "Heavily encrusted rose-gold and ivory reception gown paired with a scalloped pearl-scattered dupatta.",
    description:
      "Crafted to catch every soft evening light, this couture Walima ensemble layers intricate rose-gold crystal and sequin work across an ivory canvas, finished with a voluminous tulle underskirt and matching scalloped dupatta.",
    fabricAndEmbroidery: [
      "Ivory bridal net with structured multi-layer tulle can-can",
      "Dense rose-gold sequins, cut-dana, and geometric floral jaal",
      "Coordinated scalloped-border dupatta with pearl spray",
    ],
    customizationOptions: [
      "Made-to-order sizing & bodice fit",
      "Adjustable can-can volume",
      "Custom veil / dupatta draping length",
    ],
    pricePkr: 320000,
    priceLabel: "PKR 320,000",
    images: [
      "/images/products/ai-rosegold-walima.jpg",
      "/images/products/piece-04-1.jpg",
      "/images/products/piece-04-2.jpg",
    ],
    videoUrl: "/videos/showcase-04.mp4",
    posterImage: "/images/posters/showcase-04.jpg",
    featured: true,
  },
  {
    id: "kfb-04",
    slug: "ruby-magenta-heritage-lehenga-maxi",
    name: "Ruby Heritage Bridal Ensemble",
    collection: "bridal",
    silhouette: "Bridal Maxi & Embroidered Dupatta",
    colorway: "Ruby Magenta & Champagne Gold",
    shortDescription:
      "Vibrant ruby-crimson bridal silhouette paired with a heavily bordered gold-worked sheer dupatta.",
    description:
      "A timeless celebration of bridal color, pairing a deep ruby-magenta flared silhouette with classic gold panel motifs and an intricately bordered dupatta finished with scattered floral bootis.",
    fabricAndEmbroidery: [
      "Ruby-crimson bridal fabric with sheer organza dupatta",
      "Traditional gold panel embroidery with dense hemline border",
      "Hand-finished dupatta corners and floral booti spray",
    ],
    customizationOptions: [
      "Made-to-order tailoring",
      "Available as lehenga choli or full maxi",
      "Custom shade matching on consultation",
    ],
    pricePkr: 265000,
    priceLabel: "PKR 265,000",
    images: [
      "/images/products/1.webp",
      "/images/products/ruby-heritage-front.jpg",
      "/images/products/ruby-heritage-flare.jpg",
    ],
    videoUrl: "/videos/showcase-02.mp4",
    posterImage: "/images/posters/showcase-02.jpg",
    featured: true,
  },
  {
    id: "kfb-05",
    slug: "silver-mist-front-open-formal-gown",
    name: "Silver Mist Front-Open Gown",
    collection: "formal",
    silhouette: "Front-Open Gown over Textured Inner",
    colorway: "Silver Champagne & Dusty Rose",
    shortDescription:
      "Architectural front-open organza gown with silver-thread floral borders layered over a rich textured inner.",
    description:
      "Designed for Nikah, engagement, or formal evening receptions, this front-open silhouette showcases delicate silver embroidery and dusty-rose floral accents over a luminous brocade-textured inner.",
    fabricAndEmbroidery: [
      "Sheer champagne organza outer over textured jacquard inner",
      "Silver tilla, sequins, and dusty-rose resham floral borders",
      "Scalloped double-tiered hemline with matching embroidered bodice",
    ],
    customizationOptions: [
      "Made-to-order bespoke fit",
      "Optional inner silhouette adjustment",
      "Custom sleeve & neckline finish",
    ],
    pricePkr: 185000,
    priceLabel: "PKR 185,000",
    images: [
      "/images/products/ai-silver-formal.jpg",
      "/images/products/piece-06-2.jpg",
      "/images/products/piece-07-2.jpg",
    ],
    videoUrl: "/videos/showcase-06.mp4",
    posterImage: "/images/posters/showcase-06.jpg",
    featured: true,
  },
  {
    id: "kfb-06",
    slug: "ivory-silk-shimmer-bridal-ensemble",
    name: "Ivory Silk Shimmer Ensemble",
    collection: "mehndi",
    silhouette: "Embellished Choli & Flared Skirt",
    colorway: "Warm Ivory & Pale Gold",
    shortDescription:
      "Soft ivory raw-silk bodice paired with a densely sequined pale-gold flared skirt for festive celebrations.",
    description:
      "Balancing understated silk elegance on the bodice with radiant all-over embellishment on the skirt, this piece transitions seamlessly from intimate Mehndi-Mayun gatherings to engagement soirées.",
    fabricAndEmbroidery: [
      "Lustrous ivory silk bodice with subtle neckline & sleeve work",
      "All-over pale-gold sequined and embroidered flared skirt",
      "Lightweight flowing drape for effortless festive movement",
    ],
    customizationOptions: [
      "Made-to-order sizing",
      "Choice of pastel or festive dupatta pairing",
      "Custom sleeve length",
    ],
    pricePkr: 165000,
    priceLabel: "PKR 165,000",
    images: [
      "/images/products/2.webp",
      "/images/products/piece-05-3.jpg",
      "/images/products/piece-05-2.jpg",
    ],
    videoUrl: "/videos/showcase-05.mp4",
    posterImage: "/images/posters/showcase-05.jpg",
    featured: true,
  },
];

export const SHOWCASE_VIDEOS = [
  {
    id: "vid-03",
    title: "Crimson Zardozi Baraat Silhouette",
    collection: "Bridal Collection",
    videoUrl: "/videos/showcase-03.mp4",
    posterImage: "/images/posters/showcase-03.jpg",
    productSlug: "crimson-zardozi-baraat-maxi",
  },
  {
    id: "vid-04",
    title: "Rose-Gold Crystalline Reception Gown",
    collection: "Walima Collection",
    videoUrl: "/videos/showcase-04.mp4",
    posterImage: "/images/posters/showcase-04.jpg",
    productSlug: "rose-gold-crystalline-walima-gown",
  },
  {
    id: "vid-01",
    title: "Champagne Botanical Flared Maxi",
    collection: "Walima Collection",
    videoUrl: "/videos/showcase-01.mp4",
    posterImage: "/images/posters/showcase-01.jpg",
    productSlug: "champagne-floral-walima-maxi",
  },
  {
    id: "vid-06",
    title: "Silver Mist Front-Open Couture",
    collection: "Formal Collection",
    videoUrl: "/videos/showcase-06.mp4",
    posterImage: "/images/posters/showcase-06.jpg",
    productSlug: "silver-mist-front-open-formal-gown",
  },
  {
    id: "vid-02",
    title: "Ruby Heritage Bridal Drape",
    collection: "Bridal Collection",
    videoUrl: "/videos/showcase-02.mp4",
    posterImage: "/images/posters/showcase-02.jpg",
    productSlug: "ruby-magenta-heritage-lehenga-maxi",
  },
  {
    id: "vid-08",
    title: "Artisanal Zardozi & Resham Detail",
    collection: "Atelier Craftsmanship",
    videoUrl: "/videos/showcase-08.mp4",
    posterImage: "/images/posters/showcase-08.jpg",
    productSlug: "champagne-floral-walima-maxi",
  },
] as const;

export function getProductsByCollection(slug?: CollectionSlug | "all"): Product[] {
  if (!slug || slug === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.collection === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCollection = PRODUCTS.filter(
    (p) => p.id !== product.id && p.collection === product.collection
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.collection !== product.collection
  );
  return [...sameCollection, ...others].slice(0, limit);
}
