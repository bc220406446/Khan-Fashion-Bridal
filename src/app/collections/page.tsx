import type { Metadata } from "next";
import { Suspense } from "react";
import { CollectionsExplorer } from "@/components/catalog/CollectionsExplorer";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Browse Bridal, Walima, Mehndi, and Formal couture collections by Khan Fashion Bridal.",
};

export default function CollectionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-32 pb-24 sm:px-8">
      <Suspense
        fallback={
          <div className="py-20 text-center text-xs uppercase tracking-[0.22em] text-muted-taupe">
            Loading collections...
          </div>
        }
      >
        <CollectionsExplorer />
      </Suspense>
    </div>
  );
}
