import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-beige">
      <div className="absolute inset-0 -z-0">
        <Image
          src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=1800&q=80&auto=format&fit=crop"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-beige/40 via-beige/70 to-cream" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <span className="inline-block text-xs md:text-sm font-semibold tracking-[0.25em] uppercase text-pink-700 mb-5">
            {siteConfig.name} Bakery
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-choc-900 leading-[1.1] text-balance">
            Freshly Baked Happiness for Every Occasion
          </h1>
          <p className="mt-6 text-base md:text-lg text-choc-700 max-w-xl mx-auto text-balance">
            {siteConfig.description}
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/products" size="lg">
              Explore Products
            </Button>
            <Button href="/custom-cake" variant="outline" size="lg">
              Order a Custom Cake
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
