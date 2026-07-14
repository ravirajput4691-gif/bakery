import { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { EmptyState } from "@/components/ui/Feedback";
import { Button } from "@/components/ui/Button";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <EmptyState
        title="No products found"
        description="Try adjusting your search or filters to find what you're looking for."
        action={
          <Button href="/products" variant="outline">
            Clear filters
          </Button>
        }
      />
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
      aria-busy="true"
      aria-label="Loading products"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-3xl bg-warm-white border border-beige-dark/70 overflow-hidden animate-pulse"
        >
          <div className="aspect-square bg-beige" />
          <div className="p-4 md:p-5 space-y-3">
            <div className="h-4 bg-beige rounded-full w-3/4" />
            <div className="h-3 bg-beige rounded-full w-full" />
            <div className="h-3 bg-beige rounded-full w-2/3" />
            <div className="h-8 bg-beige rounded-full w-full mt-2" />
          </div>
        </div>
      ))}
    </div>
  );
}
