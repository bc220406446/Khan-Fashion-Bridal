import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/LuxuryIcons";
import type { Product } from "@/data/catalog";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col border border-border-hairline bg-velvet transition-colors duration-300 hover:border-gold/50">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-noir-card"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
        <div className="absolute right-4 bottom-4 left-4 flex translate-y-2 items-center justify-between opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="border border-gold/40 bg-obsidian/90 px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] text-gold-light backdrop-blur-sm">
            Discover Design
          </span>
          <span className="flex h-8 w-8 items-center justify-center bg-gold text-obsidian">
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-[0.24em] text-gold">
              {product.collection}
            </span>
            <span className="text-xs font-medium tracking-[0.08em] text-gold-light">
              {product.priceLabel}
            </span>
          </div>
          <h3 className="mt-2 font-serif text-2xl font-normal text-ivory transition-colors group-hover:text-gold-light">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-taupe">
            {product.shortDescription}
          </p>
        </div>
      </div>
    </article>
  );
}
