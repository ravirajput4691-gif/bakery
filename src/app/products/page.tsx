import type { Metadata } from "next";
import { Suspense } from "react";
import { SectionHeading } from "@/components/ui/Feedback";
import { ProductsPageClient } from "@/components/product/ProductsPageClient";
import { ProductGridSkeleton } from "@/components/product/ProductGrid";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "All Products",
  description: `Browse the full range of cakes, cupcakes, pastries, cookies, bread, and custom cakes from ${siteConfig.name}.`,
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <SectionHeading
        align="left"
        eyebrow="Our Menu"
        title="All Products"
        description="Browse cakes, cupcakes, pastries, cookies, bread, and custom cake options."
        className="mb-8"
      />
      <Suspense fallback={<ProductGridSkeleton />}>
        <ProductsPageClient />
      </Suspense>
    </div>
  );
}
