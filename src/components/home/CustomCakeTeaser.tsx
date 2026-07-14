import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";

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
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-lg order-2 md:order-1">
            <Image
              src="https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=1000&q=80&auto=format&fit=crop"
              alt="Custom decorated celebration cake"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="order-1 md:order-2">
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
          </div>
        </div>
      </div>
    </section>
  );
}
