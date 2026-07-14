import { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "@/components/ui/Feedback";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <section className="mt-16 md:mt-24">
      <SectionHeading align="left" title="You Might Also Like" className="mb-8" />
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
