import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { CustomCakeTeaser } from "@/components/home/CustomCakeTeaser";
import { ContactCTA } from "@/components/home/ContactCTA";
import { SectionHeading } from "@/components/ui/Feedback";
import { CategoryCard } from "@/components/product/CategoryCard";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { categories } from "@/data/categories";
import { getFeaturedProducts } from "@/data/products";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Bakery for Cakes, Cupcakes, Pastries & More`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.name} | Freshly Baked Happiness for Every Occasion`,
    description: siteConfig.description,
    url: siteConfig.url,
    type: "website",
  },
};

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <Hero />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Browse"
            title="Shop by Category"
            description="From celebration cakes to everyday bread, find exactly what you're looking for."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
            {categories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-beige/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Popular Picks"
            title="Featured Products"
            description="A selection of favourites, ready to add to your cart. Sample pricing shown below is easily editable."
          />
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/products" variant="outline" size="lg">
              View All Products
            </Button>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <CustomCakeTeaser />
      <ContactCTA />
    </>
  );
}
