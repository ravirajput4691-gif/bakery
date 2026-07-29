import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const highlights = [
  "Choose your occasion",
  "Select size and flavour",
  "Share your design preference",
  "Add a personalised message",
];

export function CustomCakeTeaser() {
  return (
    <section className="py-16 md:py-24 bg-beige/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <ScrollReveal direction="scale" className="order-2 md:order-1">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-lg">
              <Image
                src="/images/products/purple-ombre-butterfly-cake.jpg"
                alt="Custom decorated ombre cake with butterfly detailing, by Joylicious"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="order-1 md:order-2">
            <span className="inline-block text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-pink-700 mb-3">
              Made For You
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-choc-900 text-balance">
              Design Your Own Custom Cake
            </h2>
            <p className="mt-4 text-choc-600 text-balance">
              Tell us about your occasion and preferences, and we&apos;ll help bring your
              cake idea to life.
            </p>

            <ul className="mt-6 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-choc-800">
                  <CheckCircle2 className="w-5 h-5 text-pink-700 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button href="/custom-cake" size="lg">
                Start Your Custom Order
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
