import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { CustomCakeTeaser } from "@/components/home/CustomCakeTeaser";
import { ContactCTA } from "@/components/home/ContactCTA";
import { SectionHeading } from "@/components/ui/Feedback";
import { CategoryCard } from "@/components/product/CategoryCard";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { ScrollReveal, StaggerGroup, StaggerItem } from "@/components/motion/ScrollReveal";
import { categories } from "@/data/categories";
import { getFeaturedProducts } from "@/data/products";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Cakes, Cheesecakes, Mousse & More`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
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
          <ScrollReveal>
            <SectionHeading
              eyebrow="Browse"
              title="Shop by Category"
              description="From celebration cakes to bento cakes and cheesecakes, find exactly what you're looking for."
            />
          </ScrollReveal>
          <StaggerGroup className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-5">
            {categories.map((category) => (
              <StaggerItem key={category.slug}>
                <CategoryCard category={category} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-beige/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Popular Picks"
              title="Featured Products"
              description="A selection of favourites, ready to add to your cart. Sample pricing shown below is easily editable."
            />
          </ScrollReveal>
          <StaggerGroup className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGroup>
          <ScrollReveal delay={0.1} className="mt-10 text-center">
            <Button href="/products" variant="outline" size="lg">
              View All Products
            </Button>
          </ScrollReveal>
        </div>
      </section>

      <WhyChooseUs />
      <CustomCakeTeaser />
      <ContactCTA />
    </>
  );
}
