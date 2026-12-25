"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/catalog/ProductCard";
import {
  COLLECTIONS,
  PRODUCTS,
  type CollectionSlug,
} from "@/data/catalog";
import { cn } from "@/lib/utils";

type FilterValue = "all" | CollectionSlug;
type SortValue = "curated" | "price-asc" | "price-desc" | "name-asc";

export function CollectionsExplorer() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paramCategory = searchParams.get("category") as FilterValue | null;

  const validCategory: FilterValue =
    paramCategory &&
    ["all", "bridal", "walima", "mehndi", "formal"].includes(paramCategory)
      ? paramCategory
      : "all";

  const [sortBy, setSortBy] = useState<SortValue>("curated");

  const activeCollection = COLLECTIONS.find((c) => c.slug === validCategory);

  const filteredProducts = useMemo(() => {
    const list =
      validCategory === "all"
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.collection === validCategory);

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.pricePkr - b.pricePkr);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.pricePkr - a.pricePkr);
    } else if (sortBy === "name-asc") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [validCategory, sortBy]);

  const handleFilterChange = (value: FilterValue) => {
    if (value === "all") {
      router.push("/collections", { scroll: false });
    } else {
      router.push(`/collections?category=${value}`, { scroll: false });
    }
  };

  return (
    <div>
      {/* Collection Header Banner */}
      <div className="border-b border-border-hairline pb-10">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
          {activeCollection ? activeCollection.subtitle : "Complete Couture Archive"}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-normal text-ivory sm:text-5xl lg:text-6xl">
          {activeCollection ? activeCollection.title : "All Couture Collections"}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-taupe sm:text-base">
          {activeCollection
            ? activeCollection.description
            : "Explore Khan Fashion Bridal's curated bridal, Walima, Mehndi, and formal couture ensembles—each crafted made-to-order with heritage handwork."}
        </p>
      </div>

      {/* Filter & Sort Controls */}
      <div className="mt-8 flex flex-col justify-between gap-5 border-b border-border-hairline pb-6 md:flex-row md:items-center">
        <div
          role="tablist"
          aria-label="Filter by collection"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={validCategory === "all"}
            onClick={() => handleFilterChange("all")}
            className={cn(
              "border px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer",
              validCategory === "all"
                ? "border-gold bg-gold text-obsidian font-medium"
                : "border-border-hairline bg-velvet text-charcoal hover:border-gold"
            )}
          >
            All ({PRODUCTS.length})
          </button>
          {COLLECTIONS.map((col) => {
            const count = PRODUCTS.filter((p) => p.collection === col.slug).length;
            const active = validCategory === col.slug;
            return (
              <button
                key={col.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFilterChange(col.slug)}
                className={cn(
                  "border px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer",
                  active
                    ? "border-gold bg-gold text-obsidian font-medium"
                    : "border-border-hairline bg-velvet text-charcoal hover:border-gold"
                )}
              >
                {col.title.replace(" Collection", "")} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="collection-sort"
            className="text-[11px] uppercase tracking-[0.2em] text-muted-taupe"
          >
            Sort
          </label>
          <select
            id="collection-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortValue)}
            className="border border-border-hairline bg-velvet px-3.5 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
          >
            <option value="curated">Curated Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Alphabetical (A–Z)</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
